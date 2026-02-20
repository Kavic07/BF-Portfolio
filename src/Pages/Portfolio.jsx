import { useState } from "react";
import SectionLabel from "../Components/SectionLabel";
import portfolioData from "../Components/PortfolioData";

const categories = ["All", "Web Apps", "Web Landing Pages", "E-commerce"];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? portfolioData
      : portfolioData.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="max-w-6xl mx-auto px-6 py-16 mt-10">
      <SectionLabel text="MY PORTFOLIO" />

      {/* Filter buttons */}
      <div className="flex justify-center gap-4 mb-12 mt-5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 border text-sm font-semibold transition-colors duration-300
              ${
                activeCategory === cat
                  ? "bg-[#083463] text-white border-[#083463]"
                  : "border-red-500 text-red-500 hover:bg-red-500 hover:text-white"
              }`}
          >
            {" "}
            {cat}{" "}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <a
            key={item.id}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden cursor-pointer hover:scale-110 transition-transform"
          >
            {/* image */}
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-72 object-contain"
            />

            <div className="absolute bottom-0 left-0 w-full bg-[#F5F7FA] px-5 py-4">
              <div className="flex items-center justify-between gap-4">
                {/* title */}
                <h4 className="text-lg font-semibold text-gray-800">
                  {item.title}
                </h4>

                {/* side images */}
                <div className="flex gap-2">
                  {(item.sideImages || []).map((img, index) => (
                    <img
                      key={index}
                      src={img}
                      alt={`${item.title} side ${index + 1}`}
                      className="w-10 h-10 object-contain"
                    />
                  ))}
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
