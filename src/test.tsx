// SheetJson.tsx
import { useEffect, useState } from 'react';
import { parse } from 'csv-parse/browser/esm/sync';

const SHEET_ID = '1Zq5ZSzV3Ls_PHVBemzgBFBEO5bTuLuIiQIHgWndBU-Q';
const GID = 0; // gid нужного листа из URL (#gid=...)
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${GID}`;

// Опишите реальные заголовки столбцов вашей таблицы.
// Без columns: true csv-parse вернёт массивы, поэтому заголовки обязательны.
type SheetRow = Record<string, string>;

async function loadSheet(url: string, signal?: AbortSignal): Promise<SheetRow[]> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const csv = await res.text();

  return parse(csv, {
    columns: true,
    skip_empty_lines: true,
    bom: true,
    trim: true,
  }) as SheetRow[];
}

export default function SheetJson() {
  const [data, setData] = useState<SheetRow[] | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const controller = new AbortController();
  
    loadSheet(SHEET_URL, controller.signal)
      .then((rows) => {
        console.log('Данные таблицы:', rows);
        console.table(rows);
        console.log(JSON.stringify(rows, null, 2));
        setData(rows);
      })
      .catch((e: unknown) => {
        if ((e as Error).name === 'AbortError') return;
        console.error('Ошибка загрузки таблицы:', e);
        setError(e instanceof Error ? e : new Error(String(e)));
      });
  
    return () => controller.abort();
  }, []);

  if (error) return <pre>Ошибка: {error.message}</pre>;
  if (!data) return <p>Загрузка…</p>;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}