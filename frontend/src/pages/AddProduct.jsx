import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AddProduct = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        productName: "",
        sku: "",
        category: "",
        price: "",
        quantity: "",
        supplier: "",
        minimumStockLevel: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const validateForm = () => {
        if (formData.productName.trim().length < 2) {
            return "Product name must contain at least 2 characters";
        }

        if (formData.sku.trim().length === 0) {
            return "SKU is required";
        }

        if (formData.category.trim().length === 0) {
            return "Category is required";
        }

        if (Number(formData.price) < 0) {
            return "Price cannot be negative";
        }

        if (Number(formData.quantity) < 0) {
            return "Quantity cannot be negative";
        }

        if (formData.supplier.trim().length === 0) {
            return "Supplier is required";
        }

        if (Number(formData.minimumStockLevel) < 0) {
            return "Minimum stock level cannot be negative";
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
            setLoading(true);
            setError("");

            await api.post("/products", {
                productName: formData.productName.trim(),
                sku: formData.sku.trim(),
                category: formData.category.trim(),
                price: Number(formData.price),
                quantity: Number(formData.quantity),
                supplier: formData.supplier.trim(),
                minimumStockLevel: Number(
                    formData.minimumStockLevel
                )
            });

            navigate("/products");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to create product"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2 className="mb-4">
                Add Product
            </h2>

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
                                    Product Name
                                </label>

                                <input
                                    type="text"
                                    name="productName"
                                    className="form-control"
                                    value={
                                        formData.productName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    minLength="2"
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    SKU / Product ID
                                </label>

                                <input
                                    type="text"
                                    name="sku"
                                    className="form-control"
                                    value={
                                        formData.sku
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Category
                                </label>

                                <input
                                    type="text"
                                    name="category"
                                    className="form-control"
                                    value={
                                        formData.category
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Price
                                </label>

                                <input
                                    type="number"
                                    name="price"
                                    className="form-control"
                                    min="0"
                                    step="0.01"
                                    value={
                                        formData.price
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Initial Quantity
                                </label>

                                <input
                                    type="number"
                                    name="quantity"
                                    className="form-control"
                                    min="0"
                                    step="1"
                                    value={
                                        formData.quantity
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Supplier
                                </label>

                                <input
                                    type="text"
                                    name="supplier"
                                    className="form-control"
                                    value={
                                        formData.supplier
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    Minimum Stock Level
                                </label>

                                <input
                                    type="number"
                                    name="minimumStockLevel"
                                    className="form-control"
                                    min="0"
                                    step="1"
                                    value={
                                        formData.minimumStockLevel
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >
                            {loading
                                ? "Saving..."
                                : "Save Product"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={() =>
                                navigate("/products")
                            }
                            disabled={loading}
                        >
                            Cancel
                        </button>

                    </form>

                </div>
            </div>
        </div>
    );
};

export default AddProduct;