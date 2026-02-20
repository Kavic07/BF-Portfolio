import { FaLaptopCode, FaSearchengin } from "react-icons/fa";
import { FaBugSlash, FaDatabase } from "react-icons/fa6";
import SectionLabel from "../Components/SectionLabel";
import ServiceCard from "../Components/ServiceCard";

const Service = () => {
  return (
    <section id="service" className="max-w-6xl mx-auto px-6 py-16 mt-10">
      <SectionLabel text="What I Do" />

      <h2 className="text-3xl font-bold text-center text-slate-700 mb-12">
        Awesome Quality Services
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <ServiceCard
          icon={<FaLaptopCode />}
          title="Web Development & Application"
          description="I develop custom web applications tailored to specific business needs, ensuring scalability, maintainablity and optimize for performance and user experience."
        />

        <ServiceCard
          icon={<FaBugSlash />}
          title="Testing and Debugging"
          description="I perform unit and integration testing. Also debug and fix issues across various browsers and devices."
        />

        <ServiceCard
          icon={<FaSearchengin />}
          title="SEO Optimization"
          description="I implement best practices for on-page SEO and optimize meta tags, heading and structured data."
        />

        <ServiceCard
          icon={<FaDatabase />}
          title="Backend services Integration"
          description="I connect frontend application with backend APIs and handle data fetching, authentication and real-time updates."
        />
      </div>
    </section>
  );
};

export default Service;
