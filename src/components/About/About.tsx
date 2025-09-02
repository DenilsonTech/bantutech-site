import Image from "next/image";
import childrenWithRobots from "../../../public/assets/images/children-with-robots.jpg";

const About = () => {
  return (
    <section className="min-h-screen mx-auto mt-16 flex flex-col items-center sm:flex-row sm:mt-0.5 sm:gap-4 sm:justify-between" id="about-us">
      <div>
        <Image
          src={childrenWithRobots}
          width={300}
          height={300}
          alt="Children playing with robots image"
          className="rounded-2xl sm:w-350 sm:m-2"
        />
      </div>
      <div className="mx-auto m-2.5 p-2.5">
        <p>
          <span className="font-semibold">#</span>SobreO
          <span className="text-[#020659] font-semibold">Projecto</span>
        </p>
        <h1 className="text-[36px]">
          O <span className="text-[#020659] font-semibold">Futuro</span> é{" "}
          <span className="text-[#020659] font-semibold">Agora</span>
        </h1>
        <p className="p-2 md:text-[20px]">
          A BantuTech oferece uma solução educativa inovadora, integrando
          ciência, tecnologia e prática para preparar os alunos para os desafios
          do futuro{" "}
          <span className="inline-block w-[10px] h-[10px]  rounded-full bg-[#020659]" />
        </p>
        <button
          type="button"
          className="mx-auto ml-8 px-6 py-2 border border-[#020659] rounded-2xl text-[#020659] font-medium 
             transition-all duration-300 ease-in-out 
             hover:bg-[#020659] hover:text-white hover:shadow-lg hover:scale-105
             active:scale-95 cursor-pointer md:mt-5"
        >
          Confira os nossos cursos
        </button>
      </div>
    </section>
  );
};

export default About;
