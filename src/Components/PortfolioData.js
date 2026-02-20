import mockup from "../assets/portfolio-mockup.png";
import mockup1 from "../assets/portfolio-mockup1.png";
import mockup2 from "../assets/portfolio-mockup2.png";
import mockup3 from "../assets/portfolio-mockup3.png";
import mockup4 from "../assets/portfolio-mockup4.png";
import mockup5 from "../assets/portfolio-mockup5.png";

// side images
import mobmockup from "../assets/mobile-mockup.png";
import mobmockup1 from "../assets/mobile-mockup1.png";
import mobmockup2 from "../assets/mobile-mockup2.png";
import mobmockup3 from "../assets/mobile-mockup3.png";
import mobmockup4 from "../assets/mobile-mockup4.png";
import mobmockup5 from "../assets/mobile-mockup5.png";

const portfolioData = [
  {
    id: 1,
    title: "E-voting Web App",
    category: "Web Apps",
    image: mockup,
    sideImages: [mobmockup],
    link: "https://sabi-evote.vercel.app/",
  },
  {
    id: 2,
    title: "eCommerce Website",
    category: "E-commerce",
    image: mockup1,
    sideImages: [mobmockup1],
    link: "https://vuecakes.netlify.app/",
  },
  {
    id: 3,
    title: "Art Landing Page",
    category: "Web Landing Pages",
    image: mockup3,
    sideImages: [mobmockup3],
    link: "https://blezyn-art.vercel.app/",
  },
  {
    id: 4,
    title: "Agency Landing Page",
    category: "Web Landing Pages",
    image: mockup4,
    sideImages: [mobmockup4],
  },
  {
    id: 5,
    title: "Anime Ads Website",
    category: "Web Apps",
    image: mockup2,
    sideImages: [mobmockup2],
    link: "https://kahvik-anime-space.vercel.app/",
  },
  {
    id: 6,
    title: "Event Booking Website",
    category: "Web Landing Pages",
    image: mockup5,
    sideImages: [mobmockup5],
  },
];

export default portfolioData;
