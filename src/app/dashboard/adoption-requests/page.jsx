"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import axiosPublic from "@/lib/axios";
import toast from "react-hot-toast";
import { 
  HeartHandshake, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Phone, 
  MapPin, 
  User, 
  Mail, 
  FileText, 
  Loader2 
} from "lucide-react";

export default function AdoptionRequestsManagementPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  // Protected Route Check & Fetch Requests for Owner's Pets
  useEffect(() => {
    if (!authLoading && !user) {
      toast.error("Please login to manage adoption requests!");
      router.push("/login");
      return;
    }

    if (user?.email) {
      fetchOwnerRequests();
    }
  }, [user, authLoading, router]);

  const fetchOwnerRequests = async () => {
    try {
      setLoading(true);
      // Fetches adoption requests received for pets listed by this user
      const res = await axiosPublic.get(`/owner-requests?email=${user.email}`);
      setRequests(res.data);
    } catch (error) {
      console.error("Error fetching requests:", error);
      toast.error("Failed to load adoption requests!");
    } finally {
      setLoading(false);
    }
  };

  // Status Change Handler (Approve / Reject)
  const handleStatusChange = async (requestId, newStatus, petName) => {
    setActionLoading(requestId);

    try {
      const res = await axiosPublic.patch(`/adoption-requests/${requestId}`, {
        status: newStatus,
      });

      if (res.data.modifiedCount > 0 || res.data.acknowledged) {
        toast.success(`Request for ${petName} marked as ${newStatus}!`);
        
        // Update Local State UI
        setRequests((prev) =>
          prev.map((req) =>
            req._id === requestId ? { ...req, status: newStatus } : req
          )
        );
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status. Please try again!");
    } finally {
      setActionLoading(null);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-6 p-4 sm:p-6">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mb-2">
          <HeartHandshake className="w-3.5 h-3.5" /> Applications Received
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900">Manage Adoption Requests</h1>
        <p className="text-xs text-gray-500 mt-1">
          Review applications from adopters and update their request status.
        </p>
      </div>

      {/* Requests List Container */}
      {requests.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {requests.map((req) => (
            <div
              key={req._id}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-emerald-100 transition-all"
            >
              
              {/* Pet & Applicant Details */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto">
                <img
                  src={req.petImage}
                  alt={req.petName}
                  className="w-20 h-20 rounded-2xl object-cover border border-gray-100 flex-shrink-0"
                />

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-gray-900 text-base">{req.petName}</h3>
                    <span className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">
                      {req.petCategory}
                    </span>
                  </div>

                  {/* Applicant Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-600">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-gray-400" />
                      <span className="font-medium text-gray-800">{req.applicantName}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-gray-400" />
                      <span>{req.applicantEmail}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-gray-400" />
                      <span>{req.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span className="truncate max-w-[180px]">{req.address}</span>
                    </div>
                  </div>

                  {/* Notes */}
                  {req.notes && (
                    <div className="text-[11px] text-gray-500 bg-gray-50 p-2 rounded-xl flex items-start gap-1.5 border border-gray-100 mt-1">
                      <FileText className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <p className="line-clamp-2">"{req.notes}"</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Status & Action Buttons */}
              <div className="flex flex-col sm:flex-row md:flex-col items-end justify-between w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 border-gray-100 gap-3">
                
                {/* Current Status Badge */}
                <div>
                  {req.status === "Pending" && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60">
                      <Clock className="w-3.5 h-3.5" /> Pending Approval
                    </span>
                  )}
                  {req.status === "Approved" && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                    </span>
                  )}
                  {req.status === "Rejected" && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200/60">
                      <XCircle className="w-3.5 h-3.5" /> Rejected
                    </span>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleStatusChange(req._id, "Approved", req.petName)}
                    disabled={actionLoading === req._id || req.status === "Approved"}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition-all shadow-sm shadow-emerald-200 cursor-pointer"
                  >
                    {actionLoading === req._id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    <span>Approve</span>
                  </button>

                  <button
                    onClick={() => handleStatusChange(req._id, "Rejected", req.petName)}
                    disabled={actionLoading === req._id || req.status === "Rejected"}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-50 hover:bg-red-100 disabled:opacity-50 text-red-600 rounded-xl text-xs font-semibold transition-all border border-red-200/60 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
          <HeartHandshake className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-gray-800">No Adoption Requests Received</h3>
          <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
            You haven't received any adoption requests for your pets yet.
          </p>
        </div>
      )}

    </div>
  );
}