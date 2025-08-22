<template>

</template>
<script>
import api from '../api/index'
    export default{
        name:"axiosPluss",
        munted(){
            api.getId().then(res=>{
                console.log(res.data);
            })
        }
    }
</script>