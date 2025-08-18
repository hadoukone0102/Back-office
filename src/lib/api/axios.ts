import axios, { AxiosError, AxiosHeaders } from 'axios';
import { GlobalConfig } from '../config';

const loginPath = "/auth"

const apiClient = axios.create({
    //baseURL: GlobalConfig.apiURL,
    baseURL:"/api",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "X-Client-Secret": GlobalConfig.appKey,
      //"X-Based-Role": GlobalConfig.baseRole
    },
});

  apiClient.interceptors.request.use(
    function (config) {
      if (sessionStorage.accessToken) {
        const token = "Bearer " + sessionStorage.accessToken;
        // Use AxiosHeaders to modify headers
        config.headers = (config.headers as AxiosHeaders).set('Authorization', token);
      }
      return config;
    },
    function (error) {
      return Promise.reject(error);
    }
  );
  
  apiClient.interceptors.response.use(
    function (response) {
      return response;
    },
    function (error: AxiosError) {

      if (error.response?.status === 401) {
        //const currentUrl = locationPath(location.pathname)
        //if(!currentUrl.startsWith("auth")){
          if(!location.pathname.includes(loginPath)){
            sessionStorage.clear()
            location.href = "/auth" 
          }
        }
      

      if (error.response?.status === 403) {
        const rawData = error.response?.data;

        // Vérifie si c'est bien structuré comme attendu
        if (rawData && typeof rawData === "object" && "error" in rawData) {
          const apiError = rawData.error as { code?: string; message?: string };
          if (apiError.code === "ERR_REQUIRE_PASSWORD_CHANGE") {
            location.href = "/auth/password";
          }
          else if (apiError.code === "ERR_ACCESS_DENIED") {
            location.href = "/denied";
          }
        } else {
          console.warn("Erreur inattendue (format non reconnu):", rawData);
        }
      }


       if (error.response?.status === 500) {
        // sessionStorage.clear()
        // location.href = "/auth"
      }

      return Promise.reject(error);
    }
  );
  

export default apiClient;