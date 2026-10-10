import { jsonLd } from "@/lib/site";

export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={jsonLd(data)}
    />
  );
}
