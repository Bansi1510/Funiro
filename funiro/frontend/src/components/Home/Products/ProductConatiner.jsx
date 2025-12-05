import ProductCard from "./ProductCard";

const ProductContainer = () => {
  const products = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1581428982868-e410dd047a90?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Wooden Chair",
      desc: "Premium quality wooden chair",
      price: 1499,
      oldPrice: 1999,
      badge: "New",
    },
    {
      id: 2,
      img: "https://plus.unsplash.com/premium_photo-1704686580555-6f31384f756a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Modern Sofa",
      desc: "Comfortable 3-seater sofa",
      price: 12999,
      badge: "New",
    },
    {
      id: 3,
      img: "https://plus.unsplash.com/premium_photo-1676968002788-367587f6efe7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Study Table",
      desc: "Solid wooden study table",
      price: 4999,
      oldPrice: 5999,
      badge: "20%",
    },
    {
      id: 4,
      img: "https://plus.unsplash.com/premium_photo-1704686580555-6f31384f756a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Wall Shelf",
      desc: "Minimal floating shelf",
      price: 899,
    },
    {
      id: 5,
      img: "https://plus.unsplash.com/premium_photo-1676968002788-367587f6efe7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Office Chair",
      desc: "Ergonomic adjustable chair",
      price: 3499,
      oldPrice: 4599,
      badge: "30%",
    },
    {
      id: 6,
      img: "https://plus.unsplash.com/premium_photo-1704686580555-6f31384f756a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Queen Bed",
      desc: "Solid Teak Wood Queen Bed",
      price: 17999,
    },
    {
      id: 7,
      img: "https://plus.unsplash.com/premium_photo-1676968002788-367587f6efe7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Dining Set",
      desc: "4-chair dining table set",
      price: 10999,
      oldPrice: 12999,
      badge: "15%",
    },
    {
      id: 8,
      img: "https://plus.unsplash.com/premium_photo-1676968003093-9ad884a589ad?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      name: "Side Table",
      desc: "Compact side table",
      price: 1299,
    },
  ];

  return (
    <div className="my-10 px-6">
      <h2 className="text-center text-3xl font-bold mb-8">Our Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>

      <div className="flex justify-center pt-15">
        <button className="text-orange-400 text-3xl font-bold px-6 py-3 border border-orange-400 rounded">
          Show More
        </button>
      </div>
    </div>
  );
};

export default ProductContainer;
