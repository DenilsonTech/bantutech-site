import About from "@/components/About/About";
import Benefits from "@/components/Benefits/Benefits";
import Courses from "@/components/Courses/Courses";
import Form from "@/components/Form/Form";
import Header from "@/components/Header/Header";
import NavBar from "@/components/NavBar/NavBar";
import Plans from "@/components/Plans/Plans";

const Home = () => {
  return (
    <>
      <NavBar />
      <Header />
      <About />
      <Courses />
      <Plans />
      <Benefits />
      <Form />
    </>
  );
};

export default Home;
