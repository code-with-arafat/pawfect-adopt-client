"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import axiosPublic from "@/lib/axios";
import toast from "react-hot-toast";
import { 
  PlusCircle, 
  Dog, 
  MapPin, 
  Calendar, 
  Image as ImageIcon, 
  Tag, 
  Heart,
  Loader2 
} from "lucide-react";

function AddPetPage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  // Redirect if user is not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      toast.error("Please login first to add a pet!");
      router.push("/login");
    }
  }, [user, authLoading, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    
    const petData = {
      name: form.name.value,
      category: form.category.value,
      breed: form.breed.value,
      age: Number(form.age.value),
      gender: form.gender.value,
      location: form.location.value,
      image: form.image.value,
      shortDescription: form.shortDescription.value,
      addedByEmail: user?.email,
      addedByName: user?.displayName || "User",
      adopted: false,
      createdAt: new Date().toISOString(),
    };

    setSubmitting(true);

    try {
      // Direct API hit to Express/MongoDB backend
      const res = await axiosPublic.post("/pets", petData);
      
      if (res.data.insertedId || res.data.acknowledged) {
        toast.success(`${petData.name} has been successfully added for adoption!`);
        form.reset();
        router.push("/all-pets");
      }
    } catch (error) {
      console.error("Error adding pet:", error);
      toast.error("Failed to add pet. Please try again!");
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mb-3">
            <Heart className="w-3.5 h-3.5 fill-current" /> Give a Loving Home
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900">Add a Pet for Adoption</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-md mx-auto">
            Fill in the details below to help a furry or feathered friend find their forever family.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Grid 1: Name & Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Pet Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Pet Name *</label>
                <div className="relative">
                  <Dog className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Charlie"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Category *</label>
                <div className="relative">
                  <Tag className="w-4 h-4 text-gray-400 absolute left-3.5 top-3 z-10" />
                  <select
                    name="category"
                    required
                    defaultValue="Dog"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white text-gray-700 cursor-pointer"
                  >
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Bird">Bird</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Grid 2: Breed & Age */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Breed */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Breed *</label>
                <input
                  type="text"
                  name="breed"
                  required
                  placeholder="e.g. Labrador / Local Mix"
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>

              {/* Age */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Age (in Years) *</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="number"
                    name="age"
                    min="0"
                    step="0.5"
                    required
                    placeholder="e.g. 2"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

            </div>

            {/* Grid 3: Gender & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Gender */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Gender *</label>
                <select
                  name="gender"
                  required
                  defaultValue="Male"
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white text-gray-700 cursor-pointer"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Location / City *</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder="e.g. Rajshahi"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

            </div>

            {/* Image URL */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Pet Photo URL *</label>
              <div className="relative">
                <ImageIcon className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  type="url"
                  name="image"
                  required
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Short Description */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Pet Description & Health Info *</label>
              <textarea
                name="shortDescription"
                rows="4"
                required
                placeholder="Share about its temperament, vaccination status, habits, or special care requirements..."
                className="w-full p-3.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 rounded-xl transition-all shadow-md shadow-emerald-200 text-sm flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Adding Pet...</span>
                </>
              ) : (
                <>
                  <PlusCircle className="w-4 h-4" />
                  <span>Submit Pet Listing</span>
                </>
              )}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default AddPetPage;