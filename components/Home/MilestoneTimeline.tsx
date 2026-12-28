"use client";
import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Milestones } from "../utils";
import { miltestone } from "../types";

const MilestoneTimeline: React.FC = () => {
  const listRef = useRef<HTMLOListElement>(null);

  // The fiber line fills up to the middle of the screen as the visitor scrolls
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start center", "end center"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  return (
    <section className="w-full bg-blue-950 py-14 lg:py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            Our journey
          </h2>
          <div className="w-14 h-1 bg-orange-500 mt-4 mx-auto rounded-full"></div>
        </div>

        <ol ref={listRef} className="relative mt-10 lg:mt-14">
          {/* Fiber line: left on mobile, center on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] md:left-1/2 md:-ml-px w-0.5 bg-blue-800"
          >
            <motion.div
              className="h-full w-full origin-top bg-orange-500 shadow-[0_0_12px_2px_rgba(249,115,22,0.6)]"
              style={{ scaleY: progress }}
            />
          </div>

          {Milestones.map((milestone: miltestone, index: number) => {
            const isLeft = index % 2 === 0;
            return (
              <li
                key={milestone.year}
                className="relative pb-7 last:pb-0 pl-9 md:pl-0 md:pb-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 md:left-1/2 md:-ml-2 w-4 h-4 rounded-full border-2 border-orange-500 bg-blue-950"
                >
                  {/* Lights up when the line reaches this year */}
                  <motion.span
                    className="absolute inset-0 rounded-full bg-orange-400 shadow-[0_0_14px_4px_rgba(249,115,22,0.7)]"
                    initial={{ opacity: 0, scale: 0.4 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ margin: "100000px 0px -50% 0px" }}
                    transition={{ duration: 0.3 }}
                  />
                </span>
                <div
                  className={`md:w-1/2 ${
                    isLeft ? "md:pr-10 md:text-right" : "md:ml-auto md:pl-10"
                  }`}
                >
                  <h3 className="text-2xl font-bold leading-7 text-white">
                    {milestone.year}
                  </h3>
                  <p className="mt-1 text-blue-100 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default MilestoneTimeline;
