import React from 'react';

interface FooterProps {
  showLegalInfo: () => void;
}

const Footer: React.FC<FooterProps> = ({ showLegalInfo }) => {
  return (
    <footer id="contacts" className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">О нас</h3>
            <p className="text-gray-400">Ведущее образовательное учреждение, предоставляющее качественное образование с 2005 года.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Навигация</h3>
            <ul className="space-y-2">
              <li><a href="#programs" className="text-gray-400 hover:text-white">Программы</a></li>
              <li><a href="#faculty" className="text-gray-400 hover:text-white">Преподаватели</a></li>
              <li><a href="#contacts" className="text-gray-400 hover:text-white">Контакты</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Контакты</h3>
            <p className="text-gray-400">г. Санкт-Петербург, ул. Примерная, 1</p>
            <p className="text-gray-400">info@example.com</p>
            <p className="text-gray-400">+7 (812) 123-45-67</p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Правовая информация</h3>
            <button 
              onClick={showLegalInfo} 
              className="text-left text-gray-400 hover:text-white hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            >
              Сведения об образовательной организации
            </button>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500 text-sm">
           <p className="font-semibold">&copy; {new Date().getFullYear()} ИП Конев Руслан Кириллович</p>
           <div className="mt-2 space-y-1 md:space-y-0 md:space-x-4">
              <span>ОГРНИП 325784700049468</span>
              <span className="hidden md:inline">|</span>
              <span>ИНН 784300721402</span>
           </div>
           <p className="mt-2">Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;