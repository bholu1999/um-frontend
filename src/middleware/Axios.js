import axios from "axios";

const Axios = axios.create({
  // baseURL: "https://dev-gis.haketech.com",
  baseURL: "http://127.0.0.1:8000",
});

export default Axios;
