import { useEffect, useState } from "react";
import {
  Users,
  Sprout,
  TrendingUp,
  CheckCircle,
  MapPin,
  RefreshCw,
} from "lucide-react";
import { getDashboardStats } from "../../services/adminServices";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDashboardStats();
      setStats(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statCards = [
    {
      title: "Total Farmers",
      value: stats?.totalFarmers ?? 0,
      icon: Users,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Total Crops",
      value: stats?.totalCrops ?? 0,
      icon: Sprout,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Growing Crops",
      value: stats?.growingCrops ?? 0,
      icon: TrendingUp,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Harvested Crops",
      value: stats?.harvestedCrops ?? 0,
      icon: CheckCircle,
      color: "bg-purple-100 text-purple-700",
    },
    {
      title: "Total States",
      value: stats?.totalStates ?? 0,
      icon: MapPin,
      color: "bg-rose-100 text-rose-700",
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#1B4332]">
            Admin Dashboard
          </h1>
          <p className="text-gray-500 mt-2">
            Overview of farmers and farming activities.
          </p>
        </div>

        <button
          onClick={fetchStats}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1B4332] text-white hover:bg-emerald-800 disabled:opacity-60"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-2xl p-10 text-center text-gray-500">
          Loading dashboard statistics...
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-5">
          <p className="text-red-700">{error}</p>
          <button
            onClick={fetchStats}
            className="mt-3 text-sm font-semibold text-red-700 underline"
          >
            Try Again
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {statCards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm font-medium">
                        {card.title}
                      </p>

                      <h2 className="text-3xl font-bold text-gray-800 mt-3">
                        {card.value}
                      </h2>
                    </div>

                    <div className={`p-4 rounded-xl ${card.color}`}>
                      <Icon size={25} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#1B4332]">
              Welcome to KrishiMitra Admin
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Monitor registered farmers, their crops, and overall farming
              activity from this administration panel.
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;