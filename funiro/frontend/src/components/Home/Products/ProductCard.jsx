import { CiHeart, CiShare2 } from "react-icons/ci";

const ProductCard = ({ img, name, desc, price, oldPrice, badge }) => {
  return (
    <div className="border shadow-sm hover:shadow-md transition relative group">
      <div
        className="
          absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100
          flex flex-col justify-center items-center gap-3
          transition z-10
        "
      >
        <button className="bg-white text-orange-00 px-4 py-2 text-sm font-bold shadow">
          Add to Cart
        </button>

        <div className="flex items-center gap-4 text-white text-lg">
          <button className="text-sm mt-2 flex items-center gap-1">
            <CiShare2 size={20} /> Share
          </button>
          <button className="text-sm mt-2 flex items-center gap-1">
            <CiHeart size={20} /> Like
          </button>
        </div>
      </div>

      {badge && (
        <span
          className={`absolute top-2 right-2 text-white text-xs px-2 py-1 rounded-full z-20 ${
            badge.includes("%") ? "bg-red-500" : "bg-green-600"
          }`}
        >
          {badge}
        </span>
      )}

      <img src={img} alt={name} className="w-full h-65 object-cover" />

      <div className="backdrop-blur-sm bg-white/60 p-4">
        <h3 className="text-base font-semibold">{name}</h3>
        <p className="text-sm text-gray-600 truncate">{desc}</p>

        <div className="mt-2 flex items-center gap-2">
          <span className="text-lg font-bold text-gray-800">Rp {price}</span>

          {oldPrice && (
            <span className="text-sm line-through text-gray-400">
              Rp {oldPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
