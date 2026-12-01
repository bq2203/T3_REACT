import { gdProducts } from '../../feature/info/data/gameData';

const KEY = 'gd_products';

export const storeService = {
  list() {
    const raw = localStorage.getItem(KEY);
    if (!raw) { localStorage.setItem(KEY, JSON.stringify(gdProducts)); return gdProducts; }
    return JSON.parse(raw);
  },
  add(product) {
    const next = [...this.list(), { ...product, id: Date.now() }];
    localStorage.setItem(KEY, JSON.stringify(next));
    return next;
  },
  remove(id) {
    const next = this.list().filter((p) => p.id !== id);
    localStorage.setItem(KEY, JSON.stringify(next));
    return next;
  },
};
