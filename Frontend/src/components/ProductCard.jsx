import axios from "axios";

export default function ProductCard({ product }) {
  const handleCheckout = async () => {
    try {
        console.log("clicked")
      const { data } = await axios.post("http://localhost:5000/create-checkout-session", {
        product,
      });
      window.location.href = data.url; // Redirect to Stripe checkout
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-80 transition hover:scale-105">
      <img
        src={product.image}
        alt={product.name}
        className="w-64 h-64 object-cover rounded-xl mx-auto"
      />
      <h2 className="text-xl font-semibold mt-4 text-center">{product.name}</h2>
      <p className="text-gray-600 text-center">Rs.{product.price}</p>
      <button
        onClick={handleCheckout}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
      >
        Buy Now
      </button>
    </div>
  );
}
