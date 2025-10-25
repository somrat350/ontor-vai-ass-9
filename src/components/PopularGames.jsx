import useData from "../Hooks/useData";
import GameCard from "./GameCard";

const PopularGames = () => {
  const { data, loading, error } = useData();

  if (loading) return;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  const sortedGames = [...data]
    .sort((a, b) => b.ratings - a.ratings)
    .slice(0, 6);
    
  return (
    <div className="mt-14">
      <h2 className="text-4xl font-bold text-center">Our popular games</h2>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {sortedGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
};

export default PopularGames;
