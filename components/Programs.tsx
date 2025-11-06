
import React from 'react';
import type { Program } from '../types';

const programsData: Program[] = [
  {
    title: 'Информационные технологии',
    description: 'Глубокое погружение в мир программирования, анализа данных и кибербезопасности.',
    imageUrl: 'https://picsum.photos/400/300?random=10',
    duration: '4 года',
  },
  {
    title: 'Современный дизайн',
    description: 'Развитие творческих навыков в графическом, веб- и UX/UI-дизайне.',
    imageUrl: 'https://picsum.photos/400/300?random=11',
    duration: '3 года',
  },
  {
    title: 'Экономика и управление',
    description: 'Изучение принципов бизнеса, финансового анализа и стратегического менеджмента.',
    imageUrl: 'https://picsum.photos/400/300?random=12',
    duration: '4 года',
  },
];

const ProgramCard: React.FC<{ program: Program }> = ({ program }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
    <img src={program.imageUrl} alt={program.title} className="w-full h-48 object-cover"/>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2">{program.title}</h3>
      <p className="text-gray-600 mb-4">{program.description}</p>
      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>{program.duration}</span>
        <a href="#" className="text-blue-600 font-semibold hover:underline">Подробнее &rarr;</a>
      </div>
    </div>
  </div>
);

const Programs: React.FC = () => {
  return (
    <section id="programs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Наши программы</h2>
          <p className="mt-4 text-lg text-gray-600">Выберите свой путь к успешной карьере</p>
          <div className="mt-4 w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programsData.map((program) => (
            <ProgramCard key={program.title} program={program} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
   