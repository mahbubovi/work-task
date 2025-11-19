import axios from 'axios'
const axiosInstance = axios.create({
    baseurl: 'https://api.escuelajs.co/api/v1/products'
})
export  { axiosInstance }