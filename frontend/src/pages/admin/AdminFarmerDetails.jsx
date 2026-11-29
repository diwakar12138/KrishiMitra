
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getFarmerDetails } from "../../services/adminServices";

function AdminFarmerDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [farmer, setFarmer] = useState(null);
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getFarmerDetails(id);

        const result = response.data;

        setFarmer(result);
        setCrops(result.crops || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Failed to load farmer details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500">
        Loading farmer details...
      </div>
    );
  }

  if (error || !farmer) {
    return (
      <div className="text-center py-20">
        <p className="text-red-600 mb-4">
          {error || "Farmer not found."}
        </p>

        <button
          onClick={() => navigate("/admin/farmers")}
          className="px-5 py-2 bg-[#1B4332] text-white rounded-lg"
        >
          Back to Farmers
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#1B4332]">
            Farmer Details
          </h1>
          <p className="text-gray-500 mt-1">
            Complete information about this farmer.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/farmers")}
          className="px-4 py-2 bg-[#1B4332] text-white rounded-lg hover:bg-green-800"
        >
          Back to Farmers
        </button>
      </div>

      {/* Farmer Profile */}
      <div className="bg-white rounded-xl shadow-sm border p-6">

        <div className="flex items-center gap-5 mb-6">

          {farmer.profileImage ? (
            <img
              src={farmer.profileImage}
              alt={farmer.fullName}
              className="w-20 h-20 rounded-full object-cover"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-green-100 text-[#1B4332] flex items-center justify-center text-3xl font-bold">
              {farmer.fullName?.charAt(0)?.toUpperCase() || "F"}
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold text-[#1B4332]">
              {farmer.fullName}
            </h2>
            <p className="text-gray-500">
              {farmer.email}
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <Detail label="Phone Number" value={farmer.phone} />

          <Detail label="State" value={farmer.state} />

          <Detail label="District" value={farmer.district} />

          <Detail label="Village" value={farmer.village} />

          <Detail
            label="Farm Size"
            value={
              farmer.farmSize
                ? `${farmer.farmSize} ${farmer.farmSizeUnit || "Acre"}`
                : "Not provided"
            }
          />

          <Detail
            label="Joined On"
            value={
              farmer.createdAt
                ? new Date(farmer.createdAt).toLocaleDateString("en-IN")
                : "—"
            }
          />

        </div>
      </div>

      {/* Farmer Crops */}
      <div>

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-2xl font-bold text-[#1B4332]">
            Crops Added by Farmer
          </h2>

          <span className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold">
            {farmer.totalCrops || crops.length} Crops
          </span>

        </div>

        {crops.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center text-gray-500 border">
            This farmer has not added any crops yet.
          </div>
        ) : (

          <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">

            <table className="w-full text-sm text-left">

              <thead className="bg-[#F8FAF7] text-gray-600">
                <tr>
                  <th className="px-5 py-4">Crop</th>
                  <th className="px-5 py-4">Variety</th>
                  <th className="px-5 py-4">Season</th>
                  <th className="px-5 py-4">Area</th>
                  <th className="px-5 py-4">Sowing Date</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {crops.map((crop) => (
                  <tr key={crop._id} className="hover:bg-gray-50">

                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {crop.cropName}
                    </td>

                    <td className="px-5 py-4">
                      {crop.cropVariety || "—"}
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
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${crop.status === "Growing"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                        }`}>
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

    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-1">
        {label}
      </p>

      <p className="font-semibold text-gray-800">
        {value || "—"}
      </p>
    </div>
  );
}

export default AdminFarmerDetails;
