import dayjs, { Dayjs } from 'dayjs';
export const fromDayjs = (date: Date | null | Dayjs) => {
  return date && dayjs.isDayjs(date) && date.isValid() ? date.format('YYYY-MM-DD') : null;
};

export const toDayjs = (date: string | Date | Dayjs | null | undefined): Dayjs | null => {
  if (!date) return null;
  if (dayjs.isDayjs(date)) return date;
  const parsed = dayjs(date);
  return parsed.isValid() ? parsed : null;
};
