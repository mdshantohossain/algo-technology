"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { getApplicationById } from "@/lib/application"
import { useEffect, useState } from "react"

export default function PageContent() {
  const searchParams = useSearchParams()
  const applicationId = searchParams.get("applicationId")
  const [application, setApplication] = useState<any>(null)

  useEffect(() => {
    if (applicationId) {
      const app = getApplicationById(applicationId)
      setApplication(app)
    }
  }, [applicationId])

  if (!application) {
    return (
      <div className="min-h-screen bg-background dark:bg-slate-950 pt-24 pb-12 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground dark:text-slate-400">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950 pt-24 pb-12">
      <div className="max-w-2xl mx-auto px-4">
        {/* Success Icon */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full mb-6">
            <svg
              className="w-10 h-10 text-green-600 dark:text-green-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-foreground dark:text-white mb-2">Application Submitted!</h1>
          <p className="text-lg text-muted-foreground dark:text-slate-400">
            Thank you for applying. We'll review your application shortly.
          </p>
        </div>

        {/* Application Details */}
        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground dark:text-white mb-6">Application Details</h2>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-sm text-muted-foreground dark:text-slate-400 mb-1">Application ID</p>
              <p className="text-lg font-semibold text-foreground dark:text-white">{application.id}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground dark:text-slate-400 mb-1">Position</p>
              <p className="text-lg font-semibold text-foreground dark:text-white">{application.jobTitle}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground dark:text-slate-400 mb-1">Applicant Name</p>
              <p className="text-lg font-semibold text-foreground dark:text-white">
                {application.firstName} {application.lastName}
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground dark:text-slate-400 mb-1">Email</p>
              <p className="text-lg font-semibold text-foreground dark:text-white">{application.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground dark:text-slate-400 mb-1">Status</p>
              <p className="text-lg font-semibold text-yellow-600 dark:text-yellow-400">Under Review</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground dark:text-slate-400 mb-1">Applied On</p>
              <p className="text-lg font-semibold text-foreground dark:text-white">
                {new Date(application.appliedAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-300">
              We'll send you updates about your application status to <strong>{application.email}</strong>. Please check
              your email regularly.
            </p>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground dark:text-white mb-6">What's Next?</h2>

          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-pink-500 text-white font-bold">
                  1
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground dark:text-white">Application Review</h3>
                <p className="text-sm text-muted-foreground dark:text-slate-400">
                  Our team will review your application within 5-7 business days.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-pink-500 text-white font-bold">
                  2
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground dark:text-white">Interview Invitation</h3>
                <p className="text-sm text-muted-foreground dark:text-slate-400">
                  If selected, we'll send you an interview invitation via email.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-pink-500 text-white font-bold">
                  3
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground dark:text-white">Final Decision</h3>
                <p className="text-sm text-muted-foreground dark:text-slate-400">
                  After interviews, we'll notify you of our final decision.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <Link
            href="/apply/track"
            className="flex-1 px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-medium text-center"
          >
            Track Application
          </Link>
          <Link
            href="/jobs"
            className="flex-1 px-6 py-3 border border-gray-300 dark:border-slate-700 text-foreground dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors font-medium text-center"
          >
            View More Jobs
          </Link>
        </div>
      </div>
    </div>
  )
}
