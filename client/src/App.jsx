import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:5000/api/items";

const emptyForm = {
    itemName: "",
    itemType: "Lost",
    category: "",
    description: "",
    location: "",
    date: "",
    imageUrl: ""
};

function App() {
    const [items, setItems] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch all items from backend
    const fetchItems = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(API_URL);
            setItems(response.data.items || []);
        } catch (err) {
            setError("Unable to load items. Please check whether the backend is running.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add or update item
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await axios.put(`${API_URL}/${editingId}`, form);
                alert("Item updated successfully!");
            } else {
                await axios.post(API_URL, form);
                alert("Item added successfully!");
            }

            setForm(emptyForm);
            setEditingId(null);
            fetchItems();
        } catch (err) {
            alert(err.response?.data?.message || "Something went wrong.");
        }
    };

    // Load item details into form for editing
    const handleEdit = (item) => {
        setEditingId(item._id);

        setForm({
            itemName: item.itemName,
            itemType: item.itemType,
            category: item.category,
            description: item.description,
            location: item.location,
            date: item.date ? item.date.slice(0, 10) : "",
            imageUrl: item.imageUrl || ""
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Delete item
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) {
            return;
        }

        try {
            await axios.delete(`${API_URL}/${id}`);
            alert("Item deleted successfully!");
            fetchItems();
        } catch (err) {
            alert(err.response?.data?.message || "Unable to delete item.");
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setForm(emptyForm);
    };

    // Search and filter
    const filteredItems = items.filter((item) => {
        const matchesSearch =
            item.itemName.toLowerCase().includes(search.toLowerCase()) ||
            item.category.toLowerCase().includes(search.toLowerCase()) ||
            item.location.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || item.itemType === filter;

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="app">
            <header className="navbar">
                <a href="#" className="logo">find<span>IT</span></a>
                <a href="#report" className="nav-link">Report an Item</a>
            </header>

            <section className="hero">
                <p className="eyebrow">LOST SOMETHING? FOUND SOMETHING?</p>
                <h1>Lost it. Found it.<br />Find it with findIT.</h1>
                <p className="hero-text">
                    A simple place to report lost belongings and reconnect
                    people with their missing items.
                </p>
                <a href="#items" className="hero-button">Explore Items</a>
            </section>

            <main className="container">

                <section className="report-section" id="report">
                    <div className="section-heading">
                        <p className="eyebrow">CONTRIBUTE</p>
                        <h2>{editingId ? "Update Item" : "Report an Item"}</h2>
                        <p>Provide the details below to list an item.</p>
                    </div>

                    <form className="item-form" onSubmit={handleSubmit}>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Item Name</label>
                                <input
                                    name="itemName"
                                    value={form.itemName}
                                    onChange={handleChange}
                                    placeholder="e.g. Samsung Mobile"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Item Type</label>
                                <select
                                    name="itemType"
                                    value={form.itemType}
                                    onChange={handleChange}
                                >
                                    <option value="Lost">Lost</option>
                                    <option value="Found">Found</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Category</label>
                                <input
                                    name="category"
                                    value={form.category}
                                    onChange={handleChange}
                                    placeholder="Electronics, Documents..."
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Location</label>
                                <input
                                    name="location"
                                    value={form.location}
                                    onChange={handleChange}
                                    placeholder="Where was it lost or found?"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    value={form.date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Image URL (optional)</label>
                                <input
                                    name="imageUrl"
                                    value={form.imageUrl}
                                    onChange={handleChange}
                                    placeholder="Paste an image URL"
                                />
                            </div>

                            <div className="form-group full-width">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleChange}
                                    placeholder="Describe the item..."
                                    rows="4"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-actions">
                            <button className="primary-button" type="submit">
                                {editingId ? "Save Changes" : "Submit Item"}
                            </button>

                            {editingId && (
                                <button
                                    className="secondary-button"
                                    type="button"
                                    onClick={cancelEdit}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </section>

                <section className="items-section" id="items">
                    <div className="section-heading">
                        <p className="eyebrow">COMMUNITY LISTINGS</p>
                        <h2>Explore Lost & Found Items</h2>
                        <p>Browse items reported by the community.</p>
                    </div>

                    <div className="toolbar">
                        <input
                            className="search-input"
                            placeholder="Search by name, category or location..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="All">All Items</option>
                            <option value="Lost">Lost Items</option>
                            <option value="Found">Found Items</option>
                        </select>
                    </div>

                    {loading && <p className="message">Loading items...</p>}
                    {error && <p className="error-message">{error}</p>}

                    {!loading && !error && filteredItems.length === 0 && (
                        <p className="message">No items found.</p>
                    )}

                    <div className="item-grid">
                        {filteredItems.map((item) => (
                            <article className="item-card" key={item._id}>
                                {item.imageUrl ? (
                                    <img
                                        className="item-image"
                                        src={item.imageUrl}
                                        alt={item.itemName}
                                    />
                                ) : (
                                    <div className="image-placeholder">
                                        {item.itemName.charAt(0).toUpperCase()}
                                    </div>
                                )}

                                <div className="item-content">
                                    <div className="item-labels">
                                        <span className={`type-label ${item.itemType.toLowerCase()}`}>
                                            {item.itemType}
                                        </span>
                                        <span className="category-label">
                                            {item.category}
                                        </span>
                                    </div>

                                    <h3>{item.itemName}</h3>
                                    <p className="description">{item.description}</p>

                                    <div className="item-info">
                                        <p>📍 {item.location}</p>
                                        <p>📅 {item.date?.slice(0, 10)}</p>
                                        <p>Status: {item.status}</p>
                                    </div>

                                    <div className="card-actions">
                                        <button
                                            className="edit-button"
                                            onClick={() => handleEdit(item)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-button"
                                            onClick={() => handleDelete(item._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </main>

            <footer>
                <a href="#" className="logo">find<span>IT</span></a>
                <p>Helping people reconnect with their belongings.</p>
                <p>© 2026 findIT. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;