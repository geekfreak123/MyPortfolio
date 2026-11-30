"use client";

import { useRef } from "react";
import type { ElementType } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { SectionHeader } from "@/components/SectionHeader";
import { TeachIcon } from "@/components/TeachIcon";

import JavascriptIcon from "@/assets/icons/square-js.svg";
import TypescriptIcon from "@/assets/icons/type-script.svg";
import ExpoGo from "@/assets/icons/expogo.svg";
import NextJs from "@/assets/icons/nextjs.svg";
import ReduxToolkit from "@/assets/icons/reduxtoolkit.svg";
import TailwindIcon from "@/assets/icons/tailwind.svg";
import HTMLIcon from "@/assets/icons/html5.svg";
import CssIcon from "@/assets/icons/css3.svg";
import ReactIcon from "@/assets/icons/react.svg";
import ChromeIcon from "@/assets/icons/chrome.svg";
import GithHubIcon from "@/assets/icons/github.svg";

// Technology Stack
const technologies: {
  title: string;
  iconType?: ElementType;
}[] = [
  { title: "Next.js", iconType: NextJs },
  { title: "React.js", iconType: ReactIcon },
  { title: "JavaScript", iconType: JavascriptIcon },
  { title: "TypeScript", iconType: TypescriptIcon },
  { title: "HTML5", iconType: HTMLIcon },
  { title: "CSS3", iconType: CssIcon },
  { title: "React Native", iconType: ReactIcon },
  { title: "Expo Go", iconType: ExpoGo },
  { title: "Redux Toolkit", iconType: ReduxToolkit },
  { title: "Tailwind CSS", iconType: TailwindIcon },
  { title: "GitHub", iconType: GithHubIcon },
  { title: "Chrome DevTools", iconType: ChromeIcon },
];

// Experience Highlights
const experienceHighlights = [
  {
    number: "01",
    title: "Web Development",
    subtitle: "Building for the web",
    description:
      "Developed responsive and interactive web applications using React and Next.js, focusing on reusable components, maintainable code, and seamless user experiences.",
    technologies: [
      "React",
      "Next.js",
      "JavaScript",
      "Tailwind CSS",
      "TypeScript",
    ],
    accent: "from-emerald-300 to-teal-400",
  },
  {
    number: "02",
    title: "Mobile Development",
    subtitle: "Experiences beyond the browser",
    description:
      "Worked on cross-platform mobile applications using React Native and Expo, building responsive interfaces and consistent experiences across mobile devices.",
    technologies: ["React Native", "Expo Go", "TypeScript"],
    accent: "from-sky-300 to-cyan-400",
  },
  {
    number: "03",
    title: "State & UI Management",
    subtitle: "Making applications work seamlessly",
    description:
      "Worked with Redux Toolkit & Context Api for application state management and Tailwind CSS for building consistent, reusable and responsive user interfaces.",
    technologies: ["Redux Toolkit", "Context Api", "Tailwind Css"],
    accent: "from-violet-300 to-purple-400",
  },
];

export const Experience = () => {
  const dragConstraintsRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Duplicate technologies for seamless infinite scrolling
  const marqueeItems = shouldReduceMotion
    ? technologies
    : [...technologies, ...technologies];

  return (
    <section id="experience" className="py-20 lg:py-28 overflow-hidden">
      <div className="container">
        <SectionHeader
          eyebrow="My Journey"
          title="Experience"
          description="Building meaningful digital experiences across web and mobile platforms."
        />

        {/* Main Experience Card */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mt-16 md:mt-20"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-10 lg:p-14">
            {/* Background Glow */}
            <div className="pointer-events-none absolute -right-32 -top-32 size-80 rounded-full bg-emerald-300/10 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-40 -left-32 size-80 rounded-full bg-sky-400/5 blur-[100px]" />

            <div className="relative">
              {/* Company Header */}
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-50" />
                      <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
                    </span>

                    <span className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                      Work Experience
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-3xl md:text-4xl lg:text-5xl">
                    ZedexInfo
                  </h3>

                  <p className="mt-3 text-lg text-white/60">
                    Junior Frontend Developer
                  </p>
                </div>

                <div className="flex flex-col gap-2 md:items-end">
                  <span className="text-sm font-medium text-white/80">
                    September 2025 — October 2026
                  </span>

                  <span className="text-sm text-white/40">
                    Web & Mobile Application Development
                  </span>
                </div>
              </div>

              {/* Introduction */}
              <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/50 md:text-base">
                During my time at ZedexInfo, I worked on developing web and
                mobile applications, gaining hands-on experience in building
                responsive interfaces, managing application state, and creating
                seamless user experiences across different platforms.
              </p>

              {/* Divider */}
              <div className="my-10 h-px bg-white/10" />

              {/* Areas of Expertise */}
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <span className="text-sm font-semibold uppercase tracking-widest text-emerald-300">
                    Areas of Expertise
                  </span>

                  <h4 className="mt-2 font-serif text-2xl md:text-3xl">
                    What I Worked On
                  </h4>
                </div>

                <p className="text-xs text-white/40">
                  Drag to explore <span className="text-emerald-300">↔</span>
                </p>
              </div>

              {/* Draggable Experience Cards */}
              <div
                ref={dragConstraintsRef}
                className="mt-8 overflow-hidden cursor-grab active:cursor-grabbing"
              >
                <motion.div
                  drag={shouldReduceMotion ? false : "x"}
                  dragConstraints={dragConstraintsRef}
                  dragElastic={0.08}
                  dragMomentum
                  className="flex w-max gap-5"
                >
                  {experienceHighlights.map((item, index) => (
                    <motion.div
                      key={item.number}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 25 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: shouldReduceMotion ? 0 : index * 0.15,
                      }}
                      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                      className="w-[280px] shrink-0 select-none rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:w-[340px]"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`bg-gradient-to-r ${item.accent} bg-clip-text text-3xl font-bold text-transparent`}
                        >
                          {item.number}
                        </span>

                        <span className="text-2xl text-white/20">↗</span>
                      </div>

                      <h5 className="mt-6 text-xl font-semibold text-white">
                        {item.title}
                      </h5>

                      <p className="mt-2 text-sm text-white/40">
                        {item.subtitle}
                      </p>

                      <p className="mt-5 text-sm leading-relaxed text-white/50">
                        {item.description}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/60"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      <div
                        className={`mt-7 h-1 w-full rounded-full bg-gradient-to-r ${item.accent} opacity-70`}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Technology Marquee */}
              <div className="mt-12 border-t border-white/10 pt-8">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-semibold uppercase tracking-widest text-sky-300">
                      My Tech Stack
                    </span>

                    <h4 className="mt-2 font-serif text-2xl">
                      Technologies I Work With
                    </h4>
                  </div>

                  <span className="text-xs text-white/30">Technologies</span>
                </div>

                <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
                  <motion.div
                    className="flex w-max gap-5"
                    animate={
                      shouldReduceMotion ? { x: 0 } : { x: ["0%", "-50%"] }
                    }
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 35,
                            ease: "linear",
                            repeat: Infinity,
                          }
                    }
                  >
                    {marqueeItems.map((technology, index) => (
                      <div
                        key={`${technology.title}-${index}`}
                        className="inline-flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 transition-all duration-300 hover:border-emerald-300/40 hover:bg-white/[0.08]"
                      >
                        {technology.iconType ? (
                          <TeachIcon component={technology.iconType} />
                        ) : (
                          <span className="size-2 rounded-full bg-gradient-to-r from-emerald-300 to-sky-400" />
                        )}

                        <span className="text-sm font-semibold text-white/70">
                          {technology.title}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
