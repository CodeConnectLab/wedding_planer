import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { GUIDES, getGuide } from '@/lib/guides';
import { GUIDE_LINKS } from '@/lib/guideLinks';
import { img } from '@/lib/images';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || 'https://www.wahmomentz.com';

// Only the known guide slugs are served; anything else is a normal 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ guide: g.slug }));
}

export function generateMetadata({ params }: { params: { guide: string } }): Metadata {
  const guide = getGuide(params.guide);
  if (!guide) return {};
  const url = `/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: guide.metaTitle,
      description: guide.description,
      images: [img(guide.image, 1200)],
    },
  };
}

export default function GuidePage({ params }: { params: { guide: string } }) {
  const guide = getGuide(params.guide);
  if (!guide) notFound();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: guide.title, item: `${siteUrl}/${guide.slug}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="pt-20 sm:pt-24 bg-ivory">
        {/* ── HERO ── */}
        <section className="relative flex items-end min-h-[22rem] sm:min-h-[28rem] lg:min-h-[34rem] overflow-hidden">
          <Image src={img(guide.image, 1800)} alt={guide.imageAlt} fill sizes="100vw" className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/55 to-primary/20" />
          <div className="relative container-custom w-full py-10 sm:py-14">
            <div className="eyebrow text-champagne mb-3">{guide.eyebrow}</div>
            <h1 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-[600] text-white leading-tight max-w-3xl">
              {guide.title}
            </h1>
          </div>
        </section>

        {/* ── ARTICLE ── */}
        <div className="container-custom py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_20rem] gap-10 lg:gap-16">
          <article className="min-w-0 max-w-3xl font-sans text-[#5C4452] leading-relaxed">
            {guide.intro.map((p) => (
              <p key={p} className="text-lg mb-5">{p}</p>
            ))}

            {guide.sections.map((s) => (
              <section key={s.heading} className="mt-10">
                <h2 className="font-cormorant text-3xl font-[600] text-primary mb-4">{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p} className="mb-4">{p}</p>
                ))}
                {s.bullets && (
                  <ul className="space-y-2.5 mb-4">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="text-accent flex-shrink-0">✦</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.table && (
                  <div className="overflow-x-auto rounded-2xl border border-champagne mb-4">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-blush text-primary">
                        <tr>
                          {s.table.head.map((h) => (
                            <th key={h} className="px-3 sm:px-4 py-3 font-[600]">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.table.rows.map((row) => (
                          <tr key={row[0]} className="border-t border-champagne align-top">
                            {row.map((cell, i) => (
                              <td key={i} className={`px-3 sm:px-4 py-3 ${i === 0 ? 'font-[600] text-primary' : ''}`}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            <section className="mt-12">
              <h2 className="font-cormorant text-3xl font-[600] text-primary mb-4">Frequently Asked Questions</h2>
              {guide.faqs.map((f) => (
                <div key={f.q} className="border-t border-champagne py-5">
                  <h3 className="font-cormorant text-xl font-[600] text-primary mb-2">{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </section>

            <div className="mt-10 rounded-3xl bg-primary text-white p-6 sm:p-10 text-center">
              <h2 className="font-cormorant text-3xl font-[600] mb-3">Planning your wedding?</h2>
              <p className="text-white/80 mb-6">Tell us your dates, city and guest count, and we will take it from there.</p>
              <Link href="/contact" className="btn-gold inline-block">
                <span>Book a Consultation</span>
              </Link>
            </div>
          </article>

          {/* ── SIDEBAR ── */}
          <aside className="min-w-0">
            <div className="lg:sticky lg:top-28 rounded-2xl border border-champagne bg-white p-6">
              <h2 className="font-cormorant text-2xl font-[600] text-primary mb-3">More Guides</h2>
              <ul className="divide-y divide-champagne/60">
                {GUIDE_LINKS.filter((l) => l.slug !== guide.slug)
                  .sort((a, b) => Number(guide.related.includes(b.slug)) - Number(guide.related.includes(a.slug)))
                  .map((l) => (
                    <li key={l.slug}>
                      <Link href={`/${l.slug}`} className="block py-3 font-sans text-sm text-primary hover:text-accent">
                        {l.label}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
