import { useParams } from "react-router";
import useData from "../Hooks/useData";
import { FaDownload, FaGamepad, FaStar, FaUser } from "react-icons/fa";

const Details = () => {
  const { data, loading } = useData();
  const { gameId } = useParams();
  const id = Number(gameId);

  if (loading) return;

  const matched = data.find((d) => d.id === id);
  console.log(matched);

  if (!matched) return <p>Not matched</p>;

  const {
    name,
    description,
    image,
    category,
    downloadLink,
    ratings,
    developer,
  } = matched;
  return (
    <section className="max-w-7xl mx-auto p-5 mt-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Game Image */}
        <div className="relative group">
          <img
            src={image}
            alt={name}
            className="w-full lg:h-80 object-cover rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full uppercase">
            {category}
          </div>
        </div>

        {/* Game Info */}
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3">{name}</h1>

          {/* Developer */}
          <div className="flex items-center gap-2 mb-4">
            <FaUser className="text-blue-400" />
            <span>Developer: {developer}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center mb-5">
            <FaStar className="text-yellow-500 text-xl mr-2" />
            <span className="font-semibold">{ratings} / 5</span>
          </div>

          {/* Description */}
          <p className="leading-relaxed mb-6">{description}</p>

          {/* Download Button */}
          <a
            href={downloadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-transform transform hover:scale-105"
          >
            <FaDownload /> Download Now
          </a>
        </div>
      </div>

      {/* Extra Info Section */}
      <div className="max-w-6xl mx-auto mt-16">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <FaGamepad className="text-blue-500" /> About the Game
        </h2>
        <p className="text-gray-600 leading-relaxed">
          {name} is a {category.toLowerCase()} game developed by {developer}.
          It’s rated {ratings}/5 for its exciting gameplay and smooth
          performance. Download it now and dive into the adventure!
        </p>
      </div>
    </section>
  );
};

export default Details;
