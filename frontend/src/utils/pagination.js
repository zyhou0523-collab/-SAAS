const paginationKey = 'supply-chain-saas-platform.pagination';

export const pageSizeOptions = [10, 20, 50, 100];

function readStore() {
  try {
    return JSON.parse(localStorage.getItem(paginationKey) || '{}');
  } catch {
    localStorage.removeItem(paginationKey);
    return {};
  }
}

function writeStore(store) {
  localStorage.setItem(paginationKey, JSON.stringify(store));
}

function normalizeState(state = {}) {
  const pageSize = pageSizeOptions.includes(Number(state.pageSize)) ? Number(state.pageSize) : 10;
  const pageNum = Math.max(1, Number(state.pageNum) || 1);
  return { pageNum, pageSize };
}

export function getPaginationState(pageId) {
  return normalizeState(readStore()[pageId]);
}

export function setPaginationState(pageId, patch) {
  const store = readStore();
  store[pageId] = normalizeState({ ...store[pageId], ...patch });
  writeStore(store);
  return store[pageId];
}

export function resetPagination(pageId) {
  return setPaginationState(pageId, { pageNum: 1 });
}

export function paginateRows(pageId, rows) {
  if (rows?.__pageResult) {
    const state = normalizeState(rows.__pageResult);
    const total = Number(rows.__pageResult.total || rows.length);
    const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
    return {
      pageId,
      rows,
      total,
      pageNum: Math.min(state.pageNum, totalPages),
      pageSize: state.pageSize,
      totalPages,
      start: total ? (state.pageNum - 1) * state.pageSize + 1 : 0,
      end: Math.min((state.pageNum - 1) * state.pageSize + rows.length, total)
    };
  }
  const total = rows.length;
  const state = getPaginationState(pageId);
  const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
  const pageNum = Math.min(state.pageNum, totalPages);
  if (pageNum !== state.pageNum) {
    setPaginationState(pageId, { pageNum });
  }
  const start = (pageNum - 1) * state.pageSize;
  return {
    pageId,
    rows: rows.slice(start, start + state.pageSize),
    total,
    pageNum,
    pageSize: state.pageSize,
    totalPages,
    start: total ? start + 1 : 0,
    end: Math.min(start + state.pageSize, total)
  };
}

export function renderPagination(page) {
  const pages = visiblePageNumbers(page.pageNum, page.totalPages);
  return `
    <div class="pagination-bar" data-page-id="${page.pageId}">
      <div class="pagination-total">共 ${page.total} 条，当前 ${page.start}-${page.end}</div>
      <div class="pagination-controls">
        <select class="page-size-select" data-page-size="${page.pageId}" aria-label="每页条数">
          ${pageSizeOptions.map((size) => `<option value="${size}" ${size === page.pageSize ? 'selected' : ''}>${size} 条/页</option>`).join('')}
        </select>
        <button type="button" class="page-button" data-page-action="prev" data-page-id="${page.pageId}" ${page.pageNum <= 1 ? 'disabled' : ''}>上一页</button>
        ${pages.map((num) => `<button type="button" class="page-button ${num === page.pageNum ? 'active' : ''}" data-page-action="set" data-page-id="${page.pageId}" data-page-num="${num}">${num}</button>`).join('')}
        <button type="button" class="page-button" data-page-action="next" data-page-id="${page.pageId}" ${page.pageNum >= page.totalPages ? 'disabled' : ''}>下一页</button>
      </div>
    </div>
  `;
}

export function handlePaginationClick(event) {
  const button = event.target.closest('[data-page-action]');
  if (!button) {
    return false;
  }
  const pageId = button.dataset.pageId;
  const state = getPaginationState(pageId);
  const action = button.dataset.pageAction;
  if (action === 'prev') {
    setPaginationState(pageId, { pageNum: state.pageNum - 1 });
  } else if (action === 'next') {
    setPaginationState(pageId, { pageNum: state.pageNum + 1 });
  } else if (action === 'set') {
    setPaginationState(pageId, { pageNum: Number(button.dataset.pageNum) || 1 });
  }
  return true;
}

export function handlePaginationChange(event) {
  if (!event.target.matches('[data-page-size]')) {
    return false;
  }
  setPaginationState(event.target.dataset.pageSize, {
    pageSize: Number(event.target.value) || 10,
    pageNum: 1
  });
  return true;
}

function visiblePageNumbers(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  const start = Math.max(1, Math.min(current - 2, total - 4));
  return Array.from({ length: 5 }, (_, index) => start + index);
}
