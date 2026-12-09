// Menu 타입 가져오기
import type { Menu } from "./types";

// 카페 메뉴 목록
export const menus: Menu[] = [
  { id: 1, name: "아메리카노", price: 3000, category: "coffee" },
  { id: 2, name: "카페라떼", price: 4500, category: "coffee" },
  { id: 3, name: "레몬티", price: 4000, category: "tea" },
  { id: 4, name: "바닐라라떼", price: 5000, category: "tea" },
  { id: 5, name: "캐모마일티", price: 3500, category: "tea" },
  { id: 6, name: "자몽티", price: 4500, category: "tea" },
];
