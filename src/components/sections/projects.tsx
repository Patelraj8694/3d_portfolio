"use client";

import Image from "next/image";
import React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import Link from "next/link";
import { Button } from "../ui/button";

import SmoothScroll from "../smooth-scroll";
import projects, { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";

import SectionWrapper from "../ui/section-wrapper";

const ProjectsSection = () => {
  return (
    <SectionWrapper id="projects" className="max-w-7xl mx-auto min-h-screen py-20">
      <SectionHeader
        id="projects"
        title="Projects"
        desc="Selected work spanning AI systems, geospatial tooling, product engineering, and applied research."
      />
      <div className="grid grid-cols-1 gap-6 px-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectModal key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

const ProjectModal = ({ project }: { project: Project }) => {
  return (
    <div className="flex items-center justify-center">
      <Modal>
        <ModalTrigger className="group/modal-btn w-full bg-transparent p-0">
          <ProjectCard project={project} />
        </ModalTrigger>
        <ModalBody className="md:max-w-4xl md:max-h-[80%] overflow-auto">
          <SmoothScroll isInsideModal={true}>
            <ModalContent>
              <ProjectContents project={project} />
            </ModalContent>
          </SmoothScroll>
          <ModalFooter className="flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-muted-foreground">
              {project.links?.length
                ? "Open a link below for more context."
                : "This is a private or internal project. A deeper walkthrough is available on request."}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.links?.map((link) => (
                <Link href={link.href} key={link.href} target="_blank">
                  <Button variant="outline" size="sm">
                    {link.label}
                  </Button>
                </Link>
              ))}
            </div>
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  if (project.cover) {
    return (
      <div
        className="relative h-[260px] overflow-hidden rounded-2xl border border-white/10"
        style={{ aspectRatio: "3/2" }}
      >
        <Image
          className="absolute left-0 top-0 h-full w-full object-cover transition-transform duration-500 group-hover/modal-btn:scale-105"
          src={project.cover}
          alt={project.title}
          width={600}
          height={400}
        />
        <ProjectCardOverlay project={project} />
      </div>
    );
  }

  return (
    <div
      className="relative flex h-[260px] overflow-hidden rounded-2xl border border-white/10 shadow-xl"
      style={{
        background: project.accent,
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.12),transparent_30%)]" />
      <ProjectCardOverlay project={project} />
    </div>
  );
};

const ProjectCardOverlay = ({ project }: { project: Project }) => {
  return (
    <div className="relative flex h-full w-full flex-col justify-between p-6 text-left text-white">
      <div className="text-xs uppercase tracking-[0.28em] text-white/70">
        {project.category}
      </div>
      <div>
        <div className="text-2xl font-semibold tracking-tight">{project.title}</div>
        <p className="mt-3 line-clamp-4 text-sm leading-6 text-white/80">
          {project.summary}
        </p>
      </div>
    </div>
  );
};

const ProjectContents = ({ project }: { project: Project }) => {
  return (
    <div className="space-y-8">
      <div>
        <div
          className="mb-4 h-2 w-24 rounded-full"
          style={{ background: project.accent }}
        />
        <h4 className="text-lg md:text-3xl font-bold text-neutral-700 dark:text-neutral-100">
          {project.title}
        </h4>
        <p className="mt-3 text-sm uppercase tracking-[0.2em] text-muted-foreground">
          {project.category}
        </p>
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {project.summary}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {project.stacks.map((group) => (
          <div
            key={group.label}
            className="rounded-2xl border border-border bg-secondary/20 p-5"
          >
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              {group.label}
            </p>
            <FloatingDock items={group.items} />
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {project.overview.map((paragraph, index) => (
          <p key={index} className="text-sm leading-7 text-muted-foreground">
            {paragraph}
          </p>
        ))}
      </div>

      {project.outcomes?.length ? (
        <div className="rounded-2xl border border-border bg-secondary/20 p-5">
          <h5 className="text-lg font-semibold">Selected outcomes</h5>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
            {project.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="grid gap-5 md:grid-cols-2">
        {project.sections.map((section) => (
          <div
            key={section.title}
            className="rounded-2xl border border-border bg-secondary/20 p-5"
          >
            <h5 className="text-lg font-semibold">{section.title}</h5>
            <div className="mt-3 space-y-3">
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={`${section.title}-${index}`}
                  className="text-sm leading-7 text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsSection;
