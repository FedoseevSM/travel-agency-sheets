export const parseStringArray = (str: string) => {
    return JSON.parse(
        str.trim()
          // 'ewe' -> "ewe"  (кавычки, которые окружают элемент)
          .replace(/(['"])(?:(?!\1)[^\\]|\\.)*\1/g, (m) => `"${m.slice(1, -1).replace(/"/g, '\\"')}"`)
          // убираем хвостовые запятые, если были: ['a', 'b',]
          .replace(/,\s*]/g, ']')
      );
}