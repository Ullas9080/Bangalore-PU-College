import College from "../components/College";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Stream from "../components/Stream";
import Footer from "../components/Footer";
import Introduction from "../components/Introduction";
import Admission from "../components/Admission";

const Home = () => {
  return (
    <div>
      <Hero />
  
      <Stream />
          <Introduction />
       <College />
      <Stats />
     <Admission/>

      <Footer />
    </div>
  );
};

export default Home;
