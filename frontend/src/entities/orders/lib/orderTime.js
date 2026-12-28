import { formatHour } from '../../../utils/formatHour.js';

// A partir de quantos minutos um pedido aberto é considerado atrasado
const LATE_AFTER_MINUTES = 40;

function minutesSince(date) {
    return Math.floor((Date.now() - new Date(date)) / 60000);
}

// { text: 'há 30 min', late: false }
export function getElapsed(createdAt) {
    const minutes = minutesSince(createdAt);
    const late = minutes >= LATE_AFTER_MINUTES;

    if (minutes < 1) return { text: 'agora', late };
    if (minutes < 60) return { text: `há ${minutes} min`, late };

    return { text: `há ${Math.floor(minutes / 60)} h`, late };
}

// 'hoje, 08:53' | 'ontem, 21:10' | '03/11, 19:00'
export function formatDayAndHour(value) {
    const date = new Date(value);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const sameDay = (a, b) => a.toDateString() === b.toDateString();

    let day = date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });

    if (sameDay(date, today)) day = 'hoje';
    else if (sameDay(date, yesterday)) day = 'ontem';

    return `${day}, ${formatHour(date)}`;
}

// '05/11/2026, 08:53:42'
export function formatDateTime(value) {
    return new Date(value).toLocaleString('pt-BR');
}
