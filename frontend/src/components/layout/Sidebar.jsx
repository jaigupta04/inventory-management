import { Boxes, LayoutDashboard, LogOut, ShieldAlert } from "lucide-react";
import { NavLink } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext.jsx";
import { cn } from "../../utils/cn.js";

const navigationItems = [
  {
    label: "Dashboard",
    to: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Inventory",
    to: "/products",
    icon: Boxes,
  },
  {
    label: "Low Stock",
    to: "/low-stock",
    icon: ShieldAlert,
  },
];

export function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-30 bg-slate-950/30 backdrop-blur-sm transition md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex h-screen w-[290px] flex-col overflow-y-auto border-r border-slate-200 bg-white px-8 py-8 transition md:sticky md:top-0 md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg">
            <Boxes size={26} />
          </div>
          <div>
            <p className="text-3xl font-bold tracking-tight text-slate-950">InvenTrack</p>
            <p className="text-sm text-slate-500">Inventory command center</p>
          </div>
        </div>

        <nav className="mt-10 space-y-3">
          {navigationItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-2xl px-5 py-4 text-lg font-medium transition",
                  isActive
                    ? "bg-slate-950 text-white shadow-lg"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
                )
              }
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="panel mt-auto p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-lg font-bold text-rose-500">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <p className="font-semibold text-slate-900">{user?.name}</p>
              <p className="text-sm text-slate-500">{user?.role}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-950"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
