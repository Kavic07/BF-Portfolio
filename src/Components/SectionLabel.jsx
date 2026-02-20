const SectionLabel = ({ text }) => {
  return (
    <div className="flex items-center justify-center gap-3">
      {/* Line + Dot wrapper */}
      <div className="flex items-center">
        {/* Line */}
        <span className="block w-8 h-0.5 bg-red-500" />

        {/* Dot */}
        <span className="ml-1 w-1.5 h-1.5 bg-red-500 rounded-full" />
      </div>

      {/* Text */}
      <span className="text-md font-bold tracking-widest uppercase text-gray-500">
        {text}
      </span>
    </div>
  );
};

export default SectionLabel;
