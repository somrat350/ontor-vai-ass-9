import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";

const BannerSlider = () => {
  const sliderImages = [
    "https://play-lh.googleusercontent.com/K83QyySWNIGsH370xlBpZ1nfD-tk2zg5tvjkOOgWj3eeeSZ9dlwxIJznxUhw3zTfzvxAhsSAvhiGsoCKcCbGCw=w2560-h1440-rw",
    "https://play-lh.googleusercontent.com/biWs8iDJhal0auOYYq8xZsW8AVCQXg96bGSXKb4xnNNUyMCyPB3P2JlJ9jBO5p0l-g=w2560-h1440-rw",
    "https://play-lh.googleusercontent.com/BLCKlFVF99gA1UCIW-WFsbMkdtvG6X0TcssmboTUCp7DjcpV9Yr4OteuJINXvcChmA=w2560-h1440-rw",
    "https://play-lh.googleusercontent.com/Mjoc_zymM4JAj4p824a0LSIVYmA6WFISenampI43ulKTO-QtRp-slpK2rzQfnX9KoK8=w2560-h1440-rw",
  ];

  return (
    <div className="relative w-full">
      {/* Custom Arrow Buttons */}
      <div className="swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/60 text-white p-3 rounded-full cursor-pointer hover:bg-black transition">
        <FaArrowLeft />
      </div>
      <div className="swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/60 text-white p-3 rounded-full cursor-pointer hover:bg-black transition">
        <FaArrowRight />
      </div>

      {/* Swiper Component */}
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper rounded-2xl overflow-hidden"
      >
        {sliderImages.map((link, i) => (
          <SwiperSlide key={i}>
            <img
              src={link}
              alt={`Slide ${i + 1}`}
              className="w-full h-[500px] object-cover rounded-2xl"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlider;
