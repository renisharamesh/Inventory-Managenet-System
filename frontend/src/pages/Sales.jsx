import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const Sales = () => {
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchSales = async () => {
        try {
            setLoading(true);

            const response = await api.get("/sales");

            setSales(response.data);
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load sales"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSales();
    }, []);

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2  className="page-title">Sales Management</h2>

                <Link
                    to="/sales/add"
                    className="btn btn-primary"
                >
                    + Add Sale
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
                            Loading sales...
                        </p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Customer</th>
                                    <th>Quantity</th>
                                    <th>Selling Price</th>
                                    <th>Total</th>
                                    <th>Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {sales.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="text-center py-5"
                                        >
                                            No sales found.
                                        </td>
                                    </tr>
                                ) : (
                                    sales.map((sale) => (
                                        <tr key={sale._id}>
                                            <td>
                                                <strong>
                                                    {
                                                        sale.product
                                                            ?.productName
                                                    }
                                                </strong>

                                                <br />

                                                <small className="text-muted">
                                                    {
                                                        sale.product
                                                            ?.sku
                                                    }
                                                </small>
                                            </td>

                                            <td>
                                                {sale.customerName ||
                                                    "-"}
                                            </td>

                                            <td>
                                                {sale.quantity}
                                            </td>

                                            <td>
                                                ₹
                                                {sale.sellingPrice}
                                            </td>

                                            <td>
                                                ₹
                                                {sale.totalAmount}
                                            </td>

                                            <td>
                                                {new Date(
                                                    sale.saleDate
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

export default Sales;