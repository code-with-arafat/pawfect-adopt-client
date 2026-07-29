"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  LayoutDashboard, 
  PlusCircle, 
  HeartHandshake, 
  Dog, 
  Inbox, // <-- New Icon Added for Adoption Requests received
  Home, 
  LogOut, 
  Loader2,
  ChevronRight
} from "lucide-react";
import toast from "react-hot-toast";

export default function DashboardLayout({ children }) {
  const { user, loading, logoutUser } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      toast.error("Please login to access the dashboard!");
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success("Logged out successfully!");
      router.push("/");
    } catch (error) {
      toast.error("Failed to log out");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  const navLinks = [
    {
      name: "Overview",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Add Pet",
      href: "/dashboard/add-pet",
      icon: PlusCircle,
    },
    {
      name: "My Added Pets",
      href: "/dashboard/my-listings",
      icon: Dog,
    },
    {
      name: "My Requests",
      href: "/dashboard/my-requests",
      icon: HeartHandshake,
    },
    // NEW: Adoption Requests for pets uploaded by this user
    {
      name: "Adoption Requests",
      href: "/dashboard/adoption-requests",
      icon: Inbox,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      
      {/* Sidebar Component */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-100 flex-shrink-0">
        <div className="p-6 flex flex-col h-full justify-between">
          <div>
            
            {/* User Profile Info */}
            <div className="flex items-center gap-3 p-3 bg-emerald-50/60 rounded-2xl mb-6">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || "User"}
                  className="w-10 h-10 rounded-full object-cover border border-emerald-200"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                  {user?.displayName ? user.displayName.charAt(0).toUpperCase() : "U"}
                </div>
              )}
              <div className="overflow-hidden">
                <h4 className="text-sm font-bold text-gray-900 truncate">
                  {user?.displayName || "User"}
                </h4>
                <p className="text-[11px] text-gray-500 truncate">{user?.email}</p>
              </div>
            </div>

            {/* Sidebar Navigation Items */}
            <nav className="space-y-1.5">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 mb-2 block">
                Dashboard Menu
              </span>
              
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-md shadow-emerald-200"
                        : "text-gray-600 hover:bg-gray-100/70 hover:text-gray-900"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4" />
                      <span>{link.name}</span>
                    </div>
                    {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Controls */}
          <div className="pt-6 border-t border-gray-100 mt-6 space-y-1.5">
            <Link
              href="/"
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-600 hover:bg-gray-100/70 transition-all"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>

        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {children}
      </main>

    </div>
  );
}