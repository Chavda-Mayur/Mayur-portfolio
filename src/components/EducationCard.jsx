const EducationCards = ({ image, year, school, percentage, std }) => {

  return (
 
    <div className="bg-gradient-to-r from-[#1f2227] to-[#23272b]
                    rounded-2xl p-6 md:p-6
                    shadow-xl
                    flex flex-col lg:flex-row
                    items-center gap-10
                    hover:scale-98
                    transition duration-500 pb-8">

      <div className="w-full lg:w-[300px]">
        <img
          src={image}
          alt={school}
          className="rounded-xl w-full h-[220px] md:h-[250px] object-cover"
        />
      </div>

      <div className="flex-1 text-center lg:text-left">
        <span className="bg-gray-700 text-gray-300 text-sm px-4 py-1 rounded-full">
          {std}
        </span>

        <h3 className="text-2xl md:text-3xl font-semibold mt-4">
          {school}
        </h3>

        <p className="text-gray-400 mt-2">
          {percentage}
        </p>

        <p className="text-gray-500 mt-1">
          {year}
        </p>
      </div>

      <div>
        <a href="#CONTACT" className="px-6 py-3 rounded-xl 
                           bg-[#23272b] 
                           text-pink-500 
                           shadow-lg 
                           hover:scale-105 
                           hover:bg-[#262d34] 
                            hover:text-white
                            
                           transition duration-300">
          CONTACT ME
        </a>
      </div>

    </div>
  );
};

export default EducationCards;