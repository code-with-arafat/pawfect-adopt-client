"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title Animation */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
            Find Your New <span className="text-emerald-600 dark:text-emerald-500">Best Friend</span>
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
            Browse through our list of lovable pets waiting for a cozy home and a caring companion.
          </p>
        </motion.div>

        {/* Controls Bar: Search, Category & Sorting Animation */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4 transition-colors"
        >
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by name or breed..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />
          </div>

          {/* Filters Container */}
          <div className="flex flex-wrap items-center gap-3">
            
            {/* Category Dropdown */}
            <div className="relative flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 bg-gray-50/50 dark:bg-gray-900/50">
              <Filter className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent text-sm text-gray-700 dark:text-gray-200 font-medium focus:outline-none cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="dark:bg-gray-800 dark:text-white">
                    {cat === "All" ? "All Categories" : cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="relative flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 bg-gray-50/50 dark:bg-gray-900/50">
              <ArrowUpDown className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <select
                value={sortByAge}
                onChange={(e) => setSortByAge(e.target.value)}
                className="bg-transparent text-sm text-gray-700 dark:text-gray-200 font-medium focus:outline-none cursor-pointer"
              >
                <option value="default" className="dark:bg-gray-800 dark:text-white">Sort by Age</option>
                <option value="lowToHigh" className="dark:bg-gray-800 dark:text-white">Age: Youngest First</option>
                <option value="highToLow" className="dark:bg-gray-800 dark:text-white">Age: Oldest First</option>
              </select>
            </div>

          </div>
        </motion.div>

        {/* Loading Spinner State */}
        {loading ? (
          <div className="min-h-[40vh] flex flex-col items-center justify-center text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600 dark:text-emerald-500 mb-2" />
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Fetching pets from database...</p>
          </div>
        ) : filteredPets.length > 0 ? (
          /* Pets Grid with Framer Motion AnimatePresence */
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredPets.map((pet, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -6 }}
                  key={pet._id}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700 flex flex-col group"
                >
                  {/* Image Container */}
                  <div className="relative h-52 w-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
                    <img
                      src={pet.image || "https://images.unsplash.com/photo-1543466835-00a7907e9de1"}
                      alt={pet.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full text-white shadow-sm ${
                        pet.adopted ? "bg-red-500" : "bg-emerald-500"
                      }`}
                    >
                      {pet.adopted ? "Adopted" : "Available"}
                    </span>
                    <span className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-gray-800 dark:text-gray-200 text-xs font-semibold px-2.5 py-1 rounded-lg">
                      {pet.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{pet.name}</h3>
                        {pet.breed && (
                          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-md border border-emerald-100 dark:border-emerald-800/40">
                            {pet.breed}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-2 leading-relaxed">
                        {pet.shortDescription || pet.description}
                      </p>

                      {/* Meta info */}
                      <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mt-4 pt-3 border-t border-gray-100 dark:border-gray-700/60">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
                          <span>{pet.location || "Location N/A"}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500" />
                          <span>{pet.age} {typeof pet.age === "number" && pet.age === 1 ? "Year" : "Years"} old</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="mt-5">
                      <Link
                        href={`/all-pets/${pet._id}`}
                        className="w-full inline-flex items-center justify-center gap-2 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-600 dark:hover:bg-emerald-600 text-emerald-700 dark:text-emerald-300 hover:text-white font-semibold py-2.5 rounded-xl transition-all text-sm group-hover:bg-emerald-600 group-hover:text-white"
                      >
                        <span>View Details</span>
                        <Heart className="w-4 h-4 fill-current" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Empty State Animation */
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700"
          >
            <Dog className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">No pets found</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Try adjusting your search query or filters.</p>
          </motion.div>
        )}

      </div>
    </div>
  );
}