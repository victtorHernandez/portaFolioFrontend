//Centraliza axios  e inyecta automaticamente el x-token desde localStorage 
//en cada peticion.


import axios from 'axios';
import {getEnvVariables} from '../helpers/getEnvVariables';

const {VITE_API_URL} = getEnvVariables();

export const portfolioApi = axios.create({
    baseURL: VITE_API_URL,
});


portfolioApi.interceptors.request.use((config) =>{
    const token = localStorage.getItem('token');
    if(token){
        config.headers.set('x-token', token);
    }
    return config;
})