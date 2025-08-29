import React from "react"
export default function Card({ title, description, jobsCount }) {
  return (
    <div className="max-w-sm w-full bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition">
      {/* Heading */}
      <h2 className="font-poppins text-2xl font-bold mb-2 text-gray-800">
        {title}
      </h2>

      {/* Description */}
      <p className="font-heebo text-gray-600 mb-4">
        {description}
      </p>

      {/* Jobs Count */}
      <div className="font-jost text-blue-600 font-semibold text-lg">
        {jobsCount} Jobs Available
      </div>
    </div>
  );
}