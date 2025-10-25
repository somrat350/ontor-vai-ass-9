import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router";
import { useSpring, animated } from "@react-spring/web";
import { useInView } from "react-intersection-observer";

const GameCard = ({ game }) => {
  const navigate = useNavigate();
  const { id, image, name, ratings, category, description } = game;

  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  const animation = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? "translateY(0px)" : "translateY(50px)",
    config: { tension: 200, friction: 20 },
  });

  const handleClick = () => {
    navigate(`/games/${id}`);
  };
  return (
    <animated.div
      ref={ref}
      style={animation}
      onClick={handleClick}
      className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-transform transform hover:-translate-y-2 cursor-pointer"
    >
      <div className="">
        <img src={image} alt={name} className="w-full h-52 object-cover" />
      </div>
      <div className="p-5 text-left">
        <h3 className="text-xl font-semibold mb-1">{name}</h3>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center mt-3">
            <FaStar className="text-yellow-500 mr-1" />
            <span className="">{ratings}</span>
          </div>
          <span className="font-medium text-base">{category}</span>
        </div>
        <p className="line-clamp-2">{description}</p>
      </div>
    </animated.div>
  );
};

export default GameCard;
