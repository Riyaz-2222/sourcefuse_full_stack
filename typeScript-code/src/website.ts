import { getBookData, saveBookData } from './book-data.js';
import { deleteBook, editBook } from './buttons.js';

const bookList = document.querySelector('#bookList') as HTMLElement;
const message = document.querySelector('#message') as HTMLElement;
const bookForm = document.querySelector('#bookForm') as HTMLFormElement;

function renderBookList(): void {
  const books = getBookData();
  bookList.innerHTML = '<h2>Book List</h2>';
  books.forEach(book => {
    const bookAge = new Date().getFullYear() - new Date(book.pubDate).getFullYear();
    bookList.innerHTML += `
      <div class="book-item">
        <strong>${book.title}</strong> by ${book.author}<br>
        ISBN: ${book.isbn}, Age: ${bookAge} years, Genre: ${book.genre} <br>
        <button data-book-isbn="${book.isbn}" class="deleteBtn">Delete</button>
        <button class="editBtn" data-book-isbn="${book.isbn}">Edit</button>
        <hr>
      </div>`;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderBookList();

//  document.querySelector('#deleteBtn')?.addEventListener('click', (event) => {
//   const target = event.target as HTMLElement;
//   const isbn: string | undefined = target.dataset.bookIsbn;
//   if (isbn) {
//     deleteBook(isbn, renderBookList, message);
//   } else {
//     console.error('ISBN is missing');
//   }
// });


  // (window as any).handleEditBook = (isbn: string) => {
  //   editBook(isbn, renderBookList, message);
  // };
      bookList.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      const isbn = target.dataset.bookIsbn;
      if (!isbn) return;

      if (target.classList.contains('deleteBtn')) {
        deleteBook(isbn, renderBookList, message);
      } else if (target.classList.contains('editBtn')) {
        editBook(isbn, renderBookList, message);
      }
    });

  bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = (document.querySelector('#title') as HTMLInputElement).value.trim();
    const author = (document.querySelector('#author') as HTMLInputElement).value.trim();
    const isbn = (document.querySelector('#isbn') as HTMLInputElement).value.trim();
    const pubDate = (document.querySelector('#pubDate') as HTMLInputElement).value;
    const genre = (document.querySelector('#genre') as HTMLInputElement).value.trim();

    if (!title || !author || !isbn || !pubDate || !genre) {
      message.textContent = 'Please fill in all fields.';
      message.style.color = 'red';
      return;
    }

    const bookData = getBookData();
    if (bookData.find(book => book.isbn === isbn)) {
      message.textContent = 'Book already exists.';
      message.style.color = 'red';
      return;
    }

    bookData.push({ title, author, isbn, pubDate, genre });
    saveBookData(bookData);

    message.textContent = `Book "${title}" added successfully!`;
    message.style.color = 'green';

    bookForm.reset();
    renderBookList();
  });
});
