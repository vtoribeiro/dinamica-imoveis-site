export const whatsapp = 'https://wa.me/5521966068745';
export const facebook = 'https://www.facebook.com/dinamica.duque.de.caxias';

export function whatsappHref(message: string): string {
  return `${whatsapp}?${new URLSearchParams({ text: message })}`;
}

export const advertiseHref = whatsappHref('Olá! Gostaria de anunciar meu imóvel com a Dinâmica Imóveis. Podem me orientar sobre os próximos passos?');

export function listingContact(title: string, code: string, url?: string, illustrative?: boolean): string {
  return `Olá! Gostaria de falar sobre o imóvel ${code}, ${title}${illustrative ? ' (anúncio demonstrativo)' : ''}.${url ? ` ${url}` : ''}`;
}

const localClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short', hourCycle: 'h23',
});

export function saoPauloNow(now = new Date()) {
  const [date, time] = localClock.format(now).split(' ');
  return { date, time };
}

export function visitPreferenceError(date: string, time: string, now = new Date()) {
  const current = saoPauloNow(now);
  if (!date) return { field: 'date', message: 'Informe a data de preferência.' } as const;
  if (date < current.date) return { field: 'date', message: 'Escolha a data de hoje ou uma data futura.' } as const;
  if (!time) return { field: 'time', message: 'Informe o horário de preferência.' } as const;
  if (date === current.date && time <= current.time) {
    return { field: 'time', message: 'Escolha um horário posterior ao atual.' } as const;
  }
}

export function visitMessage(code: string, place: string, preference?: { date: string; time: string }, url?: string, illustrative?: boolean) {
  const when = preference
    ? ` no dia ${preference.date.split('-').reverse().join('/')} às ${preference.time}`
    : ', com flexibilidade de data e horário';
  return `Olá! Gostaria de solicitar uma visita ao imóvel ${code}, em ${place}${illustrative ? ' (anúncio demonstrativo)' : ''}${when}. Podem confirmar a disponibilidade?${url ? ` ${url}` : ''}`;
}
