// ЮКасса интеграция
// Документация: https://yookassa.ru/developers/payment-acceptance/getting-started/quick-start

export interface PaymentPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  months: number;
  discount?: string;
  popular?: boolean;
}

export const PAYMENT_PLANS: PaymentPlan[] = [
  {
    id: 'monthly',
    name: 'Месяц',
    price: 690,
    period: '/мес',
    months: 1,
  },
  {
    id: 'quarterly',
    name: '3 месяца',
    price: 1470, // 490 * 3
    period: '/мес',
    months: 3,
    discount: '-29%',
    popular: true,
  },
  {
    id: 'yearly',
    name: 'Год',
    price: 4680, // 390 * 12
    period: '/мес',
    months: 12,
    discount: '-43%',
  },
];

// ЮКасса shop ID (тестовый) - замените на реальный
const YOOKASSA_SHOP_ID = 'demo';

// Генерация ссылки на оплату через ЮКассу
// В реальном приложении это должно происходить на бэкенде
export function createYooKassaPaymentUrl(plan: PaymentPlan, userEmail?: string): string {
  // Для демо используем тестовую форму ЮКассы
  // В продакшене нужно создавать платёж через API на бэкенде
  
  const params = new URLSearchParams({
    shopId: YOOKASSA_SHOP_ID,
    'sum': plan.price.toString(),
    'quickPayForm': 'shop',
    'targets': `Freelance Radar PRO - ${plan.name}`,
    'paymentType': 'AC', // Банковская карта
    'successURL': window.location.origin + '?payment=success&plan=' + plan.id,
  });

  if (userEmail) {
    params.append('label', userEmail);
  }

  // ЮКасса виджет для оплаты (тестовый режим)
  // В реальном приложении используйте https://yookassa.ru/integration/checkout-widget
  return `https://yookassa.ru/integration/checkout/ready?${params.toString()}`;
}

// Альтернативный способ - редирект на страницу оплаты ЮКасса
export function redirectToYooKassaPayment(plan: PaymentPlan): void {
  // Создаём форму для отправки на ЮКассу
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = 'https://yookassa.ru/payments/new';
  form.target = '_blank';

  const fields = {
    'sum': plan.price.toString(),
    'shopId': YOOKASSA_SHOP_ID,
    'customerNumber': 'user_' + Date.now(),
    'orderNumber': 'order_' + Date.now(),
    'paymentType': 'AC',
    'targets': `Freelance Radar PRO - ${plan.name}`,
  };

  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();
  document.body.removeChild(form);
}

// Проверка статуса оплаты (имитация)
export function checkPaymentStatus(): { success: boolean; plan?: string } {
  const urlParams = new URLSearchParams(window.location.search);
  const paymentStatus = urlParams.get('payment');
  const plan = urlParams.get('plan');

  if (paymentStatus === 'success' && plan) {
    // Очищаем URL от параметров оплаты
    window.history.replaceState({}, document.title, window.location.pathname);
    return { success: true, plan };
  }

  return { success: false };
}

// Симуляция успешной оплаты для демо
export function simulateSuccessfulPayment(plan: PaymentPlan): Promise<boolean> {
  return new Promise((resolve) => {
    // Открываем страницу "оплаты"
    const paymentWindow = window.open(
      createDemoPaymentPage(plan),
      'payment',
      'width=500,height=700,left=100,top=100'
    );

    // Слушаем сообщение от окна оплаты
    const handleMessage = (event: MessageEvent) => {
      if (event.data === 'payment_success') {
        window.removeEventListener('message', handleMessage);
        paymentWindow?.close();
        resolve(true);
      }
      if (event.data === 'payment_cancel') {
        window.removeEventListener('message', handleMessage);
        paymentWindow?.close();
        resolve(false);
      }
    };

    window.addEventListener('message', handleMessage);

    // Таймаут на случай закрытия окна
    const checkClosed = setInterval(() => {
      if (paymentWindow?.closed) {
        clearInterval(checkClosed);
        window.removeEventListener('message', handleMessage);
        resolve(false);
      }
    }, 1000);
  });
}

// Создаём демо-страницу оплаты
function createDemoPaymentPage(plan: PaymentPlan): string {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Оплата - ЮКасса</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .card {
          background: white;
          border-radius: 16px;
          padding: 32px;
          width: 100%;
          max-width: 400px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        .logo {
          text-align: center;
          margin-bottom: 24px;
        }
        .logo img {
          height: 32px;
        }
        .logo-text {
          font-size: 24px;
          font-weight: bold;
          color: #7b61ff;
        }
        h1 {
          font-size: 20px;
          color: #1a1a2e;
          text-align: center;
          margin-bottom: 8px;
        }
        .amount {
          font-size: 36px;
          font-weight: bold;
          color: #1a1a2e;
          text-align: center;
          margin-bottom: 24px;
        }
        .plan-name {
          text-align: center;
          color: #666;
          margin-bottom: 24px;
        }
        .form-group {
          margin-bottom: 16px;
        }
        label {
          display: block;
          font-size: 14px;
          color: #666;
          margin-bottom: 6px;
        }
        input {
          width: 100%;
          padding: 14px;
          border: 2px solid #e0e0e0;
          border-radius: 8px;
          font-size: 16px;
          transition: border-color 0.2s;
        }
        input:focus {
          outline: none;
          border-color: #7b61ff;
        }
        .row {
          display: flex;
          gap: 12px;
        }
        .row .form-group {
          flex: 1;
        }
        .btn {
          width: 100%;
          padding: 16px;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-primary {
          background: linear-gradient(135deg, #7b61ff 0%, #5a3fd9 100%);
          color: white;
          margin-bottom: 12px;
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(123, 97, 255, 0.4);
        }
        .btn-secondary {
          background: #f5f5f5;
          color: #666;
        }
        .btn-secondary:hover {
          background: #e0e0e0;
        }
        .secure {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 16px;
          color: #999;
          font-size: 12px;
        }
        .secure svg {
          width: 16px;
          height: 16px;
        }
        .demo-badge {
          background: #fff3cd;
          color: #856404;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 12px;
          text-align: center;
          margin-bottom: 16px;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="logo">
          <div class="logo-text">ЮКасса</div>
        </div>
        
        <div class="demo-badge">
          🧪 Демо-режим оплаты
        </div>
        
        <h1>Freelance Radar PRO</h1>
        <div class="plan-name">${plan.name}</div>
        <div class="amount">${plan.price.toLocaleString()} ₽</div>
        
        <div class="form-group">
          <label>Номер карты</label>
          <input type="text" placeholder="0000 0000 0000 0000" maxlength="19" value="4276 1234 5678 9012">
        </div>
        
        <div class="row">
          <div class="form-group">
            <label>Срок действия</label>
            <input type="text" placeholder="ММ/ГГ" maxlength="5" value="12/25">
          </div>
          <div class="form-group">
            <label>CVV</label>
            <input type="password" placeholder="•••" maxlength="3" value="123">
          </div>
        </div>
        
        <button class="btn btn-primary" onclick="pay()">
          Оплатить ${plan.price.toLocaleString()} ₽
        </button>
        
        <button class="btn btn-secondary" onclick="cancel()">
          Отмена
        </button>
        
        <div class="secure">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0110 0v4"/>
          </svg>
          Безопасная оплата через ЮКассу
        </div>
      </div>
      
      <script>
        function pay() {
          const btn = document.querySelector('.btn-primary');
          btn.textContent = 'Обработка...';
          btn.disabled = true;
          
          setTimeout(() => {
            window.opener.postMessage('payment_success', '*');
          }, 1500);
        }
        
        function cancel() {
          window.opener.postMessage('payment_cancel', '*');
        }
      </script>
    </body>
    </html>
  `;

  return 'data:text/html;charset=utf-8,' + encodeURIComponent(html);
}

// Для реальной интеграции с ЮКассой нужен бэкенд
// Пример создания платежа на бэкенде (Node.js):
/*
const YooKassa = require('yookassa');

const yookassa = new YooKassa({
  shopId: 'YOUR_SHOP_ID',
  secretKey: 'YOUR_SECRET_KEY'
});

async function createPayment(amount, description, returnUrl) {
  const payment = await yookassa.createPayment({
    amount: {
      value: amount.toFixed(2),
      currency: 'RUB'
    },
    confirmation: {
      type: 'redirect',
      return_url: returnUrl
    },
    capture: true,
    description: description
  });

  return payment.confirmation.confirmation_url;
}
*/
