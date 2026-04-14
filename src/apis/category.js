import request from "@/util/httpMock"


export function getCategoryAPI (id) {
  return request({
    url: '/category',
    params: {
      id: id
    }
  })
}
