import { lazy, Suspense } from "react";

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

const Men = lazy(() => import("./pages/Men"));
const Women = lazy(() => import("./pages/Women"));
const Kids = lazy(() => import("./pages/Kids"));
const Brands = lazy(() => import("./pages/Brands"));
const Cart = lazy(() => import("./pages/Cart"));
const Cosmetics = lazy(() => import("./pages/Cosmetics"));
const Jewellery = lazy(() => import("./pages/Jewellery"));

const Wishlist = lazy(() => import("./pages/Wishlist"));
const Jockey = lazy(() => import("./pages/Jockey"));
const Login = lazy(() => import("./pages/Login"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const BrandProducts = lazy(() => import("./pages/BrandProducts"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const MyOrders = lazy(() => import("./pages/MyOrders"));
const MenCategoryProducts = lazy(() => import("./pages/MenCategoryProducts"));
const WomenCategoryProducts = lazy(() => import("./pages/WomenCategoryProducts"));
const KidsCategoryProducts = lazy(() => import("./pages/KidsCategoryProducts"));
const CosmeticsCategoryProducts = lazy(() => import("./pages/CosmeticsCategoryProducts"));
const JewelleryCategoryProducts = lazy(() => import("./pages/JewelleryCategoryProducts"));

const Profile = lazy(() => import("./pages/Profile"));
const Help = lazy(() => import("./pages/Help"));
const CompleteProfile = lazy(() => import("./pages/CompleteProfile"));
const PreviousOrders = lazy(() => import("./pages/PreviousOrders"));
const CurrentOrder = lazy(() => import("./pages/CurrentOrder"));
const Addresses = lazy(() => import("./pages/Addresses"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Payment = lazy(() => import("./pages/Payment"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const PaymentFailed = lazy(() => import("./pages/PaymentFailed"));

function App() {
  return (
    <Suspense
      fallback={
        <div role="status" className="grid min-h-screen place-items-center text-sm text-gray-500">
          Loading…
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/cosmetics" element={<Cosmetics />} />
        <Route path="/jewellery" element={<Jewellery />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/jockey" element={<Jockey />} />
        <Route path="/login" element={<Login />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/brand/:brandName" element={<BrandProducts />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/men/products/:subCategory" element={<MenCategoryProducts />} />
        <Route path="/women/products/:subCategory" element={<WomenCategoryProducts />} />
        <Route path="/kids/products/:subCategory" element={<KidsCategoryProducts />} />
        <Route path="/cosmetics/products/:type/:subCategory" element={<CosmeticsCategoryProducts />} />
        <Route path="/jewellery/products/:subCategory" element={<JewelleryCategoryProducts />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/current-orders" element={<CurrentOrder />} />
        <Route path="/help" element={<Help />} />
        <Route path="/complete-profile" element={<CompleteProfile />} />
        <Route path="/previous-orders" element={<PreviousOrders />} />
        <Route path="/addresses" element={<Addresses />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-failed" element={<PaymentFailed />} />
      </Routes>
    </Suspense>
  );
}

export default App;
