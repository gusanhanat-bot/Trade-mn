import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="bg-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <Link to="/" className="text-3xl font-bold">
          Trade<span className="text-green-500">.mn</span>
        </Link>

        <nav className="flex items-center gap-6">

          <Link
            to="/"
            className="hover:text-green-400 transition"
          >
            Нүүр
          </Link>

          <Link
            to="/my-products"
            className="hover:text-green-400 transition"
          >
            Миний зар
          </Link>

          <Link
            to="/profile"
            className="hover:text-green-400 transition"
          >
            Профайл
          </Link>

          <Link
            to="/add-product"
            className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg transition"
          >
            + Зар нэмэх
          </Link>

        </nav>

      </div>
    </header>
  );
}

export default Navbar;