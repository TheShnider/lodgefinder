import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginHeader from "./LoginHeader";
import DetailsHeader from "./DetailsHeader";

export default function HeaderWrapper() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const checkLogin = () => !!localStorage.getItem("token");

  useEffect(() => {
    setIsLoggedIn(checkLogin());
  }, []);

  // Listen for login events in the same tab
  useEffect(() => {
    const handleLoginChange = () => setIsLoggedIn(checkLogin());
    window.addEventListener("login", handleLoginChange);
    return () => window.removeEventListener("login", handleLoginChange);
  }, []);

  // Listen for login events across tabs
  useEffect(() => {
    const onStorageChange = (e) => {
      if (e.key === "token") setIsLoggedIn(checkLogin());
    };
    window.addEventListener("storage", onStorageChange);
    return () => window.removeEventListener("storage", onStorageChange);
  }, []);

  return isLoggedIn ? <LoginHeader /> : <DetailsHeader />;
}