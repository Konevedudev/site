
import React from 'react';
import type { Teacher } from '../types';

const teachersData: Teacher[] = [
  {
    name: 'Иванова Мария',
    title: 'Доктор наук, Профессор',
    bio: 'Специалист в области искусственного интеллекта. Автор более 50 научных публикаций.',
    imageUrl: 'https://picsum.photos/300/300?random=20',
  },
  {
    name: 'Петров Алексей',
    title: 'Кандидат наук, Доцент',
    bio: 'Эксперт по веб-разработке и пользовательским интерфейсам. Практикующий разработчик.',
    imageUrl: 'https://picsum.photos/300/300?random=21',
  },
  {
    name: 'Сидорова Елена',
    title: 'Магистр дизайна',
    bio: 'Ведущий дизайнер с многолетним опытом работы в международных агентствах.',
    imageUrl: 'https://picsum.photos/300/300?random=22',
  },
];

const TeacherCard: React.FC<{ teacher: Teacher }> = ({ teacher }) => (
  <div className="text-center">
    <div className="relative inline-block">
      <img src={teacher.imageUrl} alt={teacher.name} className="w-40 h-40 rounded-full mx-auto object-cover shadow-lg"/>
      <div className="absolute inset-0 rounded-full border-4 border-blue-500 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    <h3 className="text-xl font-bold mt-4">{teacher.name}</h3>
    <p className="text-blue-600 font-medium">{teacher.title}</p>
    <p className="text-gray-600 mt-2 text-sm max-w-xs mx-auto">{teacher.bio}</p>
  </div>
);


const Faculty: React.FC = () => {
  return (
    <section id="faculty" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Наши преподаватели</h2>
          <p className="mt-4 text-lg text-gray-600">Профессионалы, которые вдохновляют на свершения</p>
          <div className="mt-4 w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {teachersData.map((teacher) => (
            <TeacherCard key={teacher.name} teacher={teacher} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faculty;
   