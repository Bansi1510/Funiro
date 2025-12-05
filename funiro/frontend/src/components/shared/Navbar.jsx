import { useState } from "react";
import { ChevronDown, Search, Heart, ShoppingCart, User } from "lucide-react";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-transparent px-6 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-8">
        <h1 className="text-2xl font-bold tracking-wide">Funiro</h1>

        <div className="relative">
          <button
            className="flex items-center space-x-1 hover:opacity-80"
            onClick={() => toggleMenu("products")}
          >
            <span>Products</span>
            <ChevronDown size={16} />
          </button>
          {openMenu === "products" && (
            <div className="absolute mt-2 bg-white shadow-lg rounded-xl py-2 w-40 text-gray-700">
              <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Tables
              </p>
              <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Chairs
              </p>
              <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Sofas
              </p>
              <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Beds</p>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            className="flex items-center space-x-1 hover:opacity-80"
            onClick={() => toggleMenu("rooms")}
          >
            <span>Rooms</span>
            <ChevronDown size={16} />
          </button>
          {openMenu === "rooms" && (
            <div className="absolute mt-2 bg-white shadow-lg rounded-xl py-2 w-40 text-gray-700">
              <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Living Room
              </p>
              <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Bedroom
              </p>
              <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                Dining Room
              </p>
            </div>
          )}
        </div>

        <button className="hover:opacity-80">Inspiration</button>
      </div>

      <div className="flex items-center border border-gray-300 px-4 py-2 w-[420px] bg-transparent">
        <Search size={18} className="mr-3" />
        <input
          type="text"
          placeholder="Search for minimallist chair"
          className="bg-transparent outline-none w-full"
        />
      </div>

      <div className="flex items-center space-x-6">
        <Heart className="cursor-pointer" />
        <ShoppingCart className="cursor-pointer" />
        <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow cursor-pointer">
          <User size={20} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
