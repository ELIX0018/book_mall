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

/**
 *
 * @returns 获取相关书籍
 */
export function getRelatedBooksAPI (id, type, press) {
  return request({
    url: '/home/relatedBooks',
    params: {
      id: id,
      type: type,
      press: press
    }
  })
}

