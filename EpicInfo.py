"""Build Epic store dictionaries for the EpicInfo userscripts.

Reads the full store catalog in category shards, extracts exact
offer/item/namespace -> page mappings, merges them into the existing
JSON files and writes compact, deterministic JSON.
"""

import json
import logging
import re
import time

import curl_cffi

log = logging.getLogger("epicinfo")

GRAPHQL_URL = "https://store.epicgames.com/graphql"
PRODUCT_MAPPING_URL = "https://store-content.ak.epicgames.com/api/content/productmapping"
CATEGORIES = ["games/edition/base", "games/edition", "bundles", "addons", "freegames", ""]
PAGE_SIZE = 40  # Epic caps searchStore count at 40 per request.
RETRY_DELAYS = (5, 15, 30)

QUERY = """
query catalogQuery($locale: String, $count: Int, $start: Int, $country: String!, $category: String, $sortBy: String, $sortDir: String) {
  Catalog {
    searchStore(locale: $locale, count: $count, start: $start, country: $country, category: $category, sortBy: $sortBy, sortDir: $sortDir) {
      elements {
        id
        namespace
        offerType
        items {
          id
          namespace
        }
        offerMappings {
          pageSlug
          pageType
        }
        catalogNs {
          mappings {
            pageSlug
            pageType
            mappings {
              offerId
            }
          }
        }
      }
      paging {
        count
        start
        total
      }
    }
  }
}
"""

LEGACY_PREFIX = "p(roduct)?/"
LEGACY_SUFFIX_RE = re.compile(r"\(/home\)\?\$?$")


def to_canonical(page_slug, page_type):
    """Return the canonical key for a store page, or None."""
    if not isinstance(page_slug, str):
        return None
    slug = page_slug.strip().lower()
    if not slug or slug == "[]":
        return None
    if isinstance(page_type, str) and page_type.lower() in ("bundle", "bundles"):
        return f"bundles/{slug}"
    return f"p/{slug}"


def normalize_key(value):
    """Normalize a stored slug or legacy regex rule to a canonical key."""
    if not isinstance(value, str):
        return None
    key = value.strip().lower()
    if not key:
        return None
    if key.startswith(LEGACY_PREFIX):
        key = "p/" + key[len(LEGACY_PREFIX):]
        key = LEGACY_SUFFIX_RE.sub("", key).rstrip("$")
        return key
    if key.startswith("product/"):
        key = "p/" + key[len("product/"):]
    elif not key.startswith(("p/", "bundles/")):
        key = "p/" + key
    return re.sub(r"/home/?$", "", key)


def load_json(path):
    try:
        with open(path, encoding="utf-8") as handle:
            data = json.load(handle)
    except (OSError, ValueError) as error:
        log.warning("cannot read %s: %s", path, error)
        return {}
    return data if isinstance(data, dict) else {}


def to_sets(data):
    """Convert a stored str/str[] map into a map of key -> set of keys."""
    result = {}
    for key, value in data.items():
        values = value if isinstance(value, list) else [value]
        keys = {normalize_key(item) for item in values}
        keys.discard(None)
        if keys:
            result[key] = keys
    return result


class PermanentError(RuntimeError):
    """An error that a retry will not fix."""


def graphql(query, variables):
    """POST a GraphQL query with retries and exponential backoff."""
    last_error = None
    for attempt in range(len(RETRY_DELAYS) + 1):
        if attempt:
            delay = RETRY_DELAYS[attempt - 1]
            log.warning("retrying in %ss: %s", delay, last_error)
            time.sleep(delay)
        try:
            response = curl_cffi.post(
                GRAPHQL_URL,
                json={"query": query, "variables": variables},
                headers={"origin": "https://epicgames.com"},
                impersonate="chrome",
                verify=False,
                timeout=60,
            )
            if response.status_code == 429 or response.status_code >= 500:
                raise RuntimeError(f"HTTP {response.status_code}")
            if response.status_code >= 400:
                raise PermanentError(f"HTTP {response.status_code}")
            payload = response.json()
            if payload.get("errors") and not payload.get("data"):
                message = payload["errors"][0].get("message", "GraphQL error")
                raise PermanentError(message)
            return payload
        except PermanentError:
            raise
        except Exception as error:  # noqa: BLE001 - retry transport and HTTP errors
            last_error = error
    raise RuntimeError(f"GraphQL failed after retries: {last_error}")


def fetch_category(category):
    """Fetch every element of one category. Raises when the shard fails."""
    elements = []
    start = 0
    label = category or "(all)"
    while True:
        payload = graphql(
            QUERY,
            {
                "locale": "en",
                "count": PAGE_SIZE,
                "start": start,
                "country": "US",
                "category": category,
                "sortBy": "lastModifiedDate",
                "sortDir": "DESC",
            },
        )
        search = ((payload.get("data") or {}).get("Catalog") or {}).get("searchStore") or {}
        page = search.get("elements") or []
        elements.extend(page)
        total = (search.get("paging") or {}).get("total") or 0
        start += len(page)
        log.info("%s: %d/%d elements", label, start, total or start)
        if not page or start >= total:
            return elements


def bundle_variant(key):
    """Add the /bundles/ URL variant of a bundle page key."""
    return "bundles/" + key[len("p/"):] if key.startswith("p/") else key


def extract_element(element, offerid_map, item_map, namespace_map):
    """Extract offer/item/namespace mappings from one searchStore element."""
    if not isinstance(element, dict):
        return
    namespace = element.get("namespace")
    offer_type = element.get("offerType")
    is_bundle = offer_type in ("BUNDLE", "DYNAMIC_BUNDLE")
    offer_mappings = element.get("offerMappings") or []
    catalog_mappings = (element.get("catalogNs") or {}).get("mappings") or []
    if not isinstance(catalog_mappings, list):
        catalog_mappings = []

    slugs = set()
    for mapping in offer_mappings:
        key = to_canonical(mapping.get("pageSlug"), mapping.get("pageType"))
        if key:
            slugs.add(key)
    if not slugs and (offer_type == "BASE_GAME" or is_bundle):
        for mapping in catalog_mappings:
            if mapping.get("pageType") in ("productHome", "bundle", "offer"):
                key = to_canonical(mapping.get("pageSlug"), mapping.get("pageType"))
                if key:
                    slugs.add(key)
    if not slugs:
        return
    if is_bundle:
        slugs |= {bundle_variant(key) for key in slugs}

    if element.get("id"):
        offerid_map.setdefault(element["id"], set()).update(slugs)
    for mapping in catalog_mappings:
        nested = mapping.get("mappings")
        offer_id = nested.get("offerId") if isinstance(nested, dict) else None
        if offer_id:
            key = to_canonical(mapping.get("pageSlug"), mapping.get("pageType"))
            if key:
                offerid_map.setdefault(offer_id, set()).add(key)
    # A bundle's components belong to their own pages, not the bundle page.
    if not is_bundle:
        for sub_item in element.get("items") or []:
            if sub_item.get("id"):
                item_map.setdefault(sub_item["id"], set()).update(slugs)

    if not namespace:
        return
    keys = set()
    for mapping in catalog_mappings:
        if mapping.get("pageType") in ("productHome", "bundle"):
            key = to_canonical(mapping.get("pageSlug"), mapping.get("pageType"))
            if key:
                keys.add(key)
    if offer_type == "BASE_GAME" or is_bundle:
        for mapping in offer_mappings:
            key = to_canonical(mapping.get("pageSlug"), mapping.get("pageType"))
            if key:
                keys.add(key)
    if is_bundle:
        keys |= {bundle_variant(key) for key in keys}
    if keys:
        namespace_map.setdefault(namespace, set()).update(keys)


def clean_namespace_keys(keys):
    """Drop edition/DLC slugs when a clean base slug exists."""
    clean = {key for key in keys if "--" not in key}
    return clean or keys


def merge_namespace(store, fresh):
    """Merge fresh namespaces and heal legacy polluted values."""
    for namespace, keys in fresh.items():
        keys = clean_namespace_keys(keys)
        old = store.get(namespace, set())
        if old and all("--" in key for key in old) and any("--" not in key for key in keys):
            old = set()
        merged = clean_namespace_keys(old | keys)
        store[namespace] = merged


def merge_sets(store, fresh):
    for key, values in fresh.items():
        store.setdefault(key, set()).update(values)


def fetch_product_mapping():
    log.info("fetching productmapping")
    try:
        response = curl_cffi.get(
            PRODUCT_MAPPING_URL,
            impersonate="chrome",
            verify=False,
            timeout=30,
        )
        data = response.json()
    except Exception as error:  # noqa: BLE001 - optional fallback source
        log.warning("cannot read productmapping: %s", error)
        return {}
    return data if isinstance(data, dict) else {}


def merge_product_mapping(store, mapping):
    """Add productmapping fallbacks only where no precise entry exists."""
    for namespace, value in mapping.items():
        if namespace in store:
            continue
        values = value if isinstance(value, list) else [value]
        keys = {to_canonical(item, "") for item in values if isinstance(item, str)}
        keys.discard(None)
        if keys:
            store[namespace] = keys


def serialize(store):
    compact = {}
    for key, values in store.items():
        ordered = sorted(values)
        compact[key] = ordered[0] if len(ordered) == 1 else ordered
    return json.dumps(compact, ensure_ascii=False, sort_keys=True, separators=(",", ":"))


def write_json(path, store):
    with open(path, "w", encoding="utf-8") as handle:
        handle.write(serialize(store))


def main():
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s", datefmt="%H:%M:%S")
    started = time.monotonic()
    namespace_store = to_sets(load_json("namespace.json"))
    offerid_store = to_sets(load_json("offerid.json"))
    item_store = to_sets(load_json("item.json"))

    namespace_fresh = {}
    offerid_fresh = {}
    item_fresh = {}
    failed = []

    for category in CATEGORIES:
        label = category or "(all)"
        log.info("fetching %s", label)
        category_started = time.monotonic()
        try:
            elements = fetch_category(category)
        except RuntimeError as error:
            log.warning("skip category %s: %s", label, error)
            failed.append(label)
            continue
        log.info("category %s: %d elements in %.1fs", label, len(elements), time.monotonic() - category_started)
        for element in elements:
            extract_element(element, offerid_fresh, item_fresh, namespace_fresh)
        time.sleep(1)

    if failed:
        raise SystemExit("category fetch failed: " + ", ".join(failed))

    merge_namespace(namespace_store, namespace_fresh)
    merge_sets(offerid_store, offerid_fresh)
    merge_sets(item_store, item_fresh)
    mapping = fetch_product_mapping()
    log.info("productmapping: %d namespaces", len(mapping))
    merge_product_mapping(namespace_store, mapping)

    log.info("writing namespace.json, offerid.json, item.json")
    write_json("namespace.json", namespace_store)
    write_json("offerid.json", offerid_store)
    write_json("item.json", item_store)

    polluted = sum(1 for values in namespace_store.values() for key in values if "--" in key)
    total = sum(len(values) for values in namespace_store.values())
    ratio = polluted / total * 100 if total else 0
    log.info("namespace %d entries, %d keys, %d polluted (%.1f%%)", len(namespace_store), total, polluted, ratio)
    log.info("offerid %d entries", len(offerid_store))
    log.info("item %d entries", len(item_store))
    log.info("done in %.1fs", time.monotonic() - started)


if __name__ == "__main__":
    main()
