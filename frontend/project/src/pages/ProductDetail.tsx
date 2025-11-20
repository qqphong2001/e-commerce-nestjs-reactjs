import { useState, useEffect, useContext } from "react";
import {
  ChevronLeft,
  ShoppingCart,
  Star,
  Clock,
  Eye,
  GitCompare,
} from "lucide-react";
import { productService } from "../services/productService";
import { cartService } from "../services/cartService";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-toastify";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  original_price?: number;
  discount_percentage?: number;
  imageUrl: string;
  available_sizes: string[];
  rating: number;
  review_count: number;
};

type ProductDetailProps = {
  productId: string;
  onBack: () => void;
  onCheckoutClick: () => void;
};

export default function ProductDetail({
  productId,
  onBack,
  onCheckoutClick,
}: ProductDetailProps) {
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [currentImage, setCurrentImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const { user } = useContext(AuthContext);
  useEffect(() => {
    loadProduct();
  }, [productId]);
  useEffect(() => {
    loadCartCount();
  }, []);
  const loadCartCount = async () => {
    try {
      const data = await cartService.getCartItems(user?.id || "");
      setCartCount(data.length);
    } catch (err) {
      toast.error("Failed to add to cart");
      console.error(err);
    }
  };
  const loadProduct = async () => {
    setLoading(true);
    try {
      const data = await productService.getProductById(productId);
      if (data) {
        setProduct(data as unknown as Product);
      } else {
        console.error("Product not found");
      }
    } catch (err) {
      console.error("Failed to load product", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;
    setAddingToCart(true);
    try {
      var result = await onAddToCart(product.id);
      const data = await cartService.getCartItems(user?.id || "");
      setCartCount(data.length);
      toast.success("Added to cart successfully!");

    } catch (err) {
      console.error(err);
      toast.error("Failed to add to cart");
    } finally {
      setAddingToCart(false);
    }
  };

  const onAddToCart = async (productId: string) => {
    try {
      await cartService.addToCart(productId);
    } catch (err) {
      console.error(err);
    }
  };
  const handleBuyNow = async () => {
    if (!product || !selectedSize) return;
    setAddingToCart(true);
    await onAddToCart(product.id);
    setAddingToCart(false);
  };

  if (loading || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  const discountedPrice =
    product.discount_percentage && product.discount_percentage > 0
      ? product.price
      : product.price;

  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="sticky top-0 bg-white z-10 flex items-center justify-between px-4 py-4 border-b">
        <button onClick={onBack} className="p-2">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button className="p-2" onClick={onCheckoutClick}>
          <ShoppingCart className="w-6 h-6" />
          {cartCount > 0 && (
            <span
              className="absolute bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full"
              style={{ right: "0.75rem", top: "0.75rem" }}
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>
      <div className="relative">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-80 object-cover"
        />
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {[0].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImage(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentImage ? "bg-pink-500 w-6" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="px-4 py-4">
        {/* Size selector */}
        <div className="mb-4">
          <div className="flex gap-2 flex-wrap"></div>
        </div>

        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        <p className="text-gray-600 text-sm mb-3">
          {product.description.split(".")[0]}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">
            {(product.review_count ?? 0).toLocaleString()}
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 mb-6">
          {product.original_price && (
            <span className="text-2xl text-gray-400 line-through">
              ₹{(product.original_price ?? 0).toLocaleString()}
            </span>
          )}
          <span className="text-2xl font-bold">
            ₹{(discountedPrice ?? 0).toLocaleString()}
          </span>
          {product.discount_percentage && (
            <span className="text-pink-500 font-semibold">
              {product.discount_percentage}% Off
            </span>
          )}
        </div>

        <p className="text-sm text-gray-600 mb-6">{product.description}</p>

        {/* Actions */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={handleAddToCart}
            // disabled={!selectedSize || addingToCart}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50"
          >
            <ShoppingCart className="w-5 h-5" />
            Add to Cart
          </button>
          <button
            onClick={handleBuyNow}
            // disabled={!selectedSize || addingToCart}
            className="flex-1 bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors disabled:opacity-50"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
