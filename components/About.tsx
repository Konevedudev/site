
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Наша миссия</h2>
          <div className="mt-4 w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/600/400?random=1" 
              alt="Студенты в аудитории" 
              className="rounded-lg shadow-xl"
            />
          </div>
          <div className="md:w-1/2">
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Мы стремимся предоставить качественное и доступное образование, которое развивает не только профессиональные навыки, но и личностные качества. Наша цель — воспитать поколение лидеров, способных решать сложные задачи и вносить позитивный вклад в общество.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-blue-600 mr-4 mt-1">&#10003;</span>
                <span><strong>Инновационный подход:</strong> Мы используем передовые методики и технологии в обучении.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-4 mt-1">&#10003;</span>
                <span><strong>Поддержка студентов:</strong> Создаем комфортную и мотивирующую среду для каждого учащегося.</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-4 mt-1">&#10003;</span>
                <span><strong>Практическая направленность:</strong> Наши программы ориентированы на реальные потребности рынка труда.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
   