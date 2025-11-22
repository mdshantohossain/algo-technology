interface GoogleMapProps {
  embedUrl: string
  title?: string
  height?: string
}

export default function GoogleMap({
  embedUrl,
  title = "Our Location",
  height = "h-96 md:h-full min-h-96",
}: GoogleMapProps) {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-6">{title}</h3>
      <div className={`rounded-lg overflow-hidden border border-border ${height}`}>
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src={embedUrl}
        ></iframe>
      </div>
    </div>
  )
}
