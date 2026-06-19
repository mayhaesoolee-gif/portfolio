import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";

import { getWorkBySlug, works } from "@/content/works";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16 md:px-10 md:py-24">
      <Link
        href="/#works"
        className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground"
      >
        <span aria-hidden="true">←</span>
        모든 작업물 보기
      </Link>

      <div className="mt-10 flex flex-col gap-6">
        <div className="overflow-hidden">
          <Image
            src={work.thumbnail.src}
            alt={work.thumbnail.alt ?? work.title}
            width={work.thumbnail.width}
            height={work.thumbnail.height}
            className="h-auto w-full"
            sizes="(max-width: 896px) 100vw, 896px"
            priority
          />
        </div>

        {work.detailImages.map((image, index) => (
          <div key={`${image.src}-${index}`} className="overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt ?? work.title}
              width={image.width}
              height={image.height}
              className="h-auto w-full"
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
        ))}
      </div>

      <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.25em] text-muted">
        {work.category}
      </p>
      <h1 className="mt-4 font-serif text-4xl font-medium leading-tight text-foreground md:text-5xl">
        {work.title}
      </h1>

      <p className="mt-8 text-sm leading-8 text-muted md:text-base">
        {work.description}
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        {work.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-foreground px-5 py-3 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-foreground hover:text-white"
          >
            {link.label}
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </main>
  );
}
