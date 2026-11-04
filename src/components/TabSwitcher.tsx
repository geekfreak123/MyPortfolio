"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";

import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import GithubIcon from "@/assets/icons/github.svg";

import { Card } from "@/components/Card";

export type Project = {
  category: "web" | "mobile";
  company: string;
  title: string;
  results: {
    title: string;
  }[];
  liveLink: string;
  githubLink?: string;
  image: StaticImageData;
};

type ProjectsTabsProps = {
  projects: Project[];
};

export const ProjectsTabs = ({ projects }: ProjectsTabsProps) => {
  const [activeTab, setActiveTab] = useState<"web" | "mobile">("web");

  const filteredProjects = projects.filter(
    (project) => project.category === activeTab,
  );

  return (
    <>
      {/* Project Category Switch */}
      <div className="flex justify-center mt-10 md:mt-14">
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab("web")}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === "web"
                ? "bg-white text-gray-950"
                : "text-white/50 hover:text-white"
            }`}
          >
            Web Apps
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("mobile")}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeTab === "mobile"
                ? "bg-white text-gray-950"
                : "text-white/50 hover:text-white"
            }`}
          >
            Mobile Apps
          </button>
        </div>
      </div>

      {/* Project Cards */}
      <div className="flex flex-col mt-10 md:mt-20 gap-20">
        {filteredProjects.map((project, projectIndex) => (
          <Card
            key={`${project.category}-${project.title}`}
            className="px-8 pt-8 pb-0 md:pt-12 md:px-10 lg:pt-16 lg:px-20 sticky"
            style={{
              top: `calc(64px + ${projectIndex * 40}px)`,
            }}
          >
            <div className="lg:grid lg:grid-cols-2 lg:gap-16">
              <div className="lg:pb-16">
                <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex gap-2 font-bold uppercase tracking-widest text-sm text-transparent bg-clip-text">
                  <span>{project.company}</span>
                </div>

                <h3 className="font-serif text-2xl md:text-4xl mt-2 md:mt-5">
                  {project.title}
                </h3>

                <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />

                <ul className="flex flex-col gap-4 mt-4 md:mt-5">
                  {project.results.map((result, index) => (
                    <li
                      key={index}
                      className="flex gap-2 text-sm md:text-base text-white/50"
                    >
                      <CheckCircleIcon className="size-5 md:size-6 shrink-0" />
                      <span>{result.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col md:flex-row gap-6 mt-8">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="bg-white text-gray-950 h-12 w-full md:w-auto px-8 rounded-xl font-semibold inline-flex items-center justify-center gap-2">
                      <span className="text-center lg:text-sm">
                        {project.category === "mobile"
                          ? "Visit Play Store"
                          : "Visit Live Site"}
                      </span>

                      <ArrowUpRightIcon className="size-4" />
                    </button>
                  </a>

                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button
                        className="bg-white text-gray-950 h-12 w-full
                        md:w-auto px-16 rounded-xl font-semibold inline-flex items-center justify-center"
                      >
                        <GithubIcon className="size-8" />
                      </button>
                    </a>
                  )}
                </div>
              </div>

              <div className="relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="mt-8 -mb-4 md:-mb-0 lg:mt-0 lg:absolute lg:inset-0 lg:w-full lg:h-full object-contain"
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
};
