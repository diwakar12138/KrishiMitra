
import { useEffect, useState } from "react";
import { getAllCrops } from "../../services/adminServices";

function AdminCrops() {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCrops = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllCrops();
      setCrops(response.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load crops"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#1B4332]">
            All Crops
          </h1>
          <p className="text-gray-500 mt-1">
            View all crops added by registered farmers.
          </p>
        </div>

        <button
          onClick={fetchCrops}
          className="px-4 py-2 bg-[#1B4332] text-white rounded-lg hover:bg-green-800"
        >
          Refresh
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <p className="text-sm text-gray-500">Total Crops</p>
        <h2 className="text-3xl font-bold text-[#1B4332] mt-1">
          {crops.length}
        </h2>
      </div>

      {loading ? (
        <p className="text-center py-10 text-gray-500">
          Loading crops...
        </p>
      ) : error ? (
        <div className="text-center py-10 text-red-600">
          {error}
        </div>
      ) : crops.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center text-gray-500">
          No crops have been added yet.
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F8FAF7] text-gray-600">
              <tr>
                <th className="px-5 py-4">Crop</th>
                <th className="px-5 py-4">Farmer</th>
                <th className="px-5 py-4">Season</th>
                <th className="px-5 py-4">Area</th>
                <th className="px-5 py-4">Sowing Date</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {crops.map((crop) => (
                <tr key={crop._id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-gray-800">
                      {crop.cropName}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {crop.cropVariety || "—"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {crop.farmer?.fullName || "Unknown"}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {crop.farmer?.email || "—"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    {crop.season || "—"}
                  </td>

                  <td className="px-5 py-4">
                    {crop.area || "—"} {crop.areaUnit || ""}
                  </td>

                  <td className="px-5 py-4">
                    {crop.sowingDate
                      ? new Date(crop.sowingDate).toLocaleDateString("en-IN")
                      : "—"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        crop.status === "Growing"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {crop.status || "Unknown"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminCrops;
