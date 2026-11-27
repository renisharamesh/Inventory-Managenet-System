import { useEffect, useState } from "react";
import api from "../services/api";

const Stock = () => {
    const [products, setProducts] = useState([]);
    const [transactions, setTransactions] = useState([]);

    const [transactionType, setTransactionType] =
        useState("All");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchData = async () => {
        try {
            setLoading(true);

            const [stockResponse, transactionResponse] =
                await Promise.all([
                    api.get("/stock"),
                    api.get("/stock/transactions")
                ]);

            setProducts(stockResponse.data);
            setTransactions(transactionResponse.data);

            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load stock information"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredTransactions =
        transactionType === "All"
            ? transactions
            : transactions.filter(
                  (transaction) =>
                      transaction.type === transactionType
              );

    return (
        <div>
            <div className="mb-4">
                <h2  className="page-title">Stock Management</h2>
                <p className="text-muted mb-0">
                    Monitor current inventory and stock movements.
                </p>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="text-center py-5">
                    <div
                        className="spinner-border"
                        role="status"
                    />
                    <p className="mt-3">
                        Loading stock...
                    </p>
                </div>
            ) : (
                <>
                    <div className="card shadow-sm mb-4">
                        <div className="card-body">
                            <h5 className="mb-3">
                                Current Stock
                            </h5>

                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>SKU</th>
                                            <th>Category</th>
                                            <th>Stock</th>
                                            <th>Minimum</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {products.length === 0 ? (
                                            <tr>
                                                <td
                                                    colSpan="6"
                                                    className="text-center"
                                                >
                                                    No products found.
                                                </td>
                                            </tr>
                                        ) : (
                                            products.map(
                                                (product) => (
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
                                                            {
                                                                product.quantity
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                product.minimumStockLevel
                                                            }
                                                        </td>

                                                        <td>
                                                            <span
                                                                className={`badge ${
                                                                    product.status ===
                                                                    "Out of Stock"
                                                                        ? "bg-dark"
                                                                        : product.status ===
                                                                          "Low Stock"
                                                                        ? "bg-danger"
                                                                        : "bg-success"
                                                                }`}
                                                            >
                                                                {
                                                                    product.status
                                                                }
                                                            </span>
                                                        </td>
                                                    </tr>
                                                )
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h5 className="mb-0">
                                    Stock Transactions
                                </h5>

                                <select
                                    className="form-select"
                                    style={{
                                        maxWidth: "200px"
                                    }}
                                    value={transactionType}
                                    onChange={(e) =>
                                        setTransactionType(
                                            e.target.value
                                        )
                                    }
                                >
                                    <option value="All">
                                        All Transactions
                                    </option>

                                    <option value="Purchase">
                                        Purchases
                                    </option>

                                    <option value="Sale">
                                        Sales
                                    </option>

                                    <option value="Adjustment">
                                        Adjustments
                                    </option>
                                </select>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Product</th>
                                            <th>Type</th>
                                            <th>Quantity</th>
                                            <th>Stock Change</th>
                                            <th>Performed By</th>
                                            <th>Note</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredTransactions.length ===
                                        0 ? (
                                            <tr>
                                                <td
                                                    colSpan="7"
                                                    className="text-center"
                                                >
                                                    No transactions found.
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredTransactions.map(
                                                (
                                                    transaction
                                                ) => (
                                                    <tr
                                                        key={
                                                            transaction._id
                                                        }
                                                    >
                                                        <td>
                                                            {new Date(
                                                                transaction.createdAt
                                                            ).toLocaleDateString()}
                                                        </td>

                                                        <td>
                                                            {
                                                                transaction
                                                                    .product
                                                                    ?.productName
                                                            }
                                                        </td>

                                                        <td>
                                                            <span className="badge bg-secondary">
                                                                {
                                                                    transaction.type
                                                                }
                                                            </span>

                                                            {transaction.adjustmentType && (
                                                                <small className="ms-2">
                                                                    {
                                                                        transaction.adjustmentType
                                                                    }
                                                                </small>
                                                            )}
                                                        </td>

                                                        <td>
                                                            {
                                                                transaction.quantity
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                transaction.previousQuantity
                                                            }{" "}
                                                            →{" "}
                                                            {
                                                                transaction.newQuantity
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                transaction
                                                                    .performedBy
                                                                    ?.name
                                                            }
                                                        </td>

                                                        <td>
                                                            {
                                                                transaction.note ||
                                                                "-"
                                                            }
                                                        </td>
                                                    </tr>
                                                )
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default Stock;