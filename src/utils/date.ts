// Always Shanghai time: Netlify builds in UTC, which would put late-night posts on the wrong day.
// The Swedish locale writes dates as YYYY-MM-DD.
const format = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' });

export const isoDate = (date: Date) => format.format(date);
