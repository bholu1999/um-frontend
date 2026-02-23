/* eslint-disable no-unused-vars */
import { createContext, useState, useEffect } from "react";
import Axios from "../middleware/Axios";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userdata, setuserdata] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ipAddress, setIpAddress] = useState(null);
  const [activity_log_id, setActivity_log_id] = useState(null);

  useEffect(() => {
    const access_token = localStorage.getItem("token");
    if (access_token) {
      Axios.defaults.headers.common["Authorization"] = `Bearer ${access_token}`;
      fetchUserData(access_token);
    } else {
      setLoading(false);
    }

    axios
      .get("https://api.ipify.org?format=json")
      .then((response) => {
        setIpAddress(response.data.ip);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching IP:", error);
        setLoading(false);
      });
  }, []);

  const fetchUserData = async (access_token) => {
    try {
      const response = await Axios.get("/users/me/");
      setUser(response.data.user);
      if (response.data.user) {
        const res = await Axios.get(`/users/user/${response.data.user}/`);
        setuserdata(res.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials, navigate) => {
    try {
      const response = await Axios.post("/users/login/", credentials);
      const { access_token } = response.data;
      localStorage.setItem("token", access_token);
      Axios.defaults.headers.common["Authorization"] = `Bearer ${access_token}`;
      await fetchUserData(access_token);
      if (response) {
        const activity_data = {
          user_id: userdata[0].user_id,
          ip_address: ipAddress,
        };
        const activity_log_response = await Axios.post(
          "/users/add_user_activity_log/",
          activity_data
        );
        setActivity_log_id(activity_log_response.data.data.id);
      }
      navigate("/");
      return response;
    } catch (err) {
      return err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    delete Axios.defaults.headers.common["Authorization"], setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, userdata, login, logout, loading, activity_log_id }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
