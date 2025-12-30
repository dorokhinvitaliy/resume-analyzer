
import React from 'react';
import Button from '../components/Button';
import Input from '../components/Input';

const PromoCodeScreen: React.FC = () => {
  return (
    <div className="py-4 space-y-8">
      <div className="border border-brand-border rounded-2xl p-4 text-center">
        <p>Введите свой промокод, чтобы получить эксклюзивные скидки и преимущества для вашей подписки.</p>
      </div>

      <div className="space-y-4">
        <Input label="ВВЕДИТЕ ПРОМОКОД" name="promo" />
        <Button variant="secondary">Активировать промокод</Button>
      </div>
      
      <div className="border border-brand-border rounded-2xl p-4">
        <h3 className="font-bold mb-2">Доступные промокоды:</h3>
        <ul className="list-disc list-inside space-y-1">
            <li>RESUME2024 - Получите 1 месяц бесплатно</li>
            <li>EARLYBIRD – Скидка 20% на первый год</li>
            <li>RECRUIT50 - Скидка 50% для рекрутеров</li>
        </ul>
      </div>
    </div>
  );
};

export default PromoCodeScreen;
