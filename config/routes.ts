export const ROUTES = {
  HOME: '/',
  MAIN: '/main',
  ANALYZE: '/main/analyze',
  RESUMES: '/main/resumes',
  RESUME_DETAIL: (id: string) => `/main/resumes/${id}`,
  QUESTIONS: '/main/questions',
  PROFILE: '/main/profile',
  PROFILE_PERSONAL: '/main/profile/personal',
  PROFILE_SUBSCRIPTION: '/main/profile/subscription',
  PROFILE_PROMO: '/main/profile/promo',
} as const;

