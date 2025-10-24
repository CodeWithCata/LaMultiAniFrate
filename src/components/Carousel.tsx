'use client';
import { motion } from "framer-motion"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

const imageData = [
  { img: '/leanaMihai.jpg',text:'Tu cu Nana' },
  { img: '/mihaiMananca.jpg', text: 'Cand mancai copanele' },
  { img: '/mihaiZgar.jpg', text: 'Tu cu Tata' },
  { img: '/mihaiEuVechi.jpg', text: 'Si o poza mai veche cu mine si cu tine' },
];

export default function AutoSwiper() {
  return (
    
    <div className="w-full max-w-8xl mx-auto my-8">
     <h1 className='text-center text-5xl mb-20 font-bold'>Adu-ti aminte</h1>
     <Swiper
  modules={[Autoplay, Pagination, Navigation]}
  spaceBetween={20}
  loop={true}
  autoplay={{
    delay: 1500,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  }}
  pagination={{ clickable: true }}
  navigation={true}
  breakpoints={{
    0: { slidesPerView: 1 },
    640: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
  className="rounded-2xl shadow-2xl overflow-hidden"
>
  {imageData.map((poza, index) => (
<SwiperSlide key={index}>
  <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden rounded-xl shadow-lg group">
    <img
      src={poza.img}
      alt={poza.text}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
    />
    
    {/* Overlay semi-transparent */}
    <div className="absolute inset-0 bg-black/20 bg-opacity-30 transition-opacity duration-500 group-hover:bg-opacity-40"></div>

    {/* Text peste imagine */}
    <div className="absolute bottom-4 left-4 text-white">
      <h2 className="text-lg md:text-xl font-bold drop-shadow-md">{poza.text}</h2>
    </div>
  </div>
</SwiperSlide>
  ))}
</Swiper>

    </div>
  );
}
