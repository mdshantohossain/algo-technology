"use client"

import { Suspense } from "react"
import ApplyPageContent from "./page-content"

export default function ApplyPage() {
  

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ApplyPageContent />
    </Suspense>
  )
}
