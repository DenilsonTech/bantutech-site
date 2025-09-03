"use client";

import { slides } from "@/utils";
import { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const Benefits = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.url;
    });
  }, []);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === slides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const currentSlide = slides[currentIndex];

  return (
    <section className="min-h-screen my-30 md:my-10 flex flex-col px-6 justify-center gap-5 md:flex-col lg:flex-row" id="benefits">
      <div className="lg:m-4 lg:mx-auto lg:max-w-[40%]">
        <p className="p-2">
          <span className="text-[#020659] font-semibold">#</span>BantuTech
          <span className="text-[#020659] font-semibold">Benefícios</span>
        </p>
        <h1 className="text-4xl p-2 font-light">Por Quê BantuTech?</h1>
        <p className="p-2 lg:text-[20px] ">
          Porque aprender tecnologia deve ser divertido! Aqui, os alunos colocam
          a mão na massa desde o primeiro dia, explorando programação,
          inteligência artificial, robótica e outras tecnologias emergentes{" "}
          <span className="inline-block w-[10px] h-[10px] rounded-full bg-[#020659]" />
        </p>

        <button
          type="button"
          className="hidden lg:block p-3 m-2 bg-[#020659] text-white hover:scale-95 duration-150  rounded-2xl cursor-pointer"
        >
          Entre em contacto connosco!!
        </button>
      </div>

      <div className="relative overflow-hidden h-[75vh] md:w-full rounded-2xl">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute top-0 left-0 w-full h-full bg-center bg-cover transition-opacity duration-700  ${
              currentIndex === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${slide.url})` }}
          ></div>
        ))}

        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-l from-black/70 to-transparent" />

        <div className="relative z-10 flex flex-col justify-center md:items-end w-full h-full gap-4 px-8 md:px-20">
          <div>
            <h1 className="text-white text-center md:text-left text-[26px] sm:text-[46px] font-normal">
              {currentSlide.title}
            </h1>
            <div className="flex items-center gap-5 justify-center md:flex md:justify-between mt-6">
              <div className="flex gap-2">
                {slides.map((_, index) => (
                  <div
                    key={index}
                    className={`cursor-pointer transition-all duration-300 w-2 h-2 rounded-full bg-white/50 ${
                      currentIndex === index && "w-5 bg-white/100"
                    }`}
                    onClick={() => setCurrentIndex(index)}
                  />
                ))}
              </div>
              <div className="flex flex-row text-center gap-2.5">
                <div className="p-2 bg-white rounded-full cursor-pointer">
                  <FaArrowLeft
                    onClick={prevSlide}
                    className="text-black/70 cursor-pointer"
                    size={20}
                  />
                </div>
                <div className="p-2 bg-white rounded-full cursor-pointer">
                  <FaArrowRight
                    onClick={nextSlide}
                    className="text-black/70 cursor-pointer"
                    size={20}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
