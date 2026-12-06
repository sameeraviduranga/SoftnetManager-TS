import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
export const fromDayjs = (date:Date | null) => {
    return date && dayjs.isDayjs(date) && date.isValid() ? date.format("YYYY-MM-DD") : null;

}

export const toDayjs = (date: string | null) => {
    return date ? dayjs(date) : null;

}