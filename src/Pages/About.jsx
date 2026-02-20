import SectionLabel from "../Components/SectionLabel";
import aboutImg from "../assets/about.jpeg";

const About = () => {
  const skillList = [
    { icon: "devicon-html5-plain", label: "HTML", level: "Advanced" },
    { icon: "devicon-css3-plain", label: "CSS", level: "Advanced" },
    {
      icon: "devicon-javascript-plain",
      label: "JavaScript",
      level: "Intermediate",
    },
    { icon: "devicon-react-original", label: "React", level: "Intermediate" },
    {
      icon: "devicon-typescript-plain",
      label: "TypeScript",
      level: "Intermediate",
    },
    { icon: "devicon-nextjs-original", label: "Next.js", level: "Familiar" },
    { icon: "devicon-git-plain", label: "Git", level: "Intermediate" },
    { icon: "devicon-github-original", label: "GitHub", level: "Intermediate" },
    { icon: "devicon-postman-plain", label: "API", level: "Familiar" },
  ];

  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-16 mt-16">
      <SectionLabel text="Learn About Me" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mt-20">
        {/* Profile Image */}
        <div className="relative">
          <div className="bg-slate-100 rounded-[40px] p-4">
            <img
              src={aboutImg}
              alt="about-img"
              className="rounded-4xl w-full object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div>
          <h1 className="text-4xl font-bold text-slate-700 leading-tight">
            Profile & Skills
          </h1>

          <p className="mt-6 text-slate-500 max-w-md">
            I'm a frontend developer who enjoys turning ideas into clean,
            user-friendly web experiences. With a strong interest in both design
            and development, I focus on building interfaces that feel intuitive
            and purposeful.
            <br /> <br />
            I'm constantly learning and refining my skills by keeping up with
            modern web technologies and industry trends. I enjoy solving
            problems, working in fast-paced environments, and delivering
            thoughtful, high-quality results that make a real impact.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-10">
            {skillList.map(({ icon, label, level }) => (
              <div
                key={label}
                className="group bg-white/70 backdrop-blur-md rounded-2xl p-4
                     shadow-sm hover:shadow-lg transition-all duration-300
                     hover:-translate-y-1"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-xl
                       bg-linear-to-br from-red-500 to-orange-400
                       text-white text-lg mb-3
                       group-hover:scale-110 transition"
                >
                  <i className={`${icon} text-2xl`} />
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-700">{label}</p>
                  <span className="text-xs font-semibold text-gray-400">
                    {level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
