"use client";

import Image from "next/image";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { focusAreaContent, focusAreaImages } from "@/data/focus-areas";
import { useLocale } from "@/hooks/use-locale";

export function FocusAreaPage({ labelIndex }: { labelIndex: 0 | 1 | 2 }) {
  const { locale, t } = useLocale();
  const content = focusAreaContent[locale];
  const area = content.areas[labelIndex];
  const isNetworking = labelIndex === 2;
  const galleryWidth = isNetworking
    ? "w-full max-w-6xl"
    : "w-[92%] max-w-4xl sm:w-[88%]";
  const galleryColumns = isNetworking
    ? "grid gap-5 sm:grid-cols-1 sm:gap-8 xl:grid-cols-2"
    : "grid gap-5 sm:gap-8";
  const imageSizes = isNetworking
    ? "(min-width: 1280px) 576px, (min-width: 1024px) calc(100vw - 96px), (min-width: 640px) calc(100vw - 64px), calc(92vw - 36px)"
    : "(min-width: 1082px) 896px, (min-width: 640px) calc(88vw - 56px), calc(92vw - 36px)";

  return (
    <>
      <Header />
      <main className="min-h-dvh">
        <article className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:px-12">
          <header className="border-b border-[#e7e2dc] pb-10 sm:pb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c62838]">
              {content.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#1b3653] sm:text-6xl">
              {t.hero.focusAreas[labelIndex]}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-[#5f6872] sm:text-2xl">
              {area.introduction}
            </p>
          </header>

          <div className="mx-auto mt-10 max-w-5xl space-y-6 text-base leading-8 text-[#3d4855] sm:mt-14 sm:text-lg sm:leading-9">
            {area.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <figure
            className={`mx-auto mt-10 ${galleryWidth} sm:mt-14`}
          >
            <div className={galleryColumns}>
              {focusAreaImages[labelIndex].map((image) => (
                <div
                  key={image.src}
                  className="relative aspect-[3/2] overflow-hidden bg-[#e7e2dc]"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={imageSizes}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <figcaption className="mt-3 text-xs text-[#69727b]">
              {content.photoNote}
            </figcaption>
          </figure>

          {area.sections.map((section) => (
            <section
              key={section.title}
              className="mx-auto mt-14 max-w-5xl border-t border-[#e7e2dc] pt-10 sm:mt-20 sm:pt-14"
            >
              <h2 className="border-l-2 border-[#c62838] pl-4 text-2xl font-semibold tracking-tight text-[#1b3653] sm:text-3xl">
                {section.title}
              </h2>
              {section.paragraphs && (
                <div className="mt-5 space-y-4 text-base leading-8 text-[#3d4855] sm:text-lg sm:leading-9">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              )}
              {section.items && (
                <div className="mt-7 grid gap-x-10 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <article
                      key={item.title}
                      className="border-t border-[#e7e2dc] py-5 sm:py-6"
                    >
                      <h3 className="text-lg font-semibold leading-snug text-[#1b3653] sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#5f6872] sm:text-base sm:leading-8">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          ))}

          {area.conclusion && (
            <section className="mx-auto mt-14 max-w-5xl border-t border-[#e7e2dc] pt-10 sm:mt-20 sm:pt-14">
              <h2 className="text-2xl font-semibold tracking-tight text-[#1b3653] sm:text-3xl">
                {area.conclusion.title}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-8 text-[#3d4855] sm:text-lg sm:leading-9">
                {area.conclusion.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {area.conclusion.emphasis && (
                <p className="mt-5 font-semibold text-[#c62838]">
                  {area.conclusion.emphasis}
                </p>
              )}
            </section>
          )}

          <section className="mx-auto mt-14 max-w-5xl border-t border-[#e7e2dc] pt-8 sm:mt-16">
            <div className="mt-10 border-l-2 border-[#c62838] pl-5">
              <p className="font-semibold text-[#1b3653]">
                {content.invitation}
              </p>
              <Link
                href="/#membership"
                className="mt-2 inline-block text-sm font-semibold text-[#c62838] underline underline-offset-4 transition hover:text-[#a91f2d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c62838]"
              >
                {content.membershipLink} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
