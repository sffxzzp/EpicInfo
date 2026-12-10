// ==UserScript==
// @name         Epic Info Enhanced
// @author       sffxzzp
// @namespace    https://github.com/sffxzzp
// @description  快速匹配 Epic 游戏信息
// @match        *://steamdb.keylol.com/sync
// @match        *://steamdb.sinaapp.com/sync
// @match        *://keylol.com/*
// @match        *://www.steamgifts.com/discussion/*
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_deleteValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_addStyle
// @version      2.00
// @connect      account-public-service-prod03.ol.epicgames.com
// @connect      library-service.live.use1a.on.epicgames.com
// @connect      entitlement-public-service-prod08.ol.epicgames.com
// @connect      store.epicgames.com
// @connect      launcher.store.epicgames.com
// @connect      cdn.jsdelivr.net
// @connect      raw.githubusercontent.com
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAAB0CAMAAABE6mf9AAABZVBMVEUAAAD////////////Kysr////////////////7+/v9/f3////f399WVlYYGBi2trb5+fn+/v7Q0ND////+/v7+/v77+/v5+fn////8/Pz////8/Pz///+qqqrS0tL8/PzZ2dnPz8/////////////Ly8v+/v6SkpL///+tra2lpaX////Z2dn39/fGxsb+/v75+fn9/f3U1NT9/f38/Pz////8/Pz9/f39/f3f39/39/f5+fn7+/u2trb8/PyTk5P9/f3n5+f+/v74+Pjc3Nz9/f36+vr29vb7+/v///+5ubn8/Pze3t79/f2hoaH7+/v6+vr09PT29vbi4uK2trbBwcH6+vr7+/v////7+/vZ2dnr6+v19fX6+vr5+fnm5uaenp7ExMTe3t7+/v7b29v19fX////T09POzs7Ly8u3t7f5+fnHx8fn5+fS0tLNzc3AwMC9vb309PTIyMjh4eHc3Nz///9NXM+cAAAAdnRSTlMA+/D2BPT55VIRCe0mCAQJ44oZ3KWEwiXozYEcqzAc6x8U067gVJpS4jgWw40ZEtm7lg2hIbtwYw1lB9fIPxUOaS91VyN/Ku/SspmUj45US0U1MCxoSObczXxIQjqtqk9EPoZaOre2hGQsHvJ6d1mAUHBdp6J24GlrDAAACARJREFUaN7tmvlb2jAYx5s0LZTqKhRsOTaxdKzKwAMExxgiCJMxpsKct85jl7sv/v4lQQYIgld3PI/fn5I8aT59efO+Sd8HhkHp5SmNrZkjVgtaw4hBMY8GzWFQCtRcChN2GaBmpoARZJY1MxmUApkgrJkuRuNrposxm0EhXcZuIDeQ/xcCoNgqDpAU1+xDtpGDeFjvN7qi5UQi2w8C9ClPq3ZUwIbszX6pqKk8XVQrkX45xNKePpM/tFIdegI63xvCp/YdQlPhBxqA5WpzIO2tZIYhyeC+CulXS6TDDT9QBNuJhNghJveEDN++xTQlfVoE0OVgWoSEzV2I13UOkN4dO8TAyb1I6xTBGuKvAqGDq6/YVgh4+AAz2iiH+lUhzPjXoVYIt4ubbbr1boc9B0Rq+uQEggSv1ysg0hxcHeZbICNvIvUJMUWJpemMY4/YHyJtZhu7qwEJZ30BX3YAkeXe7XJNCFh7O0cX3liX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
// @downloadURL  https://github.com/sffxzzp/EpicInfo/raw/main/epicinfoenhanced.user.js
// @updateURL    https://github.com/sffxzzp/EpicInfo/raw/main/epicinfoenhanced.user.js
// ==/UserScript==

(function() {
    'use strict';

    // ---- core:start (keep identical in epicinfo.user.js and epicinfoenhanced.user.js) ----
    var DICT_NAMES = ['namespace', 'offerid', 'item', 'patch'];
    var DICT_SOURCES = [
        'https://cdn.jsdelivr.net/gh/sffxzzp/EpicInfo@main/',
        'https://raw.githubusercontent.com/sffxzzp/EpicInfo/main/'
    ];
    var GQL_ENDPOINTS = [
        'https://launcher.store.epicgames.com/graphql',
        'https://store.epicgames.com/graphql'
    ];
    var NS_CACHE_KEY = 'gql_ns_cache_v1';
    var NS_TTL_HIT = 30 * 24 * 3600 * 1000;
    var NS_TTL_MISS = 7 * 24 * 3600 * 1000;
    var NS_BATCH_SIZE = 5;
    var EPIC_PATH_RE = /^\/(?:(?:store\/)?[a-z]{2}(?:-[a-z0-9]{2,4})?\/)?(p|product|bundles)\/([^/]+)/i;

    function normalizeEpicUrl(href) {
        try {
            var url = new URL(href);
            if (!/(^|\.)epicgames\.com$/i.test(url.hostname)) return null;
            var match = url.pathname.match(EPIC_PATH_RE);
            if (!match) return null;
            var prefix = match[1].toLowerCase() === 'bundles' ? 'bundles' : 'p';
            return prefix + '/' + decodeURIComponent(match[2]).toLowerCase();
        } catch (error) {
            return null;
        }
    }

    function normalizeRuleToKey(rule) {
        if (!rule || typeof rule !== 'string') return null;
        var key = rule.trim().toLowerCase();
        if (!key) return null;
        if (key.indexOf('p(roduct)?/') === 0) {
            key = 'p/' + key.slice(11).replace(/\(\/home\)\?\$?$/, '').replace(/\$$/, '');
        } else if (key.indexOf('product/') === 0) {
            key = 'p/' + key.slice(8);
        }
        if (key.indexOf('p/') !== 0 && key.indexOf('bundles/') !== 0) key = 'p/' + key;
        return key.replace(/\/home\/?$/, '');
    }

    function canonicalFromParts(slug, pageType) {
        if (!slug || typeof slug !== 'string') return null;
        var clean = slug.trim().toLowerCase();
        if (!clean || clean === '[]') return null;
        var type = (pageType || '').toLowerCase();
        return (type === 'bundle' || type === 'bundles' ? 'bundles/' : 'p/') + clean;
    }

    var DictStore = {
        read: function (name) {
            try {
                var entry = JSON.parse(GM_getValue('dict_v2_' + name, 'null'));
                return entry && typeof entry === 'object' && entry.data && typeof entry.data === 'object' ? entry : null;
            } catch (error) {
                return null;
            }
        },
        write: function (name, entry) {
            GM_setValue('dict_v2_' + name, JSON.stringify(entry));
        },
        clear: function (name) {
            GM_deleteValue('dict_v2_' + name);
        },
        load: function (name, force) {
            var _this = this;
            var cached = _this.read(name);
            if (!force && cached && Date.now() - (cached.updatedAt || 0) < 24 * 3600 * 1000) {
                return Promise.resolve(cached.data);
            }
            var fallback = cached ? cached.data : {};
            var trySource = function (index) {
                if (index >= DICT_SOURCES.length) return Promise.resolve(fallback);
                return new Promise(function (resolve) {
                    var headers = {};
                    if (cached && cached.etag) headers['If-None-Match'] = cached.etag;
                    GM_xmlhttpRequest({
                        method: 'GET',
                        url: DICT_SOURCES[index] + name + '.json',
                        headers: headers,
                        timeout: 20000,
                        onload: function (response) {
                            if (response.status === 304 && cached) {
                                _this.write(name, { etag: cached.etag, updatedAt: Date.now(), data: cached.data });
                                return resolve(cached.data);
                            }
                            if (response.status === 200) {
                                try {
                                    var data = JSON.parse(response.responseText);
                                    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('bad dictionary');
                                    var etag = null;
                                    var match = /^etag:\s*(.+)$/im.exec(response.responseHeaders || '');
                                    if (match) etag = match[1].trim();
                                    _this.write(name, { etag: etag, updatedAt: Date.now(), data: data });
                                    return resolve(data);
                                } catch (error) {
                                    // fall through to the next source
                                }
                            }
                            resolve(trySource(index + 1));
                        },
                        onerror: function () { resolve(trySource(index + 1)); },
                        ontimeout: function () { resolve(trySource(index + 1)); }
                    });
                });
            };
            return trySource(0);
        }
    };

    function loadDicts(names, force) {
        return Promise.all(names.map(function (name) {
            return DictStore.load(name, force);
        })).then(function (list) {
            var dicts = {};
            names.forEach(function (name, index) { dicts[name] = list[index]; });
            return dicts;
        });
    }

    function dictKeys(dict, key) {
        if (!dict || !key || !Object.prototype.hasOwnProperty.call(dict, key)) return null;
        var value = dict[key];
        var values = Array.isArray(value) ? value : [value];
        var keys = [];
        values.forEach(function (item) {
            var normalized = normalizeRuleToKey(item);
            if (normalized && keys.indexOf(normalized) < 0) keys.push(normalized);
        });
        return keys.length ? keys : null;
    }

    function toKeySet(values) {
        var keys = new Set();
        (Array.isArray(values) ? values : []).forEach(function (value) {
            var key = normalizeRuleToKey(value);
            if (key) keys.add(key);
        });
        return keys;
    }

    function requestGql(query, index) {
        index = index || 0;
        if (index >= GQL_ENDPOINTS.length) return Promise.reject(new Error('GraphQL unavailable'));
        return new Promise(function (resolve) {
            GM_xmlhttpRequest({
                method: 'POST',
                url: GQL_ENDPOINTS[index],
                headers: {
                    'Content-Type': 'application/json',
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) EpicGamesLauncher'
                },
                data: JSON.stringify({ query: query }),
                timeout: 20000,
                onload: function (response) {
                    if (response.status !== 200) return resolve(requestGql(query, index + 1));
                    try {
                        var payload = JSON.parse(response.responseText);
                        if (!payload || (payload.errors && !payload.data)) throw new Error('GraphQL error');
                        resolve(payload);
                    } catch (error) {
                        resolve(requestGql(query, index + 1));
                    }
                },
                onerror: function () { resolve(requestGql(query, index + 1)); },
                ontimeout: function () { resolve(requestGql(query, index + 1)); }
            });
        });
    }

    function pickMappingKeys(mappings) {
        if (!Array.isArray(mappings)) return [];
        var primary = [];
        var fallback = [];
        mappings.forEach(function (mapping) {
            var key = canonicalFromParts(mapping.pageSlug, mapping.pageType);
            if (!key) return;
            fallback.push(key);
            var type = (mapping.pageType || '').toLowerCase();
            if (type === 'producthome' || type === 'bundle') primary.push(key);
        });
        var keys = primary.length ? primary : fallback;
        return keys.filter(function (key, index) { return keys.indexOf(key) === index; });
    }

    function mapLimit(items, limit, worker) {
        var results = new Array(items.length);
        var next = 0;
        if (!items.length) return Promise.resolve(results);
        var runners = [];
        for (var i = 0; i < Math.min(limit, items.length); i++) {
            runners.push((async function () {
                while (next < items.length) {
                    var index = next++;
                    results[index] = await worker(items[index], index);
                }
            })());
        }
        return Promise.all(runners).then(function () { return results; });
    }

    function resolveNamespaces(namespaces, onProgress) {
        var cache = {};
        try {
            cache = JSON.parse(GM_getValue(NS_CACHE_KEY, '{}')) || {};
        } catch (error) {
            cache = {};
        }
        var owned = new Set();
        var pending = [];
        var now = Date.now();
        Object.keys(cache).forEach(function (namespace) {
            var entry = cache[namespace];
            if (!entry || now - (entry.ts || 0) > NS_TTL_HIT) delete cache[namespace];
        });
        namespaces.forEach(function (namespace) {
            var entry = cache[namespace];
            var ttl = entry && entry.slugs && entry.slugs.length ? NS_TTL_HIT : NS_TTL_MISS;
            if (entry && now - (entry.ts || 0) < ttl) {
                (entry.slugs || []).forEach(function (key) { owned.add(key); });
            } else {
                pending.push(namespace);
            }
        });
        var batches = [];
        for (var i = 0; i < pending.length; i += NS_BATCH_SIZE) batches.push(pending.slice(i, i + NS_BATCH_SIZE));
        var finished = 0;
        return mapLimit(batches, 3, function (batch) {
            var aliases = batch.map(function (namespace, index) {
                return 'n' + index + ': Catalog { catalogNs(namespace: ' + JSON.stringify(namespace) + ') { mappings { pageSlug pageType } } }';
            });
            return requestGql('query BatchNs { ' + aliases.join(' ') + ' }')
                .then(function (payload) {
                    batch.forEach(function (namespace, index) {
                        var node = payload && payload.data ? payload.data['n' + index] : null;
                        var mappings = node && node.catalogNs ? node.catalogNs.mappings : null;
                        var keys = pickMappingKeys(mappings);
                        cache[namespace] = { slugs: keys, ts: Date.now() };
                        keys.forEach(function (key) { owned.add(key); });
                    });
                    GM_setValue(NS_CACHE_KEY, JSON.stringify(cache));
                })
                .catch(function () { return null; })
                .then(function () {
                    finished += 1;
                    if (onProgress) onProgress(finished, batches.length);
                });
        }).then(function () { return owned; });
    }

    function setText(id, text) {
        var node = document.getElementById(id);
        if (node) node.textContent = String(text);
    }

    function hasOwnedKey(owned, key) {
        if (owned.has(key)) return true;
        var alternative = key.indexOf('bundles/') === 0 ? 'p/' + key.slice(8) : 'bundles/' + key.slice(2);
        return owned.has(alternative);
    }

    function highlightLinks(owned) {
        var selector = 'a';
        if (location.hostname.indexOf('keylol.com') > -1) selector = '[id^=pid] a';
        document.querySelectorAll(selector).forEach(function (link) {
            if (!link.href || link.href.indexOf('epicgames.com') < 0) return;
            var key = normalizeEpicUrl(link.href);
            if (key && hasOwnedKey(owned, key)) {
                link.style.backgroundColor = 'darkorange';
                link.style.color = 'white';
            }
        });
    }
    // ---- core:end ----

    var TOKEN_MARGIN = 10 * 60 * 1000;
    var FORCE_KEY = 'eie_force_refresh_v1';

    var util = (function () {
        function util() {}
        util.xhr = function (xhrData) {
            return new Promise(function(resolve, reject) {
                GM_xmlhttpRequest({
                    method: xhrData.method || "get",
                    url: xhrData.url,
                    data: xhrData.data,
                    headers: xhrData.headers || {},
                    responseType: xhrData.type || "",
                    timeout: xhrData.timeout || 3e5,
                    onload: function onload(res) {
                        return resolve({ response: res, body: res.response });
                    },
                    onerror: reject,
                    ontimeout: reject
                });
            });
        };
        util.createElement = function (data) {
            var node;
            if (data.node) {
                node = document.createElement(data.node);
                if (data.content) {this.setElement({node: node, content: data.content});}
                if (data.html) {node.innerHTML = data.html;}
            }
            return node;
        };
        util.setElement = function (data) {
            if (data.node) {
                for (let name in data.content) {data.node.setAttribute(name, data.content[name]);}
                if (data.html!=undefined) {data.node.innerHTML = data.html;}
            }
        };
        return util;
    })();

    var eie = (function () {
        var eie = function () {};
        eie.prototype.ua = 'UELauncher/11.0.1-14907503+++Portal+Release-Live Windows/10.0.19041.1.256.64bit';
        eie.prototype.authCode = GM_getValue('eie_authCode') || null;
        eie.prototype.user = GM_getValue('eie_user') || null;
        eie.prototype.library = GM_getValue('eie_library') || [];
        eie.prototype.menu = [];
        eie.prototype.setData = function (name, data) {
            GM_setValue('eie_'+name, data);
            this[name] = data;
        };
        eie.prototype.removeData = function (name) {
            GM_deleteValue('eie_'+name);
            this[name] = null;
        };
        eie.prototype.clearData = function () {
            this.removeData('authCode');
            this.removeData('user');
            this.removeData('library');
        };
        eie.prototype.clearMenu = function () {
            this.menu.forEach(function (menuid) {
                GM_unregisterMenuCommand(menuid);
            });
            this.menu = [];
            this.registerMenu();
        };
        eie.prototype.isSyncPage = function () {
            var url = location.origin + location.pathname;
            return url === 'https://steamdb.keylol.com/sync' || url === 'http://steamdb.sinaapp.com/sync';
        };
        eie.prototype.clearDicts = function () {
            DICT_NAMES.forEach(function (name) { DictStore.clear(name); });
        };
        eie.prototype.registerMenu = function () {
            let _this = this;
            if (_this.authCode == null && _this.user == null) {
                let loginMenuId = GM_registerMenuCommand('登录', function () {
                    alert('请在弹出的窗口中复制 authorizationCode，并使用另一个菜单按钮填写，以保存帐号登录信息');
                    GM_openInTab('https://www.epicgames.com/id/login?redirectUrl=https%3A%2F%2Fwww.epicgames.com%2Fid%2Fapi%2Fredirect%3FclientId%3D34a02cf8f4414e29b15921876da36f9a%26responseType%3Dcode', false);
                });
                _this.menu.push(loginMenuId);
                let authMenuId = GM_registerMenuCommand('填写 authorizationCode', function () {
                    let auth = prompt('在此处填写 authorizationCode');
                    if (!auth) return;
                    _this.setData('authCode', auth.trim());
                    alert('保存完成');
                    _this.clearMenu();
                    location.reload();
                });
                _this.menu.push(authMenuId);
            } else {
                let logoutMenuId = GM_registerMenuCommand('清除信息', function () {
                    _this.clearData();
                    alert('清除成功');
                    _this.clearMenu();
                    location.reload();
                });
                _this.menu.push(logoutMenuId);
            }
            let refreshMenuId = GM_registerMenuCommand('强制刷新字典与游戏库', function () {
                _this.clearDicts();
                if (_this.isSyncPage()) {
                    _this.getLibrary(true);
                } else {
                    GM_setValue(FORCE_KEY, '1');
                    GM_openInTab('https://steamdb.keylol.com/sync', false);
                }
            });
            _this.menu.push(refreshMenuId);
        };
        eie.prototype.getLoginReq = function (type) {
            let data = {
                url: 'https://account-public-service-prod03.ol.epicgames.com/account/api/oauth/token',
                method: 'POST',
                headers: {
                    Authorization: `Basic MzRhMDJjZjhmNDQxNGUyOWIxNTkyMTg3NmRhMzZmOWE6ZGFhZmJjY2M3Mzc3NDUwMzlkZmZlNTNkOTRmYzc2Y2Y=`,
                    'User-Agent': this.ua,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            };
            if (type == 'authcode') {
                data.data = `grant_type=authorization_code&code=${this.authCode}&token_type=eg1`;
            }
            if (type == 'refreshtoken') {
                data.data = `grant_type=refresh_token&refresh_token=${encodeURIComponent(this.user.refresh_token)}&token_type=eg1`;
            }
            return data;
        };
        eie.prototype.loginByAuthCode = async function () {
            if (!this.authCode) { return false; }
            let data = await util.xhr(this.getLoginReq('authcode')).then(res => res.body).then(res => JSON.parse(res));
            if (!data || data.errorCode) { return false; }
            this.setData('user', data);
            return true;
        };
        eie.prototype.loginByRefreshToken = async function () {
            if (!this.user || !this.user.refresh_token) { return false; }
            let data = await util.xhr(this.getLoginReq('refreshtoken')).then(res => res.body).then(res => JSON.parse(res));
            if (!data || data.errorCode) { return false; }
            this.setData('user', data);
            return true;
        };
        eie.prototype.login = async function () {
            if (this.user == null) {
                if (!(await this.loginByAuthCode())) { throw new Error('请先登录 Epic 帐号'); }
            }
            let now = Date.now();
            if (new Date(this.user.expires_at || 0).getTime() - now < TOKEN_MARGIN) {
                let refreshed;
                if (new Date(this.user.refresh_expires_at || 0).getTime() - now > TOKEN_MARGIN) {
                    refreshed = await this.loginByRefreshToken();
                } else {
                    refreshed = await this.loginByAuthCode();
                }
                if (!refreshed) { throw new Error('登录已失效，请重新填写 authorizationCode'); }
            }
        };
        eie.prototype.getLibraryReq = function (cursor) {
            cursor = cursor ? '&cursor=' + encodeURIComponent(cursor) : '';
            return {
                url: 'https://library-service.live.use1a.on.epicgames.com/library/api/public/items?includeMetadata=true'+cursor,
                headers: {
                    Authorization: `${this.user.token_type} ${this.user.access_token}`,
                    'User-Agent': this.ua,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            }
        };
        eie.prototype.getEntitlements = async function () {
            let records = [];
            let start = 0;
            while (true) {
                let body = await util.xhr({
                    timeout: 20000,
                    url: 'https://entitlement-public-service-prod08.ol.epicgames.com/entitlement/api/account/' + encodeURIComponent(this.user.account_id) + '/entitlements?count=5000&start=' + start,
                    headers: {
                        Authorization: `${this.user.token_type} ${this.user.access_token}`,
                        'User-Agent': this.ua,
                    },
                }).then(res => res.body);
                let list = JSON.parse(body);
                if (!Array.isArray(list) || !list.length) { break; }
                list.forEach(function (ent) {
                    if (ent.status === 'ACTIVE' && (ent.catalogItemId || ent.namespace)) {
                        records.push({ catalogItemId: ent.catalogItemId, namespace: ent.namespace });
                    }
                });
                start += list.length;
                if (start >= 100000) { break; }
            }
            return records;
        };
        eie.prototype.getLibrary = async function (forceDict) {
            let _this = this;
            try {
                await _this.login();
            } catch (error) {
                alert(error.message || '登录已失效，请重新填写 authorizationCode');
                return;
            }
            let records = [];
            let seen = new Set();
            let addRecord = function (catalogItemId, namespace) {
                let key = (catalogItemId || '') + '|' + (namespace || '');
                if (seen.has(key)) { return; }
                seen.add(key);
                records.push({ catalogItemId: catalogItemId, namespace: namespace });
            };
            try {
                let page = 0;
                let cursor = null;
                do {
                    let data = await util.xhr(_this.getLibraryReq(cursor)).then(res => res.body).then(res => JSON.parse(res));
                    if (!data || !Array.isArray(data.records)) { throw new Error('library unavailable'); }
                    data.records.forEach(function (app) {
                        addRecord(app.catalogItemId, app.namespace);
                    });
                    cursor = data.responseMetadata && data.responseMetadata.nextCursor ? data.responseMetadata.nextCursor : null;
                    page += 1;
                    setText('epic_page', '第 ' + page + ' 页');
                } while (cursor);
            } catch (error) {
                alert('读取游戏库失败，请稍后重试');
                return;
            }
            try {
                let entitlements = await _this.getEntitlements();
                entitlements.forEach(function (ent) {
                    addRecord(ent.catalogItemId, ent.namespace);
                });
            } catch (error) {
                // entitlement lookup is optional; keep the library-service result
            }
            setText('epic_num', records.length);
            setText('epic_num_success', '0');
            setText('epic_page', '读取字典');
            let dicts = await loadDicts(['namespace', 'item', 'patch'], forceDict);
            let owned = toKeySet(_this.library);
            let pending = new Set();
            let hits = 0;
            records.forEach(function (record) {
                let keys = dictKeys(dicts.item, record.catalogItemId) ||
                    dictKeys(dicts.patch, record.namespace) ||
                    dictKeys(dicts.namespace, record.namespace);
                if (keys) {
                    hits += 1;
                    keys.forEach(function (key) { owned.add(key); });
                } else if (record.namespace) {
                    pending.add(record.namespace);
                }
            });
            setText('epic_page', '匹配中（本地命中 ' + hits + ' / 批量反查 ' + Math.ceil(pending.size / NS_BATCH_SIZE) + ' 批）');
            if (pending.size) {
                let extra = await resolveNamespaces(Array.from(pending), function (done, total) {
                    setText('epic_page', '匹配中（本地命中 ' + hits + ' / 批量反查 ' + done + '/' + total + ' 批）');
                });
                extra.forEach(function (key) { owned.add(key); });
            }
            _this.setData('library', Array.from(owned).sort());
            setText('epic_num_success', owned.size);
            setText('epic_page', '完成');
            let before = document.getElementById('epic_before');
            let after = document.getElementById('epic_after');
            if (before) { before.style.display = 'none'; }
            if (after) { after.style.display = ''; }
        };
        eie.prototype.loadSyncUI = function () {
            let _this = this;
            GM_addStyle('.row-fluid {display: flex; flex-wrap: wrap; justify-content: space-between;} .row-fluid:before, .row-fluid:after {display: none !important;} .span6 {margin-left: 0px !important;}');
            let newspan = util.createElement({node: 'div', content: {class: 'span6'}, html: '<h3>正在读取你的 Epic 游戏库 <span id="epic_page">第 1 页</span></h3><div id="epic_before" class="progress progress-success progress-striped active"><div style="width: 100%;" class="bar"></div></div><div id="epic_after" style="display: none;" class="alert alert-success"><strong>成功读取并记录了 <span id="epic_num">0</span> 个条目，匹配成功 <span id="epic_num_success">0</span> 个条目</strong></div>'});
            let host = document.getElementById('withScript');
            if (host) { host.appendChild(newspan); }
            let reset = document.querySelector('#reset');
            let trash = document.querySelector('.icon-trash');
            if (reset && trash && typeof trash.onclick === 'function') {
                let trashHandler = trash.onclick;
                reset.onclick = function () {
                    _this.removeData('library');
                    trashHandler.call(trash);
                };
            }
        };
        eie.prototype.load = function () {
            highlightLinks(toKeySet(this.library));
        };
        eie.prototype.run = function () {
            this.registerMenu();
            if (this.isSyncPage()) {
                this.loadSyncUI();
                var force = GM_getValue(FORCE_KEY, '') === '1';
                if (force) GM_deleteValue(FORCE_KEY);
                this.getLibrary(force);
            } else {
                this.load();
            }
        };
        return eie;
    })();

    let scr = new eie();
    scr.run();
})();
