/**
 * Renders a JSON-LD graph as a server-rendered script tag so crawlers and
 * answer engines that do not execute JavaScript still receive it.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
