import About from "@/components/About/About";
import Benefits from "@/components/Benefits/Benefits";
import Courses from "@/components/Courses/Courses";
import Header from "@/components/Header/Header";
import Plans from "@/components/Plans/Plans";

const Home = () => {
  return (
    <>
      <Header />
      <About />
      <Courses />
      <Plans />
      <Benefits />
    </>
  );
};

export default Home;
