const Form = () => {
  return (
    <section className="flex flex-col items-center justify-between bg-gray-100 w-[95%] mx-auto rounded-2xl p-2  border border-gray-200 shadow-sm">
      <div className="p-2">
        <h1 className=" font-semibold text-3xl">
          Prepare a sua Escola para o Futuro
        </h1>
        <p className=" p-2">
          Transforme o aprendizado dos seus alunos com as ferramentas mais
          inovadoras do mercado
        </p>
      </div>
      <div className="p-2">
        <form className="gap-2">
          <div className="flex flex-col gap-0.5">
            <label htmlFor="name">Nome:</label>
            <input type="text" id="name" name="name" className="bg-white p-2 rounded-2xl" />
          </div>
          <div className="flex flex-col gap-0.5">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              className="bg-white p-2 rounded-2xl"
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <label htmlFor="message">Mensagem:</label>
            <textarea id="message" name="message" rows={5} className="bg-white p-2 rounded-2xl" />
          </div>
          <div className="m-3">
            <button type="button" className="text-center text-white p-2 w-full bg-[#020659] rounded-2xl">
              Enviar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Form;
