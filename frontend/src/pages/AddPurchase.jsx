import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AddPurchase = () => {
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        product: "",
        supplier: "",
        quantity: "",
        purchasePrice: "",
        purchaseDate: "",
        notes: ""
    });

    const [loadingProducts, setLoadingProducts] =
        useState(true);

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get("/products");

                setProducts(response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load products"
                );
            } finally {
                setLoadingProducts(false);
            }
        };

        fetchProducts();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const validateForm = () => {
        if (!formData.product) {
            return "Please select a product";
        }

        if (!formData.supplier.trim()) {
            return "Supplier is required";
        }

        if (Number(formData.quantity) <= 0) {
            return "Quantity must be greater than 0";
        }

        if (Number(formData.purchasePrice) < 0) {
            return "Purchase price cannot be negative";
        }

        return "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setSaving(true);
            setError("");

            await api.post("/purchases", {
                ...formData,
                supplier: formData.supplier.trim(),
                quantity: Number(formData.quantity),
                purchasePrice: Number(formData.purchasePrice)
            });

            navigate("/purchases");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to record purchase"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div>
            <h2 className="mb-4">Add Purchase</h2>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="card shadow-sm">
                <div className="card-body">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Product
                                </label>

                                <select
                                    name="product"
                                    className="form-select"
                                    value={formData.product}
                                    onChange={handleChange}
                                    required
                                    disabled={loadingProducts}
                                >
                                    <option value="">
                                        Select Product
                                    </option>

                                    {products.map((product) => (
                                        <option
                                            key={product._id}
                                            value={product._id}
                                        >
                                            {product.productName} -{" "}
                                            {product.sku}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Supplier
                                </label>

                                <input
                                    type="text"
                                    name="supplier"
                                    className="form-control"
                                    value={formData.supplier}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Quantity
                                </label>

                                <input
                                    type="number"
                                    name="quantity"
                                    className="form-control"
                                    min="1"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Purchase Price
                                </label>

                                <input
                                    type="number"
                                    name="purchasePrice"
                                    className="form-control"
                                    min="0"
                                    step="0.01"
                                    value={formData.purchasePrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Purchase Date
                                </label>

                                <input
                                    type="date"
                                    name="purchaseDate"
                                    className="form-control"
                                    value={formData.purchaseDate}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-12 mb-3">
                                <label className="form-label">
                                    Notes
                                </label>

                                <textarea
                                    name="notes"
                                    className="form-control"
                                    rows="3"
                                    value={formData.notes}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : "Save Purchase"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={() =>
                                navigate("/purchases")
                            }
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddPurchase;