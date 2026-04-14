import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getCategoryAPI } from '@/apis/layout'

export const useCategoryStore = defineStore('category', () => {

  const categoryList = ref([])
  const getCategory =  () => {
    getCategoryAPI().then(res =>{
      categoryList.value = res.result
    })
  }

  return {
    categoryList,
    getCategory
  }
},
{
  persist: true,
},
)
