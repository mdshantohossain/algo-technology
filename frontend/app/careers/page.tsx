"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "@/layouts/header";
import Footer from "@/layouts/footer";
import { ChevronRight, MapPin, Briefcase, Clock } from "lucide-react";
import {
  JobsListSkeleton,
  JobsFilterSkeleton,
} from "@/components/skeleton/jobs-skeleton";
import { Suspense } from "react";
import Breadcrumb from "@/components/breadcrumb";

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  level: string;
  description: string;
  salary: string;
}

const jobs: Job[] = [
  {
    id: 1,
    title: "Senior Product Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    level: "Senior",
    description:
      "Lead design initiatives for our flagship products and mentor junior designers.",
    salary: "$120k - $160k",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    level: "Mid-level",
    description: "Build scalable web applications using modern tech stack.",
    salary: "$100k - $140k",
  },
  {
    id: 3,
    title: "Product Manager",
    department: "Product",
    location: "New York, NY",
    type: "Full-time",
    level: "Senior",
    description: "Drive product strategy and roadmap for our core platform.",
    salary: "$130k - $170k",
  },
  {
    id: 4,
    title: "Marketing Manager",
    department: "Marketing",
    location: "Austin, TX",
    type: "Full-time",
    level: "Mid-level",
    description: "Develop and execute marketing campaigns to drive growth.",
    salary: "$80k - $120k",
  },
  {
    id: 5,
    title: "Data Scientist",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    level: "Senior",
    description: "Build ML models and data pipelines to drive insights.",
    salary: "$110k - $150k",
  },
  {
    id: 6,
    title: "UX Researcher",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    level: "Mid-level",
    description: "Conduct user research and inform product decisions.",
    salary: "$90k - $130k",
  },
];

export default function CareersPage() {
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(
    null
  );
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const filteredJobs = jobs.filter((job) => {
    const departmentMatch =
      !selectedDepartment || job.department === selectedDepartment;
    const levelMatch = !selectedLevel || job.level === selectedLevel;
    return departmentMatch && levelMatch;
  });

  const departments = Array.from(new Set(jobs.map((job) => job.department)));
  const levels = Array.from(new Set(jobs.map((job) => job.level)));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Breadcrumb
       title="Join Our Team"
       description="We're looking for talented people to help us build the future."
       />

      {/* Main Content */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <Suspense fallback={<JobsFilterSkeleton />}>
                <div className="bg-card rounded-lg p-6 border border-border sticky top-24">
                  <h3 className="text-lg font-semibold mb-6">Filters</h3>

                  {/* Department Filter */}
                  <div className="mb-8">
                    <h4 className="font-semibold text-sm mb-3">Department</h4>
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedDepartment(null)}
                        className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          selectedDepartment === null
                            ? "bg-accent text-accent-foreground"
                            : "hover:bg-muted"
                        }`}
                      >
                        All Departments
                      </button>
                      {departments.map((dept) => (
                        <button
                          key={dept}
                          onClick={() => setSelectedDepartment(dept)}
                          className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                            selectedDepartment === dept
                              ? "bg-accent text-accent-foreground"
                              : "hover:bg-muted"
                          }`}
                        >
                          {dept}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Level Filter */}
                  <div>
                    <h4 className="font-semibold text-sm mb-3">Level</h4>
                    <div className="space-y-2">
                      <button
                        onClick={() => setSelectedLevel(null)}
                        className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                          selectedLevel === null
                            ? "bg-accent text-accent-foreground"
                            : "hover:bg-muted"
                        }`}
                      >
                        All Levels
                      </button>
                      {levels.map((level) => (
                        <button
                          key={level}
                          onClick={() => setSelectedLevel(level)}
                          className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                            selectedLevel === level
                              ? "bg-accent text-accent-foreground"
                              : "hover:bg-muted"
                          }`}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </Suspense>
            </div>

            {/* Jobs List */}
            <div className="lg:col-span-3">
              <div className="mb-6">
                <p className="text-muted-foreground">
                  Showing {filteredJobs.length} of {jobs.length} positions
                </p>
              </div>

              <Suspense fallback={<JobsListSkeleton />}>
                <div className="space-y-4">
                  {filteredJobs.map((job) => (
                    <Link key={job.id} href={`/careers/${job.id}`}>
                      <div className="bg-card border border-border rounded-lg p-6 mt-3 hover:border-accent hover:shadow-lg transition-all cursor-pointer group">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                              {job.title}
                            </h3>
                            <p className="text-muted-foreground mb-4">
                              {job.department}
                            </p>

                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {job.location}
                              </div>
                              <div className="flex items-center gap-1">
                                <Briefcase className="w-4 h-4" />
                                {job.type}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {job.level}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right hidden md:block">
                              <p className="font-semibold text-accent">
                                {job.salary}
                              </p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Suspense>

              {filteredJobs.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No positions found matching your filters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
