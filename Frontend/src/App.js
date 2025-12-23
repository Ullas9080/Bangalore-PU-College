import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import AOS from "aos";
import "aos/dist/aos.css";


AOS.init({
  duration: 800,
  easing: "ease-in-out",
  once: true,
});

export default function App() {
  

  return (
    <>
      <Navbar />
      <Home />
    </>
  );
}
