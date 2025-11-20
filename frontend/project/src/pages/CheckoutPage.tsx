import { useState, useEffect } from "react";
import { ChevronLeft, MapPin, Edit, Trash2 } from "lucide-react";
import { cartService, CartItem } from "../services/cartService";

type CheckoutPageProps = {
  onBack: () => void;
  userId: string;
};

export default function CheckoutPage({ onBack, userId }: CheckoutPageProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState("216 St Paul's Rd, London N1 2LL, UK");
  const [contact, setContact] = useState("+44-784232");

  useEffect(() => {
    loadCart();
  }, [userId]);

  const loadCart = async () => {
    setLoading(true);
    try {
      const data = await cartService.getCartItems(userId);
      setCartItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
  };

  const handlePlaceOrder = async () => {
    try {
      await cartService.placeOrder(userId, address, contact);
      alert("Order placed successfully!");
      setCartItems([]);
    } catch (err) {
      console.error(err);
      alert("Failed to place order.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 bg-white z-10 flex items-center px-4 py-4 border-b">
        <button onClick={onBack} className="p-2">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold ml-4">Checkout</h1>
      </div>

      <div className="px-4 py-4">
        <div className="bg-white rounded-lg p-4 mb-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-start gap-2">
              <MapPin className="w-5 h-5 text-gray-600 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Delivery Address</h3>
                <p className="text-sm text-gray-600">Address :</p>
                <p className="text-sm">{address}</p>
                <p className="text-sm text-gray-600 mt-1">
                  Contact : {contact}
                </p>
              </div>
            </div>
            <button className="p-2">
              <Edit className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        <div className="mb-4">
          <h2 className="font-semibold text-lg mb-3">Shopping List</h2>
          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {cartItems.map((item) => {
              const discountAmount =
                item.product.discount_percentage &&
                item.product.discount_percentage > 0
                  ? item.product.original_price! - item.product.price
                  : 0;

              const handleRemove = async () => {
                try {
                  await cartService.removeFromCart(item.product.id);
                  const data = await cartService.getCartItems(userId);
                  setCartItems(data);
                } catch (err) {
                  console.error(err);
                  alert("Failed to remove item");
                }
              };

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-lg p-4 flex gap-4 relative"
                >
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1 relative">
                    <h3 className="font-semibold mb-1">{item.product.name}</h3>
                    <div className="flex gap-2 mb-2">
                      <span className="text-xs px-2 py-1 bg-gray-100 rounded">
                        Variations: {item.color || "Black"}
                      </span>
                      <span className="text-xs px-2 py-1 bg-gray-100 rounded">
                        {item.size}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-xs ${
                            i < Math.floor(item.product.rating)
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        >
                          ★
                        </span>
                      ))}
                      <span className="text-xs text-gray-600 ml-1">
                        {item.product.rating}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold">
                        $ {Number(item.product.price).toFixed(2)}
                      </span>
                      {discountAmount > 0 && (
                        <>
                          <span className="text-xs text-pink-500">
                            upto {item.product.discount_percentage}% off
                          </span>
                          <span className="text-xs text-gray-400 line-through">
                            $ {Number(item.product.original_price).toFixed(2)}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      Total Order ({item.quantity}) :{" "}
                      <span className="font-semibold">
                        ${" "}
                        {Number(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    {/* Icon thùng rác */}
                    <button
                      onClick={handleRemove}
                      className="absolute top-2 right-2 text-red-500 p-1 hover:bg-red-100 rounded"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between text-sm mb-3">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold">
              $ {calculateTotal().toFixed(2)}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm mb-3">
            <span className="text-gray-600">Delivery</span>
            <span className="font-semibold">Free</span>
          </div>
          <div className="flex items-center justify-between mb-4 pt-3 border-t">
            <span className="font-semibold">Total</span>
            <span className="text-xl font-bold">
              $ {calculateTotal().toFixed(2)}
            </span>
          </div>
          <button
            onClick={handlePlaceOrder}
            className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition-colors"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
