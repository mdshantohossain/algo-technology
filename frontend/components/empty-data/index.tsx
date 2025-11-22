import Link from 'next/link'

type Props = {
    title: string,
    linkText: string,
    linkHref: string
}
export default function EmptyData({ title, linkText, linkHref }: Props) {
  return (
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold">{title}</h1>
            <Link href={linkHref} className="mt-4 inline-block text-accent hover:underline">
              {linkText}
            </Link>
          </div>
        </div>
      )
}
