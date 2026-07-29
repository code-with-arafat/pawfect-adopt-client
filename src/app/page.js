"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import axiosPublic from "@/lib/axios";
import { 
  Heart, 
  ShieldCheck, 
  Smile, 
  ArrowRight, 
  MapPin, 
  Sparkles, 
  Award,
  Loader2,
  Dog
} from "lucide-react";

export default function Home() {
  const [featuredPets, setFeaturedPets] = useState([]);
  const [loading, setLoading] = useState(true);

  // Backend API থেকে ডাটা ফেচ করা
  useEffect(() => {
    const fetchFeaturedPets = async () => {
      try {
        setLoading(true);
        const res = await axiosPublic.get("/pets");
        // ডাইনামিক ডাটা থেকে সর্বোচ্চ ৬টি পেট ফিল্টার করে নেওয়া
        if (Array.isArray(res.data)) {
          setFeaturedPets(res.data.slice(0, 6));
        }
      } catch (error) {
        console.error("Failed to fetch featured pets:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedPets();
  }, []);

  return (
    <div className="space-y-20 pb-16 bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      
      {/* 1. HERO / BANNER SECTION */}
      <section className="relative bg-gradient-to-b from-emerald-50/80 via-white to-gray-50 dark:from-emerald-950/20 dark:via-gray-950 dark:to-gray-900/50 pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100/80 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-semibold border border-emerald-200/50 dark:border-emerald-800/50">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Give a Loving Home Today</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-tight">
                Find Your New <span className="text-emerald-600 dark:text-emerald-500">Best Friend</span> & Companion
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Thousands of abandoned and rescued animals are waiting for a second chance. Adopt a pet, save a precious life, and bring unconditional happiness into your home.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <Link
                  href="/all-pets"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold px-8 py-3.5 rounded-full transition-all shadow-lg shadow-emerald-200 dark:shadow-none hover:-translate-y-0.5"
                >
                  Adopt Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/#why-adopt"
                  className="inline-flex items-center justify-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold px-8 py-3.5 rounded-full transition-all shadow-sm"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>

            {/* Banner Hero Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <div className="relative w-full max-w-md lg:max-w-none">
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-emerald-200/50 dark:bg-emerald-900/30 rounded-full blur-3xl -z-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1000&auto=format&fit=crop"
                  alt="Happy Pets"
                  className="w-full h-[380px] sm:h-[450px] object-cover rounded-3xl shadow-2xl border-4 border-white dark:border-gray-800"
                />
                <div className="absolute -bottom-6 -left-4 sm:left-6 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-100 dark:border-gray-700">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-950/60 rounded-xl text-emerald-600 dark:text-emerald-400">
                    <Heart className="w-6 h-6 fill-emerald-600 dark:fill-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">1,200+</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Pets Adopted</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* 2. FEATURED PETS SECTION (FULLY DYNAMIC - MAX 6 PETS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold text-sm tracking-wide uppercase">Meet Our Rescues</span>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">Featured Pets Available for Adoption</h2>
          </div>
          <Link
            href="/all-pets"
            className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-semibold text-sm group"
          >
            See All Pets 
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="min-h-[30vh] flex flex-col items-center justify-center text-gray-400">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600 dark:text-emerald-500 mb-2" />
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">Loading featured pets...</p>
          </div>
        ) : featuredPets.length > 0 ? (
          /* Dynamic Pets Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPets.map((pet, idx) => (
              <motion.div
                key={pet._id || pet.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-56 w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <img
                    src={pet.image || "https://images.unsplash.com/photo-1543466835-00a7907e9de1"}
                    alt={pet.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-emerald-700 dark:text-emerald-400 shadow-sm">
                    {pet.category || pet.species || "Pet"}
                  </span>
                  <span className="absolute top-3 right-3 bg-emerald-600 dark:bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                    {pet.fee || (pet.adopted ? "Adopted" : "Free")}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{pet.name}</h3>
                      {pet.breed && (
                        <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-md font-medium border border-gray-200/50 dark:border-gray-700/50">
                          {pet.breed}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        {pet.location || "Location N/A"}
                      </span>
                      <span>•</span>
                      <span>{pet.age} {typeof pet.age === "number" ? "years old" : ""}</span>
                    </div>

                    <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-100 dark:border-emerald-800/30 px-2.5 py-1 rounded-md inline-block mb-4">
                      ✓ {pet.healthStatus || "Vaccinated & Healthy"}
                    </p>
                  </div>

                  <Link
                    href={`/all-pets/${pet._id || pet.id}`}
                    className="w-full block text-center bg-gray-900 hover:bg-emerald-600 dark:bg-gray-800 dark:hover:bg-emerald-600 text-white font-medium py-2.5 rounded-xl transition-colors text-sm shadow-sm"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
            <Dog className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">No pets available right now</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Please check back later for updates.</p>
          </div>
        )}
      </section>


      {/* 3. STATIC SECTION 1: WHY ADOPT PETS */}
      <section id="why-adopt" className="bg-emerald-900 dark:bg-emerald-950 text-white py-16 rounded-3xl max-w-7xl mx-auto px-6 sm:px-12 relative overflow-hidden border border-emerald-800/50 dark:border-emerald-900">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <span className="text-emerald-400 font-bold text-sm tracking-wider uppercase">Make a Difference</span>
            <h2 className="text-3xl font-bold leading-tight">Why Should You Adopt Instead of Shop?</h2>
            <p className="text-emerald-100/90 text-sm leading-relaxed">
              Adopting a pet isn't just about getting a companion; it's about giving a homeless animal a second chance at life.
            </p>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-emerald-800/50 dark:bg-emerald-900/40 p-6 rounded-2xl border border-emerald-700/50 dark:border-emerald-800/50 backdrop-blur-sm">
              <Heart className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Save a Life</h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Millions of healthy, friendly pets face shelter euthanasia each year. Your adoption opens space for another pet in need.
              </p>
            </div>

            <div className="bg-emerald-800/50 dark:bg-emerald-900/40 p-6 rounded-2xl border border-emerald-700/50 dark:border-emerald-800/50 backdrop-blur-sm">
              <ShieldCheck className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Healthier & Vaccinated</h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Most shelter and rescued pets are already vaccinated, spayed/neutered, and health-checked by certified vets.
              </p>
            </div>

            <div className="bg-emerald-800/50 dark:bg-emerald-900/40 p-6 rounded-2xl border border-emerald-700/50 dark:border-emerald-800/50 backdrop-blur-sm">
              <Smile className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Fight Puppy Mills</h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                By choosing adoption, you discourage commercial breeding practices that prioritize profit over animal health.
              </p>
            </div>

            <div className="bg-emerald-800/50 dark:bg-emerald-900/40 p-6 rounded-2xl border border-emerald-700/50 dark:border-emerald-800/50 backdrop-blur-sm">
              <Award className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Unconditional Love</h3>
              <p className="text-xs text-emerald-100/80 leading-relaxed">
                Rescued pets seem to know they've been given a second chance, offering lifelong loyalty and affection.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* 4. STATIC SECTION 2: HOW ADOPTION WORKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-emerald-600 dark:text-emerald-400 font-bold text-sm tracking-wide uppercase">Simple Steps</span>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1 mb-12">How the Adoption Process Works</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Browse & Search", desc: "Find pets by species, breed, age, or location using our search filters." },
            { step: "02", title: "Submit Request", desc: "Fill out a simple adoption form with your preferred pickup date and details." },
            { step: "03", title: "Owner Approval", desc: "The pet owner reviews your application and approves or discusses pickup details." },
            { step: "04", title: "Welcome Home!", desc: "Meet your new furry family member and start building wonderful memories together." },
          ].map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm relative text-center space-y-3">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold text-lg rounded-2xl flex items-center justify-center mx-auto mb-4 border border-emerald-200/50 dark:border-emerald-800/40">
                {item.step}
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg">{item.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>


      {/* 5. STATIC SECTION 3: SUCCESS STORIES */}
      <section className="bg-gray-100/70 dark:bg-gray-900/60 py-16 rounded-3xl max-w-7xl mx-auto px-6 sm:px-12 border border-gray-200/50 dark:border-gray-800/80">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-emerald-600 dark:text-emerald-400 font-bold text-sm tracking-wide uppercase">Happy Tails</span>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">Real Success Stories</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">Read inspiring stories from adopters who found their best friends through PawfectAdopt.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/60 space-y-4">
            <p className="text-gray-600 dark:text-gray-300 text-sm italic leading-relaxed">
              "Adopting Max was the best decision of our lives. He brought so much joy and energy to our family!"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-gray-100 dark:border-gray-700/60">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200" alt="Sarah" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Sarah & Max</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">Adopted Golden Retriever</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/60 space-y-4">
            <p className="text-gray-600 dark:text-gray-300 text-sm italic leading-relaxed">
              "The process was smooth and transparent. Luna adapted to our apartment within just a few days."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-gray-100 dark:border-gray-700/60">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" alt="Tanvir" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Tanvir & Luna</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">Adopted Persian Cat</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/60 space-y-4">
            <p className="text-gray-600 dark:text-gray-300 text-sm italic leading-relaxed">
              "Finding a verified adoption portal saved us from fraudulent breeders. Thank you PawfectAdopt!"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-gray-100 dark:border-gray-700/60">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200" alt="Nusrat" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-900 dark:text-white text-sm">Nusrat & Charlie</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">Adopted Rabbit</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 6. STATIC SECTION 4: PET CARE TIPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-emerald-600 dark:text-emerald-400 font-bold text-sm tracking-wide uppercase">Pet Parenting</span>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">Essential Pet Care Tips</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-3">
            <span className="text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2.5 py-1 rounded-md border border-emerald-200/50 dark:border-emerald-800/40">Nutrition</span>
            <h3 className="font-bold text-gray-900 dark:text-white text-lg">Balanced & Healthy Diet</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Provide high-quality food appropriate for your pet’s age, size, and species. Always keep fresh water accessible.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-3">
            <span className="text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2.5 py-1 rounded-md border border-emerald-200/50 dark:border-emerald-800/40">Health</span>
            <h3 className="font-bold text-gray-900 dark:text-white text-lg">Regular Vet Checkups</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Schedule annual checkups, keep vaccinations up to date, and practice routine flea and tick prevention.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-3">
            <span className="text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2.5 py-1 rounded-md border border-emerald-200/50 dark:border-emerald-800/40">Exercise</span>
            <h3 className="font-bold text-gray-900 dark:text-white text-lg">Daily Mental & Physical Activity</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Engage your pets in daily walks, playtime, and interactive toys to keep them physically active and mentally sharp.
            </p>
          </div>
        </div>
      </section>


      {/* 7. STATIC SECTION 5: CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 dark:from-emerald-800 dark:to-teal-900 rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 text-center lg:text-left">
            <h2 className="text-3xl font-extrabold">Can't Adopt Right Now?</h2>
            <p className="text-emerald-100 text-sm sm:text-base max-w-xl">
              You can still make a difference! List a pet needing a home, volunteer at your local shelter, or share our listings.
            </p>
          </div>
          <Link
            href="/dashboard/add-pet"
            className="shrink-0 bg-white hover:bg-emerald-50 text-emerald-800 font-bold px-8 py-3.5 rounded-full transition-all shadow-md text-sm"
          >
            Post a Pet for Adoption
          </Link>
        </div>
      </section>

    </div>
  );
}