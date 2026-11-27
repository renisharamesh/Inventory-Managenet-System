import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MainLayout = () => {
    const location = useLocation();

    const {
        user,
        logout
    } = useAuth();

    const isActive = (path) => {
        if (path === "/") {
            return location.pathname === "/";
        }

        return location.pathname.startsWith(path);
    };

    return (
        <div className="d-flex min-vh-100">

            {/* Sidebar */}
            <aside className="bg-dark text-white p-3 sidebar">

                <h4 className="mb-4">
                    Inventory
                </h4>

                <nav className="nav flex-column gap-2">

                    <Link
                        to="/"
                        className={`nav-link ${
                            isActive("/")
                                ? "active bg-primary text-white"
                                : "text-white"
                        }`}
                    >
                        🏠 Dashboard
                    </Link>

                    <Link
                        to="/products"
                        className={`nav-link ${
                            isActive("/products")
                                ? "active bg-primary text-white"
                                : "text-white"
                        }`}
                    >
                        📦 Products
                    </Link>

                    <Link
                        to="/stock"
                        className={`nav-link ${
                            isActive("/stock")
                                ? "active bg-primary text-white"
                                : "text-white"
                        }`}
                    >
                        📊 Stock
                    </Link>

                    <Link
                        to="/purchases"
                        className={`nav-link ${
                            isActive("/purchases")
                                ? "active bg-primary text-white"
                                : "text-white"
                        }`}
                    >
                        🛒 Purchases
                    </Link>

                    <Link
                        to="/sales"
                        className={`nav-link ${
                            isActive("/sales")
                                ? "active bg-primary text-white"
                                : "text-white"
                        }`}
                    >
                        💰 Sales
                    </Link>

                    <Link
                        to="/reports"
                        className={`nav-link ${
                            isActive("/reports")
                                ? "active bg-primary text-white"
                                : "text-white"
                        }`}
                    >
                        📈 Reports
                    </Link>

                    {user?.role === "Admin" && (
                        <Link
                            to="/users"
                            className={`nav-link ${
                                isActive("/users")
                                    ? "active bg-primary text-white"
                                    : "text-white"
                            }`}
                        >
                            👥 Users
                        </Link>
                    )}

                </nav>

            </aside>

            {/* Main */}
            <main className="flex-grow-1 bg-light">

                {/* Header */}
                <header className="bg-white border-bottom p-3 d-flex justify-content-between align-items-center">

                    <div>
                        <h5 className="mb-0">
                            Inventory Management System
                        </h5>

                        <small className="text-muted">
                            Manage your inventory efficiently
                        </small>
                    </div>

                    <div className="d-flex align-items-center gap-3">

                        <div className="text-end">

                            <strong>
                                {user?.name}
                            </strong>

                            <div>
                                <span className="badge bg-secondary">
                                    {user?.role}
                                </span>
                            </div>

                        </div>

                        <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={logout}
                        >
                            Logout
                        </button>

                    </div>

                </header>

                {/* Page Content */}
                <section className="p-4">
                    <Outlet />
                </section>

            </main>

        </div>
    );
};

export default MainLayout;