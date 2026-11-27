import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const Purchases = () => {
    const [purchases, setPurchases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchPurchases = async () => {
        try {
            setLoading(true);

            const response = await api.get("/purchases");

            setPurchases(response.data);
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load purchases"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPurchases();
    }, []);

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2  className="page-title">Purchase Management</h2>

                <Link
                    to="/purchases/add"
                    className="btn btn-primary"
                >
                    + Add Purchase
                </Link>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="card shadow-sm">
                {loading ? (
                    <div className="card-body text-center py-5">
                        <div
                            className="spinner-border"
                            role="status"
                        />

                        <p className="mt-3 mb-0">
                            Loading purchases...
                        </p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Supplier</th>
                                    <th>Quantity</th>
                                    <th>Purchase Price</th>
                                    <th>Total</th>
                                    <th>Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {purchases.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="text-center py-5"
                                        >
                                            No purchases found.
                                        </td>
                                    </tr>
                                ) : (
                                    purchases.map((purchase) => (
                                        <tr key={purchase._id}>
                                            <td>
                                                <strong>
                                                    {
                                                        purchase.product
                                                            ?.productName
                                                    }
                                                </strong>

                                                <br />

                                                <small className="text-muted">
                                                    {
                                                        purchase.product
                                                            ?.sku
                                                    }
                                                </small>
                                            </td>

                                            <td>
                                                {purchase.supplier}
                                            </td>

                                            <td>
                                                {purchase.quantity}
                                            </td>

                                            <td>
                                                ₹
                                                {purchase.purchasePrice}
                                            </td>

                                            <td>
                                                ₹
                                                {purchase.totalAmount}
                                            </td>

                                            <td>
                                                {new Date(
                                                    purchase.purchaseDate
                                                ).toLocaleDateString()}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Purchases;