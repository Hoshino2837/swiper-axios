<template>

</template>
<script>
import api from '../api/index.js'
    export default{
        name:"axiosPluss",
      async mounted(){
            console.log("get")
           await api.getMassage(
            ).then(
                res=>{console.log(res.data)
                    console.log(res.status)
                },
               
            ),
            console.log("post")
            api.postMassage(
            ).then(
                res=>{console.log(res.data)
                    console.log(res.status)
                },
               
            )
        }
         };
</script>