import { useState, useEffect, useContext } from "react";
import {
  Home as HomeIcon,
  Heart,
  ShoppingCart,
  Search,
  Settings,
} from "lucide-react";
import { productService, Product } from "../services/productService";
import { cartService } from "../services/cartService";
import { AuthContext } from "../context/AuthContext";

type ShopPageProps = {
  onProductClick: (productId: string) => void;
  onCheckoutClick: () => void;
};

export default function ShopPage({
  onProductClick,
  onCheckoutClick,
}: ShopPageProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);
  const { user } = useContext(AuthContext);
  useEffect(() => {
    loadProducts();
    loadCartCount();
  }, []);
  const loadCartCount = async () => {
    try {
      const data = await cartService.getCartItems(user?.id || "");
      setCartCount(data.length);
    } catch (err) {
      console.error(err);
    }
  };
  const loadProducts = async () => {
    try {
      const data = await productService.getProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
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
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Discover</h1>
            <p className="text-gray-600 text-sm">Find your perfect style</p>
          </div>
          <button onClick={onCheckoutClick} className="p-2 relative">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button className="px-4 py-2 bg-pink-500 text-white rounded-full whitespace-nowrap font-medium">
            All
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full whitespace-nowrap font-medium">
            Sneakers
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full whitespace-nowrap font-medium">
            Clothing
          </button>
          <button className="px-4 py-2 bg-white text-gray-700 rounded-full whitespace-nowrap font-medium">
            Accessories
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => onProductClick(product.id)}
              className="bg-white rounded-lg overflow-hidden shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            >
              <div className="relative">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                {product.discount_percentage &&
                  product.discount_percentage > 0 && (
                    <div className="absolute top-2 right-2 bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded">
                      {product.discount_percentage}% OFF
                    </div>
                  )}
                <button className="absolute top-2 left-2 p-2 bg-white rounded-full shadow-md">
                  <Heart className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-sm mb-1 line-clamp-1">
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-xs ${
                        i < Math.floor(product.rating)
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                  <span className="text-xs text-gray-600 ml-1">
                    {" "}
                    ({(product.review_count ?? 0).toLocaleString()})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg">
                    ₹{(product.price ?? 0).toLocaleString()}
                  </span>
                  {product.original_price && (
                    <span className="text-xs text-gray-400 line-through">
                      ₹{(product.original_price ?? 0).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="flex justify-around py-3">
          <button className="flex flex-col items-center gap-1 text-pink-500">
            <HomeIcon className="w-6 h-6" />
            <span className="text-xs font-medium">Home</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Heart className="w-6 h-6" />
            <span className="text-xs">Wishlist</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Search className="w-6 h-6" />
            <span className="text-xs">Search</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-400">
            <Settings className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
