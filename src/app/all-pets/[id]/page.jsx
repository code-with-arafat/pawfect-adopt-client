"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { dummyPets } from "@/data/pets";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { 
  MapPin, 
  Calendar, 
  Heart, 
  ArrowLeft, 
  CheckCircle, 
  X, 
  Phone, 
  Home, 
  FileText, 
  User, 
  Mail,
  ShieldCheck
} from "lucide-react";

export default function PetDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Find pet from dummy dataset
  const pet = dummyPets.find((p) => p.id === id) || dummyPets[0]; // Fallback to first pet if not found

  // Handle Adopt Button Click
  const handleOpenModal = () => {
    if (!user) {
      toast.error("Please login to submit an adoption request!");
      return router.push("/login");
    }
    setIsModalOpen(true);
  };

  // Handle Form Submission
  const handleSubmitRequest = (e) => {
    e.preventDefault();
    const form = e.target;
    const phone = form.phone.value;
    const address = form.address.value;
    const notes = form.notes.value;

    setSubmitting(true);

    // Simulated API call
    setTimeout(() => {
      toast.success(`Adoption request submitted for ${pet.name}!`);
      setSubmitting(false);
      setIsModalOpen(false);
      form.reset();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Back Link */}
        <Link
          href="/all-pets"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Pets</span>
        </Link>

        {/* Pet Details Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden grid grid-cols-1 md:grid-cols-2">
          
          {/* Left: Image Container */}
          <div className="relative h-72 md:h-full bg-gray-100">
            <img
              src={pet.image}
              alt={pet.name}
              className="w-full h-full object-cover"
            />
            <span
              className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full text-white shadow-md ${
                pet.adopted ? "bg-red-500" : "bg-emerald-500"
              }`}
            >
              {pet.adopted ? "Adopted" : "Available for Adoption"}
            </span>
          </div>

          {/* Right: Info Section */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h1 className="text-3xl font-extrabold text-gray-900">{pet.name}</h1>
                  <p className="text-emerald-600 font-semibold text-sm mt-0.5">{pet.breed}</p>
                </div>
                <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-lg">
                  {pet.category}
                </span>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-3 my-6">
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium uppercase">Age</p>
                    <p className="text-xs font-bold text-gray-800">{pet.age} {pet.age === 1 ? "Year" : "Years"}</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  <div>
                    <p className="text-[10px] text-gray-400 font-medium uppercase">Location</p>
                    <p className="text-xs font-bold text-gray-800">{pet.location}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-900 mb-2">About {pet.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {pet.shortDescription} {pet.name} is healthy, vaccinated, and ready to meet a warm, compassionate family.
                </p>
              </div>
            </div>

            {/* Adopt Button */}
            <button
              onClick={handleOpenModal}
              disabled={pet.adopted}
              className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg ${
                pet.adopted
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed shadow-none"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200"
              }`}
            >
              <Heart className="w-5 h-5 fill-current" />
              <span>{pet.adopted ? "Already Adopted" : "Adopt " + pet.name}</span>
            </button>
          </div>

        </div>

      </div>

      {/* ========================================================= */}
      {/* ADOPTION REQUEST MODAL */}
      {/* ========================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 max-h-[90vh] overflow-y-auto">
            
            {/* Close Modal Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md mb-2">
                <ShieldCheck className="w-3.5 h-3.5" /> Adoption Application
              </span>
              <h2 className="text-2xl font-bold text-gray-900">Adopt {pet.name}</h2>
              <p className="text-xs text-gray-500 mt-1">
                Please review your contact info and fill in the required adoption details.
              </p>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmitRequest} className="space-y-4">
              
              {/* User Name (Read Only) */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Applicant Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={user?.displayName || "Anonymous User"}
                    readOnly
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed focus:outline-none"
                  />
                </div>
              </div>

              {/* User Email (Read Only) */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Applicant Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={user?.email || ""}
                    readOnly
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 text-gray-500 cursor-not-allowed focus:outline-none"
                  />
                </div>
              </div>

              {/* Phone Number Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+880 1700-000000"
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Living Address Input */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Living Address</label>
                <div className="relative">
                  <Home className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="House no, Road no, Area, City"
                    className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                  />
                </div>
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Why do you want to adopt {pet.name}?
                </label>
                <div className="relative">
                  <textarea
                    name="notes"
                    rows="3"
                    required
                    placeholder="Tell us briefly about your experience with pets and home environment..."
                    className="w-full p-3 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 resize-none"
                  ></textarea>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl transition-all shadow-md shadow-emerald-200 text-sm disabled:opacity-50"
                >
                  {submitting ? "Submitting Application..." : "Submit Application"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}