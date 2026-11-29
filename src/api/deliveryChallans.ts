import { apiRequest } from '@/api/client'
import { dateRangeQuery } from '@/api/dateRange'
import type { ApiEnvelope, ItemListParams, PaginatedEnvelope } from '@/types/api'
import type {
  ApiDeliveryChallan,
  ApiDeliveryChallanItemRow,
  DeliveryChallanPayload,
} from '@/types/api/sales'

export function getDeliveryChallan(id: number): Promise<ApiEnvelope<ApiDeliveryChallan>> {
  return apiRequest(`/api/v1/delivery-challans/${id}`)
}

export function createDeliveryChallan(
  payload: DeliveryChallanPayload,
): Promise<ApiEnvelope<ApiDeliveryChallan>> {
  return apiRequest('/api/v1/delivery-challans', { method: 'POST', body: payload })
}

export function getDeliveryChallansForOrder(
  salesOrderId: number,
): Promise<ApiEnvelope<ApiDeliveryChallan[]>> {
  return apiRequest(`/api/v1/sales-orders/${salesOrderId}/delivery-challans`)
}

export function cancelDeliveryChallan(id: number): Promise<ApiEnvelope<ApiDeliveryChallan>> {
  return apiRequest(`/api/v1/delivery-challans/${id}/cancel`, { method: 'POST' })
}

// Flat one-row-per-challan-line listing (joined with challan, customer, item and UOM).
export function listDeliveryChallanItems(
  params: ItemListParams = {},
): Promise<PaginatedEnvelope<ApiDeliveryChallanItemRow>> {
  return apiRequest('/api/v1/delivery-challan-items', {
    query: {
      ...dateRangeQuery(params),
      page: params.page ?? 1,
      per_page: params.perPage ?? 20,
      ...(params.status ? { status: params.status } : {}),
    },
  })
}
