export interface StoreStatus {
  isOpen: boolean;
  statusLabel: string;
  detailLabel: string;
  currentDayName: string;
  currentHourStr: string;
}

export function getStoreStatus(): StoreStatus {
  const now = new Date();
  
  // Get date parts in America/Sao_Paulo timezone
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  let weekday = 'Monday';
  let hour = 8;
  let minute = 0;

  for (const p of parts) {
    if (p.type === 'weekday') weekday = p.value;
    if (p.type === 'hour') hour = parseInt(p.value, 10);
    if (p.type === 'minute') minute = parseInt(p.value, 10);
  }

  // Handle 24h format quirk where "24" might appear for midnight
  if (hour === 24) hour = 0;

  const totalMinutes = hour * 60 + minute;

  // Schedule rules:
  // Mon-Fri: 08:00 (480 min) to 17:00 (1025 min -> 1020 min)
  // Sat: 08:00 (480 min) to 15:00 (900 min)
  // Sun: Closed

  let isOpen = false;
  let detailLabel = '';

  const isWeekday = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].includes(weekday);
  const isSaturday = weekday === 'Saturday';
  const isSunday = weekday === 'Sunday';

  if (isWeekday) {
    const openMin = 8 * 60; // 08:00
    const closeMin = 17 * 60; // 17:00
    if (totalMinutes >= openMin && totalMinutes < closeMin) {
      isOpen = true;
      detailLabel = 'Fecha às 17:00';
    } else if (totalMinutes < openMin) {
      isOpen = false;
      detailLabel = 'Abre hoje às 08:00';
    } else {
      isOpen = false;
      detailLabel = 'Abre amanhã às 08:00';
    }
  } else if (isSaturday) {
    const openMin = 8 * 60; // 08:00
    const closeMin = 15 * 60; // 15:00
    if (totalMinutes >= openMin && totalMinutes < closeMin) {
      isOpen = true;
      detailLabel = 'Fecha às 15:00';
    } else if (totalMinutes < openMin) {
      isOpen = false;
      detailLabel = 'Abre hoje às 08:00';
    } else {
      isOpen = false;
      detailLabel = 'Abre segunda às 08:00';
    }
  } else {
    // Sunday
    isOpen = false;
    detailLabel = 'Abre amanhã às 08:00';
  }

  const statusLabel = isOpen ? 'Aberto agora' : 'Fechado agora';

  const dayNamesMap: Record<string, string> = {
    Monday: 'Segunda-feira',
    Tuesday: 'Terça-feira',
    Wednesday: 'Quarta-feira',
    Thursday: 'Quinta-feira',
    Friday: 'Sexta-feira',
    Saturday: 'Sábado',
    Sunday: 'Domingo',
  };

  return {
    isOpen,
    statusLabel,
    detailLabel,
    currentDayName: dayNamesMap[weekday] || weekday,
    currentHourStr: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`,
  };
}
