import { getBookData, saveBookData } from './book-data.js';

export function deleteBook(isbn: string, renderBookList: () => void, message: HTMLElement): void {
  let bookData = getBookData();
  const bookExists = bookData.find(book => book.isbn === isbn);

  if (bookExists) {
    bookData = bookData.filter(book => book.isbn !== isbn);
    saveBookData(bookData);
    renderBookList();
    message.textContent = `Book with ISBN ${isbn} deleted successfully!`;
    message.style.color = 'green';
  }
}

export function editBook(isbn: string, renderBookList: () => void, message: HTMLElement): void {
  let bookData = getBookData();
  const bookToEdit = bookData.find(book => book.isbn === isbn);

  if (bookToEdit) {
    (document.querySelector('#title') as HTMLInputElement).value = bookToEdit.title;
    (document.querySelector('#author') as HTMLInputElement).value = bookToEdit.author;
    (document.querySelector('#isbn') as HTMLInputElement).value = bookToEdit.isbn;
    (document.querySelector('#pubDate') as HTMLInputElement).value = bookToEdit.pubDate;
    (document.querySelector('#genre') as HTMLInputElement).value = bookToEdit.genre;

    bookData = bookData.filter(book => book.isbn !== isbn);
    saveBookData(bookData);
    renderBookList();
    message.textContent = `Editing book with ISBN ${isbn}. Please update the details and submit.`;
    message.style.color = 'blue';
  }
}
