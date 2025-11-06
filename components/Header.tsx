import React, { useState } from 'react';

interface HeaderProps {
  isHighContrast: boolean;
  toggleHighContrast: () => void;
  showLegalInfo: () => void;
}

const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ isHighContrast, toggleHighContrast, showLegalInfo }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navLinks = [
    { name: 'О нас', href: '#about' },
    { name: 'Программы', href: '#programs' },
    { name: 'Преподаватели', href: '#faculty' },
    { name: 'Новости', href: '#news' },
    { name: 'Платформа', href: '#' },
    { name: 'Контакты', href: '#contacts' },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  const handleLegalInfoClick = () => {
    showLegalInfo();
    closeMenu();
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 transition-colors duration-300">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">
          Логотип
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center">
           <div className="space-x-6">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-gray-600 hover:text-blue-600 transition-colors duration-200 text-sm">{link.name}</a>
            ))}
            <button 
                onClick={showLegalInfo} 
                className="text-sm font-medium text-gray-600 hover:text-blue-600 hover:underline focus:outline-none"
              >
                Сведения об организации
              </button>
          </div>
           <a href="#trial-lesson" className="ml-6 bg-blue-600 text-white font-semibold py-2 px-5 rounded-full hover:bg-blue-700 transition-colors duration-300 text-sm shadow-md">
            Пробное занятие
          </a>
        </nav>
        
        <div className="flex items-center">
          <button 
            onClick={toggleHighContrast}
            aria-label="Переключить режим для слабовидящих"
            className="p-2 rounded-full hover:bg-gray-200 transition-colors duration-200 flex items-center gap-2 border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <EyeIcon />
            <span className="hidden lg:inline text-sm font-medium">Для слабовидящих</span>
          </button>

           {/* Mobile Menu Button */}
          <div className="md:hidden ml-4">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Открыть меню" className="p-2 rounded-md hover:bg-gray-200">
                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
              <nav className="flex flex-col items-center space-y-4 py-4">
                  {navLinks.map(link => (
                      <a key={link.name} href={link.href} onClick={closeMenu} className="text-gray-600 hover:text-blue-600 transition-colors duration-200 py-2">{link.name}</a>
                  ))}
                  <button 
                    onClick={handleLegalInfoClick} 
                    className="text-gray-600 hover:text-blue-600 hover:underline focus:outline-none py-2"
                  >
                    Сведения об организации
                  </button>
                  <a href="#trial-lesson" onClick={closeMenu} className="mt-4 bg-blue-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-blue-700 transition-colors duration-300">
                    Пробное занятие
                  </a>
              </nav>
          </div>
      )}
    </header>
  );
};

export default Header;