import BannerSlider from "../components/BannerSlider";
import Newsletter from "../components/Newsletter";
import PopularGames from "../components/PopularGames";

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto p-5">
      <BannerSlider />
      <PopularGames />
      <Newsletter />
    </div>
  );
};

export default Home;
