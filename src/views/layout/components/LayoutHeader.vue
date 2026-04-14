<script setup>
import HeardCart from './HeardCart.vue';
import { ref, onMounted, watch, nextTick } from 'vue';
import { useCategoryStore } from '@/stores/category';
import { useUserStore } from '@/stores/user';
import { useRouter } from 'vue-router'

const router = useRouter();
const categoryStore = useCategoryStore();
const userStore = useUserStore();

const searchQuery = ref('')
const showHistory = ref(false)
const searchHistory = ref([])
const navContainerRef = ref(null)
const showLeftArrow = ref(false)
const showRightArrow = ref(false)

const HISTORY_KEY = 'search_history'
const MAX_HISTORY = 5

const loadHistory = () => {
  try {
    const saved = localStorage.getItem(HISTORY_KEY)
    if (saved) {
      searchHistory.value = JSON.parse(saved)
    }
  } catch {
    searchHistory.value = []
  }
}

const saveHistory = () => {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(searchHistory.value))
  } catch (error) {
    console.error('Failed to save search history:', error)
  }
}

const addToHistory = (keyword) => {
  if (!keyword || !keyword.trim()) return
  
  const trimmedKeyword = keyword.trim()
  
  const index = searchHistory.value.indexOf(trimmedKeyword)
  if (index > -1) {
    searchHistory.value.splice(index, 1)
  }
  
  searchHistory.value.unshift(trimmedKeyword)
  
  if (searchHistory.value.length > MAX_HISTORY) {
    searchHistory.value = searchHistory.value.slice(0, MAX_HISTORY)
  }
  
  saveHistory()
}

const handleSearch = () => {
  if (searchQuery.value) {
    addToHistory(searchQuery.value)
    router.push(`/search/${encodeURIComponent(searchQuery.value)}`)
  } else {
    searchQuery.value = ''
    router.push('/')
  }
  showHistory.value = false
}

const handleHistoryClick = (keyword) => {
  searchQuery.value = keyword
  addToHistory(keyword)
  router.push(`/search/${encodeURIComponent(keyword)}`)
  showHistory.value = false
}

const clearHistory = () => {
  searchHistory.value = []
  saveHistory()
}

const handleFocus = () => {
  loadHistory()
  showHistory.value = true
}

const handleBlur = () => {
  setTimeout(() => {
    showHistory.value = false
  }, 300)
}

const updateArrowVisibility = () => {
  if (!navContainerRef.value) return
  const container = navContainerRef.value
  showLeftArrow.value = container.scrollLeft > 10
  showRightArrow.value = container.scrollLeft < container.scrollWidth - container.clientWidth - 10
}

const scrollNav = (direction) => {
  if (!navContainerRef.value) return
  const container = navContainerRef.value
  const scrollAmount = 200
  if (direction === 'left') {
    container.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
  } else {
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' })
  }
}

watch(() => categoryStore.categoryList, () => {
  nextTick(() => {
    updateArrowVisibility()
  })
}, { deep: true })

onMounted(() => {
  loadHistory()
  categoryStore.getCategory()
  
  const checkScroll = () => {
    nextTick(() => {
      updateArrowVisibility()
    })
  }
  
  setTimeout(checkScroll, 100)
  setTimeout(checkScroll, 300)
  setTimeout(checkScroll, 500)
  
  window.addEventListener('resize', updateArrowVisibility)
})
</script>

<template>
  <header class='app-header'>
    <div class="container">
      <h1 class="logo">
        <RouterLink to="/" >cityMall</RouterLink>
      </h1>
      <div class="nav-wrapper">
        <div 
          class="nav-arrow nav-arrow-left" 
          v-show="showLeftArrow"
          @click="scrollNav('left')"
        >
          <i class="iconfont icon-arrow-left"></i>
        </div>
        <div 
          class="app-header-nav-container"
          ref="navContainerRef"
          @scroll="updateArrowVisibility"
        >
          <ul class="app-header-nav">
            <li class="home">
              <RouterLink to="/">首页</RouterLink>
            </li>
            <li class="home" v-for="item in categoryStore.categoryList" :key="item.id">
              <RouterLink active-class="active" :to="`/category/${item.id}`">{{item.name}}</RouterLink>
            </li>
          </ul>
        </div>
        <div 
          class="nav-arrow nav-arrow-right" 
          v-show="showRightArrow"
          @click="scrollNav('right')"
        >
          <i class="iconfont icon-arrow-right"></i>
        </div>
      </div>
      <div class="search">
        <i class="iconfont icon-search"></i>
        <input
          type="text"
          placeholder="搜一搜"
          @keydown.enter="handleSearch"
          @focus="handleFocus"
          @blur="handleBlur"
          v-model="searchQuery"
        >
        <div class="search-history" v-if="showHistory && searchHistory.length > 0">
          <div class="history-header">
            <span class="history-title">搜索历史</span>
            <span class="history-clear" @mousedown.prevent="clearHistory">清空</span>
          </div>
          <ul class="history-list">
            <li 
              v-for="(item, index) in searchHistory" 
              :key="index"
              class="history-item"
              @mousedown.prevent="handleHistoryClick(item)"
            >
              <i class="iconfont icon-clock"></i>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
      <HeardCart v-if="userStore.userInfo.token"/>
    </div>
  </header>
</template>


<style scoped lang='scss'>
.app-header {
  background: #fff;

  .container {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  .logo {
    width: 200px;
    flex-shrink: 0;

    a {
      display: block;
      height: 132px;
      width: 100%;
      text-indent: -9999px;
      background: url('@/assets/images/logo.jpg') no-repeat center 18px / contain;
    }
  }

  .nav-wrapper {
    display: flex;
    align-items: center;
    position: relative;
    flex: 1;
    min-width: 0;
    overflow: hidden;
  }

  .nav-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fff;
    border: 1px solid #e7e7e7;
    border-radius: 50%;
    cursor: pointer;
    z-index: 10;
    transition: all 0.3s;

    &:hover {
      background: $xtxColor;
      border-color: $xtxColor;
      
      i {
        color: #fff;
      }
    }

    i {
      font-size: 12px;
      color: #666;
    }

    &.nav-arrow-left {
      left: 0;
    }

    &.nav-arrow-right {
      right: 0;
    }
  }

  .app-header-nav-container {
    width: 100%;
    overflow-x: auto;
    overflow-y: hidden;
    scroll-behavior: smooth;
    padding: 0 35px;
    min-width: 0;

    &::-webkit-scrollbar {
      display: none;
    }

    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .app-header-nav {
    display: flex;
    padding-left: 10px;
    position: relative;
    z-index: 998;
    min-width: max-content;
    width: max-content;

    li {
      margin-right: 5px;
      text-align: center;
      flex-shrink: 0;
      width: auto;
      padding: 0 8px;

      a {
        font-size: 14px;
        line-height: 32px;
        height: 32px;
        display: inline-block;
        white-space: nowrap;

        &:hover {
          color: $xtxColor;
          border-bottom: 1px solid $xtxColor;
        }
      }

      .active {
        color: $xtxColor;
        border-bottom: 1px solid $xtxColor;
      }
    }
  }

  .search {
    width: 170px;
    height: 32px;
    position: relative;
    border-bottom: 1px solid #e7e7e7;
    line-height: 32px;
    z-index: 999;
    flex-shrink: 0;

    .icon-search {
      font-size: 18px;
      margin-left: 5px;
    }

    input {
      width: 140px;
      padding-left: 5px;
      color: #666;
    }

    .search-history {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: #fff;
      border: 1px solid #e7e7e7;
      border-top: none;
      border-radius: 0 0 4px 4px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      z-index: 1000;

      .history-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 12px;
        border-bottom: 1px solid #f5f5f5;

        .history-title {
          font-size: 12px;
          color: #999;
        }

        .history-clear {
          font-size: 12px;
          color: $xtxColor;
          cursor: pointer;

          &:hover {
            text-decoration: underline;
          }
        }
      }

      .history-list {
        max-height: 200px;
        overflow-y: auto;

        .history-item {
          display: flex;
          align-items: center;
          padding: 8px 12px;
          font-size: 14px;
          color: #666;
          cursor: pointer;

          &:hover {
            background: #f5f5f5;
          }

          i {
            font-size: 14px;
            margin-right: 8px;
            color: #999;
          }
        }
      }
    }
  }

  .cart {
    width: 50px;

    .curr {
      height: 32px;
      line-height: 32px;
      text-align: center;
      position: relative;
      display: block;

      .icon-cart {
        font-size: 22px;
      }

      em {
        font-style: normal;
        position: absolute;
        right: 0;
        top: 0;
        padding: 1px 6px;
        line-height: 1;
        background: $helpColor;
        color: #fff;
        font-size: 12px;
        border-radius: 10px;
        font-family: Arial;
      }
    }
  }
}
</style>
