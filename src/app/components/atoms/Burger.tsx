"use client";
import { useState } from "react";
import { motion } from "motion/react";
import "../../globals.css";

export default function Burger() {
  const [isClicked, setIsClicked] = useState(false);

  return (
    <div
      className="relative flex cursor-pointer items-center justify-center flex-col gap-2 mt-5 select-none z-50"
      onClick={() => setIsClicked(!isClicked)}
    >
      {/* BACKGROUND ANIMATION */}
      <motion.div
        className="fixed w-full bg-orange-300 border border-orange-300 rounded-bl-3xl -z-10 shadow-2xl"
        initial={{
          height: "8vh",
          width: "4.25rem",
          borderBottomLeftRadius: "80px",
          top: 25,
        }}
        animate={{
          height: isClicked ? "100dvh" : "8vh",
          width: isClicked ? "100vw" : "4.25rem",
          left: isClicked ? 0 : "auto",
          borderBottomLeftRadius: isClicked ? "0px" : "80px",
        }}
        transition={{
          duration: 0.6,
          ease: "easeInOut",
        }}
      />

      {/* BURGER ICON */}
      <motion.span
        className={`h-1 w-12 ${
          isClicked ? "bg-orange-300" : "bg-white"
        } rounded-xl`}
        animate={isClicked ? { width: "5vw" } : { width: "2vw" }}
      ></motion.span>
      <motion.span
        className={`h-1 w-12 ${
          isClicked ? "bg-orange-300" : "bg-white"
        } rounded-xl`}
        animate={isClicked ? { width: "4vw" } : { width: "3vw" }}
      ></motion.span>
      <motion.span
        className={`h-1 w-12 ${
          isClicked ? "bg-orange-300" : "bg-white"
        } rounded-xl`}
        animate={isClicked ? { width: "3vw" } : { width: "2vw" }}
      ></motion.span>
    </div>
  );
}
