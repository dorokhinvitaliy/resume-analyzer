import React, { useState, useEffect } from 'react';
import type { User } from '../types';
import { mockUser } from '../services/mockApi';
import Input from '../components/Input';
import Button from '../components/Button';
import Modal from '@/components/Modal';
import { CheckIcon } from '@/components/icons';

const PersonalDataScreen: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);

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
      <Input
        label="Электронная почта"
        name="email"
        type="email"
        value={user.email}
        onChange={handleChange}
      />
      <Input label="Телефон" name="phone" type="tel" value={user.phone} onChange={handleChange} />
      <Input label="Компания" name="company" value={user.company} onChange={handleChange} />

      <div className="mt-4">
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Сохранить изменения
        </Button>
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Информация">
        <div className="flex items-center gap-2">
          <CheckIcon /> <p>Данные успешно сохранены</p>
        </div>
      </Modal>
    </div>
  );
};

export default PersonalDataScreen;
