export function JobDetailSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Breadcrumb */}
      <div className="border-b border-border py-4">
        <div className="h-4 bg-muted rounded w-32"></div>
      </div>

      {/* Main Content */}
      <div className="py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <div className="h-12 bg-muted rounded w-3/4 mb-4"></div>
              <div className="h-6 bg-muted rounded w-1/3 mb-6"></div>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="h-5 bg-muted rounded w-40"></div>
                <div className="h-5 bg-muted rounded w-32"></div>
                <div className="h-5 bg-muted rounded w-28"></div>
              </div>

              <div className="flex gap-4">
                <div className="h-12 bg-muted rounded w-32"></div>
                <div className="h-12 bg-muted rounded w-32"></div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-12">
              <div className="h-8 bg-muted rounded w-48 mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-4 bg-muted rounded w-3/4"></div>
              </div>
            </div>

            {/* Responsibilities */}
            <div className="mb-12">
              <div className="h-8 bg-muted rounded w-48 mb-4"></div>
              <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-4 bg-muted rounded w-full"></div>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div className="mb-12">
              <div className="h-8 bg-muted rounded w-48 mb-4"></div>
              <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-4 bg-muted rounded w-full"></div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div className="mb-12">
              <div className="h-8 bg-muted rounded w-48 mb-4"></div>
              <div className="space-y-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-4 bg-muted rounded w-full"></div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
              <div className="mb-8">
                <div className="h-4 bg-muted rounded w-24 mb-2"></div>
                <div className="h-8 bg-muted rounded w-32"></div>
              </div>

              <div className="mb-8">
                <div className="h-4 bg-muted rounded w-24 mb-2"></div>
                <div className="h-6 bg-muted rounded w-28"></div>
              </div>

              <div className="mb-8">
                <div className="h-4 bg-muted rounded w-24 mb-2"></div>
                <div className="h-6 bg-muted rounded w-28"></div>
              </div>

              <div className="mb-8">
                <div className="h-4 bg-muted rounded w-24 mb-2"></div>
                <div className="h-6 bg-muted rounded w-40"></div>
              </div>

              <div className="h-12 bg-muted rounded w-full mb-4"></div>
              <div className="h-12 bg-muted rounded w-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
