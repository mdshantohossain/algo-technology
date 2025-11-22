"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { submitApplication } from "@/lib/application"

const jobs = [
  { id: "1", title: "Senior Frontend Engineer" },
  { id: "2", title: "Full Stack Developer" },
  { id: "3", title: "UI/UX Designer" },
  { id: "4", title: "Product Manager" },
  { id: "5", title: "DevOps Engineer" },
  { id: "6", title: "Data Scientist" },
]

export default function ApplyPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const jobId = searchParams.get("jobId") || ""

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    jobId: jobId,
    jobTitle: jobs.find((j) => j.id === jobId)?.title || "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    resume: "",
    coverLetter: "",
    experience: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleJobChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedJobId = e.target.value
    const selectedJob = jobs.find((j) => j.id === selectedJobId)
    setFormData((prev) => ({
      ...prev,
      jobId: selectedJobId,
      jobTitle: selectedJob?.title || "",
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (step < 3) {
      setStep(step + 1)
      return
    }

    setLoading(true)
    try {
      const application = submitApplication({
        jobId: formData.jobId,
        jobTitle: formData.jobTitle,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        resume: formData.resume,
        coverLetter: formData.coverLetter,
        experience: formData.experience,
      })

      router.push(`/apply/confirmation?applicationId=${application.id}`)
    } catch (error) {
      console.error("Error submitting application:", error)
    } finally {
      setLoading(false)
    }
  }

  const isStepValid = () => {
    if (step === 1) {
      return formData.jobId && formData.firstName && formData.lastName && formData.email && formData.phone
    }
    if (step === 2) {
      return formData.resume && formData.coverLetter
    }
    if (step === 3) {
      return formData.experience
    }
    return false
  }

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950 pt-24 pb-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground dark:text-white mb-2">Apply Now</h1>
          <p className="text-muted-foreground dark:text-slate-400">Join our team and make an impact</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    s <= step
                      ? "bg-pink-500 text-white"
                      : "bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-slate-400"
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div
                    className={`flex-1 h-1 mx-2 transition-all ${
                      s < step ? "bg-pink-500" : "bg-gray-200 dark:bg-slate-700"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-muted-foreground dark:text-slate-400">
            <span>Personal Info</span>
            <span>Documents</span>
            <span>Experience</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-8">
          {/* Step 1: Personal Information */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground dark:text-white mb-6">Personal Information</h2>

              <div>
                <label className="block text-sm font-medium text-foreground dark:text-white mb-2">
                  Select Position
                </label>
                <select
                  name="jobId"
                  value={formData.jobId}
                  onChange={handleJobChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                >
                  <option value="">Choose a position...</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground dark:text-white mb-2">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground dark:text-white mb-2">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground dark:text-white mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground dark:text-white mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                />
              </div>
            </div>
          )}

          {/* Step 2: Documents */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground dark:text-white mb-6">Upload Documents</h2>

              <div>
                <label className="block text-sm font-medium text-foreground dark:text-white mb-2">Resume/CV</label>
                <textarea
                  name="resume"
                  value={formData.resume}
                  onChange={handleInputChange}
                  placeholder="Paste your resume content here or describe your experience..."
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500 h-32"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground dark:text-white mb-2">Cover Letter</label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleInputChange}
                  placeholder="Tell us why you're interested in this position..."
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500 h-32"
                  required
                />
              </div>
            </div>
          )}

          {/* Step 3: Experience */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-foreground dark:text-white mb-6">Additional Information</h2>

              <div>
                <label className="block text-sm font-medium text-foreground dark:text-white mb-2">
                  Years of Experience
                </label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
                  required
                >
                  <option value="">Select experience level...</option>
                  <option value="0-1">0-1 years</option>
                  <option value="1-3">1-3 years</option>
                  <option value="3-5">3-5 years</option>
                  <option value="5-10">5-10 years</option>
                  <option value="10+">10+ years</option>
                </select>
              </div>

              <div className="bg-blue-50 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-300">
                  By submitting this application, you agree to our terms and conditions. We'll review your application
                  and get back to you within 5-7 business days.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex-1 px-6 py-3 border border-gray-300 dark:border-slate-700 text-foreground dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors font-medium"
              >
                Back
              </button>
            )}
            <button
              type="submit"
              disabled={!isStepValid() || loading}
              className="flex-1 px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:bg-gray-400 transition-colors font-medium"
            >
              {loading ? "Submitting..." : step === 3 ? "Submit Application" : "Next"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
