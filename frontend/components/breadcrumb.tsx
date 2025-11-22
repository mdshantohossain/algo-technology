

type Props = {
    title: string;
    description?: string;
}
export default function Breadcrumb({ title, description }: Props) {
  return (
     <section className="bg-gradient-to-br from-accent/10 to-accent/5 py-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <h1 className="text-2xl md:text-3xl font-bold mb-2 text-balance">{title}</h1>
            {description && (
              <p className="text-md text-muted-foreground mb-2">
                {description}
              </p>
            )}
          </div>
        </div>
      </section>
  )
}
