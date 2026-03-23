"use client";

import { useInView } from "framer-motion";
import React, { useRef } from "react";
import { Button } from "../ui/button";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import Link from "next/link";

type SocialButton = {
  name: string;
  href: string;
  icon: JSX.Element;
};

const BUTTONS: SocialButton[] = [
  config.social.github
    ? {
        name: "Github",
        href: config.social.github,
        icon: <SiGithub size={24} color={"#fff"} />,
      }
    : null,
  config.social.linkedin
    ? {
        name: "LinkedIn",
        href: config.social.linkedin,
        icon: <SiLinkedin size={24} color={"#fff"} />,
      }
    : null,
].filter((item): item is SocialButton => item !== null);

const SocialMediaButtons = () => {
  const ref = useRef<HTMLDivElement>(null);
  const show = useInView(ref, { once: true });

  return (
    <div ref={ref} className="z-10">
      {show &&
        BUTTONS.map((button) => (
          <Link href={button.href} key={button.name} target="_blank">
            <Button variant={"ghost"}>{button.icon}</Button>
          </Link>
        ))}
    </div>
  );
};

export default SocialMediaButtons;
