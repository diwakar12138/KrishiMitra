
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Sprout,
  LogOut,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function AdminSidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
      end: true,
    },
    {
      name: "All Farmers",
      path: "/admin/farmers",
      icon: Users,
    },
    {
      name: "All Crops",
      path: "/admin/crops",
      icon: Sprout,
    },
    {
      name: "Market Prices",
      path: "/admin/market-prices",
      icon: TrendingUp,
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="w-64 min-h-screen bg-[#1B4332] text-white flex flex-col">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold">
          Krishi<span className="text-emerald-300">Mitra</span>
        </h1>
        <p className="text-xs text-emerald-200 mt-1">
          ADMINISTRATION PANEL
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <p className="text-xs text-emerald-300 font-semibold px-3 mb-4">
          MENU
        </p>

        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  isActive
                    ? "bg-white text-[#1B4332] font-semibold"
                    : "text-emerald-100 hover:bg-white/10"
                }`
              }
            >
              <Icon size={19} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-emerald-100 hover:bg-red-500/20 hover:text-white transition"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
