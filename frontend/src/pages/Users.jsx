import { useEffect, useState } from "react";
import api from "../services/api";

const Users = () => {
    const [users, setUsers] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "Staff"
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchUsers = async () => {
        try {
            setLoading(true);

            const response = await api.get(
                "/users"
            );

            setUsers(response.data);
            setError("");
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to load users"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            await api.post(
                "/users",
                formData
            );

            setFormData({
                name: "",
                email: "",
                password: "",
                role: "Staff"
            });

            setSuccess(
                "User created successfully"
            );

            fetchUsers();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to create user"
            );
        } finally {
            setSaving(false);
        }
    };

    const changeRole = async (
        id,
        currentRole
    ) => {
        const newRole =
            currentRole === "Admin"
                ? "Staff"
                : "Admin";

        const confirmed = window.confirm(
            `Change this user's role to ${newRole}?`
        );

        if (!confirmed) return;

        try {
            await api.put(
                `/users/${id}/role`,
                {
                    role: newRole
                }
            );

            setSuccess(
                "User role updated successfully"
            );

            fetchUsers();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update role"
            );
        }
    };

    const toggleStatus = async (user) => {
        const action = user.isActive
            ? "deactivate"
            : "activate";

        const confirmed = window.confirm(
            `Are you sure you want to ${action} this user?`
        );

        if (!confirmed) return;

        try {
            await api.put(
                `/users/${user._id}/status`
            );

            setSuccess(
                user.isActive
                    ? "User deactivated successfully"
                    : "User activated successfully"
            );

            fetchUsers();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to update user status"
            );
        }
    };

    const deleteUser = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmed) return;

        try {
            await api.delete(
                `/users/${id}`
            );

            setSuccess(
                "User deleted successfully"
            );

            fetchUsers();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Failed to delete user"
            );
        }
    };

    return (
        <div>
            <div className="mb-4">
                <h2 className="page-title">User Management</h2>

                <p className="text-muted mb-0">
                    Manage Admin and Staff accounts.
                </p>
            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success">
                    {success}
                </div>
            )}

            {/* Create User */}
            <div className="card shadow-sm mb-4">
                <div className="card-body">
                    <h5 className="mb-3">
                        Create User
                    </h5>

                    <form
                        onSubmit={
                            handleCreateUser
                        }
                    >
                        <div className="row">

                            <div className="col-md-3 mb-3">
                                <label className="form-label">
                                    Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    value={
                                        formData.name
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    value={
                                        formData.email
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label className="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    minLength="6"
                                    value={
                                        formData.password
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    required
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label className="form-label">
                                    Role
                                </label>

                                <select
                                    name="role"
                                    className="form-select"
                                    value={
                                        formData.role
                                    }
                                    onChange={
                                        handleChange
                                    }
                                >
                                    <option value="Staff">
                                        Staff
                                    </option>

                                    <option value="Admin">
                                        Admin
                                    </option>
                                </select>
                            </div>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={saving}
                        >
                            {saving
                                ? "Creating..."
                                : "Create User"}
                        </button>
                    </form>
                </div>
            </div>

            {/* Users Table */}
            <div className="card shadow-sm">
                <div className="card-body">
                    <h5 className="mb-3">
                        All Users
                    </h5>

                    {loading ? (
                        <div className="text-center py-4">
                            <div
                                className="spinner-border"
                                role="status"
                            />

                            <p className="mt-3">
                                Loading users...
                            </p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table table-hover align-middle">
                                <thead>
                                    <tr>
                                        <th>
                                            Name
                                        </th>

                                        <th>
                                            Email
                                        </th>

                                        <th>
                                            Role
                                        </th>

                                        <th>
                                            Status
                                        </th>

                                        <th>
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.length ===
                                    0 ? (
                                        <tr>
                                            <td
                                                colSpan="5"
                                                className="text-center"
                                            >
                                                No users found.
                                            </td>
                                        </tr>
                                    ) : (
                                        users.map(
                                            (user) => (
                                                <tr
                                                    key={
                                                        user._id
                                                    }
                                                >
                                                    <td>
                                                        <strong>
                                                            {
                                                                user.name
                                                            }
                                                        </strong>
                                                    </td>

                                                    <td>
                                                        {
                                                            user.email
                                                        }
                                                    </td>

                                                    <td>
                                                        <span className="badge bg-secondary">
                                                            {
                                                                user.role
                                                            }
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <span
                                                            className={`badge ${
                                                                user.isActive
                                                                    ? "bg-success"
                                                                    : "bg-danger"
                                                            }`}
                                                        >
                                                            {user.isActive
                                                                ? "Active"
                                                                : "Inactive"}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <div className="d-flex gap-2 flex-wrap">

                                                            <button
                                                                className="btn btn-sm btn-outline-primary"
                                                                onClick={() =>
                                                                    changeRole(
                                                                        user._id,
                                                                        user.role
                                                                    )
                                                                }
                                                            >
                                                                Change Role
                                                            </button>

                                                            <button
                                                                className={`btn btn-sm ${
                                                                    user.isActive
                                                                        ? "btn-outline-warning"
                                                                        : "btn-outline-success"
                                                                }`}
                                                                onClick={() =>
                                                                    toggleStatus(
                                                                        user
                                                                    )
                                                                }
                                                            >
                                                                {user.isActive
                                                                    ? "Deactivate"
                                                                    : "Activate"}
                                                            </button>

                                                            <button
                                                                className="btn btn-sm btn-outline-danger"
                                                                onClick={() =>
                                                                    deleteUser(
                                                                        user._id
                                                                    )
                                                                }
                                                            >
                                                                Delete
                                                            </button>

                                                        </div>
                                                    </td>
                                                </tr>
                                            )
                                        )
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Users;