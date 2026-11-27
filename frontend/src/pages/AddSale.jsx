import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AddSale = () => {
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        product: "",
        quantity: "",
        sellingPrice: "",
        saleDate: "",
        customerName: "",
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

    const selectedProduct = products.find(
        (product) => product._id === formData.product
    );

    const validateForm = () => {
        if (!formData.product) {
            return "Please select a product";
        }

        if (Number(formData.quantity) <= 0) {
            return "Quantity must be greater than 0";
        }

        if (selectedProduct) {
            if (
                Number(formData.quantity) >
                selectedProduct.quantity
            ) {
                return `Only ${selectedProduct.quantity} units are available`;
            }
        }

        if (Number(formData.sellingPrice) < 0) {
            return "Selling price cannot be negative";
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

            await api.post("/sales", {
                ...formData,
                quantity: Number(formData.quantity),
                sellingPrice: Number(formData.sellingPrice)
            });

            navigate("/sales");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to record sale"
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div>
            <h2 className="mb-4">Add Sale</h2>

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
                                            disabled={
                                                product.quantity === 0
                                            }
                                        >
                                            {product.productName} -{" "}
                                            {product.sku}{" "}
                                            (Stock:{" "}
                                            {product.quantity})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Available Stock
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={
                                        selectedProduct
                                            ? selectedProduct.quantity
                                            : ""
                                    }
                                    readOnly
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
                                    max={
                                        selectedProduct?.quantity || ""
                                    }
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Selling Price
                                </label>

                                <input
                                    type="number"
                                    name="sellingPrice"
                                    className="form-control"
                                    min="0"
                                    step="0.01"
                                    value={formData.sellingPrice}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Sale Date
                                </label>

                                <input
                                    type="date"
                                    name="saleDate"
                                    className="form-control"
                                    value={formData.saleDate}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Customer Name
                                </label>

                                <input
                                    type="text"
                                    name="customerName"
                                    className="form-control"
                                    value={formData.customerName}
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
                                : "Save Sale"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={() => navigate("/sales")}
                        >
                            Cancel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddSale;