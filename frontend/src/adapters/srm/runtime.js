import { headersForSession } from '../../mock/foundation-data.js?v=5613c';
import { getSrmApiMode, normalizePageResult, request } from '../../api/srm/client.js';
import { getPaginationState } from '../../utils/pagination.js';

const cache = new Map();
const pending = new Set();
const errors = new Map();

export function isRealBackendMode() {
  return getSrmApiMode() !== 'preview';
}

export function getSrmRuntimeStatus() {
  return {
    mode: getSrmApiMode(),
    cached: cache.size,
    pending: pending.size,
    errors: Object.fromEntries(errors)
  };
}

window.__SRM_RUNTIME_STATUS__ = getSrmRuntimeStatus;

export function pageResource(session, pageId, path, params = {}, fallbackRows = []) {
  if (!isRealBackendMode()) {
    return fallbackRows;
  }
  const page = getPaginationState(pageId);
  const realParams = { ...params, pageNum: page.pageNum, pageSize: page.pageSize };
  const key = cacheKey(path, realParams, session);
  if (cache.has(key)) {
    return withPageMeta(cache.get(key));
  }
  load(key, () => request(path, {
    params: realParams,
    headers: headersForSession(session)
  }).then((payload) => normalizePageResult(payload, page)));
  return fallbackRows;
}

export function detailResource(session, path, fallback = null, normalize = (value) => value) {
  if (!isRealBackendMode()) {
    return fallback;
  }
  const key = cacheKey(path, {}, session);
  if (cache.has(key)) {
    return normalize(cache.get(key));
  }
  load(key, () => request(path, {
    headers: headersForSession(session)
  }).then(normalize));
  return fallback;
}

export function cachedDetail(session, path, normalize = (value) => value) {
  const key = cacheKey(path, {}, session);
  return cache.has(key) ? normalize(cache.get(key)) : null;
}

function load(key, loader) {
  if (pending.has(key)) {
    return;
  }
  pending.add(key);
  loader()
    .then((value) => {
      cache.set(key, value);
      errors.delete(key);
      window.dispatchEvent(new CustomEvent('srm:data-ready'));
    })
    .catch((error) => {
      errors.set(key, error.message || String(error));
      console.warn(`SRM real API load failed: ${error.message || error}`);
      window.dispatchEvent(new CustomEvent('srm:data-error', { detail: { key, error } }));
    })
    .finally(() => pending.delete(key));
}

function cacheKey(path, params, session) {
  return JSON.stringify({
    path,
    params,
    tenantId: session?.user?.tenantId || session?.tenant?.tenantId || '',
    username: session?.user?.username || ''
  });
}

function withPageMeta(page) {
  const rows = [...(page.list || [])];
  Object.defineProperty(rows, '__pageResult', {
    value: {
      total: page.total,
      pageNum: page.pageNum,
      pageSize: page.pageSize
    },
    enumerable: false
  });
  return rows;
}
