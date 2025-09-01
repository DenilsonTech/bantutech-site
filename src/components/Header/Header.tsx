import { FaArrowAltCircleDown } from "react-icons/fa";

const Header = () => {
  return (
    <section className="relative bg-[url('/assets/images/hero-image.jpg')] min-h-screen mb-4 bg-cover bg-center mx-auto w-[100%] flex flex-col items-center justify-center">
      <div className="absolute inset-0 bg-linear-100 from-black to-transparent" />
      <div className="relative mx-auto  p-2 flex flex-col items-center justify-center">
        <h1 className="text-[36px] font-light text-white m-2 z-10">
          Cursos de Tecnologias Emergentes para Escolas
        </h1>
        <p className="text-white m-2 z-10">
          O futuro é agora! Soluções educativas inovadoras para o ensino
          primário e secundário em Moçambique, focadas em ciência e tecnologia.
        </p>
        <button
          type="button"
          className="flex items-center gap-2 bg-[#ffab00] hover:bg-[#ffba2f] duration-500 cursor-pointer animate-bounce p-2 mt-4 rounded-2xl text-white"
        >
          Quero Saber Mais <FaArrowAltCircleDown />
        </button>
      </div>
    </section>
  );
};

export default Header;
