import axios from "axios";

const https = axios.create({
  baseURL: "https://www.backend.sindbad.om/public/api/",
  headers: {
    "X-Requested-With": "XMLHttpRequest",
    "Accept": "application/json",
    // متحطش Content-Type عام هنا لو بتبعت ملفات
  },
  withCredentials: true,
});

export default https;
