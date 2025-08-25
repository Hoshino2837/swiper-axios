import axios from "axios";
// import { error } from "console";
import querystring from 'querystring';
const timeout = axios.create({
    timeout:3000
})
const errorHandle = (status,info)=>{
    switch(status){
        case 400:
            console.log("语义有误");
            break;
        case 401:
            console.log("服务器认证失败");
            break;
        case 403:
            console.log("服务器拒绝访问");
            break;
        case 404:
            console.log("地址错误");
            break;
        case 500:
            console.log("服务器遇到意外");
            break;
        case 502:
            console.log("服务器无响应");
            break;
        default:
            console.log(info);
            break;
    }
}
export default timeout;
//拦截器
//befor request
timeout.interceptors.request.use(
    (config)=>{
        alert("请求成功");
        // window.location.href="https://www.baidu.com";
        return config;//包含网络请求的所有信息
    },
    (error)=>{
        alert("请求失败");
        document.writeln("T_T");
        return Promise.reject(error);
    },
)
//befor get data
    timeout.interceptors.response.use(
    response=>{
       return response.status===200? Promise.resolve(response):Promise.reject(response);
    },
    error=>{
        const { response } = error;
        //错误处理乃重中之重
        errorHandle(response.status,response.info);

    }
)