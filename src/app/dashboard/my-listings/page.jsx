"use client";

import Link from "next/link";
import { PlusCircle, Dog, Trash2, Edit } from "lucide-react";

export default function MyPetsPage() {
  // Demo array for now
  const myPets = [];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">My Added Pets</h1>
          <p className="text-xs text-gray-500 mt-1">Pets you have listed for adoption.</p>
        </div>
        <Link
          href="/dashboard/add-pet"
          className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-4 py-2 rounded-xl text-xs transition-all shadow-md shadow-emerald-200"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add Pet</span>
        </Link>
      </div>

      {/* Empty State */}
      {myPets.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-6">
          <Dog className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-base font-bold text-gray-800">No Pets Added Yet</h3>
          <p className="text-xs text-gray-500 mt-1 mb-6">
            You haven't listed any pets for adoption.
          </p>
          <Link
            href="/dashboard/add-pet"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-5 py-2.5 rounded-xl text-xs text-white transition-all shadow-md shadow-emerald-200"
          >
            Add Your First Pet
          </Link>
        </div>
      ) : null}

    </div>
  );
}