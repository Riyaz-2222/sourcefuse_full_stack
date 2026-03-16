var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
export function getBookData() {
    try {
        const bookdata = localStorage.getItem('bookData');
        if (!bookdata)
            return [];
        return JSON.parse(bookdata);
    }
    catch (error) {
        console.error('Error parsing book data:', error);
        return [];
    }
}
export function saveBookData(data) {
    try {
        localStorage.setItem('bookData', JSON.stringify(data));
    }
    catch (error) {
        console.error('Error saving book data:', error);
    }
}
export function getRandomGenre() {
    const genres = ['Fiction', 'Science', 'Romance', 'History', 'Fantasy', 'Mystery', 'Biography', 'Thriller', 'Poetry'];
    const randomIndex = Math.floor(Math.random() * genres.length);
    return genres[randomIndex];
}
export function getRandomDate() {
    const start = new Date(1950, 0, 1);
    const end = new Date(2024, 11, 31);
    const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return randomDate.toISOString().split('T')[0];
}
export function fetchRandomBook() {
    return __awaiter(this, void 0, void 0, function* () {
        var _a, _b, _c;
        try {
            const response = yield fetch('https://openlibrary.org/search.json?q=the&limit=50');
            const data = yield response.json();
            const books = data.docs.filter((doc) => doc.title && doc.author_name && doc.key);
            if (!books.length)
                return null;
            const randomBook = books[Math.floor(Math.random() * books.length)];
            const workKey = randomBook.key;
            const workResponse = yield fetch(`https://openlibrary.org${workKey}.json`);
            const workData = yield workResponse.json();
            let authorName = 'Unknown Author';
            if (workData.authors && ((_b = (_a = workData.authors[0]) === null || _a === void 0 ? void 0 : _a.author) === null || _b === void 0 ? void 0 : _b.key)) {
                const authorRes = yield fetch(`https://openlibrary.org${workData.authors[0].author.key}.json`);
                const authorData = yield authorRes.json();
                authorName = authorData.name || authorName;
            }
            const genre = ((_c = workData.subjects) === null || _c === void 0 ? void 0 : _c[0]) ||
                getRandomGenre();
            const fakeISBN = Math.floor(Math.random() * 1000000000000).toString();
            const book = {
                title: workData.title || 'Untitled',
                author: authorName,
                isbn: fakeISBN,
                pubDate: getRandomDate(),
                genre: genre
            };
            return book;
        }
        catch (error) {
            console.error('Error fetching random book:', error);
            return null;
        }
    });
}
export function fetchBooksFromAPI() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
            if (!response.ok)
                throw new Error('Failed to fetch posts');
            const posts = yield response.json();
            return posts.map((post) => ({
                title: post.title,
                author: 'API Author',
                isbn: Math.floor(Math.random() * 1000000000000).toString(),
                pubDate: getRandomDate(),
                genre: getRandomGenre()
            }));
        }
        catch (error) {
            const message = document.querySelector('#message');
            message.textContent = `API Error: ${error.message}`;
            message.style.color = 'red';
            return [];
        }
    });
}
//# sourceMappingURL=book-data.js.map