export function JobsListSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-card border border-border rounded-lg p-6 animate-pulse">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="flex-1">
              <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-muted rounded w-1/4 mb-4"></div>

              <div className="flex flex-wrap gap-4 mb-4">
                <div className="h-4 bg-muted rounded w-32"></div>
                <div className="h-4 bg-muted rounded w-24"></div>
                <div className="h-4 bg-muted rounded w-20"></div>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="h-5 bg-muted rounded w-32"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export function JobsFilterSkeleton() {
  return (
    <div className="bg-card rounded-lg p-6 border border-border sticky top-24 animate-pulse">
      <div className="h-6 bg-muted rounded w-20 mb-6"></div>

      <div className="mb-8">
        <div className="h-4 bg-muted rounded w-24 mb-3"></div>
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-8 bg-muted rounded"></div>
          ))}
        </div>
      </div>

      <div>
        <div className="h-4 bg-muted rounded w-16 mb-3"></div>
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-8 bg-muted rounded"></div>
          ))}
        </div>
      </div>
    </div>
  )
}
