import request from "@/util/httpMock"

export const getOrderAPI = (id) => {
  return request({
    url: `/member/order`,
    method: 'get',
    params: {
      id: id
    }
  })
}
