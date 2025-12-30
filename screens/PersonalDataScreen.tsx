
import React, { useState, useEffect } from 'react';
import type { User } from '../types';
import { mockUser } from '../services/mockApi';
import Input from '../components/Input';
import Button from '../components/Button';

const PersonalDataScreen: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  
  useEffect(() => {
    setUser(mockUser);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (user) {
      setUser({ ...user, [e.target.name]: e.target.value });
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="py-4 flex flex-col gap-6">
      <Input label="Полное имя" name="name" value={user.name} onChange={handleChange} />
      <Input label="Электронная почта" name="email" type="email" value={user.email} onChange={handleChange} />
      <Input label="Телефон" name="phone" type="tel" value={user.phone} onChange={handleChange} />
      <Input label="Компания" name="company" value={user.company} onChange={handleChange} />
      
      <div className="mt-4">
        <Button variant="secondary">Сохранить изменения</Button>
      </div>
    </div>
  );
};

export default PersonalDataScreen;
