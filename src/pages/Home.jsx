import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <>
      <Hero />
      <Categories />

      <div className="max-w-7xl mx-auto py-10 px-6">

        <h2 className="text-3xl font-bold mb-6">
          🔥 Шинэ зарууд
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />

        </div>

      </div>
    </>
  );
}

export default Home;