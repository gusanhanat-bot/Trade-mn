import {
  Smartphone,
  Laptop,
  Car,
  Bike,
  Sofa,
  Shirt,
  Gamepad2,
  House,
  Watch,
  Package,
  Tv,
  Camera
} from "lucide-react";

const categories = [
  { name: "Гар утас", icon: Smartphone },
  { name: "Компьютер", icon: Laptop },
  { name: "Машин", icon: Car },
  { name: "Мотоцикл", icon: Bike },
  { name: "Тавилга", icon: Sofa },
  { name: "Хувцас", icon: Shirt },
  { name: "Тоглоом", icon: Gamepad2 },
  { name: "Үл хөдлөх", icon: House },
  { name: "Цаг", icon: Watch },
  { name: "Цахилгаан бараа", icon: Tv },
  { name: "Камер", icon: Camera },
  { name: "Бусад", icon: Package }
];

function Categories() {
  return (
    <section className="max-w-7xl mx-auto py-10 px-6">

      <h2 className="text-3xl font-bold mb-8">
        Ангиллууд
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-5">

        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.name}
              className="bg-white rounded-xl shadow hover:shadow-xl transition p-6 cursor-pointer border hover:border-green-500"
            >
              <Icon size={42} className="mx-auto text-green-600" />

              <p className="text-center mt-4 font-semibold">
                {category.name}
              </p>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Categories;