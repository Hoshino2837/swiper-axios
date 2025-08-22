<template>
  <h2>swiper轮播</h2>
 <div class="hello">
   <Swiper class="swiper" :modules="modules" :pagination="{clickable:true}">
      <SwiperSlide>
        <img src="https://p1.ssl.qhimg.com/t01828acd5574b3212d.jpg">
      </SwiperSlide>
      <SwiperSlide>
        <img src="https://p1.ssl.qhimg.com/t01828acd5574b3212d.jpg">
      </SwiperSlide>
      <SwiperSlide>
        <img src="https://p1.ssl.qhimg.com/t01828acd5574b3212d.jpg">
      </SwiperSlide>
      <SwiperSlide>
        <img src="https://p1.ssl.qhimg.com/t01828acd5574b3212d.jpg">
      </SwiperSlide>
      <!-- <div class="swiper-pagination"></div> -->
   </Swiper>
 </div>
</template>

<script>
import {Swiper,SwiperSlide} from 'swiper/vue';
import { Pagination } from 'swiper/modules';// 注册需要的模块
import 'swiper/css/bundle'; // 导入完整样式（包含所有功能）
export default {
  name: 'HelloWorld',
  setup(){
    return{
      modules:[Pagination]
    };
  },
  components:{
    Swiper,
    SwiperSlide
  }
}
</script>
<style scoped>
.swiper{
  width: 400px;
}
img{
  width:400px;

}
</style>
