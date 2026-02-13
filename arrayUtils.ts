// Remove duplicados de um array genérico
export const unique = <T>(arr: T[]): T[] => {
  return [...new Set(arr)];
};


// Agrupa objetos por uma chave
export const groupBy = <T extends Record<string, any>>(
  arr: T[],
  key: keyof T
): Record<string, T[]> => {
  return arr.reduce((acc, obj) => {
    const groupKey = String(obj[key]);
    
    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }

    acc[groupKey].push(obj);
    return acc;
  }, {} as Record<string, T[]>);
};


// Soma valores numéricos de uma chave
export const sumBy = <T extends Record<string, any>>(
  arr: T[],
  key: keyof T
): number => {
  return arr.reduce((total, obj) => {
    const value = obj[key];
    return total + (typeof value === "number" ? value : 0);
  }, 0);
};
