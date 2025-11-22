"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import Breadcrumb from "@/components/breadcrumb"

export default function ResumePage() {
  const [inputText, setInputText] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [loading, setLoading] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const uploaded = acceptedFiles[0]
    if (uploaded) {
      setFile(uploaded)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/plain": [".txt"],
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
    },
  })

  const handleSubmit = async () => {
    if (!inputText.trim() && !file) return

    setLoading(true)
    try {
      let res

      if (file) {
        const formData = new FormData()
        formData.append("file", file)
        if (inputText.trim()) formData.append("text", inputText)

        res = await fetch("/api/resume-ai", {
          method: "POST",
          body: formData,
        })
      } else {
        res = await fetch("/api/resume-ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: inputText }),
        })
      }

      const data = await res.json()
      setAiResponse(data.suggestions || data.answer || "No response received.")
    } catch (error) {
      console.error("Error communicating with AI:", error)
      setAiResponse("An error occurred while processing your request.")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Breadcrumb
        title="AI Career & Resume Assistant"
        description="Upload a file, paste your text, or drag & drop — then ask AI for analysis or suggestions"
      />

      <div className="mx-auto max-w-3xl px-4 py-12 space-y-8">
        {/* Unified Input */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Your Resume / Question</h2>

          <div
            {...getRootProps()}
            className={`border-dashed border-2 rounded-lg p-6 text-center cursor-pointer transition-colors ${
              isDragActive ? "border-accent bg-accent/10" : "border-border bg-muted"
            }`}
          >
            <input {...getInputProps()} />
            {file ? (
              <p className="font-medium text-accent">
                📎 {file.name} uploaded ({(file.size / 1024).toFixed(1)} KB)
              </p>
            ) : isDragActive ? (
              <p>Drop your file here...</p>
            ) : (
              <p>Drag & drop, click to upload (.pdf, .txt, .jpg, .png), or type below</p>
            )}
          </div>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={6}
            placeholder="Type your resume text or ask a career-related question..."
            className="w-full rounded-lg border border-border p-4 text-sm focus:ring-2 focus:ring-accent focus:outline-none"
          />

          <button
            onClick={handleSubmit}
            className="w-full sm:w-auto rounded bg-accent px-6 py-2 text-white hover:bg-accent-dark transition"
          >
            {loading ? "Processing..." : "Ask AI"}
          </button>
        </div>

        {/* Response */}
        {aiResponse && (
          <div className="rounded-lg border border-border bg-muted p-6 shadow-sm">
            <h3 className="mb-2 text-xl font-semibold">AI Response</h3>
            <p className="whitespace-pre-wrap">{aiResponse}</p>
          </div>
        )}
      </div>
    </div>
  )
}
