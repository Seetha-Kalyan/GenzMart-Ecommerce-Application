import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import InvalidPage from "./pages/InvalidPage";

import Store from "./components/Store";
import ProductsList from "./components/ProductsList";
import Wishlist from "./components/Wishlist";
import Cart from "./components/Cart";
import ProductDetails from "./components/ProductDetails";
import Payment from "./components/Payment";
import EditProduct from "./components/EditProduct";
import AddProduct from "./components/AddProduct";
import EditUser from "./pages/EditUser";
import MyOrders from "./components/MyOrders";
import ForgotPassword from "./pages/ForgotPassword";

const Routing = ({ search }) => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" Component={Login} />
        <Route path="/register" Component={Register} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/profile/edit" element={<EditUser />} />
        <Route path="/myorders" element={<MyOrders />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:productId" element={<ProductDetails />} />
        <Route path="/store" element={<Store search={search} />} />
        <Route path="/products" element={<ProductsList search={search} />} />
        <Route path="/products/:productId/edit" element={<EditProduct />} />
        <Route path="/products/add" element={<AddProduct />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="*" Component={InvalidPage} />
      </Routes>
    </>
  );
};

export default Routing;
