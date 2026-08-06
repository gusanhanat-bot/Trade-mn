function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">

      <img
        src={product.image}
        alt={product.title}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">

        <h2 className="text-xl font-bold">
          {product.title}
        </h2>

        <p className="text-gray-500 mt-2">
          👤 {product.owner}
        </p>

        <p className="mt-2">
          🔄 {product.tradeWith}
        </p>

        <p className="text-gray-600 mt-2">
          {product.description}
        </p>

        <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg rounded">
          Солилцох
        </button>

      </div>

    </div>
  );
}

export default ProductCard;