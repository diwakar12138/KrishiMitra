
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Users,
  ChevronLeft,
  ChevronRight,
  Sprout
} from "lucide-react";
import { getAllFarmers } from "../../services/adminServices";

function AdminFarmers() {
  const navigate = useNavigate();

  const [farmers, setFarmers] = useState([]);
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalFarmers, setTotalFarmers] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFarmers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllFarmers({
          page,
          limit: 10,
          search: appliedSearch,
        });

        setFarmers(response.data || []);
        setTotalFarmers(response.totalFarmers || 0);
        setTotalPages(response.totalPages || 1);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load farmers."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFarmers();
  }, [page, appliedSearch]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setAppliedSearch(search.trim());
  };

  return (
    <div>
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1B4332]">
            All Farmers
          </h1>
          <p className="text-gray-500 mt-2">
            Manage and view all registered farmers.
          </p>
        </div>

        <div className="bg-white rounded-xl border p-4 flex items-center gap-3">
          <Users className="text-emerald-700" size={24} />
          <div>
            <p className="text-xs text-gray-500">Total Farmers</p>
            <p className="text-xl font-bold text-[#1B4332]">
              {totalFarmers}
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSearch}
        className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6 flex gap-3"
      >
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by farmer name, email or phone..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-3 bg-[#1B4332] text-white rounded-xl font-semibold hover:bg-emerald-800 transition-colors duration-200"
        >
          Search
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-gray-500">
            Loading farmers...
          </div>
        ) : error ? (
          <div className="p-8 text-center text-red-600">
            {error}
          </div>
        ) : farmers.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No farmers found.
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-emerald-50 text-[#1B4332]">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold">Farmer</th>
                    <th className="px-6 py-4 text-sm font-semibold">Phone</th>
                    <th className="px-6 py-4 text-sm font-semibold">Location</th>
                    <th className="px-6 py-4 text-sm font-semibold">Farm Size</th>
                    <th className="px-6 py-4 text-sm font-semibold">Total Crops</th>
                    <th className="px-6 py-4 text-sm font-semibold">Joined</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {farmers.map((farmer) => (
                    <tr
                      key={farmer._id}
                      className="hover:bg-emerald-50/40 transition-colors duration-200"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {farmer.profileImage ? (
                            <img
                              src={farmer.profileImage}
                              alt={farmer.fullName}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                              {farmer.fullName?.charAt(0)?.toUpperCase()}
                            </div>
                          )}

                          <div>
                            <button
                              type="button"
                              onClick={() =>
                                navigate(`/admin/farmers/${farmer._id}`)
                              }
                              className="font-semibold text-[#1B4332] hover:text-emerald-600 hover:underline underline-offset-4 decoration-2 transition-all duration-200 hover:scale-[1.04] origin-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-sm"
                            >
                              {farmer.fullName}
                            </button>

                            <p className="text-xs text-gray-500">
                              {farmer.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {farmer.phone || "—"}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {[farmer.village, farmer.district, farmer.state]
                          .filter(Boolean)
                          .join(", ") || "Not provided"}
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {farmer.farmSize
                          ? `${farmer.farmSize} ${farmer.farmSizeUnit || "Acre"}`
                          : "Not provided"}
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-full text-sm font-semibold">
                          <Sprout size={15} />
                          {farmer.totalCrops || 0}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-gray-600">
                        {farmer.createdAt
                          ? new Date(farmer.createdAt).toLocaleDateString("en-IN")
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap justify-between items-center gap-4 p-5 border-t">
              <p className="text-sm text-gray-500">
                Showing {(page - 1) * 10 + 1}–
                {Math.min(page * 10, totalFarmers)} of {totalFarmers} farmers
              </p>

              <div className="flex items-center gap-3">
                <button
                  disabled={page === 1}
                  onClick={() => setPage((prev) => prev - 1)}
                  className="p-2 rounded-lg border disabled:opacity-40 hover:bg-gray-50 transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>

                <span className="text-sm font-semibold text-gray-700">
                  Page {page} of {totalPages}
                </span>

                <button
                  disabled={page === totalPages}
                  onClick={() => setPage((prev) => prev + 1)}
                  className="p-2 rounded-lg border disabled:opacity-40 hover:bg-gray-50 transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminFarmers;
