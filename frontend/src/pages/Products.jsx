import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import api from "../services/api";

const Products = () => {

    const { user } = useAuth();
    const isAdmin = user?.role === "Admin";

    const [products, setProducts] = useState([]);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [stockStatus, setStockStatus] = useState("All");

    const [sortBy, setSortBy] = useState("name");
    const [sortOrder, setSortOrder] = useState("asc");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchProducts = async () => {
        try {
            setLoading(true);

            const response = await api.get(
                "/products"
            );

            setProducts(response.data);
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load products"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const categories = useMemo(() => {
        return [
            "All",
            ...new Set(
                products.map(
                    (product) => product.category
                )
            )
        ];
    }, [products]);

    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Search
        if (search.trim()) {
            const searchText =
                search.toLowerCase().trim();

            result = result.filter(
                (product) =>
                    product.productName
                        .toLowerCase()
                        .includes(searchText) ||
                    product.sku
                        .toLowerCase()
                        .includes(searchText) ||
                    product.supplier
                        .toLowerCase()
                        .includes(searchText)
            );
        }

        // Category
        if (category !== "All") {
            result = result.filter(
                (product) =>
                    product.category === category
            );
        }

        // Stock status
        if (stockStatus === "Low") {
            result = result.filter(
                (product) =>
                    product.quantity > 0 &&
                    product.quantity <=
                        product.minimumStockLevel
            );
        }

        if (stockStatus === "Available") {
            result = result.filter(
                (product) =>
                    product.quantity >
                    product.minimumStockLevel
            );
        }

        if (stockStatus === "Out") {
            result = result.filter(
                (product) =>
                    product.quantity === 0
            );
        }

        // Sorting
        result.sort((a, b) => {
            let comparison = 0;

            switch (sortBy) {
                case "name":
                    comparison =
                        a.productName.localeCompare(
                            b.productName
                        );
                    break;

                case "price":
                    comparison =
                        a.price - b.price;
                    break;

                case "quantity":
                    comparison =
                        a.quantity - b.quantity;
                    break;

                case "date":
                    comparison =
                        new Date(a.dateAdded) -
                        new Date(b.dateAdded);
                    break;

                default:
                    comparison = 0;
            }

            return sortOrder === "asc"
                ? comparison
                : -comparison;
        });

        return result;
    }, [
        products,
        search,
        category,
        stockStatus,
        sortBy,
        sortOrder
    ]);

    const clearFilters = () => {
        setSearch("");
        setCategory("All");
        setStockStatus("All");
        setSortBy("name");
        setSortOrder("asc");
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {
            await api.delete(
                `/products/${id}`
            );

            setProducts(
                (previousProducts) =>
                    previousProducts.filter(
                        (product) =>
                            product._id !== id
                    )
            );

            setSuccess(
                "Product deleted successfully"
            );

            setTimeout(() => {
                setSuccess("");
            }, 3000);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete product"
            );
        }
    };

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="page-title">Products</h2>

                    <p className="text-muted mb-0">
                        Manage and search your inventory.
                    </p>
                </div>

                {isAdmin && (
                    <Link
                        to="/products/add"
                        className="btn btn-primary"
                    >
                        + Add Product
                    </Link>
                )}
            </div>

            {success && (
                <div className="alert alert-success">
                    {success}
                </div>
            )}

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Filters */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">

                    <div className="row g-3">

                        <div className="col-md-4">
                            <label className="form-label">
                                Search
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Name, SKU or supplier..."
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div className="col-md-2">
                            <label className="form-label">
                                Category
                            </label>

                            <select
                                className="form-select"
                                value={category}
                                onChange={(e) =>
                                    setCategory(
                                        e.target.value
                                    )
                                }
                            >
                                {categories.map(
                                    (item) => (
                                        <option
                                            key={item}
                                            value={item}
                                        >
                                            {item}
                                        </option>
                                    )
                                )}
                            </select>
                        </div>

                        <div className="col-md-2">
                            <label className="form-label">
                                Stock Status
                            </label>

                            <select
                                className="form-select"
                                value={stockStatus}
                                onChange={(e) =>
                                    setStockStatus(
                                        e.target.value
                                    )
                                }
                            >
                                <option value="All">
                                    All
                                </option>

                                <option value="Available">
                                    Available
                                </option>

                                <option value="Low">
                                    Low Stock
                                </option>

                                <option value="Out">
                                    Out of Stock
                                </option>
                            </select>
                        </div>

                        <div className="col-md-2">
                            <label className="form-label">
                                Sort By
                            </label>

                            <select
                                className="form-select"
                                value={sortBy}
                                onChange={(e) =>
                                    setSortBy(
                                        e.target.value
                                    )
                                }
                            >
                                <option value="name">
                                    Name
                                </option>

                                <option value="price">
                                    Price
                                </option>

                                <option value="quantity">
                                    Quantity
                                </option>

                                <option value="date">
                                    Date Added
                                </option>
                            </select>
                        </div>

                        <div className="col-md-2">
                            <label className="form-label">
                                Order
                            </label>

                            <select
                                className="form-select"
                                value={sortOrder}
                                onChange={(e) =>
                                    setSortOrder(
                                        e.target.value
                                    )
                                }
                            >
                                <option value="asc">
                                    Ascending
                                </option>

                                <option value="desc">
                                    Descending
                                </option>
                            </select>
                        </div>

                    </div>

                    <div className="mt-3">
                        <button
                            className="btn btn-outline-secondary btn-sm"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>
                    </div>

                </div>
            </div>

            {/* Product Table */}
            <div className="card shadow-sm">

                {loading ? (
                    <div className="card-body text-center py-5">

                        <div
                            className="spinner-border"
                            role="status"
                        />

                        <p className="mt-3 mb-0">
                            Loading products...
                        </p>

                    </div>
                ) : (
                    <div className="table-responsive">

                        <table className="table table-hover align-middle mb-0">

                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>SKU</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Stock</th>
                                    <th>Supplier</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredProducts.length ===
                                0 ? (
                                    <tr>
                                        <td
                                            colSpan="7"
                                            className="text-center py-5"
                                        >
                                            No products match
                                            your filters.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredProducts.map(
                                        (product) => {
                                            const isOutOfStock =
                                                product.quantity ===
                                                0;

                                            const isLowStock =
                                                product.quantity >
                                                    0 &&
                                                product.quantity <=
                                                    product.minimumStockLevel;

                                            return (
                                                <tr
                                                    key={
                                                        product._id
                                                    }
                                                >
                                                    <td>
                                                        <strong>
                                                            {
                                                                product.productName
                                                            }
                                                        </strong>
                                                    </td>

                                                    <td>
                                                        {
                                                            product.sku
                                                        }
                                                    </td>

                                                    <td>
                                                        {
                                                            product.category
                                                        }
                                                    </td>

                                                    <td>
                                                        ₹
                                                        {product.price.toLocaleString(
                                                            "en-IN"
                                                        )}
                                                    </td>

                                                    <td>
                                                        <span
                                                            className={`badge ${
                                                                isOutOfStock
                                                                    ? "bg-dark"
                                                                    : isLowStock
                                                                    ? "bg-danger"
                                                                    : "bg-success"
                                                            }`}
                                                        >
                                                            {
                                                                product.quantity
                                                            }
                                                        </span>

                                                        {isOutOfStock && (
                                                            <small className="text-danger ms-2">
                                                                Out
                                                            </small>
                                                        )}

                                                        {isLowStock && (
                                                            <small className="text-danger ms-2">
                                                                Low
                                                            </small>
                                                        )}
                                                    </td>

                                                    <td>
                                                        {
                                                            product.supplier
                                                        }
                                                    </td>

                                                    <td>
                                                        <div className="d-flex gap-2 flex-wrap">

                                                            <Link
                                                                to={`/products/${product._id}`}
                                                                className="btn btn-sm btn-outline-primary"
                                                            >
                                                                View
                                                            </Link>

                                                            {isAdmin && (
                                                                <>
                                                                    <Link
                                                                        to={`/products/edit/${product._id}`}
                                                                        className="btn btn-sm btn-outline-secondary"
                                                                    >
                                                                        Edit
                                                                    </Link>

                                                                    <button
                                                                        className="btn btn-sm btn-outline-danger"
                                                                        onClick={() =>
                                                                            handleDelete(product._id)
                                                                        }
                                                                    >
                                                                        Delete
                                                                    </button>
                                                                </>
                                                            )}

                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        }
                                    )
                                )}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>

            <div className="mt-3 text-muted">
                Showing{" "}
                <strong>
                    {filteredProducts.length}
                </strong>{" "}
                of{" "}
                <strong>
                    {products.length}
                </strong>{" "}
                products
            </div>

        </div>
    );
};

export default Products;