
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetails from "./pages/Product.jsx";
import Cart from "./pages/Cart";
import Products from "./pages/ProductsDetailsPage.jsx"; 
import Navigationbar from "./Navbar";



const App = () => {
  return (
    <div>
      <Navigationbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/products" element={< ProductDetails/>} />
      </Routes>
    </div>
  );
};

export default App;
