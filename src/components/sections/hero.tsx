import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { File, MapPin } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

type SocialLink = {
  href: string;
  icon: JSX.Element;
  label: string;
};

const socialLinks: SocialLink[] = [
  config.social.github
    ? {
        href: config.social.github,
        icon: <SiGithub size={24} />,
        label: "GitHub",
      }
    : null,
  config.social.linkedin
    ? {
        href: config.social.linkedin,
        icon: <SiLinkedin size={24} />,
        label: "LinkedIn",
      }
    : null,
].filter((item): item is SocialLink => item !== null);

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const [firstName, ...restOfName] = config.author.split(" ");
  const secondLine = restOfName.join(" ");

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          {!isLoading && (
            <div className="flex max-w-2xl flex-col">
              <div>
                <BlurIn delay={0.7}>
                  <p
                    className={cn(
                      "md:self-start mt-4 font-thin text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                    )}
                  >
                    {config.hero.greeting}
                    <br className="md:hidden" />
                  </p>
                </BlurIn>

                <BlurIn delay={1}>
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <h1
                        className={cn(
                          "-ml-[6px] leading-none font-thin text-transparent text-slate-800 text-left",
                          "font-thin text-7xl md:text-7xl lg:text-8xl xl:text-9xl",
                          "cursor-default text-edge-outline font-display "
                        )}
                      >
                        {firstName}
                        {secondLine ? (
                          <>
                            <br className="md:block hiidden" />
                            {secondLine}
                          </>
                        ) : null}
                      </h1>
                    </TooltipTrigger>
                    <TooltipContent
                      side="top"
                      className="dark:bg-white dark:text-black"
                    >
                      there&apos;s something waiting for you in devtools
                    </TooltipContent>
                  </Tooltip>
                </BlurIn>

                <BlurIn delay={1.2}>
                  <p
                    className={cn(
                      "md:self-start md:mt-4 font-thin text-md text-slate-500 dark:text-zinc-400",
                      "cursor-default font-display sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                    )}
                  >
                    {config.role}
                  </p>
                </BlurIn>

                <BlurIn delay={1.35}>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-2 text-sm text-muted-foreground backdrop-blur-sm">
                    <MapPin className="h-4 w-4" />
                    <span>{config.location}</span>
                  </div>
                </BlurIn>

                <BlurIn delay={1.5}>
                  <p className="mt-6 max-w-xl text-sm leading-7 text-slate-600 dark:text-zinc-300 md:text-base">
                    {config.hero.description}
                  </p>
                </BlurIn>

                <BlurIn delay={1.65}>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
                    {config.availability}
                  </p>
                </BlurIn>
              </div>

              <div className="mt-8 flex w-fit flex-col gap-3">
                <div className="flex flex-wrap gap-3">
                  {config.documents.map((document, index) => (
                    <Link
                      href={document.href}
                      key={document.href}
                      target="_blank"
                      className="flex-1"
                    >
                      <BoxReveal delay={2 + index * 0.1} width="100%">
                        <Button className="flex w-full items-center gap-2">
                          <File size={20} />
                          <p>{document.label}</p>
                        </Button>
                      </BoxReveal>
                    </Link>
                  ))}
                </div>

                <div className="md:self-start flex gap-3">
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <Link href={"#contact"}>
                        <Button
                          variant={"outline"}
                          className="block w-full overflow-hidden"
                        >
                          Let&apos;s Talk
                        </Button>
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      <p>Open to thoughtful product and engineering work.</p>
                    </TooltipContent>
                  </Tooltip>

                  <div className="flex items-center h-full gap-2">
                    {socialLinks.map((social) => (
                      <Link
                        href={social.href}
                        target="_blank"
                        className="cursor-can-hover"
                        key={social.label}
                        aria-label={social.label}
                      >
                        <Button variant={"outline"}>{social.icon}</Button>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
