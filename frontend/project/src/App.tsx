import { useState, useContext } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import LoginPage from "./pages/Login";
import ShopPage from "./pages/ShopPage";
import CheckoutPage from "./pages/CheckoutPage";
import SignUp from "./pages/SignUp";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProductDetail from "./pages/ProductDetail";
type Page = "login" | "Home" | "Checkout" | "SignUp" | "ProductDetail";

const AppContent = () => {
  const [currentPage, setCurrentPage] = useState<Page>("login");
  const { user } = useContext(AuthContext);
  const [selectedProductId, setSelectedProductId] = useState<string>("");
  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return (
          <LoginPage
            onLoginSuccess={() => setCurrentPage("Home")}
            onSwitchToSignUp={() => setCurrentPage("SignUp")}
          />
        );
      case "Home":
        return (
          <ShopPage
            onCheckoutClick={() => setCurrentPage("Checkout")}
            onProductClick={(productId) => {
              setSelectedProductId(productId);
              setCurrentPage("ProductDetail");
            }}
          />
        );
      case "Checkout":
        return (
          <CheckoutPage
            onBack={() => setCurrentPage("Home")}
            userId={user?.id || ""}
          />
        );
      case "SignUp":
        return (
          <SignUp
            onSwitchToLogin={() => setCurrentPage("login")}
            onSignUpSuccess={() => setCurrentPage("Home")}
          />
        );
      case "ProductDetail":
        return (
          <ProductDetail
            productId={selectedProductId}
            onBack={() => setCurrentPage("Home")}
            onCheckoutClick={() => setCurrentPage("Checkout")}
          />
        );
      default:
        return null;
    }
  };

  return renderPage();
};

function App() {
  return (
    <>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
      <ToastContainer 
        position="bottom-right"
        autoClose={2000} 
        hideProgressBar={false} 
        newestOnTop={false} 
        closeOnClick 
        pauseOnHover 
        draggable 
        theme="colored"
      />
    </>
  );
}

export default App;
