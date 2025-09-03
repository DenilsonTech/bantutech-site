import Image from "next/image";
import childrenWithRobots from "../../../public/assets/images/children-with-robots.jpg";

const About = () => {
  return (
    <section
      className="min-h-screen my-30 md:my-10 flex flex-col gap-5 md:gap-10 px-6 md:flex-row md:items-center md:justify-center "
      id="about-us"
    >
      <div>
        <Image
          src={childrenWithRobots}
          width={300}
          height={300}
          alt="Children playing with robots image"
          className="rounded-2xl w-full bg-center bg-cover md:w-[450px]"
        />
      </div>
      <div className="flex flex-col gap-5 items-center md:items-start text-center md:text-left md:w-[50%]">
        <p>
          <span className="font-semibold">#</span>SobreO
          <span className="text-[#020659] font-semibold">Projecto</span>
        </p>
        <h1 className="text-[36px]">
          O <span className="text-[#020659] font-semibold">Futuro</span> é{" "}
          <span className="text-[#020659] font-semibold">Agora</span>
        </h1>
        <p className="max-w-[95%] md:text-[20px]">
          A BantuTech oferece uma solução educativa inovadora, integrando
          ciência, tecnologia e prática para preparar os alunos para os desafios
          do futuro{" "}
          <span className="inline-block w-[10px] h-[10px]  rounded-full bg-[#020659]" />
        </p>
        <button
          type="button"
          className="px-6 py-2 border border-[#020659] rounded-2xl text-[#020659] font-medium 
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
