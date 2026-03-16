import { Book } from './types';

export function getBookData(): Book[] {
  try {
    const bookdata = localStorage.getItem('bookData');
    if (!bookdata) return [];
    return JSON.parse(bookdata) as Book[];
  } catch (error) {
    console.error('Error parsing book data:', error);
    return [];
  }
}

export function saveBookData(data: Book[]): void {
  try {
    localStorage.setItem('bookData', JSON.stringify(data));
  } catch (error) {
    console.error('Error saving book data:', error);
  }
}
