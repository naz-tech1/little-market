import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import CartScreen from "../screens/CartScreen";
import CategoriesScreen from "../screens/CategoriesScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import CheckoutSuccessScreen from "../screens/CheckoutSuccessScreen";
import HomeScreen from "../screens/HomeScreen";
import OrderHistoryScreen from "../screens/OrderHistoryScreen";
import ProductScreen from "../screens/ProductScreen";
import WishlistScreen from "../screens/WishlistScreen";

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
      {
        path: "/checkout/success/:orderId",
        element: <CheckoutSuccessScreen />,
      },
      { path: "/wishlist", element: <WishlistScreen /> },
      { path: "/orders", element: <OrderHistoryScreen /> },
      { path: "*", element: <p className="p-8">Page not found.</p> },
    ],
  },
]);