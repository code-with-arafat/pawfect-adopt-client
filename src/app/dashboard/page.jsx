"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { 
  PlusCircle, 
  HeartHandshake, 
  Dog, 
  Clock, 
  CheckCircle2, 
  ArrowRight 
} from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
          Hello, {user?.displayName || "Pet Lover"} 👋
        </h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">
          Welcome to your personal dashboard. Track applications and manage pet listings here.
        </p>
      </div>

      {/* Analytics Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        
        {/* Card 1 */}
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-400 block">Total Requests</span>
            <span className="text-xl font-bold text-gray-900">2</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-400 block">Pending Approvals</span>
            <span className="text-xl font-bold text-gray-900">1</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
            <Dog className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-400 block">My Listed Pets</span>
            <span className="text-xl font-bold text-gray-900">0</span>
          </div>
        </div>

      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <Link
          href="/dashboard/add-pet"
          className="group bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:border-emerald-200 transition-all flex items-start gap-4"
        >
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 group-hover:text-emerald-600 transition-colors text-sm">
                Add New Pet
              </h3>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              List a dog, cat, or other pets to find them a happy home.
            </p>
          </div>
        </Link>

        <Link
          href="/dashboard/my-requests"
          className="group bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:border-emerald-200 transition-all flex items-start gap-4"
        >
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-gray-900 group-hover:text-emerald-600 transition-colors text-sm">
                View Requests
              </h3>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Check application status and manage pending requests.
            </p>
          </div>
        </Link>

      </div>

    </div>
  );
}