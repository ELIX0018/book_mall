<script setup>
import { onMounted,ref } from 'vue'
import HomePanel from '@/views/home/components/HomePanel.vue'
import {findHotAPI} from '@/apis/home'

const hotList = ref([])
const auth = import.meta.env.VITE_APP_AUTH;
// 获取assets静态资源
const getHotList = async () => {
  const res = await findHotAPI()
  hotList.value = res.result
}

onMounted(() =>{
  getHotList()

})

</script>

<template>
  <HomePanel
    title="人气推荐"
    subtitle="不容错过"
    v-if="auth"
    >
    <template #main>
      <ul class="goods-list">
        <li v-for="item in hotList" :key="item.id">
          <RouterLink :to="`/detail/${item.id}`">
            <el-image class="img" :src="item.image"  alt="" fit="contain"/>
            <p class="name">{{ item.title }}</p>
            <p class="price">&yen;{{ item.price }}</p>
          </RouterLink>
        </li>
      </ul>
    </template>
  </HomePanel>

</template>


<style scoped lang='scss'>
.goods-list {
  display: flex;
  justify-content: space-between;
  height: 406px;

  li {
    width: 306px;
    height: 406px;

    background: #f0f9f4;
    transition: all .5s;

    &:hover {
      transform: translate3d(0, -3px, 0);
      box-shadow: 0 3px 8px rgb(0 0 0 / 20%);
    }

    .img {
      width: 306px;
      height: 306px;
    }

    p {
      font-size: 22px;
      padding-top: 12px;
      text-align: center;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }

    .price {
      color: $priceColor;
    }
  }
}
</style>
