// Application data store with in-memory storage
export interface Application {
  id: string
  jobId: string
  jobTitle: string
  firstName: string
  lastName: string
  email: string
  phone: string
  resume: string
  coverLetter: string
  experience: string
  status: "submitted" | "reviewing" | "accepted" | "rejected"
  appliedAt: string
}

const applications: Application[] = []

export function submitApplication(data: Omit<Application, "id" | "status" | "appliedAt">) {
  const application: Application = {
    ...data,
    id: Math.random().toString(36).substr(2, 9),
    status: "submitted",
    appliedAt: new Date().toISOString(),
  }
  applications.push(application)
  return application
}

export function getApplications() {
  return applications
}

export function getApplicationById(id: string) {
  return applications.find((app) => app.id === id)
}

export function getApplicationsByEmail(email: string) {
  return applications.filter((app) => app.email === email)
}
