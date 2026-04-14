<script setup>
import { onMounted, ref } from 'vue';
import HomePanel from '@/views/home/components/HomePanel.vue'
import {getBooksAPI} from '@/apis/home'
import GoodsItem from '@/views/home/components/GoodsItem.vue'

const auth = import.meta.env.VITE_APP_AUTH;
const booksProduct = ref([])
const mode = ref('CROCODILE POLE')
const getBooksList = async () => {
  const res = await getBooksAPI()
  booksProduct.value = res.result
}
onMounted(() => {
  getBooksList()
})

</script>

<template>
  <div
    class="home-product"
     v-if="auth === mode">
     <HomePanel title="文学馆藏" subtitle="推荐新书" >
        <template #main>
          <div class="box">
            <ul class="goods-list">
              <li v-for="book in booksProduct" :key="book.id">
                <RouterLink :to="`/detail/${book.id}`">
                  <GoodsItem :good="book"/>
                </RouterLink>
              </li>
            </ul>
          </div>
        </template>
    </HomePanel>
  </div>
</template>

<style scoped lang='scss'>
.home-product {
  background: #fff;
  margin-top: 20px;
  .sub {
    margin-bottom: 2px;

    a {
      padding: 2px 12px;
      font-size: 16px;
      border-radius: 4px;

      &:hover {
        background: $xtxColor;
        color: #fff;
      }

      &:last-child {
        margin-right: 80px;
      }
    }
  }

  .box {
    display: flex;

    .cover {
      width: 240px;
      height: 610px;
      margin-right: 10px;
      position: relative;

      img {
        width: 100%;
        height: 100%;
      }

      .label {
        width: 188px;
        height: 66px;
        display: flex;
        font-size: 18px;
        color: #fff;
        line-height: 66px;
        font-weight: normal;
        position: absolute;
        left: 0;
        top: 50%;
        transform: translate3d(0, -50%, 0);

        span {
          text-align: center;

          &:first-child {
            width: 76px;
            background: rgba(0, 0, 0, 0.9);
          }

          &:last-child {
            flex: 1;
            background: rgba(0, 0, 0, 0.7);
          }
        }
      }
    }

    .goods-list {
      display: flex;
      flex-wrap: wrap;

      li {
        height: 300px;
        margin-right: 10px;
        margin-bottom: 10px;

        &:nth-last-child(-n + 4) {
          margin-bottom: 0;
        }

        &:nth-child(4n) {
          margin-right: 0;
        }
      }
    }


  }
}
</style>
