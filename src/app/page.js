import Link from "next/link";
import { 
  Heart, 
  ShieldCheck, 
  Smile, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Sparkles, 
  Users, 
  Calendar,
  Award
} from "lucide-react";

// রিকোয়ারমেন্ট অনুযায়ী সর্বনিম্ন ৬টি ডাইনামিক ফেভারিট পেট ডাটা (স্যাম্পল ডাটা)
const featuredPets = [
  {
    id: "1",
    name: "Buddy",
    species: "Dog",
    breed: "Golden Retriever",
    age: "2 years",
    location: "Dhaka",
    fee: "$50",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=800&auto=format&fit=crop",
    healthStatus: "Vaccinated & Neutered",
  },
  {
    id: "2",
    name: "Luna",
    species: "Cat",
    breed: "Persian Cat",
    age: "1 year",
    location: "Chittagong",
    fee: "Free",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=800&auto=format&fit=crop",
    healthStatus: "Fully Vaccinated",
  },
  {
    id: "3",
    name: "Milo",
    species: "Dog",
    breed: "Beagle",
    age: "6 months",
    location: "Sylhet",
    fee: "$30",
    image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=800&auto=format&fit=crop",
    healthStatus: "Vaccinated",
  },
  {
    id: "4",
    name: "Bella",
    species: "Bird",
    breed: "Cockatiel",
    age: "1.5 years",
    location: "Rajshahi",
    fee: "Free",
    image: "https://images.unsplash.com/photo-1522858547137-f1dcec554f55?q=80&w=800&auto=format&fit=crop",
    healthStatus: "Healthy",
  },
  {
    id: "5",
    name: "Coco",
    species: "Rabbit",
    breed: "Mini Lop",
    age: "8 months",
    location: "Dhaka",
    fee: "$15",
    image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?q=80&w=800&auto=format&fit=crop",
    healthStatus: "Vet Checked",
  },
  {
    id: "6",
    name: "Charlie",
    species: "Cat",
    breed: "British Shorthair",
    age: "3 years",
    location: "Khulna",
    fee: "$40",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=800&auto=format&fit=crop",
    healthStatus: "Vaccinated",
  },
];

export default function Home() {
  return (
    <div className="space-y-20 pb-16 bg-white">
      
      {/* 1. HERO / BANNER SECTION */}
      <section className="relative bg-gradient-to-b from-emerald-50/80 via-white to-gray-50 pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100/80 text-emerald-800 text-xs sm:text-sm font-semibold">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Give a Loving Home Today</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Find Your New <span className="text-emerald-600">Best Friend</span> & Companion
              </h1>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Thousands of abandoned and rescued animals are waiting for a second chance. Adopt a pet, save a precious life, and bring unconditional happiness into your home.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <Link
                  href="/all-pets"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-8 py-3.5 rounded-full transition-all shadow-lg shadow-emerald-200 hover:-translate-y-0.5"
                >
                  Adopt Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/#why-adopt"
                  className="inline-flex items-center justify-center gap-2 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold px-8 py-3.5 rounded-full transition-all shadow-sm"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Banner Hero Image */}
            <div className="relative flex justify-center">
              <div className="relative w-full max-w-md lg:max-w-none">
                <div className="absolute -top-4 -left-4 w-72 h-72 bg-emerald-200/50 rounded-full blur-3xl -z-10"></div>
                <img
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=1000&auto=format&fit=crop"
                  alt="Happy Pets"
                  className="w-full h-[380px] sm:h-[450px] object-cover rounded-3xl shadow-2xl border-4 border-white"
                />
                <div className="absolute -bottom-6 -left-4 sm:left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-gray-100">
                  <div className="p-3 bg-emerald-100 rounded-xl text-emerald-600">
                    <Heart className="w-6 h-6 fill-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xl font-bold text-gray-900">1,200+</p>
                    <p className="text-xs text-gray-500 font-medium">Pets Adopted</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 2. FEATURED PETS SECTION (DYNAMIC - REQUIRED AT LEAST 6) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-emerald-600 font-bold text-sm tracking-wide uppercase">Meet Our Rescues</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-1">Featured Pets Available for Adoption</h2>
          </div>
          <Link
            href="/all-pets"
            className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-semibold text-sm group"
          >
            See All Pets 
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPets.map((pet) => (
            <div
              key={pet.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1"
            >
              <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                <img
                  src={pet.image}
                  alt={pet.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-emerald-700 shadow-sm">
                  {pet.species}
                </span>
                <span className="absolute top-3 right-3 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  {pet.fee}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{pet.name}</h3>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md font-medium">
                      {pet.breed}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      {pet.location}
                    </span>
                    <span>•</span>
                    <span>{pet.age}</span>
                  </div>

                  <p className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md inline-block mb-4">
                    ✓ {pet.healthStatus}
                  </p>
                </div>

                <Link
                  href={`/pet/${pet.id}`}
                  className="w-full block text-center bg-gray-900 hover:bg-emerald-600 text-white font-medium py-2.5 rounded-xl transition-colors text-sm shadow-sm"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* 3. STATIC SECTION 1: WHY ADOPT PETS */}
      <section id="why-adopt" className="bg-emerald-900 text-white py-16 rounded-3xl max-w-7xl mx-auto px-6 sm:px-12 relative overflow-hidden">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <span className="text-emerald-400 font-bold text-sm tracking-wider uppercase">Make a Difference</span>
            <h2 className="text-3xl font-bold leading-tight">Why Should You Adopt Instead of Shop?</h2>
            <p className="text-emerald-100 text-sm leading-relaxed">
              Adopting a pet isn't just about getting a companion; it's about giving a homeless animal a second chance at life.
            </p>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-emerald-800/50 p-6 rounded-2xl border border-emerald-700/50 backdrop-blur-sm">
              <Heart className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Save a Life</h3>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Millions of healthy, friendly pets face shelter euthanasia each year. Your adoption opens space for another pet in need.
              </p>
            </div>

            <div className="bg-emerald-800/50 p-6 rounded-2xl border border-emerald-700/50 backdrop-blur-sm">
              <ShieldCheck className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Healthier & Vaccinated</h3>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Most shelter and rescued pets are already vaccinated, spayed/neutered, and health-checked by certified vets.
              </p>
            </div>

            <div className="bg-emerald-800/50 p-6 rounded-2xl border border-emerald-700/50 backdrop-blur-sm">
              <Smile className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Fight Puppy Mills</h3>
              <p className="text-xs text-emerald-100 leading-relaxed">
                By choosing adoption, you discourage commercial breeding practices that prioritize profit over animal health.
              </p>
            </div>

            <div className="bg-emerald-800/50 p-6 rounded-2xl border border-emerald-700/50 backdrop-blur-sm">
              <Award className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="text-lg font-bold mb-2">Unconditional Love</h3>
              <p className="text-xs text-emerald-100 leading-relaxed">
                Rescued pets seem to know they've been given a second chance, offering lifelong loyalty and affection.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* 4. STATIC SECTION 2: HOW ADOPTION WORKS (PROCESS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-emerald-600 font-bold text-sm tracking-wide uppercase">Simple Steps</span>
        <h2 className="text-3xl font-bold text-gray-900 mt-1 mb-12">How the Adoption Process Works</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 font-bold text-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
              01
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Browse & Search</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Find pets by species, breed, age, or location using our search filters.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 font-bold text-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
              02
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Submit Request</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Fill out a simple adoption form with your preferred pickup date and details.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 font-bold text-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
              03
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Owner Approval</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              The pet owner reviews your application and approves or discusses pickup details.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 font-bold text-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
              04
            </div>
            <h3 className="font-bold text-gray-900 text-lg">Welcome Home!</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Meet your new furry family member and start building wonderful memories together.
            </p>
          </div>
        </div>
      </section>


      {/* 5. STATIC SECTION 3: SUCCESS STORIES */}
      <section className="bg-gray-100/70 py-16 rounded-3xl max-w-7xl mx-auto px-6 sm:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-emerald-600 font-bold text-sm tracking-wide uppercase">Happy Tails</span>
          <h2 className="text-3xl font-bold text-gray-900 mt-1">Real Success Stories</h2>
          <p className="text-gray-600 text-sm mt-2">Read inspiring stories from adopters who found their best friends through PawfectAdopt.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <p className="text-gray-600 text-sm italic leading-relaxed">
              "Adopting Max was the best decision of our lives. He brought so much joy and energy to our family!"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200" alt="Sarah" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Sarah & Max</h4>
                <p className="text-xs text-gray-500">Adopted Golden Retriever</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <p className="text-gray-600 text-sm italic leading-relaxed">
              "The process was smooth and transparent. Luna adapted to our apartment within just a few days."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" alt="Tanvir" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Tanvir & Luna</h4>
                <p className="text-xs text-gray-500">Adopted Persian Cat</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
            <p className="text-gray-600 text-sm italic leading-relaxed">
              "Finding a verified adoption portal saved us from fraudulent breeders. Thank you PawfectAdopt!"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200" alt="Nusrat" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Nusrat & Charlie</h4>
                <p className="text-xs text-gray-500">Adopted Rabbit</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 6. STATIC SECTION 4: PET CARE TIPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-emerald-600 font-bold text-sm tracking-wide uppercase">Pet Parenting</span>
          <h2 className="text-3xl font-bold text-gray-900 mt-1">Essential Pet Care Tips</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md">Nutrition</span>
            <h3 className="font-bold text-gray-900 text-lg">Balanced & Healthy Diet</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Provide high-quality food appropriate for your pet’s age, size, and species. Always keep fresh water accessible.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md">Health</span>
            <h3 className="font-bold text-gray-900 text-lg">Regular Vet Checkups</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Schedule annual checkups, keep vaccinations up to date, and practice routine flea and tick prevention.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-3">
            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-md">Exercise</span>
            <h3 className="font-bold text-gray-900 text-lg">Daily Mental & Physical Activity</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Engage your pets in daily walks, playtime, and interactive toys to keep them physically active and mentally sharp.
            </p>
          </div>
        </div>
      </section>


      {/* 7. STATIC SECTION 5: CALL TO ACTION / VOLUNTEER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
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