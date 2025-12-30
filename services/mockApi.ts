import type { Resume, User, Question, Inconsistency } from '../types';

export const mockUser: User = {
  id: '1',
  email: 'alex.johnson@email.com',
  name: 'Алекс Джонсон',
  phone: '+1 234 567 8900',
  company: 'Tech Solutions Inc.',
};

export const mockResumes: Resume[] = [
  {
    id: '1',
    title: 'Тестовое резюме',
    fileName: 'resume.pdf',
    uploadDate: '05.11.2025 в 00.23',
    author: 'Джон Смит',
  },
  {
    id: '2',
    title: 'Тестовое резюме',
    fileName: 'resume.pdf',
    uploadDate: '05.11.2025 в 00.23',
    author: 'Джон Смит',
  },
  {
    id: '3',
    title: 'Тестовое резюме',
    fileName: 'resume.pdf',
    uploadDate: '05.11.2025 в 00.19',
    author: 'Джон Смит',
  },
  {
    id: '4',
    title: 'Тестовое резюме',
    fileName: 'resume.pdf',
    uploadDate: '04.11.2025 в 23.54',
    author: 'Джон Смит',
  },
];

export const mockQuestions: Question[] = [
  {
    id: '1',
    questionText:
      'Расскажите о вашем предыдущем нанимателе, чем занималась компания? В каком подразделении работали вы и на каких проектах работали?',
    answerText:
      'Работал в финансовом департаменте МКК "Korona Pay". Компания в основном специализируется на разработке и поддержке микрофинансовых платежных сервисов. Работал в подразделении управления платежных систем над проектом мобильного приложения КоронаПей.',
    analysis:
      'Информация достоверна, компания действительно занимается данным видом деятельности и имееет схожий продукт с аналогичными задачами',
  },
  {
    id: '2',
    questionText:
      'Опишите процесс взаимодействия со своими командами на дэйли, ретро, фасилитационных встречах. На конкретном примере расскажите как вы выстраивали встречи и коммуникацию в команде.',
    answerText: 'Пример ответа кандидата',
    analysis: 'Информация достоверна',
  },
  {
    id: '3',
    questionText:
      'Расскажите про конкретное применение методологии Scrum в вашем рабочем опыты, какие артефакты были?',
    answerText: 'Пример ответа кандидата',
    analysis: 'Информация недостоверна',
  },
];

export const mockInconsistencies: Inconsistency[] = [
  {
    id: '1',
    text: 'Несколько нереалистичные достижения с конкретными цифрами. В резюме указано, что кандидат занимался контактом с ЛПР на уровне консультации и сбора требований от ЛПР на уровне первого эшелона. Согласно нашим данным, обычно такими задачами занимаются только топ менеджеры компаний.',
    highlightedContent: 'Разрабатывал и масштабировал іOS-приложение...',
  },
  {
    id: '2',
    text: 'Наличие подозрительно большого опыта для данного кандидата. Указан 2003 год рождения, при этом в резюме имеется рабочий опыт 5,3 года, что является подозрительным, учитывая обучение кандидата в ВУЗе с 2021 по 2025 год.',
    highlightedContent: 'Разрабатывал и масштабировал іOS-приложение...',
  },
];

// Simulate API calls
const simulateApiCall = <T>(data: T): Promise<T> => {
  return new Promise(resolve => setTimeout(() => resolve(data), 500));
};

export const api = {
  login: (email: string, pass: string) => simulateApiCall(mockUser),
  register: (email: string, pass: string) => simulateApiCall(mockUser),
  getResumes: () => simulateApiCall(mockResumes),
  getResumeById: (id: string) =>
    simulateApiCall({
      ...mockResumes[0],
      inconsistencies: mockInconsistencies,
    }),
  getQuestions: () => simulateApiCall(mockQuestions),
  analyzeAnswer: (questionId: string, answer: string) =>
    simulateApiCall(mockQuestions.find(q => q.id === '3')?.analysis || 'Анализ завершен.'),
};
