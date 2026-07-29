"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import axiosPublic from "@/lib/axios";
import toast from "react-hot-toast";
import { 
  PlusCircle, 
  Dog, 
  Trash2, 
  Edit, 
  Loader2, 
  MapPin, 
  Calendar 
} from "lucide-react";

export default function MyPetsPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [myPets, setMyPets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Protected route check & Fetch user's added pets
  useEffect(() => {
    if (!authLoading && !user) {
      toast.error("Please login to view your added pets!");
      router.push("/login");
      return;
    }

    if (user?.email) {
      const fetchMyPets = async () => {
        try {
          setLoading(true);
          const res = await axiosPublic.get(`/my-pets?email=${user.email}`);
          setMyPets(res.data);
        } catch (error) {
          console.error("Error fetching my pets:", error);
          toast.error("Failed to load your pets!");
        } finally {
          setLoading(false);
        }
      };

      fetchMyPets();
    }
  }, [user, authLoading, router]);

  // Delete pet handler
  const handleDeletePet = async (id, name) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${name} from your listings?`
    );
    if (!confirmDelete) return;

    try {
      const res = await axiosPublic.delete(`/pets/${id}`);

      if (res.data.deletedCount > 0 || res.data.acknowledged) {
        const remainingPets = myPets.filter((pet) => pet._id !== id);
        setMyPets(remainingPets);
        toast.success(`${name} has been removed successfully.`);
      }
    } catch (error) {
      console.error("Error deleting pet:", error);
      toast.error("Failed to delete pet. Please try again!");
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">My Added Pets</h1>
          <p className="text-xs text-gray-500 mt-1">
            Manage, edit, or remove the pets you have listed for adoption.
          </p>
        </div>
        <Link
          href="/dashboard/add-pet"
          className="inline-flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shadow-emerald-200 self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Pet</span>
        </Link>
      </div>

      {/* Content Section */}
      {myPets.length > 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              
              {/* Table Header */}
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-100 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  <th className="py-4 px-6">Pet</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Location</th>
                  <th className="py-4 px-6">Added Date</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-100 text-sm">
                {myPets.map((pet) => (
                  <tr key={pet._id} className="hover:bg-gray-50/50 transition-colors">
                    
                    {/* Pet Info */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={pet.image || pet.petImage}
                          alt={pet.name || pet.petName}
                          className="w-12 h-12 rounded-xl object-cover border border-gray-100"
                        />
                        <div>
                          <Link
                            href={`/all-pets/${pet._id}`}
                            className="font-bold text-gray-900 hover:text-emerald-600 transition-colors"
                          >
                            {pet.name || pet.petName}
                          </Link>
                          <span className="block text-xs text-gray-400">
                            Age: {pet.age || "N/A"}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-6 text-xs text-gray-600 font-medium">
                      <span className="bg-gray-100 px-2.5 py-1 rounded-lg">
                        {pet.category || pet.petCategory}
                      </span>
                    </td>

                    {/* Location */}
                    <td className="py-4 px-6 text-xs text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span>{pet.location || "N/A"}</span>
                      </div>
                    </td>

                    {/* Added Date */}
                    <td className="py-4 px-6 text-xs text-gray-500 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>
                          {pet.createdAt
                            ? new Date(pet.createdAt).toLocaleDateString()
                            : "N/A"}
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        {/* Edit Button */}
                        <Link
                          href={`/dashboard/edit-pet/${pet._id}`}
                          className="p-2 rounded-xl text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all"
                          title="Edit Pet Info"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>

                        {/* Delete Button */}
                        <button
                          onClick={() => handleDeletePet(pet._id, pet.name || pet.petName)}
                          className="p-2 rounded-xl text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
          <Dog className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-gray-800">No Pets Added Yet</h3>
          <p className="text-xs text-gray-500 mt-1 mb-6 max-w-xs mx-auto">
            You haven't listed any pets for adoption yet.
          </p>
          <Link
            href="/dashboard/add-pet"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl text-xs transition-all shadow-md shadow-emerald-200"
          >
            <PlusCircle className="w-4 h-4" />
            Add Your First Pet
          </Link>
        </div>
      )}

    </div>
  );
}