import { plans } from "@/utils";
import { FaCheck } from "react-icons/fa";

const Plans = () => {
  return (
    <section className="min-h-screen px-6 py-12 my-30 md:my-10 flex flex-col justify-center items-center" id="plans">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-12">
        Confira os nossos pacotes
      </h1>

      <div className="flex flex-col gap-2 md:flex-row md:gap-3.5">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="flex flex-col items-center rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow p-6 bg-white"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {plan.title}
            </h3>
            <p className="text-2xl font-bold text-[#020659] mb-6">
              {plan.price}
            </p>

            <ul className="w-full space-y-3 flex flex-col items-center md:items-start">
              {plan.content.map((planContent) => (
                <li
                  key={planContent.id}
                  className="flex items-center gap-3 text-gray-700"
                >
                  <FaCheck className="text-[#020659] " />
                  {planContent.contentDescription}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Plans;
