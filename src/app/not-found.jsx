import Link from "next/link";
import { Frown, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-white">
      <div className="bg-emerald-50 p-6 rounded-full mb-6 text-emerald-600">
        <Frown className="w-16 h-16" />
      </div>
      <h1 className="text-4xl font-extrabold text-gray-900 mb-2">404 - Page Not Found</h1>
      <p className="text-gray-600 max-w-md mb-8">
        Oops! The pet page or resource you are looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-full transition-all shadow-md shadow-emerald-200"
      >
        <Home className="w-4 h-4" />
        Back to Home
      </Link>
    </div>
  );
}