import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, RefreshCw, X } from "lucide-react";
import toast from "react-hot-toast";
import {
  createMarketPrice,
  getAllMarketPrices,
  updateMarketPrice,
  deleteMarketPrice,
} from "../../services/adminServices";

const CROP_NAMES = [
  "Wheat",
  "Rice",
  "Maize",
  "Cotton",
  "Sugarcane",
  "Mustard",
  "Soybean",
  "Potato",
  "Tomato",
  "Chickpea",
];

const CROP_CATEGORIES = ["Kharif", "Rabi", "Zaid"];

const initialForm = {
  cropName: "",
  category: "",
  price: "",
  unit: "Quintal",
  mandiName: "",
};

function AdminMarketPrices() {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const fetchPrices = async () => {
    try {
      setLoading(true);
      const response = await getAllMarketPrices();
      setPrices(response.data || []);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to load market prices"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditingId(item._id);
    setForm({
      cropName: item.cropName || "",
      category: item.category || "",
      price: item.price,
      unit: item.unit,
      mandiName: item.mandiName || "",
    });
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.cropName.trim() || !form.category.trim() || form.price === "") {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        ...form,
        cropName: form.cropName.trim(),
        category: form.category.trim(),
        price: Number(form.price),
        mandiName: form.mandiName.trim(),
      };

      if (editingId) {
        await updateMarketPrice(editingId, payload);
        toast.success("Market price updated successfully");
      } else {
        await createMarketPrice(payload);
        toast.success("Market price added successfully");
      }

      closeForm();
      await fetchPrices();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to save market price"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this market price?"
    );

    if (!confirmed) return;

    try {
      await deleteMarketPrice(id);
      toast.success("Market price deleted successfully");
      await fetchPrices();
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to delete market price"
      );
    }
  };

  const categories = [
    "All",
    ...new Set(prices.map((item) => item.category).filter(Boolean)),
  ];

  const filteredPrices = prices.filter((item) => {
    const matchesSearch =
      item.cropName.toLowerCase().includes(search.toLowerCase()) ||
      (item.mandiName || "").toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" || item.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1B4332]">
            Market Prices
          </h1>
          <p className="text-gray-500 mt-1">
            Add, update and manage current crop market prices.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={fetchPrices}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={openAddForm}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white hover:bg-emerald-800"
          >
            <Plus size={18} />
            Add Price
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <p className="text-sm text-gray-500">
          Total Market Price Entries
        </p>
        <h2 className="text-3xl font-bold text-[#1B4332] mt-1">
          {prices.length}
        </h2>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-[#1B4332]">
              {editingId ? "Edit Market Price" : "Add New Market Price"}
            </h2>

            <button
              type="button"
              onClick={closeForm}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Crop Name *
              </label>

              <select
                name="cropName"
                value={form.cropName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-700 bg-white"
                required
              >
                <option value="">Select Crop</option>

                {form.cropName &&
                  !CROP_NAMES.includes(form.cropName) && (
                    <option value={form.cropName}>
                      {form.cropName}
                    </option>
                  )}

                {CROP_NAMES.map((crop) => (
                  <option key={crop} value={crop}>
                    {crop}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-700 bg-white"
                required
              >
                <option value="">Select Category</option>

                {form.category &&
                  !CROP_CATEGORIES.includes(form.category) && (
                    <option value={form.category}>
                      {form.category}
                    </option>
                  )}

                {CROP_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price (₹) *
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                placeholder="Enter price"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-700"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unit *
              </label>

              <select
                name="unit"
                value={form.unit}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-700"
              >
                <option value="KG">Per KG</option>
                <option value="Quintal">Per Quintal</option>
                <option value="Ton">Per Ton</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mandi Name (Optional)
              </label>

              <input
                name="mandiName"
                value={form.mandiName}
                onChange={handleChange}
                placeholder="e.g. Local Mandi"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-700"
              />
            </div>

            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-3 rounded-xl bg-[#1B4332] text-white hover:bg-emerald-800 disabled:opacity-60"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Price"
                    : "Save Price"}
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-wrap gap-3 mb-5">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crop or mandi..."
            className="flex-1 min-w-[220px] border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-700"
          />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-700"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <p className="text-center py-10 text-gray-500">
            Loading market prices...
          </p>
        ) : filteredPrices.length === 0 ? (
          <p className="text-center py-10 text-gray-500">
            No market price entries found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F8FAF7] text-gray-600">
                <tr>
                  <th className="px-5 py-4">Crop</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Unit</th>
                  <th className="px-5 py-4">Mandi</th>
                  <th className="px-5 py-4">Last Updated</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredPrices.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {item.cropName}
                    </td>

                    <td className="px-5 py-4">
                      {item.category}
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#1B4332]">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4">{item.unit}</td>

                    <td className="px-5 py-4">
                      {item.mandiName || "—"}
                    </td>

                    <td className="px-5 py-4">
                      {new Date(item.updatedAt).toLocaleDateString("en-IN")}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditForm(item)}
                          className="p-2 rounded-lg text-blue-700 hover:bg-blue-50"
                          title="Edit"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(item._id)}
                          className="p-2 rounded-lg text-red-700 hover:bg-red-50"
                          title="Delete"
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
  );
}

export default AdminMarketPrices;