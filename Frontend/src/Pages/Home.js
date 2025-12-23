import College from "../components/College";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Stream from "../components/Stream";
import Footer from "../components/Footer";
import Introduction from "../components/Introduction";
import Admission from "../components/Admission";
import LoginPopup from "../components/LoginPopup";
import { useEffect, useState } from "react";

const Home = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const isLogin = localStorage.getItem("isLogin");

    if (!isLogin) {
      const timer = setTimeout(() => {
        setOpen(true);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);
  return (
    <>
      <Hero />

     

      <Introduction />
      <Stream />
      <College />
      <Stats />
      <Admission />
      <LoginPopup isOpen={open} onClose={() => setOpen(false)} />

      <Footer />
    </>
  );
};

export default Home;
