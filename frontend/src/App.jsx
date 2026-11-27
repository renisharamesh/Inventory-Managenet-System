import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import Purchases from "./pages/Purchases";
import AddPurchase from "./pages/AddPurchase";
import Sales from "./pages/Sales";
import AddSale from "./pages/AddSale";
import Stock from "./pages/Stock";
import Reports from "./pages/Reports";
import Users from "./pages/Users";
import ProductDetails from "./pages/ProductDetails";
import EditProduct from "./pages/EditProduct";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route element={<ProtectedRoute />}>
                    <Route element={<MainLayout />}>

                        {/* Everyone */}
                        <Route
                            path="/"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/products"
                            element={<Products />}
                        />

                        <Route
                            path="/products/:id"
                            element={<ProductDetails />}
                        />

                        <Route
                            path="/stock"
                            element={<Stock />}
                        />

                        <Route
                            path="/purchases"
                            element={<Purchases />}
                        />

                        <Route
                            path="/purchases/add"
                            element={<AddPurchase />}
                        />

                        <Route
                            path="/sales"
                            element={<Sales />}
                        />

                        <Route
                            path="/sales/add"
                            element={<AddSale />}
                        />

                        <Route
                            path="/reports"
                            element={<Reports />}
                        />

                        {/* Admin only */}
                        <Route
                            element={
                                <RoleProtectedRoute
                                    allowedRoles={[
                                        "Admin"
                                    ]}
                                />
                            }
                        >
                            <Route
                                path="/products/add"
                                element={
                                    <AddProduct />
                                }
                            />

                            <Route
                                path="/products/edit/:id"
                                element={
                                    <EditProduct />
                                }
                            />

                            <Route
                                path="/users"
                                element={<Users />}
                            />
                        </Route>

                    </Route>
                </Route>

            </Routes>
        </BrowserRouter>
    );
};

export default App;