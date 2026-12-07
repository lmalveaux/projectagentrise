export function notificationConfigured() {
  return Boolean(process.env.RESEND_API_KEY?.trim()
    && process.env.MESSAGE_NOTIFICATION_FROM?.trim()
    && process.env.ADMIN_EMAIL?.trim());
}

export async function notifyNewMessage(id) {
  if (!notificationConfigured()) {
    console.warn('Message email notification is not configured.');
    return;
  }
  const request = {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `lisasjazz-message/${id}`
    },
    body: JSON.stringify({
      from: process.env.MESSAGE_NOTIFICATION_FROM.trim(),
      to: [process.env.ADMIN_EMAIL.trim()],
      subject: 'New LisasJazz message',
      text: 'A new message is waiting in the LisasJazz admin inbox: https://lisasjazz-gift-vault.vercel.app/admin/gift-vault/messages'
    })
  };
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        ...request, signal: AbortSignal.timeout(3000)
      });
      if (response.ok) return;
      if (response.status !== 429 && response.status < 500) {
        console.warn('Message email notification rejected', response.status);
        return;
      }
    } catch {
      // Retry once using the same message ID if delivery could not be confirmed.
    }
  }
  console.warn('Message saved, but email notification could not be confirmed.');
}
