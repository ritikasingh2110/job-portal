import React from "react";
import Card from "../Components/Card";


export default function JobSection() {
  // Dummy job data
  const jobs = [
    {
      id: 1,
      title: "Software Engineer",
      description: "Design, develop, and maintain scalable applications.",
      jobsCount: 120,
    },
    {
      id: 2,
      title: "UI/UX Designer",
      description: "Create intuitive and engaging user experiences.",
      jobsCount: 45,
    },
    {
      id: 3,
      title: "Data Analyst",
      description: "Interpret data and deliver actionable insights.",
      jobsCount: 78,
    },
    {
      id: 4,
      title: "Project Manager",
      description: "Manage teams, timelines, and deliverables efficiently.",
      jobsCount: 30,
    },
  ];

  return (
    <section className="bg-gray-50 py-12 px-6">
      {/* Section Title */}
      <h1 className="font-poppins text-3xl font-bold text-center mb-10">
        Featured Jobs
      </h1>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {jobs.map((job) => (
          <Card
            key={job.id}
            title={job.title}
            description={job.description}
            jobsCount={job.jobsCount}
          />
        ))}
      </div>
    </section>
  );
}
