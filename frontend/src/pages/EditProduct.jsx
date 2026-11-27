import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const EditProduct = () => {
    const { id } = useParams();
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

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(
                    `/products/${id}`
                );

                const product = response.data;

                setFormData({
                    productName: product.productName,
                    sku: product.sku,
                    category: product.category,
                    price: product.price,
                    quantity: product.quantity,
                    supplier: product.supplier,
                    minimumStockLevel:
                        product.minimumStockLevel
                });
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

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");

            await api.put(`/products/${id}`, {
                ...formData,
                price: Number(formData.price),
                quantity: Number(formData.quantity),
                minimumStockLevel: Number(
                    formData.minimumStockLevel
                )
            });

            navigate(`/products/${id}`);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update product"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="alert alert-info">
                Loading product...
            </div>
        );
    }

    return (
        <div>
            <h2 className="mb-4">Edit Product</h2>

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
                                    value={formData.productName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">
                                    SKU
                                </label>

                                <input
                                    type="text"
                                    name="sku"
                                    className="form-control"
                                    value={formData.sku}
                                    onChange={handleChange}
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
                                    value={formData.category}
                                    onChange={handleChange}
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
                                    min="0"
                                    className="form-control"
                                    value={formData.price}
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
                                    min="0"
                                    className="form-control"
                                    value={formData.quantity}
                                    onChange={handleChange}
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
                                    value={formData.supplier}
                                    onChange={handleChange}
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
                                    min="0"
                                    className="form-control"
                                    value={
                                        formData.minimumStockLevel
                                    }
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={saving}
                        >
                            {saving
                                ? "Updating..."
                                : "Update Product"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            onClick={() =>
                                navigate(`/products/${id}`)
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

export default EditProduct;