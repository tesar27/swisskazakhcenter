"use client";

import Image from "next/image";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { aboutPageContent, boardMembers } from "@/data/about-page";
import { useLocale } from "@/hooks/use-locale";

export default function AboutPage() {
  const { locale } = useLocale();
  const content = aboutPageContent[locale];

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
              {content.title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-[#5f6872] sm:text-2xl">
              {content.introduction}
            </p>
          </header>

          <div className="mx-auto mt-10 max-w-5xl space-y-6 text-base leading-8 text-[#3d4855] sm:mt-14 sm:text-lg sm:leading-9">
            {content.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <section className="mx-auto mt-14 max-w-5xl border-t border-[#e7e2dc] pt-10 sm:mt-20 sm:pt-14">
            <h2 className="border-l-2 border-[#c62838] pl-4 text-2xl font-semibold tracking-tight text-[#1b3653] sm:text-3xl">
              {content.missionVision}
            </h2>
            <div className="mt-7 grid gap-x-10 sm:grid-cols-2">
              {[content.mission, content.vision].map((item) => (
                <section
                  key={item.title}
                  className="border-t border-[#e7e2dc] py-5 sm:py-6"
                >
                  <h3 className="text-lg font-semibold leading-snug text-[#1b3653] sm:text-xl">
                    {item.title}
                  </h3>
                  <div className="mt-3 space-y-4 text-sm leading-7 text-[#5f6872] sm:text-base sm:leading-8">
                    {item.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            <h3 className="mt-8 text-xl font-semibold text-[#1b3653] sm:text-2xl">
              {content.valuesTitle}
            </h3>
            <ul className="mt-5 grid gap-x-10 sm:grid-cols-2">
              {content.values.map((value) => (
                <li
                  key={value.title}
                  className="border-t border-[#e7e2dc] py-5"
                >
                  <h4 className="text-lg font-semibold text-[#1b3653]">
                    {value.title}
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-[#5f6872] sm:text-base">
                    {value.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mx-auto mt-14 max-w-5xl border-t border-[#e7e2dc] pt-10 sm:mt-20 sm:pt-14">
            <h2 className="border-l-2 border-[#c62838] pl-4 text-2xl font-semibold tracking-tight text-[#1b3653] sm:text-3xl">
              {content.boardTitle}
            </h2>
            <h3 className="mt-7 text-lg font-semibold text-[#1b3653] sm:text-xl">
              {content.boardSubtitle}
            </h3>
            <div className="mt-4 space-y-4 text-base leading-8 text-[#3d4855] sm:text-lg sm:leading-9">
              {content.boardParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
            {boardMembers.map((member) => (
              <li key={member.name} className="@container">
                <div className="relative aspect-[646/1232] overflow-hidden bg-white">
                  {"image" in member ? (
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.organization}`}
                      fill
                      sizes="(min-width: 1024px) 190px, (min-width: 640px) 30vw, 45vw"
                      className="object-contain"
                    />
                  ) : (
                    <>
                      <div className="absolute left-[6.35%] top-[3.2%] h-[55.1%] w-[87.3%]">
                        <Image
                          src={member.portrait}
                          alt=""
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                      <p className="absolute inset-x-0 top-[63%] text-center text-[14cqw] font-bold leading-[1.15] text-black">
                        Marc G.
                        <br />
                        Gianotti
                      </p>
                      <div className="absolute left-[6.35%] top-[80.4%] h-[15.6%] w-[87.3%]">
                        <Image
                          src={member.logo}
                          alt={`${member.organization} logo`}
                          fill
                          sizes="(min-width: 1024px) 170px, (min-width: 640px) 27vw, 40vw"
                          className="object-contain"
                        />
                      </div>
                    </>
                  )}
                  {"image" in member && "portrait" in member && (
                    <div className="absolute left-[6.35%] top-[3.2%] h-[55.1%] w-[87.3%]">
                      <Image
                        src={member.portrait}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 170px, (min-width: 640px) 27vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <section className="mx-auto mt-14 max-w-5xl border-t border-[#e7e2dc] pt-10 sm:mt-20 sm:pt-14">
            <h2 className="border-l-2 border-[#c62838] pl-4 text-2xl font-semibold tracking-tight text-[#1b3653] sm:text-3xl">
              {content.team.title}
            </h2>
            <h3 className="mt-7 text-lg font-semibold text-[#1b3653] sm:text-xl">
              {content.team.subtitle}
            </h3>
            <p className="mt-4 text-base leading-8 text-[#3d4855] sm:text-lg sm:leading-9">
              {content.team.introduction}
            </p>
            <ul className="mt-7 grid gap-x-10 sm:grid-cols-2">
              {content.team.members.map((member) => (
                <li
                  key={member.name}
                  className="border-t border-[#e7e2dc] py-5 sm:py-6"
                >
                  <h4 className="text-lg font-semibold text-[#1b3653] sm:text-xl">
                    {member.name}
                  </h4>
                  <p className="mt-1 text-sm font-semibold text-[#c62838]">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[#5f6872] sm:text-base sm:leading-8">
                    {member.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
