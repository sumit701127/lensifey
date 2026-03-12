import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css'; 
import 'slick-carousel/slick/slick-theme.css';
import '../styles/Slider.css';

const images = [
  {
    url: "https://images.unsplash.com/photo-1768297087306-491d4d84ede1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODJ8fGV5ZXdlYXJ8ZW58MHwwfDB8fHww",
    alt: "eye wear"
  },
  {
    url: "https://images.unsplash.com/photo-1768297087349-8e104e7e5f77?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTczfHxleWV3ZWFyfGVufDB8MHwwfHx8MA%3D%3D",
    alt: "eye wear"
  },
  {
    url: "https://plus.unsplash.com/premium_photo-1661315421094-a54482b16845?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQwfHxleWV3ZWFyfGVufDB8MHwwfHx8MA%3D%3D",
    alt: "eye wear"
  }
];

const ImageSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    pauseOnHover: true,
  };

  return (
    <div className="slider-wrapper">
      <Slider {...settings}>
        {images.map((item, index) => (
          <div key={index}>
            <img src={item.url} alt={item.alt} className="slider-image" />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ImageSlider;
