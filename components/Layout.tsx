
import React from 'react';
import { NavLink, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import { UserIcon, FileTextIcon, HelpCircleIcon, ChevronLeftIcon, TrashIcon } from './icons';
import { ROUTES } from '../config/routes';

const Header: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const params = useParams();

    const pathParts = location.pathname.split('/').filter(Boolean);
    const isMainScreen = pathParts.length <= 2;
    const isProfileScreen = pathParts.includes('profile');

    const goBack = () => navigate(-1);

    const getTitle = () => {
        if (location.pathname.startsWith('/main/resumes/') && params.id) return "Резюме кандидата";
        if (location.pathname.startsWith('/main/resumes')) return "Все резюме";
        if (location.pathname.startsWith('/main/questions')) return "Вопросы";
        if (location.pathname.startsWith('/main/profile/personal')) return "Личные данные";
        if (location.pathname.startsWith('/main/profile/subscription')) return "Подписка";
        if (location.pathname.startsWith('/main/profile/promo')) return "Промокод";
        if (location.pathname.startsWith('/main/profile')) return "Профиль";
        return "";
    };

    return (
        <header className="fixed top-0 left-0 right-0 max-w-md mx-auto bg-brand-dark z-10 p-4 h-16 flex items-center justify-between">
            {!isMainScreen || isProfileScreen ? (
                 <button onClick={goBack} className="p-2 -ml-2"><ChevronLeftIcon /></button>
            ) : (
                <div className="w-8"></div>
            )}
           
            <h1 className="text-lg font-semibold">{getTitle()}</h1>
            
            <button onClick={() => navigate(ROUTES.PROFILE)} className="p-2 border border-brand-border rounded-full">
                <UserIcon />
            </button>
        </header>
    );
}

const BottomNav: React.FC = () => {
    const navItems = [
        { path: ROUTES.RESUMES, label: "Все резюме", icon: <FileTextIcon /> },
        { path: ROUTES.ANALYZE, label: "Анализ", icon: <TrashIcon /> }, // Using trash as a placeholder for upload
        { path: ROUTES.QUESTIONS, label: "Вопросы", icon: <HelpCircleIcon /> }
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-brand-dark border-t border-brand-border z-10">
            <div className="flex justify-around items-center h-20">
                {navItems.map(item => (
                    <NavLink 
                        key={item.path} 
                        to={item.path} 
                        className={({ isActive }) => `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-brand-light' : 'text-brand-gray'}`}
                    >
                        {item.icon}
                        <span className="text-xs">{item.label}</span>
                    </NavLink>
                ))}
            </div>
        </nav>
    );
};


const Layout: React.FC = () => {
    const location = useLocation();
    const noNavRoutes = [ROUTES.PROFILE, ROUTES.PROFILE_PERSONAL, ROUTES.PROFILE_SUBSCRIPTION, ROUTES.PROFILE_PROMO];
    const showBottomNav = !noNavRoutes.some(path => location.pathname.startsWith(path));

    return (
        <div className="relative h-full pt-16 pb-20">
            <Header />
            <main className="h-full overflow-y-auto px-4">
                <Outlet />
            </main>
            {showBottomNav && <BottomNav />}
        </div>
    );
};

export default Layout;
