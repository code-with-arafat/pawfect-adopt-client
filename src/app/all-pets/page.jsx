"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import axiosPublic from "@/lib/axios";
import { Search, Filter, ArrowUpDown, MapPin, Calendar, Heart, Dog, Loader2 } from "lucide-react";

export default function AllPetsPage() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortByAge, setSortByAge] = useState("default");

  const categories = ["All", "Dog", "Cat", "Rabbit", "Bird"];

  // Backend API থেকে ডাটা লোড করা
  useEffect(() => {
    const fetchPets = async () => {
      try {
        setLoading(true);
        const res = await axiosPublic.get("/pets");
        setPets(res.data);
      } catch (error) {
        console.error("Failed to fetch pets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  // Filter and Sort logic
  const filteredPets = useMemo(() => {
    return pets
      .filter((pet) => {
        const petName = pet.name || "";
        const petBreed = pet.breed || "";
        const matchesSearch =
          petName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          petBreed.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesCategory = selectedCategory === "All" || pet.category === selectedCategory;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        const ageA = parseFloat(a.age) || 0;
        const ageB = parseFloat(b.age) || 0;

        if (sortByAge === "lowToHigh") return ageA - ageB;
        if (sortByAge === "highToLow") return ageB - ageA;
        return 0;
      });
  }, [pets, searchQuery, selectedCategory, sortByAge]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Find Your New <span className="text-emerald-600">Best Friend</span>
          </h1>
          <p className="mt-2 text-gray-600 max-w-xl mx-auto text-sm sm:text-base">
            Browse through our list of lovable pets waiting for a cozy home and a caring companion.
          </p>
        </div>

        {/* Controls Bar: Search, Category & Sorting */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by name or breed..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />
          </div>

          {/* Filters Container */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Category Dropdown */}
            <div className="relative flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 bg-gray-50/50">
              <Filter className="w-4 h-4 text-gray-500" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent text-sm text-gray-700 font-medium focus:outline-none cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "All" ? "All Categories" : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="relative flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 bg-gray-50/50">
              <ArrowUpDown className="w-4 h-4 text-gray-500" />
              <select
                value={sortByAge}
                onChange={(e) => setSortByAge(e.target.value)}
                className="bg-transparent text-sm text-gray-700 font-medium focus:outline-none cursor-pointer"
              >
                <option value="default">Sort by Age</option>
                <option value="lowToHigh">Age: Youngest First</option>
                <option value="highToLow">Age: Oldest First</option>
              </select>
            </div>

          </div>
        </div>

        {/* Loading Spinner State */}
        {loading ? (
          <div className="min-h-[40vh] flex flex-col items-center justify-center text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600 mb-2" />
            <p className="text-xs font-semibold text-gray-500">Fetching pets from database...</p>
          </div>
        ) : filteredPets.length > 0 ? (
          /* Pets Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPets.map((pet) => (
              <div
                key={pet._id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col group"
              >
                {/* Image Container */}
                <div className="relative h-52 w-full bg-gray-100 overflow-hidden">
                  <img
                    src={pet.image || "https://images.unsplash.com/photo-1543466835-00a7907e9de1"}
                    alt={pet.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full text-white shadow-sm ${
                      pet.adopted ? "bg-red-500" : "bg-emerald-500"
                    }`}
                  >
                    {pet.adopted ? "Adopted" : "Available"}
                  </span>
                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-lg">
                    {pet.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-xl font-bold text-gray-900">{pet.name}</h3>
                      {pet.breed && (
                        <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                          {pet.breed}
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-gray-500 line-clamp-2 mt-2 leading-relaxed">
                      {pet.shortDescription || pet.description}
                    </p>

                    {/* Meta info */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mt-4 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        <span>{pet.location || "Location N/A"}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                        <span>{pet.age} {typeof pet.age === "number" && pet.age === 1 ? "Year" : "Years"} old</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-5">
                    <Link
                      href={`/all-pets/${pet._id}`}
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-semibold py-2.5 rounded-xl transition-all text-sm"
                    >
                      <span>View Details</span>
                      <Heart className="w-4 h-4 fill-current" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <Dog className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800">No pets found</h3>
            <p className="text-xs text-gray-500 mt-1">Try adjusting your search query or filters.</p>
          </div>
        )}

      </div>
    </div>
  );
}