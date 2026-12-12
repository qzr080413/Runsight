import { cet4_high } from "./cet4.js";
import { cet6_high } from "./cet6.js";
import { cet_core } from "./core.js";

export const BOOK_LIST = [
  { id: "cet4_high", name: "四级高频词", words: cet4_high },
  { id: "cet6_high", name: "六级高频词", words: cet6_high },
  { id: "cet_core", name: "四六级核心必考", words: cet_core }
];

export const BOOKS = BOOK_LIST.reduce((acc, b) => { acc[b.id] = b; return acc; }, {});

export function getBook(id) {
  return BOOKS[id] || BOOK_LIST[0];
}

export function getBookWords(id) {
  return getBook(id).words;
}

export function findWord(id, w) {
  return getBook(id).words.find((x) => x.w === w) || null;
}