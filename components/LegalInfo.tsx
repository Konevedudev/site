import React, { useState } from 'react';
import type { LegalSection } from '../types';

// Содержание и структура раздела соответствуют требованиям Приказа Рособрнадзора от 14.08.2020 № 831
const legalSectionsData: LegalSection[] = [
  { 
    id: 'main', 
    title: 'Основные сведения', 
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Полное и сокращенное (при наличии) наименование образовательной организации.</li>
            <li>Дата создания образовательной организации.</li>
            <li>Информация об учредителе (учредителях) образовательной организации.</li>
            <li>Информация о месте нахождения образовательной организации и ее филиалов (при наличии).</li>
            <li>Режим и график работы.</li>
            <li>Контактные телефоны и адреса электронной почты.</li>
            <li>Адреса официальных сайтов или страниц в информационно-телекоммуникационной сети "Интернет" (при наличии).</li>
        </ul>
    )
  },
  { 
    id: 'structure', 
    title: 'Структура и органы управления образовательной организацией', 
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Информация о структуре и об органах управления образовательной организации.</li>
            <li>Сведения о наименованиях структурных подразделений (органов управления).</li>
            <li>ФИО и должности руководителей структурных подразделений.</li>
            <li>Места нахождения структурных подразделений.</li>
            <li>Адреса официальных сайтов в сети «Интернет» структурных подразделений (при наличии).</li>
            <li>Адреса электронной почты структурных подразделений (при наличии).</li>
            <li>Сведения о наличии положений о структурных подразделениях (об органах управления) с приложением копий указанных положений.</li>
        </ul>
    )
  },
  { 
    id: 'docs', 
    title: 'Документы', 
    content: (
        <div>
            <p>В этом разделе размещаются копии следующих документов:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>Устав образовательной организации.</li>
                <li>Лицензия на осуществление образовательной деятельности (с приложениями).</li>
                <li>Свидетельство о государственной аккредитации (с приложениями).</li>
                <li>План финансово-хозяйственной деятельности образовательной организации.</li>
                <li>Локальные нормативные акты, предусмотренные частью 2 статьи 30 ФЗ "Об образовании в РФ".</li>
                <li>Правила внутреннего распорядка обучающихся.</li>
                <li>Правила внутреннего трудового распорядка.</li>
                <li>Коллективный договор (при наличии).</li>
                <li>Отчет о результатах самообследования.</li>
                <li>Предписания органов, осуществляющих государственный контроль (надзор) в сфере образования, отчеты об исполнении таких предписаний.</li>
            </ul>
        </div>
    )
  },
  { 
    id: 'education', 
    title: 'Образование', 
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Информация о реализуемых уровнях образования.</li>
            <li>Информация о формах обучения.</li>
            <li>Информация о нормативных сроках обучения.</li>
            <li>Срок действия государственной аккредитации образовательной программы (при наличии).</li>
            <li>Описание образовательной программы с приложением ее копии.</li>
            <li>Учебный план с приложением его копии.</li>
            <li>Аннотации к рабочим программам дисциплин.</li>
            <li>Календарный учебный график с приложением его копии.</li>
            <li>Методические и иные документы, разработанные для обеспечения образовательного процесса.</li>
            <li>Информация о численности обучающихся по реализуемым образовательным программам.</li>
            <li>Информация о языках, на которых осуществляется образование (обучение).</li>
        </ul>
    )
  },
  {
    id: 'standards',
    title: 'Образовательные стандарты и требования',
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Информация о применяемых федеральных государственных образовательных стандартах с приложением их копий или размещением гиперссылок на соответствующие документы.</li>
            <li>Информация об утвержденных образовательных стандартах с приложением их копий или размещением гиперссылок на соответствующие документы (при наличии).</li>
        </ul>
    )
  },
  { 
    id: 'management', 
    title: 'Руководство. Педагогический состав', 
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Информация о руководителе образовательной организации, его заместителях.</li>
            <li>Информация о персональном составе педагогических работников с указанием уровня образования, квалификации и опыта работы.</li>
        </ul>
    )
  },
  { 
    id: 'facilities', 
    title: 'Материально-техническое обеспечение и оснащенность образовательного процесса', 
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Сведения о наличии оборудованных учебных кабинетов, объектов для проведения практических занятий.</li>
            <li>Сведения о библиотеках, объектах спорта, об условиях питания и охраны здоровья обучающихся.</li>
            <li>Сведения о доступе к информационным системам и информационно-телекоммуникационным сетям.</li>
            <li>Сведения об электронных образовательных ресурсах, к которым обеспечивается доступ обучающихся.</li>
        </ul>
    )
  },
  {
      id: 'scholarships',
      title: 'Стипендии и меры поддержки обучающихся',
      content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Информация о наличии и условиях предоставления стипендий.</li>
            <li>Информация о мерах социальной поддержки.</li>
            <li>Информация о наличии общежития, интерната, количестве жилых помещений в них для иногородних обучающихся.</li>
            <li>Информация о трудоустройстве выпускников.</li>
        </ul>
      )
  },
  { 
    id: 'paid_services', 
    title: 'Платные образовательные услуги', 
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Порядок оказания платных образовательных услуг.</li>
            <li>Образец договора об оказании платных образовательных услуг.</li>
            <li>Документ об утверждении стоимости обучения по каждой образовательной программе.</li>
        </ul>
    )
  },
  { 
    id: 'finance', 
    title: 'Финансово-хозяйственная деятельность', 
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Информация об объеме образовательной деятельности, финансовое обеспечение которой осуществляется за счет бюджетных ассигнований, по договорам об образовании за счет средств физических и (или) юридических лиц.</li>
            <li>Информация о поступлении финансовых и материальных средств и об их расходовании по итогам финансового года.</li>
        </ul>
    )
  },
  { 
    id: 'vacancies', 
    title: 'Вакантные места для приема (перевода)', 
    content: <p>Информация о количестве вакантных мест для приема (перевода) по каждой образовательной программе, профессии, специальности, направлению подготовки (на места, финансируемые за счет бюджетных ассигнований и по договорам об образовании за счет средств физических и (или) юридических лиц).</p>
  },
  { 
    id: 'accessibility', 
    title: 'Доступная среда', 
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Информация о специальных условиях для обучения инвалидов и лиц с ограниченными возможностями здоровья.</li>
            <li>Информация о специально оборудованных учебных кабинетах.</li>
            <li>Информация об обеспечении беспрепятственного доступа в здания образовательной организации.</li>
            <li>Информация о специальных условиях питания и охраны здоровья.</li>
        </ul>
    )
  },
  { 
    id: 'international', 
    title: 'Международное сотрудничество', 
    content: (
        <ul className="list-disc pl-6 space-y-2">
            <li>Информация о заключенных и планируемых к заключению договорах с иностранными и (или) международными организациями по вопросам образования и науки (при наличии).</li>
            <li>Информация о международной аккредитации образовательных программ (при наличии).</li>
        </ul>
    )
  },
];

interface LegalInfoProps {
  hideLegalInfo: () => void;
}

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const LegalInfo: React.FC<LegalInfoProps> = ({ hideLegalInfo }) => {
  const [activeSection, setActiveSection] = useState<string>(legalSectionsData[0].id);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-info-title"
    >
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl h-[90vh] flex flex-col relative overflow-hidden">
        <header className="p-4 border-b flex justify-between items-center bg-gray-50 flex-shrink-0">
          <h2 id="legal-info-title" className="text-xl md:text-2xl font-bold text-gray-800">
            Сведения об образовательной организации
          </h2>
          <button 
            onClick={hideLegalInfo} 
            className="p-2 rounded-full hover:bg-gray-200 transition-colors duration-200"
            aria-label="Закрыть окно"
          >
            <CloseIcon />
          </button>
        </header>

        <div className="flex flex-col md:flex-row flex-grow overflow-hidden">
          {/* Sidebar */}
          <aside className="w-full md:w-1/4 bg-gray-100 p-2 md:p-4 border-b md:border-b-0 md:border-r flex-shrink-0">
            <nav className="h-full">
              <ul className="flex flex-row md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto pb-2 md:pb-0 md:overflow-y-auto h-full">
                {legalSectionsData.map(section => (
                  <li key={section.id} className="flex-shrink-0">
                    <button 
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                        activeSection === section.id 
                          ? 'bg-blue-600 text-white shadow' 
                          : 'text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {section.title}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Content */}
          <main className="w-full md:w-3/4 p-6 md:p-8 overflow-y-auto">
            {legalSectionsData.map(section => (
              <section 
                key={section.id} 
                id={section.id} 
                className={activeSection === section.id ? 'block' : 'hidden'}
                role="tabpanel"
                aria-labelledby={`tab-${section.id}`}
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-200">
                  {section.title}
                </h3>
                <div className="prose max-w-none text-gray-700">
                    {section.content}
                </div>
              </section>
            ))}
          </main>
        </div>
      </div>
    </div>
  );
};

export default LegalInfo;