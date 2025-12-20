import Navbar from "./components/Navbar";
import Home from "./Pages/Home";

import AOS from "aos";
import "aos/dist/aos.css";
import LoginPopup from "./components/LoginPopup";
import {useEffect,useState } from "react";

AOS.init({
  duration: 800,
  easing: "ease-in-out",
  once: true,
});

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <Home />
      <LoginPopup open={open} onClose={() => setOpen(false)} />
    </>
  );
}
