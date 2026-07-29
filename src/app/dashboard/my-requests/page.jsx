"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import axiosPublic from "@/lib/axios";
import toast from "react-hot-toast";
import { 
  HeartHandshake, 
  Trash2, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  MapPin, 
  Phone, 
  Calendar,
  Dog,
  Loader2
} from "lucide-react";

export default function MyRequestsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Protected route check & Fetch user's adoption requests
  useEffect(() => {
    if (!authLoading && !user) {
      toast.error("Please login to view your adoption requests!");
      router.push("/login");
      return;
    }

    if (user?.email) {
      const fetchMyRequests = async () => {
        try {
          setLoading(true);
          const res = await axiosPublic.get(`/my-requests?email=${user.email}`);
          setRequests(res.data);
        } catch (error) {
          console.error("Error fetching requests:", error);
          toast.error("Failed to load your adoption requests!");
        } finally {
          setLoading(false);
        }
      };

      fetchMyRequests();
    }
  }, [user, authLoading, router]);

  // Cancel / Delete request handler
  const handleCancelRequest = async (id, petName) => {
    const confirmCancel = window.confirm(
      `Are you sure you want to cancel the request for ${petName}?`
    );
    if (!confirmCancel) return;

    try {
      const res = await axiosPublic.delete(`/adoption-requests/${id}`);

      if (res.data.deletedCount > 0 || res.data.acknowledged) {
        const updated = requests.filter((req) => req._id !== id);
        setRequests(updated);
        toast.success(`Adoption request for ${petName} was canceled.`);
      }
    } catch (error) {
      console.error("Error canceling request:", error);
      toast.error("Failed to cancel request. Please try again!");
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mb-2">
              <HeartHandshake className="w-3.5 h-3.5" /> Track Applications
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900">My Adoption Requests</h1>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Manage and track the status of all your pet adoption applications.
            </p>
          </div>

          <Link
            href="/all-pets"
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-emerald-200 text-sm self-start sm:self-auto"
          >
            <Dog className="w-4 h-4" />
            <span>Adopt More Pets</span>
          </Link>
        </div>

        {/* Requests Table / Cards Container */}
        {requests.length > 0 ? (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                
                {/* Table Header */}
                <thead>
                  <tr className="bg-gray-50/70 border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4 px-6">Pet Info</th>
                    <th className="py-4 px-6">Contact Info</th>
                    <th className="py-4 px-6">Applied Date</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Action</th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody className="divide-y divide-gray-100 text-sm">
                  {requests.map((req) => (
                    <tr key={req._id} className="hover:bg-gray-50/50 transition-colors">
                      
                      {/* Pet Info */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img
                            src={req.petImage}
                            alt={req.petName}
                            className="w-12 h-12 rounded-xl object-cover border border-gray-100"
                          />
                          <div>
                            <Link
                              href={`/all-pets/${req.petId}`}
                              className="font-bold text-gray-900 hover:text-emerald-600 transition-colors"
                            >
                              {req.petName}
                            </Link>
                            <span className="block text-xs text-gray-400">{req.petCategory}</span>
                          </div>
                        </div>
                      </td>

                      {/* Contact Info */}
                      <td className="py-4 px-6">
                        <div className="space-y-1 text-xs text-gray-600">
                          <div className="flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-gray-400" />
                            <span>{req.phone}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-gray-400" />
                            <span className="truncate max-w-[180px]">{req.address}</span>
                          </div>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="py-4 px-6 text-xs text-gray-500 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gray-400" />
                          <span>
                            {req.createdAt
                              ? new Date(req.createdAt).toLocaleDateString()
                              : "N/A"}
                          </span>
                        </div>
                      </td>

                      {/* Status Badge */}
                      <td className="py-4 px-6 whitespace-nowrap">
                        {req.status === "Pending" && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60">
                            <Clock className="w-3.5 h-3.5" /> Pending
                          </span>
                        )}
                        {req.status === "Approved" && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                          </span>
                        )}
                        {req.status === "Rejected" && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-700 border border-red-200/60">
                            <XCircle className="w-3.5 h-3.5" /> Rejected
                          </span>
                        )}
                      </td>

                      {/* Action */}
                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <button
                          onClick={() => handleCancelRequest(req._id, req.petName)}
                          className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                          title="Cancel Application"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            <HeartHandshake className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800">No Adoption Requests Yet</h3>
            <p className="text-xs text-gray-500 mt-1 mb-6 max-w-sm mx-auto">
              You haven't applied to adopt any pets. Explore our listings to find a companion.
            </p>
            <Link
              href="/all-pets"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-all shadow-md shadow-emerald-200 text-sm"
            >
              Browse All Pets
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}