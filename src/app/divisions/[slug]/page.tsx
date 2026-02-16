import { divisions } from "@/data/divisions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export function generateStaticParams() {
  return divisions.map((division) => ({
    slug: division.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const division = divisions.find((d) => d.slug === slug);

  if (!division) return {};

  return {
    title: `${division.title} | ZiThandi Holdings`,
    description: division.desc,
    keywords: division.keywords,
    openGraph: {
      title: division.title,
      description: division.desc,
      url: `https://www.zithandiholdings.co.za/divisions/${division.slug}`,
      siteName: "ZiThandi Holdings Pty Ltd",
      type: "website",
    },
  };
}

export default async function DivisionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const division = divisions.find((d) => d.slug === slug);

  if (!division) return notFound();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: division.title,
    parentOrganization: {
      "@type": "Organization",
      name: "ZiThandi Holdings Pty Ltd",
    },
    description: division.desc,
  };

  return (
    <div className="py-24 max-w-5xl mx-auto px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <h1 className="text-4xl font-bold text-gold mb-6">
        {division.title}
      </h1>

      <p className="text-neutral-400 text-lg leading-relaxed">
        {division.desc}
      </p>
    </div>
  );
}