"use client"

import { Suspense, useEffect, useState } from "react"
import PageContent from "./page-content"

export default function ConfirmationPage() {
  

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PageContent />
    </Suspense>
  )
}
