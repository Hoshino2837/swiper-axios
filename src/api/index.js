import axios from '../utils/requset';
import path from './path';
const api ={
    getId(){
        return axios.get(path.basuUrl+path.Id)
    }
};
export default api;
