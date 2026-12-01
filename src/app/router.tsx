import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import HomeScreen from "../screens/HomeScreen";
import CategoriesScreen from "../screens/CategoriesScreen";
import ProductScreen from "../screens/ProductScreen";
import CartScreen from "../screens/CartScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import CheckoutSuccessScreen from "../screens/CheckoutSuccessScreen";
import WishlistScreen from "../screens/WishlistScreen";
import OrderHistoryScreen from "../screens/OrderHistoryScreen";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomeScreen /> },
      { path: "/categories", element: <CategoriesScreen /> },
      { path: "/categories/:category", element: <CategoriesScreen /> },
      { path: "/product/:id", element: <ProductScreen /> },
      { path: "/cart", element: <CartScreen /> },
      { path: "/checkout", element: <CheckoutScreen /> },
      { path: "/checkout/success/:orderId", element: <CheckoutSuccessScreen /> },
      { path: "/wishlist", element: <WishlistScreen /> },
      { path: "/orders", element: <OrderHistoryScreen /> },
      { path: "*", element: <p>Page not found.</p> },
    ],
  },
]);