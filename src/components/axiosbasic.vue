<template>
    <h2>axios学习</h2>
    <div v-html="`id:${id.id} &emsp; node_id:${id.node_id}`"></div>
</template>
<script>
    // import axios from 'axios';
    import querystring from 'querystring';
    export default{
        data(){
            return{
                id:{}
            }
        },
        mounted(){
            axios.get("https://api.github.com/repos/Hoshino2837/vue-demo").then(ref=>{
                console.log(ref.data);
                this.id=ref.data.owner}
            )
//             axios({
//                 method:"post",
//                 url:"https://karagw.asiainfo.com/api/v1.0.0/auth/pc/login",
//                 headers: {
//                 'authorization': 'Bearer Mokej5npuOJboPf2Ew9JPQcF2gvP8Ld'
// },
//                 data:
//                      {"offset":284,
                    //  "assignmentId":"77d3a4c8-e460-415d-8f7d-2ee08d6daa4c",
                    //  "accessKey":"5e937595843111eeb7bbfa163ee8c8c9","timestamp":1755758836264,
                    //  "version":"202305","nonce":"","sign":"cd87c951e3a4410c4bc771dda951465b",
                    //  "username":"liry13",
                    //  "password":"lry42169..",
                    //  "sourceType":""},
                    //   }
//                 ).then(
//                     ref=>{
//                         console.log(ref.data);
//                     })
                this.$axios.post("https://karagw.asiainfo.com/api/v1.0.0/auth/pc/login",
                     {"offset":284,
                     "assignmentId":"77d3a4c8-e460-415d-8f7d-2ee08d6daa4c",
                     "accessKey":"5e937595843111eeb7bbfa163ee8c8c9","timestamp":1755758836264,
                     "version":"202305","nonce":"","sign":"cd87c951e3a4410c4bc771dda951465b",
                     "username":"liry13",
                     "password":"lry42169..",
                     "sourceType":""},
                      {headers: {'authorization': 'Bearer Mokej5npuOJboPf2Ew9JPQcF2gvP8Ld'}},
            ).then(ref=>{
                console.log(ref.data)
            })
        
        }
    }
</script>
<style scoped>
</style>