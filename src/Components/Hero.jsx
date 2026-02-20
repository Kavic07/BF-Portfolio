import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import Typewriter from "./Typewriter";

const Hero = () => {
  return (
    <section
      id="home"
      className="h-screen bg-[linear-gradient(to_right,#083463_60%,transparent),url('/hero.jpg')] bg-no-repeat bg-right bg-contain flex items-center"
    >
      <div className=" max-w-7xl mx-auto px-10 md:px-6 grid grid-cols-2 items-center">
        {/* Hero Text */}
        <div className="text-white">
          <p className="text-lg mb-2">I'm</p>
          <h1 className="text-6xl font-bold mb-4">Blessing Famuti</h1>
          <h2 className="text-4xl font-semibold mb-8">
            <Typewriter
              words={["Front End Developer", "React Developer"]}
              className="bg-linear-to-r from-red-500 to-orange-400 bg-clip-text text-transparent"
            />
          </h2>

          {/* social Icons */}
          <div className="flex gap-4">
            <a
              href="https://github.com/Kavic07"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon
                icon={faGithub}
                className="text-4xl p-2 bg-white text-[#083463] rounded-full hover:bg-red-600 transition"
              />
            </a>
            <a
              href="linkedin.com/in/blessing-famuti-ayodele-93a995245"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon
                icon={faLinkedinIn}
                className="text-4xl p-2 bg-white text-[#083463] rounded-full hover:bg-red-600 transition"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
