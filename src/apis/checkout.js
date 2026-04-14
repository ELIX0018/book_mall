import request from "@/util/httpMock"

export const getCheckoutInfoAPI = () => {
  return request({
    url:'/member/order/pre',
    method: 'get'
  })
}

export function createOrderAPI (orderInfo) {
  return request({
    url: '/order/create',
    method: 'post',
    data: orderInfo
  })
}
