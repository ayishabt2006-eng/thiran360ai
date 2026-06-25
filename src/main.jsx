import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Cart from "./pages/Cart";
import Order from "./pages/Order";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/order" element={<Order />} />
    </Routes>
  </BrowserRouter>
);