export async function sendToTelegram(formData) {
  const token = import.meta.env.VITE_TG_BOT_TOKEN;
  const chatId = import.meta.env.VITE_TG_CHAT_ID;

  // Если токены еще не заданы в .env, имитируем успешную отправку для теста UI
  if (!token || !chatId) {
    console.warn('Telegram credentials not found in .env. Payload:', formData);
    return new Promise((resolve) => setTimeout(resolve, 600));
  }

  const lines = [
    `<b>Новая заявка — Студия «Атмосфера»</b>`,
    `<b>Источник:</b> ${formData.source}`,
    `<b>Имя:</b> ${formData.name}`,
    `<b>Телефон:</b> ${formData.phone}`,
  ];

  if (formData.quizDetails) {
    lines.push(
      `\n<b>Детали расчёта:</b>`,
      `• Объект: ${formData.quizDetails.objectType}`,
      `• Площадь: ${formData.quizDetails.area} м²`,
      `• Стиль: ${formData.quizDetails.style}`,
      `• Формат: ${formData.quizDetails.serviceType}`,
      `• Ориентир: ${formData.quizDetails.estimatedPrice}`
    );
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: lines.join('\n'),
      parse_mode: 'HTML',
    }),
  });

  if (!response.ok) {
    throw new Error('Ошибка отправки сообщения в Telegram');
  }

  return response.json();
}