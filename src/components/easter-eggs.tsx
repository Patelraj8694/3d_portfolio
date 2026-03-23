"use client";

import { useDevToolsOpen } from "@/hooks/use-devtools-open";
import React, { useEffect } from "react";
import NyanCat from "./nyan-cat";
import { config } from "@/data/config";

const EasterEggs = () => {
  const { isDevToolsOpen } = useDevToolsOpen();

  useEffect(() => {
    if (!isDevToolsOpen || typeof console === "undefined") return;

    const firstName = config.author.split(" ")[0];
    const nameVariants = [
      firstName.toLowerCase(),
      firstName,
      firstName.toUpperCase(),
    ];

    console.clear();
    console.log(
      "%cWhoa, look at you!\n" +
        "You seem to have discovered the secret console!\n" +
        "Want to see some magic?\n" +
        "Just type %cmy first name%c and hit enter!",
      "color: #FFD700; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top:20px",
      "color: #00FF00; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top:20px",
      "color: #FFD700; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px;"
    );

    nameVariants.forEach((name) => {
      // @ts-ignore
      if (Object.hasOwn(window, name)) return;

      Object.defineProperty(window, name, {
        get() {
          console.log(
            "%cAbracadabra!\n\n" +
              `You just summoned the magic of ${firstName}.\n` +
              "Keep exploring, but be careful what you wake up next.",
            "color: #FF4500; font-size: 18px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px; margin-top:10px"
          );

          const timer = setTimeout(() => {
            console.log(
              "%cPsst!\n\n" +
                "If you like cats, press 'n' in the viewport and see what happens.",
              "color: #FF69B4; font-size: 16px; font-weight: bold; background-color: black; padding: 10px; border-radius: 10px;"
            );
            clearTimeout(timer);
          }, 7000);

          return "";
        },
      });
    });
  }, [isDevToolsOpen]);

  return <NyanCat />;
};

export default EasterEggs;
