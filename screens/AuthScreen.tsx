
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/mockApi';
import { ROUTES } from '../config/routes';
import Button from '../components/Button';
import Input from '../components/Input';

const AuthScreen: React.FC = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const user = isRegister
        ? await api.register(email, password)
        : await api.login(email, password);
      login(user);
      navigate(ROUTES.ANALYZE);
    } catch (err) {
      setError('Ошибка аутентификации. Попробуйте снова.');
    }
  };

  return (
    <div className="h-full flex flex-col justify-center items-center p-8">
      <div className="w-full">
        <h1 className="text-3xl font-bold text-center mb-10">Добро пожаловать</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <Input label="Электронная почта" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          
          {error && <p className="text-red-500 text-center">{error}</p>}
          
          {!isRegister && (
             <div className="text-right">
                <Button variant="tertiary" type="button" className="w-auto p-0 text-sm">
                    Забыли пароль?
                </Button>
             </div>
          )}

          {isRegister ? (
            <Button variant="secondary" type="submit">Зарегистрироваться</Button>
          ) : (
            <Button variant="secondary" type="submit">Войти</Button>
          )}
        </form>
        <div className="mt-6 text-center">
          <Button variant="tertiary" onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? 'Назад ко входу' : 'Регистрация'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;
