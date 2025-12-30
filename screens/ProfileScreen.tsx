
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRightIcon } from '../components/icons';
import { ROUTES } from '../config/routes';

const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  
  const menuItems = [
    { label: "Личные данные", path: ROUTES.PROFILE_PERSONAL },
    { label: "Подписка", path: ROUTES.PROFILE_SUBSCRIPTION },
    { label: "Промо-код", path: ROUTES.PROFILE_PROMO },
  ];

  return (
    <div className="py-4 flex flex-col gap-4">
      <div className="bg-brand-gray-dark text-center py-3 rounded-lg">
        Последний заход 05.11.2025 в 00.17
      </div>
      {menuItems.map((item) => (
        <button
          key={item.label}
          onClick={() => navigate(item.path, { replace: false })}
          className="w-full text-left bg-transparent border border-brand-border rounded-full py-3 px-5 flex justify-between items-center transition-colors hover:bg-brand-gray-dark"
        >
          <span>{item.label}</span>
          <ChevronRightIcon />
        </button>
      ))}
    </div>
  );
};

export default ProfileScreen;
