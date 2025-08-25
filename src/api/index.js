import axios from '../utils/request';
import path from './path';
const api ={
    getMassage(){
        return axios.get(path.baseUrl+path.repo)
    },
    postMassage(params={}){
        const {
         headers= {
            'authorization':' Basic NjRhOTRiZjU4YWQyNDkxMmE3NjI3OTZlZTI5YzA0ZTI6MjMwNmVlYTNhMTIzNDQ3Zjg'},
        data=
             {"offset":284,
             "assignmentId":"77d3a4c8-e460-415d-8f7d-2ee08d6daa4c",
             "accessKey":"5e937595843111eeb7bbfa163ee8c8c9",
             "timestamp":1755758836264,
             "version":"202305",
             "nonce":"",
             "sign":"cd87c951e3a4410c4bc771dda951465b",
             "username":"liry13",
             "password":"lry42169..",
             "sourceType":""}}=params;
                      
    
        return axios.post(path.postUrl+path.login,
            data,
            {headers}
        );
 }
};
export default api;
