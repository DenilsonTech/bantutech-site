import { courses } from "@/utils";
import Image from "next/image";

const Courses = () => {
  return (
    <section className="min-h-screen bg-[#020659ec] py-16 p-5 " id="courses">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white">Nossos Cursos</h2>
        <p className="text-white mt-2 md:text-[20px]">
          Aprenda de forma prática as tecnologias que estão a transformar o
          mundo.
        </p>
      </div>

      <div className="grid grid-cols-1  md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {courses.map((course, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-md p-6 text-center transition transform hover:scale-105 hover:shadow-xl"
          >
            <div className="flex justify-center mb-4">
              <Image
                src={course.icon}
                alt={course.title}
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-800">
              {course.title}
            </h3>
            <p className="text-gray-600 mt-2">{course.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Courses;
