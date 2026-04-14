import request from "@/util/httpMock"

/**
 *
 * @returns 获取分类数据
 */
export function getDetailAPI (id) {
  return request({
    url: '/home/bookDetail',
    params: {
      id: id
    }
  })
}

