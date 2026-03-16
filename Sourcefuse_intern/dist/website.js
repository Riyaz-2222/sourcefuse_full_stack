var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { getBookData, saveBookData, fetchRandomBook, fetchBooksFromAPI } from './book-data.js';
import { deleteBook, editBook } from './buttons.js';
const bookList = document.querySelector('#bookList');
const message = document.querySelector('#message');
const bookForm = document.querySelector('#bookForm');
const genreFilterInput = document.querySelector('.genreFilterInput');
const filterButton = document.querySelector('.js-filter-button');
const showAllButton = document.querySelector('.js-show-all-books');
const addInternetBookBtn = document.querySelector('#addInternetBookBtn');
const fetchApiBooksBtn = document.querySelector('#fetchApiBooksBtn');
function renderBookList(filteredBooks) {
    const books = filteredBooks || getBookData();
    bookList.innerHTML = '<h2>Book List</h2>';
    if (!books.length) {
        bookList.innerHTML += '<p>No books found.</p>';
        return;
    }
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
    addInternetBookBtn.addEventListener('click', () => __awaiter(void 0, void 0, void 0, function* () {
        const book = yield fetchRandomBook();
        if (!book) {
            message.textContent = 'Failed to fetch book.';
            message.style.color = 'red';
            return;
        }
        const bookData = getBookData();
        if (bookData.find(b => b.isbn === book.isbn)) {
            message.textContent = 'This book already exists.';
            message.style.color = 'orange';
            return;
        }
        bookData.push(book);
        saveBookData(bookData);
        renderBookList();
        message.textContent = `Book "${book.title}" added from internet!`;
        message.style.color = 'green';
    }));
    bookList.addEventListener('click', (event) => {
        const target = event.target;
        const isbn = target.dataset.bookIsbn;
        if (!isbn)
            return;
        if (target.classList.contains('deleteBtn')) {
            deleteBook(isbn, renderBookList, message);
        }
        else if (target.classList.contains('editBtn')) {
            editBook(isbn, renderBookList, message);
        }
    });
    bookForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.querySelector('#title').value.trim();
        const author = document.querySelector('#author').value.trim();
        const isbn = document.querySelector('#isbn').value.trim();
        const pubDate = document.querySelector('#pubDate').value;
        const genre = document.querySelector('#genre').value.trim();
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
    fetchApiBooksBtn.addEventListener('click', () => __awaiter(void 0, void 0, void 0, function* () {
        const apiBooks = yield fetchBooksFromAPI();
        const bookData = getBookData();
        apiBooks.forEach(book => {
            bookData.push(book);
        });
        saveBookData(bookData);
        renderBookList();
        message.textContent = `Fetched ${apiBooks.length} books from API`;
        message.style.color = 'green';
    }));
    filterButton.addEventListener('click', () => {
        const filterGenre = genreFilterInput.value.trim().toLowerCase();
        const books = getBookData();
        const filtered = books.filter(book => book.genre.toLowerCase().includes(filterGenre));
        renderBookList(filtered);
    });
    showAllButton.addEventListener('click', () => {
        genreFilterInput.value = '';
        renderBookList();
    });
});
//# sourceMappingURL=website.js.map