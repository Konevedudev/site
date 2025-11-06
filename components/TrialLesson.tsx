import React from 'react';

const TrialLesson: React.FC = () => {
  return (
    <section id="trial-lesson" className="py-20 bg-blue-600 text-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Готовы начать свой путь в мир знаний?
        </h2>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-blue-100">
          Запишитесь на бесплатное пробное занятие и убедитесь в качестве нашего образования лично!
        </p>
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-xl p-8">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="parent-name" className="block text-left text-sm font-medium text-gray-700 mb-1">Ваше имя</label>
                <input 
                  type="text" 
                  id="parent-name"
                  name="parent-name"
                  placeholder="Иван Иванов"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900" 
                />
              </div>
              <div>
                <label htmlFor="child-name" className="block text-left text-sm font-medium text-gray-700 mb-1">Имя ребёнка</label>
                <input 
                  type="text" 
                  id="child-name"
                  name="child-name"
                  placeholder="Анна Иванова"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900" 
                />
              </div>
              <div>
                <label htmlFor="child-age" className="block text-left text-sm font-medium text-gray-700 mb-1">Возраст ребёнка</label>
                <input 
                  type="number" 
                  id="child-age"
                  name="child-age"
                  placeholder="7"
                  min="3"
                  max="18"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900" 
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-left text-sm font-medium text-gray-700 mb-1">Номер телефона</label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  placeholder="+7 (999) 123-45-67"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900" 
                />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-left text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                type="email" 
                id="email"
                name="email"
                placeholder="you@example.com"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-gray-900" 
              />
            </div>
            
            <div className="space-y-4 pt-2">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="privacy"
                    name="privacy"
                    type="checkbox"
                    required
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm text-left">
                  <label htmlFor="privacy" className="font-medium text-gray-700">
                    Я ознакомлен(а) с <a href="#" className="text-blue-600 hover:underline">политикой конфиденциальности</a> и даю согласие на обработку персональных данных.
                  </label>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="newsletter"
                    name="newsletter"
                    type="checkbox"
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm text-left">
                  <label htmlFor="newsletter" className="font-medium text-gray-700">
                    Я согласен(а) получать рекламные и информационные рассылки.
                  </label>
                </div>
              </div>
            </div>

            <div>
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-transform transform hover:scale-105 duration-300 ease-in-out shadow-lg"
              >
                Отправить заявку
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default TrialLesson;
