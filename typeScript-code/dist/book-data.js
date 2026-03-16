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
//# sourceMappingURL=book-data.js.map