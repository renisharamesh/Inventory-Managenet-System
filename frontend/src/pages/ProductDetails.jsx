import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const ProductDetails = () => {

    const { user } = useAuth();
    const isAdmin = user?.role === "Admin";

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);

                setProduct(response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load product"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="alert alert-info">
                Loading product...
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger">
                {error}
            </div>
        );
    }

    if (!product) {
        return null;
    }

    const isLowStock =
        product.quantity <= product.minimumStockLevel;

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Product Details</h2>

                {isAdmin && (
                    <Link
                        to={`/products/edit/${product._id}`}
                        className="btn btn-primary"
                    >
                        Edit Product
                    </Link>
                )}
                
            </div>

            <div className="card shadow-sm">
                <div className="card-body">

                    <div className="row">

                        <div className="col-md-6 mb-4">
                            <strong>Product Name</strong>
                            <p>{product.productName}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>SKU</strong>
                            <p>{product.sku}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>Category</strong>
                            <p>{product.category}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>Price</strong>
                            <p>₹{product.price}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>Current Quantity</strong>

                            <p>
                                {product.quantity}

                                {isLowStock && (
                                    <span className="badge bg-danger ms-2">
                                        Low Stock
                                    </span>
                                )}
                            </p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>Minimum Stock Level</strong>
                            <p>{product.minimumStockLevel}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>Supplier</strong>
                            <p>{product.supplier}</p>
                        </div>

                        <div className="col-md-6 mb-4">
                            <strong>Date Added</strong>
                            <p>
                                {new Date(
                                    product.dateAdded
                                ).toLocaleDateString()}
                            </p>
                        </div>

                    </div>

                    <Link
                        to="/products"
                        className="btn btn-secondary"
                    >
                        Back to Products
                    </Link>

                </div>
            </div>
        </div>
    );
};

export default ProductDetails;