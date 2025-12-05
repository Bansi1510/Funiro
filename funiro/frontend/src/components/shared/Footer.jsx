import { FiPhone, FiGlobe, FiFacebook, FiSend } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="w-full py-10 px-6 bg-transparent">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-gray-700">
        <div>
          <h2 className="text-xl font-bold mb-3">Funiro</h2>
          <p className="text-sm">Worldwide funiture store since </p>
          <p className="text-sm">2020,We sell over 1000+ branded</p>
          <p className="text-sm">products on our website</p>
          <p className="text-sm mt-2 flex items-center gap-1">
            <IoLocationOutline /> Sawojajar Malang , indonesia
          </p>
          <p className="text-sm mt-2 flex items-center gap-1">
            <FiPhone /> +6289 456 2455
          </p>
          <p className="text-sm flex items-center gap-1">
            <FiGlobe /> www.funiro.com
          </p>
        </div>

        <div>
          <h3 className="font-bold mb-3">Menu</h3>
          <ul className="space-y-1 text-sm">
            <li>Products</li>
            <li>Rooms</li>
            <li>Inspiration</li>
            <li>About As</li>
            <li>Terms & Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-3">Account</h3>
          <ul className="space-y-1 text-sm">
            <li>My Account</li>
            <li>Checkout</li>
            <li>My Cart</li>
            <li>My catalog</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-3">Stay Connected</h3>
          <ul className="space-y-1 text-sm">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-3">Stay Updated</h3>

          <div className="flex items-center">
            <input
              type="text"
              placeholder="Your Email"
              className="border px-3 py-2 w-full text-sm focus:outline-none"
            />

            <button className="ml-2 bg-orange-500 p-3 text-white">
              <FiSend />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
