import Alert from "./components/Alert";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DynamicVideo from "./components/DynamicVideo";
import AnimatedBox from "./components/AnimatedBox";
import FadeFont from "./components/FadeFont";
import BurningVideo from "./components/BurningVideo";
import Info from "./components/Info";
import useSmoothScroll from "./hooks/useSmoothScroll";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import GradientWrapper from "./components/GradientWrapper";

const App = () => {
  useSmoothScroll();
  return (
    <div className="relative min-h-screen font-sans">
      <div className="fixed inset-0 bg-[#f8f8f2] -z-20"></div>
      <div className="fixed inset-0 -z-10 grid grid-cols-[2%_1fr_1fr_2%] md:grid-cols-[5%_1fr_1fr_5%] lg:grid-cols-[15%_1fr_1fr_15%]">
        <div className="border-r border-gray-300"></div>
        <div className="border-r border-gray-300"></div>
        <div className="border-r border-gray-300"></div>
        <div></div>
      </div>

      <Alert />
      {/* <Header />
      <Hero /> */}
      <GradientWrapper />
      <AnimatedBox />
      <FadeFont />
      <BurningVideo />
      <Info />
      <DynamicVideo />
      <Contacts />
      <Footer />
    </div>
  );
};

export default App;
