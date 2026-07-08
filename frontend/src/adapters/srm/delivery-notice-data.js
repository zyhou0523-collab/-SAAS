import * as mock from '../../mock/srm/delivery-notice-data.js';
import { detailResource, pageResource } from './runtime.js';

export const deliveryNoticeStatusLabels = mock.deliveryNoticeStatusLabels;
export const deliveryIntegrationStatusLabels = mock.deliveryIntegrationStatusLabels;

export function listDeliveryNotices(session, filters = {}) {
  return pageResource(session, 'srm.deliveryNotices', '/delivery-notices', filters, mock.listDeliveryNotices(session, filters));
}

export function getDeliveryNoticeDetail(session, deliveryNoticeId) {
  return detailResource(
    session,
    `/delivery-notices/${encodeURIComponent(deliveryNoticeId)}`,
    mock.getDeliveryNoticeDetail(session, deliveryNoticeId),
    normalizeDeliveryNotice
  );
}

export function listDeliveryIntegrationRecords(session, deliveryNoticeId) {
  return getDeliveryNoticeDetail(session, deliveryNoticeId)?.integrationRecords || mock.listDeliveryIntegrationRecords(session, deliveryNoticeId);
}

export function listDeliveryChangeRecords(session, deliveryNoticeId = '') {
  return getDeliveryNoticeDetail(session, deliveryNoticeId)?.changeRecords || mock.listDeliveryChangeRecords(session, deliveryNoticeId);
}

export const createDeliveryNotice = mock.createDeliveryNotice;
export const updateDeliveryNotice = mock.updateDeliveryNotice;
export const submitDeliveryNotice = mock.submitDeliveryNotice;
export const cancelDeliveryNotice = mock.cancelDeliveryNotice;
export const closeDeliveryNotice = mock.closeDeliveryNotice;
export const listDeliverableOrders = mock.listDeliverableOrders;
export const listDeliverableLines = mock.listDeliverableLines;
export const emitDeliveryNoticeEvent = mock.emitDeliveryNoticeEvent;
export const retryDeliveryIntegration = mock.retryDeliveryIntegration;

function normalizeDeliveryNotice(detail) {
  return {
    ...detail,
    lines: detail?.lines || [],
    integrationRecords: detail?.integrationRecords || [],
    changeRecords: detail?.changeRecords || []
  };
}
