
import { useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowLeft,
  LoaderCircle,
  Tags,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";

function CategoryManagement() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fetch categories from PostgreSQL
  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/categories");

      setCategories(response.data.categories || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load categories."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Reset form
  const resetForm = () => {
    setName("");
    setEditingId(null);
    setError("");
  };

  // Add or update category
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter a category name.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (editingId) {
        await api.put(`/categories/${editingId}`, {
          name: name.trim(),
        });

        setSuccess("Category updated successfully!");
      } else {
        await api.post("/categories", {
          name: name.trim(),
        });

        setSuccess("Category added successfully!");
      }

      resetForm();
      await fetchCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit category
  const handleEdit = (category) => {
    setEditingId(category.id);
    setName(category.name);
    setError("");
    setSuccess("");
  };

  // Delete category
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await api.delete(`/categories/${id}`);

      setSuccess("Category deleted successfully!");
      await fetchCategories();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete this category."
      );
    }
  };

  return (
    <div className="category-management-page">

      {/* Header */}
      <div className="category-management-header">
        <div>
          <Link to="/admin" className="category-back-link">
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>

          <p className="category-eyebrow">FOODIEHUB ADMIN</p>
          <h1>Category Management</h1>

          <p className="category-subtitle">
            Organize and manage your restaurant food categories.
          </p>
        </div>

        <div className="category-header-icon">
          <Tags size={30} />
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="category-alert category-alert-error">
          {error}
        </div>
      )}

      {success && (
        <div className="category-alert category-alert-success">
          {success}
        </div>
      )}

      <div className="category-management-content">

        {/* Add / Edit Form */}
        <div className="category-form-panel">
          <div className="category-form-heading">
            <div>
              <h2>
                {editingId ? "Edit Category" : "Add New Category"}
              </h2>
              <p>
                {editingId
                  ? "Update the category name."
                  : "Create a new food category."}
              </p>
            </div>

            {editingId && (
              <button
                type="button"
                className="category-close-button"
                onClick={resetForm}
                title="Cancel editing"
              >
                <X size={19} />
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="categoryName">
              Category Name
            </label>

            <input
              id="categoryName"
              type="text"
              placeholder="e.g. Pizza, Burgers, Drinks"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <button
              type="submit"
              className="category-submit-button"
              disabled={saving}
            >
              {saving ? (
                <LoaderCircle size={18} className="category-spinner" />
              ) : (
                <Plus size={18} />
              )}

              {saving
                ? "Saving..."
                : editingId
                  ? "Update Category"
                  : "Add Category"}
            </button>
          </form>
        </div>

        {/* Categories Table */}
        <div className="category-list-panel">
          <div className="category-list-heading">
            <div>
              <h2>All Categories</h2>
              <p>Manage your existing categories.</p>
            </div>

            <span className="category-count">
              {categories.length} Categories
            </span>
          </div>

          {loading ? (
            <div className="category-loading">
              <LoaderCircle className="category-spinner" size={30} />
              <p>Loading categories...</p>
            </div>
          ) : categories.length === 0 ? (
            <div className="category-empty">
              <Tags size={35} />
              <p>No categories found.</p>
            </div>
          ) : (
            <div className="category-table-wrapper">
              <table className="category-admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Category Name</th>
                    <th>Category ID</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {categories.map((category, index) => (
                    <tr key={category.id}>
                      <td>{index + 1}</td>

                      <td>
                        <div className="category-name-cell">
                          <div className="category-small-icon">
                            <Tags size={17} />
                          </div>
                          <strong>{category.name}</strong>
                        </div>
                      </td>

                      <td className="category-id">
                        {category.id}
                      </td>

                      <td>
                        <div className="category-actions">
                          <button
                            type="button"
                            className="category-edit-button"
                            onClick={() => handleEdit(category)}
                            title="Edit category"
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            className="category-delete-button"
                            onClick={() => handleDelete(category.id)}
                            title="Delete category"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default CategoryManagement;
