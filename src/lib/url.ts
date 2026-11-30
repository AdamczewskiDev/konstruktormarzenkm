// Adres wewnętrzny z uwzględnieniem `base` (podgląd na github.io/<repo>/ vs. własna domena).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => `${base}${path}`;
