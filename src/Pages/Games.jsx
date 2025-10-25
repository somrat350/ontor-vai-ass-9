import React from 'react';
import useData from '../Hooks/useData';
import GameCard from '../components/GameCard';

const Games = () => {
  const {data,loading} = useData()
  if(loading)return

  return (
    <div className='max-w-7xl mx-auto p-5 mt-10'>
      <h2 className='text-center text-4xl font-bold'>Our all games</h2>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
};

export default Games;