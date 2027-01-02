import { sheets } from "@/lib/sheets"

const SHEET_ID = '1Zq5ZSzV3Ls_PHVBemzgBFBEO5bTuLuIiQIHgWndBU-Q';
const GID = 0; // gid нужного листа из URL (#gid=...)
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${GID}`;


export const getServices = async () => {
    const controller = new AbortController();
  
    return sheets(SHEET_URL, controller.signal)
      .then((rows) => {
        console.log('Данные таблицы:', rows);
        console.log(JSON.stringify(rows, null, 2));
        return rows;
      })
      .catch((e: unknown) => {
        if ((e as Error).name === 'AbortError') return;
        console.error('Ошибка загрузки таблицы:', e);
      });
}

export const getServiceById = async (id: string) => {
    const controller = new AbortController();
  
    return sheets(SHEET_URL, controller.signal)
      .then((rows) => {
        console.log('Данные таблицы:', rows);
        console.log(JSON.stringify(rows, null, 2));
        const row = rows.find(row => row.id === id);
        console.log('Нужная строка:', row);
        return row;
      })
      .catch((e: unknown) => {
        if ((e as Error).name === 'AbortError') return;
        console.error('Ошибка загрузки таблицы:', e);
      });
}

// TODO: getRelatedServices