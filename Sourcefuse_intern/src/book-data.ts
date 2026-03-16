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
export function getRandomGenre(): string {
  const genres = ['Fiction', 'Science', 'Romance', 'History', 'Fantasy', 'Mystery', 'Biography', 'Thriller', 'Poetry'];
  const randomIndex = Math.floor(Math.random() * genres.length);
  return genres[randomIndex];
}

export function getRandomDate(): string {
  const start = new Date(1950, 0, 1); // Jan 1, 1950
  const end = new Date(2024, 11, 31); // Dec 31, 2024
  const randomDate = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return randomDate.toISOString().split('T')[0]; // Formats as "YYYY-MM-DD"
}

export async function fetchRandomBook(): Promise<Book | null> {
  try {
    //Use OpenLibrary search API to get 50 random books
    const response = await fetch('https://openlibrary.org/search.json?q=the&limit=50');
    const data = await response.json();

    const books = data.docs.filter((doc: any) =>
      doc.title && doc.author_name && doc.key
    );

    if (!books.length) return null;

    // pick a random book from the list
    const randomBook = books[Math.floor(Math.random() * books.length)];

    //Fetch full details of the book using the work key
    const workKey = randomBook.key; // e.g., "/works/OL82563W"
    const workResponse = await fetch(`https://openlibrary.org${workKey}.json`);// gives more detailed info of the book
    const workData = await workResponse.json();

    //Fetch the author details (if available)
    let authorName = 'Unknown Author';
    if (workData.authors && workData.authors[0]?.author?.key) {
      const authorRes = await fetch(`https://openlibrary.org${workData.authors[0].author.key}.json`);
      const authorData = await authorRes.json();
      authorName = authorData.name || authorName;
    }

    // try to extract genre or assign a random one
    const genre =
      workData.subjects?.[0] ||
      getRandomGenre(); // fallback if no subject

    const fakeISBN = Math.floor(Math.random() * 1000000000000).toString();

    const book: Book = {
      title: workData.title || 'Untitled',
      author: authorName,
      isbn: fakeISBN,
      pubDate: getRandomDate(),
      genre: genre
    };

    return book;
  } catch (error) {
    console.error('Error fetching random book:', error);
    return null;
  }
}



export async function fetchBooksFromAPI(): Promise<Book[]> {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    if (!response.ok) throw new Error('Failed to fetch posts');
    const posts = await response.json();
    return posts.map((post: any) => ({
      title: post.title,
      author: 'API Author',
      isbn: Math.floor(Math.random() * 1000000000000).toString(),
      pubDate: getRandomDate(),
      genre: getRandomGenre()
    }));
  } catch (error) {
    const message = document.querySelector('#message') as HTMLElement;
    message.textContent = `API Error: ${(error as Error).message}`;
    message.style.color = 'red';
    return [];
  }
}