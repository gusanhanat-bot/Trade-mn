function Hero() {
  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-bold">
          Бараагаа
          <span className="text-green-500"> сольё.</span>
        </h1>

        <p className="mt-4 text-gray-300 text-lg">
          Монголын бараа солилцооны платформ
        </p>

        <div className="mt-10 flex gap-4">

          <input
            type="text"
            placeholder="Юу хайж байна?"
            className="flex-1 rounded-lg p-4 text-black"
          />

          <button className="bg-green-600 hover:bg-green-700 px-8 rounded-lg">
            Хайх
          </button>

        </div>

      </div>
    </section>
  );
}

export default Hero;