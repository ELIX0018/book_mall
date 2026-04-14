<script setup>
import LayoutNav from './components/LayoutNav.vue'
import LayoutHeader from './components/LayoutHeader.vue'
import LayoutFooter from './components/LayoutFooter.vue'
import LayoutFixed from './components/LayoutFixed.vue';
import { useCategoryStore } from '@/stores/category';
import { onMounted,ref } from 'vue';
import AOS from 'aos'
import 'aos/dist/aos.css'

//todo
//路由跳转动画


const categoryStore = useCategoryStore();
onMounted(() => {
  AOS.init();
  categoryStore.getCategory();
});


</script>

<template>
  <LayoutFixed />
  <LayoutNav />
  <LayoutHeader />
  <RouterView  data-aos="fade-down"/>
  <LayoutFooter />
  <el-backtop :right="100" :bottom="100" style="color:#27bb9b;"/>
</template>
