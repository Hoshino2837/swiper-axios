<template>
    <title>跨域解决方案</title>
    <h2>跨域解决方案</h2>
</template>
<script>
    alert("加载成功");
    // window.location.href="https://www.baidu.com"
    import axios from 'axios';
    export default{
        name:"cors",
        mounted(){
            axios.get("/s?wd=mcn%E6%98%AF%E4%BB%80%E4%B9%88%E6%84%8F%E6%80%9D&rsv_spt=1&rsv_iqid=0xefe2a7f10001d8a3&issp=1&f=3&rsv_bp=1&rsv_idx=2&ie=utf-8&tn=baiduhome_pg&rsv_enter=1&rsv_dl=ih_0&rsv_sug3=2&rsv_sug1=2&rsv_sug7=001&rsv_sug2=1&rsv_btype=i&rsp=0&rsv_sug9=es_2_1&rsv_sug4=2351&rsv_sug=9").then(
                res=>{
                    console.log(res.data);
                }
            );
        }
    }
</script>