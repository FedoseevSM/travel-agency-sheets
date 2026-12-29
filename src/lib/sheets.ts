import { parse } from 'csv-parse/browser/esm/sync';

// Опишите реальные заголовки столбцов вашей таблицы.
// Без columns: true csv-parse вернёт массивы, поэтому заголовки обязательны.
type SheetRow = Record<string, string>;

export const sheets = async (url: string, signal?: AbortSignal): Promise<SheetRow[]> => {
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