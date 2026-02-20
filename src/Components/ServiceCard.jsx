const ServiceCard = ({ icon, title, description }) => {
  return (
    <div className="group flex w-full border border-gray-200 overflow-hidden">
      {/* icon box */}
      <div className="flex items-center justify-center w-32 border border-red-500 group-hover:border-[#083463]">
        {/* icon */}
        <span className="text-red-500 text-6xl transition-transform duration-300 ease-in-out group-hover:scale-125">
          {icon}
        </span>
      </div>

      {/* content */}
      <div className="flex-1 p-6 transition-all duration-300 ease-in-out group-hover:bg-[#083463]">
        <h3 className="text-xl font-semibold text-gray-800 transition-colors duration-300 group-hover:text-white">
          {title}
        </h3>

        <p className="mt-2 text-gray-500 transition-colors duration-300 group-hover:text-white">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;
