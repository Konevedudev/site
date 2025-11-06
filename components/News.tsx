
import React from 'react';
import type { NewsArticle } from '../types';

const newsData: NewsArticle[] = [
  {
    title: 'Научная конференция 2026',
    date: '25 октября 2026',
    excerpt: 'Приглашаем студентов и преподавателей принять участие в ежегодной научной конференции...',
    imageUrl: 'https://picsum.photos/400/250?random=30',
  },
  {
    title: 'День открытых дверей',
    date: '15 ноября 2026',
    excerpt: 'Узнайте больше о наших программах, познакомьтесь с преподавателями и студентами.',
    imageUrl: 'https://picsum.photos/400/250?random=31',
  },
  {
    title: 'Новый курс по машинному обучению',
    date: '01 декабря 2026',
    excerpt: 'Мы запускаем новый продвинутый курс для будущих специалистов в области Data Science.',
    imageUrl: 'https://picsum.photos/400/250?random=32',
  },
];

const NewsCard: React.FC<{ article: NewsArticle }> = ({ article }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
    <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover"/>
    <div className="p-6 flex flex-col flex-grow">
      <p className="text-sm text-gray-500 mb-2">{article.date}</p>
      <h3 className="text-lg font-bold mb-3 flex-grow">{article.title}</h3>
      <p className="text-gray-600 mb-4">{article.excerpt}</p>
      <a href="#" className="text-blue-600 font-semibold mt-auto hover:underline">Читать далее</a>
    </div>
  </div>
);

const News: React.FC = () => {
  return (
    <section id="news" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Новости и события</h2>
          <p className="mt-4 text-lg text-gray-600">Будьте в курсе последних событий нашей жизни</p>
          <div className="mt-4 w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.map((article) => (
            <NewsCard key={article.title} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
   