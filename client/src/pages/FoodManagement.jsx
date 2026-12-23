
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Utensils,
  ArrowLeft,
  LoaderCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";

const initialForm = {
  name: "",
  description: "",
  price: "",
  image: "",
  categoryId: "",
};

function FoodManagement() {
  const [foods, setFoods] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");

    try {
      const [foodResponse, categoryResponse] = await Promise.all([
        api.get("/foods"),
        api.get("/categories"),
      ]);

      setFoods(foodResponse.data.foods || []);
      setCategories(categoryResponse.data.categories || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load food data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddForm = () => {
    setFormData(initialForm);
    setEditingId(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (food) => {
    setFormData({
      name: food.name,
      description: food.description,
      price: String(food.price),
      image: food.image || "",
      categoryId: food.categoryId,
    });

    setEditingId(food.id);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
      };

      if (editingId) {
        await api.put(`/foods/${editingId}`, payload);
        setSuccess("Food item updated successfully!");
      } else {
        await api.post("/foods", payload);
        setSuccess("Food item added successfully!");
      }

      setShowForm(false);
      setFormData(initialForm);
      setEditingId(null);

      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save food item. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this food item?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await api.delete(`/foods/${id}`);
      setSuccess("Food item deleted successfully!");
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete this food item."
      );
    }
  };

  const toggleAvailability = async (food) => {
    setError("");
    setSuccess("");

    try {
      await api.put(`/foods/${food.id}`, {
        available: !food.available,
      });

      setSuccess("Food availability updated!");
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update food availability."
      );
    }
  };

  return (
    <main className="food-management-page">
      <header className="food-management-header">
        <div>
          <Link to="/admin" className="food-back-link">
            <ArrowLeft size={17} /> Back to Dashboard
          </Link>

          <span className="food-management-eyebrow">
            FOODIEHUB ADMINISTRATION
          </span>

          <h1>Food Management</h1>

          <p>Manage your restaurant menu and food items.</p>
        </div>

        <button className="food-add-button" onClick={openAddForm}>
          <Plus size={19} /> Add New Food
        </button>
      </header>

      {error && (
        <div className="food-alert food-alert-error">
          {error}
        </div>
      )}

      {success && (
        <div className="food-alert food-alert-success">
          {success}
        </div>
      )}

      <section className="food-management-toolbar">
        <div className="food-management-search">
          <Search size={19} />
          <input
            type="text"
            placeholder="Search food items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="food-management-count">
          <Utensils size={19} />
          {foods.length} Total Food Items
        </div>
      </section>

      {showForm && (
        <section className="food-form-panel">
          <div className="food-form-heading">
            <div>
              <h2>{editingId ? "Edit Food Item" : "Add New Food"}</h2>
              <p>Enter the food details below.</p>
            </div>

            <button
              type="button"
              className="food-close-button"
              onClick={() => setShowForm(false)}
            >
              <X size={21} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="food-admin-form">
            <div className="food-form-grid">
              <div className="food-form-group">
                <label>Food Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Chicken Burger"
                  required
                />
              </div>

              <div className="food-form-group">
                <label>Price (PKR)</label>
                <input
                  name="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="e.g. 850"
                  required
                />
              </div>

              <div className="food-form-group">
                <label>Category</label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="food-form-group">
                <label>Image URL</label>
                <input
                  name="image"
                  type="url"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/food.jpg"
                />
              </div>

              <div className="food-form-group food-description-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe this delicious food..."
                  rows="3"
                  required
                />
              </div>
            </div>

            <div className="food-form-actions">
              <button
                type="button"
                className="food-cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="food-save-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Food"
                    : "Save Food"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="food-management-content">
        <div className="food-table-heading">
          <h2>Restaurant Menu Items</h2>
          <span>{filteredFoods.length} Items</span>
        </div>

        {loading ? (
          <div className="food-loading">
            <LoaderCircle className="food-spinner" size={30} />
            Loading food items...
          </div>
        ) : filteredFoods.length === 0 ? (
          <div className="food-empty">
            <Utensils size={38} />
            <h3>No food items found</h3>
            <p>Add a new food item or change your search.</p>
          </div>
        ) : (
          <div className="food-table-wrapper">
            <table className="food-admin-table">
              <thead>
                <tr>
                  <th>Food Item</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Availability</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredFoods.map((food) => (
                  <tr key={food.id}>
                    <td>
                      <div className="food-table-item">
                        {food.image ? (
                          <img
                            src={food.image}
                            alt={food.name}
                          />
                        ) : (
                          <div className="food-image-placeholder">
                            <Utensils size={22} />
                          </div>
                        )}

                        <div>
                          <strong>{food.name}</strong>
                          <span>
                            {food.description}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>{food.category?.name || "Uncategorized"}</td>

                    <td className="food-table-price">
                      Rs. {Number(food.price).toLocaleString("en-PK")}
                    </td>

                    <td>
                      <button
                        type="button"
                        className={
                          food.available
                            ? "food-status available"
                            : "food-status unavailable"
                        }
                        onClick={() => toggleAvailability(food)}
                      >
                        {food.available ? "Available" : "Unavailable"}
                      </button>
                    </td>

                    <td>
                      <div className="food-action-buttons">
                        <button
                          type="button"
                          className="food-edit-button"
                          title="Edit food"
                          onClick={() => openEditForm(food)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className="food-delete-button"
                          title="Delete food"
                          onClick={() => handleDelete(food.id)}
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
      </section>
    </main>
  );
}

export default FoodManagement;
