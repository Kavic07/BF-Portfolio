/* eslint-disable no-unused-vars */
import SectionLabel from "../Components/SectionLabel";
import { ExperienceData } from "../Components/ExperienceData";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <section id="experience" className="relative max-w-6xl mx-auto px-6 py-16">
      <SectionLabel text="My Resume" />

      <h2 className="text-3xl font-bold text-center text-slate-700 mb-12">
        Some of My Working Experience
      </h2>

      <div className="relative pt-10 pb-4">
        {/* vertical line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-red-500 md:-translate-x-1/2" />

        <div className="space-y-20">
          {ExperienceData.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div key={item.id} className="relative flex items-start">
                {/* DOT */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-white border-2 border-red-500 rounded-full md:-translate-x-1/2 mt-3" />

                {/* DATE */}
                <motion.span
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className={`
                  absolute text-sm font-semibold text-red-500
                  left-14 top-2
                  md:left-1/2
                  md:-translate-x-1/2
                  ${isLeft ? "md:-ml-32" : "md:ml-32"}
                `}
                >
                  {item.date}
                </motion.span>

                {/* CARD */}
                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -200 : 200 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className={`
                  mt-10 bg-white p-8 rounded-md shadow-lg
                  w-full ml-16
                  md:w-[45%]
                  md:ml-0
                  ${isLeft ? "md:mr-auto" : "md:ml-auto"}
                `}
                >
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-sm italic text-gray-500">{item.company}</p>
                  <p className="mt-4 text-gray-600">{item.description}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-24 text-center">
        <a
          href="/cv.pdf.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 bg-red-500 text-white rounded-md shadow-md hover:bg-red-600 transition"
        >
          Download CV
        </a>
      </div>
    </section>
  );
};

export default Experience;
