import React from "react";
import axios from "axios";

const axiosInterceptor = axios.create({
  baseURL: "https://appy.trycatchtech.com/v3/puneri_paltan/",
});

export default axiosInterceptor;
