"use client"

import { useState } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, MapPin, Briefcase, Clock, Share2, Bookmark } from "lucide-react"
import { JobDetailSkeleton } from "@/components/skeleton/job-detail-skeleton"
import { Suspense } from "react"
import EmptyData from "@/components/empty-data"

interface Job {
  id: number
  title: string
  department: string
  location: string
  type: string
  level: string
  description: string
  salary: string
  fullDescription: string
  responsibilities: string[]
  requirements: string[]
  benefits: string[]
}

const jobsData: Record<number, Job> = {
  1: {
    id: 1,
    title: "Senior Product Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    level: "Senior",
    description: "Lead design initiatives for our flagship products and mentor junior designers.",
    salary: "$120k - $160k",
    fullDescription:
      "We're looking for an experienced Senior Product Designer to join our Design team. You'll lead the design of our core products, work closely with product and engineering teams, and mentor junior designers. This is a great opportunity to make a significant impact on our product direction.",
    responsibilities: [
      "Lead design initiatives for flagship products",
      "Collaborate with product managers and engineers",
      "Mentor junior designers and conduct design reviews",
      "Create and maintain design systems",
      "Conduct user research and usability testing",
      "Present design work to stakeholders",
    ],
    requirements: [
      "5+ years of product design experience",
      "Strong portfolio demonstrating design process",
      "Proficiency in design tools (Figma, Adobe XD, etc.)",
      "Experience with design systems",
      "Excellent communication skills",
      "Experience with user research methodologies",
    ],
    benefits: [
      "Competitive salary and equity",
      "Health, dental, and vision insurance",
      "401(k) matching",
      "Unlimited PTO",
      "Remote work flexibility",
      "Professional development budget",
    ],
  },
  2: {
    id: 2,
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    level: "Mid-level",
    description: "Build scalable web applications using modern tech stack.",
    salary: "$100k - $140k",
    fullDescription:
      "Join our engineering team as a Full Stack Developer. You'll work on building scalable web applications using React, Node.js, and modern cloud technologies. You'll have the opportunity to work on challenging problems and grow your skills.",
    responsibilities: [
      "Develop and maintain web applications",
      "Write clean, maintainable code",
      "Participate in code reviews",
      "Collaborate with product and design teams",
      "Optimize application performance",
      "Contribute to technical documentation",
    ],
    requirements: [
      "3+ years of full stack development experience",
      "Strong JavaScript/TypeScript skills",
      "Experience with React and Node.js",
      "Understanding of databases and APIs",
      "Git and version control experience",
      "Problem-solving and communication skills",
    ],
    benefits: [
      "Competitive salary",
      "Stock options",
      "Health insurance",
      "Flexible work hours",
      "Remote work",
      "Learning and development budget",
    ],
  },
  3: {
    id: 3,
    title: "Product Manager",
    department: "Product",
    location: "New York, NY",
    type: "Full-time",
    level: "Senior",
    description: "Drive product strategy and roadmap for our core platform.",
    salary: "$130k - $170k",
    fullDescription:
      "We're seeking a Senior Product Manager to drive the strategy and roadmap for our core platform. You'll work with cross-functional teams to define product vision, prioritize features, and deliver value to our customers.",
    responsibilities: [
      "Define product vision and strategy",
      "Create and manage product roadmap",
      "Conduct market research and competitive analysis",
      "Work with engineering and design teams",
      "Analyze metrics and user feedback",
      "Present to executives and stakeholders",
    ],
    requirements: [
      "5+ years of product management experience",
      "Track record of successful product launches",
      "Strong analytical and communication skills",
      "Experience with data analysis",
      "Understanding of technical concepts",
      "Leadership and cross-functional collaboration",
    ],
    benefits: [
      "Competitive salary and bonus",
      "Equity package",
      "Comprehensive health benefits",
      "Unlimited PTO",
      "Professional development",
      "Relocation assistance",
    ],
  },
  4: {
    id: 4,
    title: "Marketing Manager",
    department: "Marketing",
    location: "Austin, TX",
    type: "Full-time",
    level: "Mid-level",
    description: "Develop and execute marketing campaigns to drive growth.",
    salary: "$80k - $120k",
    fullDescription:
      "Join our marketing team as a Marketing Manager. You'll develop and execute marketing campaigns, manage marketing channels, and drive customer acquisition and retention.",
    responsibilities: [
      "Develop marketing strategies and campaigns",
      "Manage marketing budget and ROI",
      "Create content and marketing materials",
      "Analyze marketing metrics and performance",
      "Collaborate with sales and product teams",
      "Manage marketing tools and platforms",
    ],
    requirements: [
      "3+ years of marketing experience",
      "Strong project management skills",
      "Experience with marketing automation",
      "Data analysis and reporting skills",
      "Creative thinking and problem-solving",
      "Excellent written and verbal communication",
    ],
    benefits: [
      "Competitive salary",
      "Performance bonus",
      "Health and wellness benefits",
      "Flexible schedule",
      "Professional development budget",
      "Team events and outings",
    ],
  },
  5: {
    id: 5,
    title: "Data Scientist",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    level: "Senior",
    description: "Build ML models and data pipelines to drive insights.",
    salary: "$110k - $150k",
    fullDescription:
      "We're looking for a Senior Data Scientist to build machine learning models and data pipelines. You'll work on challenging problems and help drive data-informed decisions across the company.",
    responsibilities: [
      "Build and deploy ML models",
      "Create data pipelines and ETL processes",
      "Analyze large datasets",
      "Collaborate with product and engineering teams",
      "Document and present findings",
      "Optimize model performance",
    ],
    requirements: [
      "5+ years of data science experience",
      "Strong Python and SQL skills",
      "Experience with ML frameworks",
      "Statistical analysis knowledge",
      "Big data tools experience",
      "Communication and presentation skills",
    ],
    benefits: [
      "Competitive salary",
      "Stock options",
      "Comprehensive health coverage",
      "Flexible work arrangements",
      "Learning budget",
      "Remote work",
    ],
  },
  6: {
    id: 6,
    title: "UX Researcher",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    level: "Mid-level",
    description: "Conduct user research and inform product decisions.",
    salary: "$90k - $130k",
    fullDescription:
      "Join our Design team as a UX Researcher. You'll conduct user research, analyze user behavior, and provide insights to inform product decisions.",
    responsibilities: [
      "Conduct user interviews and surveys",
      "Perform usability testing",
      "Analyze user behavior and data",
      "Create research reports and presentations",
      "Collaborate with design and product teams",
      "Maintain research documentation",
    ],
    requirements: [
      "3+ years of UX research experience",
      "Strong research methodology knowledge",
      "Data analysis skills",
      "Experience with research tools",
      "Excellent communication skills",
      "Attention to detail",
    ],
    benefits: [
      "Competitive salary",
      "Health and wellness benefits",
      "Flexible work hours",
      "Professional development",
      "Relocation assistance",
      "Team collaboration events",
    ],
  },
}

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter();
  const jobId = Number.parseInt(params.slug as string)
  const [isSaved, setIsSaved] = useState(false);

  const job = jobsData[jobId]

    const handleApplyClick = () => {
    router.push(`/apply?jobId=${jobId}`)
  }

  if (!job) {
    return (
      <EmptyData title="Job not found" linkText="Back to all jobs" linkHref="/career" />
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">

      <Suspense fallback={<JobDetailSkeleton />}>
        <>
          {/* Breadcrumb */}
          <div className="border-b border-border">
            <div className="container mx-auto px-4 md:px-6 py-4">
              <Link href="/career" className="flex items-center gap-2 text-accent hover:underline w-fit">
                <ArrowLeft className="w-4 h-4" />
                Back to all jobs
              </Link>
            </div>
          </div>

          {/* Main Content */}
          <main className="py-12 md:py-20">
            <div className="container mx-auto px-4 md:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2">
                  {/* Header */}
                  <div className="mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{job.title}</h1>
                    <p className="text-xl text-muted-foreground mb-6">{job.department}</p>

                    <div className="flex flex-wrap gap-4 mb-8">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="w-5 h-5" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Briefcase className="w-5 h-5" />
                        {job.type}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-5 h-5" />
                        {job.level}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button onClick={handleApplyClick} className="bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                        Apply Now
                      </button>
                      <button
                        onClick={() => setIsSaved(!isSaved)}
                        className={`px-6 py-3 rounded-lg font-semibold border transition-colors flex items-center gap-2 ${
                          isSaved
                            ? "bg-accent text-accent-foreground border-accent"
                            : "border-border hover:border-accent"
                        }`}
                      >
                        <Bookmark className="w-5 h-5" />
                        {isSaved ? "Saved" : "Save"}
                      </button>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-12">
                    <h2 className="text-2xl font-bold mb-4">About the Role</h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">{job.fullDescription}</p>
                  </div>

                  {/* Responsibilities */}
                  <div className="mb-12">
                    <h2 className="text-2xl font-bold mb-4">Responsibilities</h2>
                    <ul className="space-y-3">
                      {job.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex gap-3 text-muted-foreground">
                          <span className="text-accent font-bold">•</span>
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Requirements */}
                  <div className="mb-12">
                    <h2 className="text-2xl font-bold mb-4">Requirements</h2>
                    <ul className="space-y-3">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="flex gap-3 text-muted-foreground">
                          <span className="text-accent font-bold">•</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="mb-12">
                    <h2 className="text-2xl font-bold mb-4">Benefits</h2>
                    <ul className="space-y-3">
                      {job.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex gap-3 text-muted-foreground">
                          <span className="text-accent font-bold">•</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
                    <div className="mb-8">
                      <p className="text-sm text-muted-foreground mb-2">Salary Range</p>
                      <p className="text-2xl font-bold text-accent">{job.salary}</p>
                    </div>

                    <div className="mb-8">
                      <p className="text-sm text-muted-foreground mb-2">Employment Type</p>
                      <p className="font-semibold">{job.type}</p>
                    </div>

                    <div className="mb-8">
                      <p className="text-sm text-muted-foreground mb-2">Experience Level</p>
                      <p className="font-semibold">{job.level}</p>
                    </div>

                    <div className="mb-8">
                      <p className="text-sm text-muted-foreground mb-2">Location</p>
                      <p className="font-semibold">{job.location}</p>
                    </div>

                    <button className="w-full bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity mb-4">
                      Apply Now
                    </button>

                    <button className="w-full border border-border px-6 py-3 rounded-lg font-semibold hover:bg-muted transition-colors flex items-center justify-center gap-2">
                      <Share2 className="w-4 h-4" />
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </>
      </Suspense>
    </div>
  )
}
