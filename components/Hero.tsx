import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-blue-600 text-white py-20 md:py-32">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20" 
        style={{ backgroundImage: "url('https://picsum.photos/1600/900?grayscale&blur=2')" }}>
      </div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          Откройте мир знаний с нами
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
          Современное образование, которое готовит к будущему. Инновационные программы, опытные преподаватели и вдохновляющая среда.
        </p>
        <a 
          href="#about" 
          className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
        >
          Узнать больше
        </a>
      </div>
    </section>
  );
};

export default Hero;