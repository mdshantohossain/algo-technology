"use client"

import type React from "react"

import { useState } from "react"
import { getApplicationsByEmail } from "@/lib/application"

export default function TrackApplicationPage() {
  const [email, setEmail] = useState("")
  const [applications, setApplications] = useState<any[]>([])
  const [searched, setSearched] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      const results = getApplicationsByEmail(email)
      setApplications(results)
      setSearched(true)
      setLoading(false)
    }, 500)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "submitted":
        return "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200"
      case "reviewing":
        return "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200"
      case "accepted":
        return "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200"
      case "rejected":
        return "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200"
      default:
        return "bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-slate-200"
    }
  }

  const getStatusLabel = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1)
  }

  return (
    <div className="min-h-screen bg-background dark:bg-slate-950 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground dark:text-white mb-2">Track Your Application</h1>
          <p className="text-muted-foreground dark:text-slate-400">
            Enter your email to check the status of your applications
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-8 mb-8">
          <div className="flex gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 border border-gray-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-foreground dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 disabled:bg-gray-400 transition-colors font-medium"
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </form>

        {/* Results */}
        {searched && (
          <div>
            {applications.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-12 text-center">
                <svg
                  className="w-16 h-16 mx-auto text-gray-400 dark:text-slate-600 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h3 className="text-xl font-semibold text-foreground dark:text-white mb-2">No Applications Found</h3>
                <p className="text-muted-foreground dark:text-slate-400 mb-6">
                  We couldn't find any applications for this email address.
                </p>
                <a
                  href="/jobs"
                  className="inline-block px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
                >
                  Browse Jobs
                </a>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground dark:text-white">{app.jobTitle}</h3>
                        <p className="text-sm text-muted-foreground dark:text-slate-400">
                          Applied on {new Date(app.appliedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(app.status)}`}>
                        {getStatusLabel(app.status)}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-muted-foreground dark:text-slate-400 mb-1">Application ID</p>
                        <p className="font-mono text-sm text-foreground dark:text-white">{app.id}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground dark:text-slate-400 mb-1">Experience</p>
                        <p className="text-sm text-foreground dark:text-white">{app.experience}</p>
                      </div>
                    </div>

                    {/* Status Timeline */}
                    <div className="flex items-center gap-2 text-xs text-muted-foreground dark:text-slate-400">
                      <div className="flex-1 h-1 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-pink-500 transition-all"
                          style={{
                            width:
                              app.status === "submitted"
                                ? "25%"
                                : app.status === "reviewing"
                                  ? "50%"
                                  : app.status === "accepted"
                                    ? "100%"
                                    : "0%",
                          }}
                        />
                      </div>
                      <span>
                        {app.status === "submitted"
                          ? "25%"
                          : app.status === "reviewing"
                            ? "50%"
                            : app.status === "accepted"
                              ? "100%"
                              : "0%"}{" "}
                        Complete
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
