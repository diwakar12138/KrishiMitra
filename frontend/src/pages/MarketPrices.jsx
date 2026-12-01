
import { useEffect, useState } from "react";
import { RefreshCw, TrendingUp, Search } from "lucide-react";
import toast from "react-hot-toast";
import { getFarmerMarketPrices } from "../services/marketPriceServices";

function MarketPrices() {
  const [prices, setPrices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const fetchPrices = async () => {
    try {
      setLoading(true);
      const response = await getFarmerMarketPrices();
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
    <div className="min-h-screen bg-[#F8FAF7] px-4 py-8 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-700 mb-2">
              <TrendingUp size={22} />
              <span className="font-semibold text-sm">Market Updates</span>
            </div>

            <h1 className="text-3xl font-bold text-[#1B4332]">
              Current Market Prices
            </h1>

            <p className="text-gray-500 mt-2">
              Check the latest crop prices shared by KrishiMitra administration.
            </p>
          </div>

          <button
            onClick={fetchPrices}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white hover:bg-emerald-800 disabled:opacity-60"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p className="text-sm text-gray-500">Available Crop Prices</p>
            <h2 className="text-3xl font-bold text-[#1B4332] mt-2">
              {prices.length}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <p className="text-sm text-gray-500">Price Information</p>
            <p className="text-sm font-medium text-emerald-700 mt-3">
              Updated by KrishiMitra Admin
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="relative flex-1 min-w-[220px]">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search crop or mandi..."
                className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-green-700"
              />
            </div>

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
            <p className="text-center py-12 text-gray-500">
              Loading market prices...
            </p>
          ) : filteredPrices.length === 0 ? (
            <div className="text-center py-12">
              <TrendingUp size={35} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-600 font-medium">
                No market prices available.
              </p>
              <p className="text-gray-400 text-sm mt-1">
                Please check again later.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredPrices.map((item) => (
                <div
                  key={item._id}
                  className="border border-gray-100 rounded-2xl p-5 hover:shadow-md transition bg-white"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-[#1B4332]">
                        {item.cropName}
                      </h3>
                      <span className="inline-block mt-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
                        {item.category}
                      </span>
                    </div>

                    <TrendingUp size={22} className="text-emerald-600" />
                  </div>

                  <div className="mt-5">
                    <p className="text-sm text-gray-500">Market Price</p>
                    <p className="text-2xl font-bold text-[#1B4332] mt-1">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </p>
                    <p className="text-sm text-gray-500">Per {item.unit}</p>
                  </div>

                  <div className="border-t border-gray-100 mt-5 pt-4 space-y-2">
                    <p className="text-sm text-gray-600">
                      <span className="font-semibold">Mandi:</span>{" "}
                      {item.mandiName || "Not specified"}
                    </p>

                    <p className="text-xs text-gray-400">
                      Updated:{" "}
                      {item.updatedAt
                        ? new Date(item.updatedAt).toLocaleDateString("en-IN")
                        : "—"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MarketPrices;
