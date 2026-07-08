const realBackendBaseUrl = 'http://127.0.0.1:8081/api/srm';
const previewBaseUrl = 'http://127.0.0.1:8080/api/srm';

export function getSrmApiMode() {
  const params = new URLSearchParams(window.location.search || '');
  const configured = params.get('srmApiMode')
    || window.__SRM_API_MODE__
    || localStorage.getItem('supply-chain-saas-platform.srm-api-mode');
  return configured === 'preview' ? 'preview' : 'real';
}

export function setSrmApiMode(mode) {
  localStorage.setItem('supply-chain-saas-platform.srm-api-mode', mode === 'preview' ? 'preview' : 'real');
}

export function getSrmApiBaseUrl() {
  if (window.__SRM_API_BASE_URL__) {
    return window.__SRM_API_BASE_URL__;
  }
  return getSrmApiMode() === 'preview' ? previewBaseUrl : realBackendBaseUrl;
}

export async function request(path, options = {}) {
  const url = new URL(`${getSrmApiBaseUrl()}${path}`);
  Object.entries(options.params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value);
    }
  });

  const response = await fetch(url, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    body: options.body || options.data ? JSON.stringify(options.body || options.data) : undefined
  });
  const payload = await response.json();
  const failedCode = payload?.code !== undefined && ![0, 200].includes(Number(payload.code));
  if (!response.ok || failedCode) {
    throw new Error(payload?.message || payload?.msg || `HTTP ${response.status}`);
  }
  return payload?.data ?? payload;
}

export function query(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.set(key, value);
    }
  });
  const text = search.toString();
  return text ? `?${text}` : '';
}

export function normalizePageResult(payload, fallback = {}) {
  if (payload && Array.isArray(payload.list)) {
    return {
      list: payload.list,
      total: Number(payload.total ?? payload.list.length),
      pageNum: Number(payload.pageNum || 1),
      pageSize: Number(payload.pageSize || fallback.pageSize || 10)
    };
  }
  const list = Array.isArray(payload) ? payload : [];
  return {
    list,
    total: Number(fallback.total ?? list.length),
    pageNum: Number(fallback.pageNum || 1),
    pageSize: Number(fallback.pageSize || 10)
  };
}
