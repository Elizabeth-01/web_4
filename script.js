document.addEventListener("DOMContentLoaded", () => {
    const books = [
        { author: "Тарас Шевченко", title: "Кобзар", year: 1840, genre: "Поезія" },
        { author: "Ліна Костенко", title: "Маруся Чурай", year: 1979, genre: "Роман" },
        { author: "Іван Франко", title: "Захар Беркут", year: 1883, genre: "Повість" },
        { author: "Леся Українка", title: "Лісова пісня", year: 1911, genre: "Драма" }
    ];

    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const resetButton = document.getElementById("resetButton");
    const catalogBody = document.getElementById("catalogBody");
    const totalBooks = document.getElementById("totalBooks");
    const errorMessage = document.getElementById("errorMessage");

    function renderBooks(bookArray) {
        catalogBody.innerHTML = "";

        if (bookArray.length === 0) {
            catalogBody.innerHTML = `
                <tr>
                    <td colspan="4" class="no-results">
                        Книг не знайдено
                    </td>
                </tr>
            `;
            totalBooks.textContent = "Всього книг: 0";
            return;
        }

        bookArray.forEach(book => {
            catalogBody.innerHTML += `
                <tr>
                    <td>${book.author}</td>
                    <td>${book.title}</td>
                    <td>${book.year}</td>
                    <td>${book.genre}</td>
                </tr>
            `;
        });

        totalBooks.textContent = `Всього книг: ${bookArray.length}`;
    }

    function searchBooks() {
        const query = searchInput.value.trim().toLowerCase();

        if (query === "") {
            errorMessage.textContent = "Введіть назву книги або автора.";
            return;
        }

        errorMessage.textContent = "";

        const filteredBooks = books.filter(book =>
            book.author.toLowerCase().includes(query) ||
            book.title.toLowerCase().includes(query)
        );

        renderBooks(filteredBooks);
    }

    function resetSearch() {
        searchInput.value = "";
        errorMessage.textContent = "";
        renderBooks(books);
    }

    searchButton.addEventListener("click", searchBooks);
    resetButton.addEventListener("click", resetSearch);

    searchInput.addEventListener("input", () => {
        errorMessage.textContent = "";
        const query = searchInput.value.trim().toLowerCase();

        if (query === "") {
            renderBooks(books);
            return;
        }

        const filteredBooks = books.filter(book =>
            book.author.toLowerCase().includes(query) ||
            book.title.toLowerCase().includes(query)
        );

        renderBooks(filteredBooks);
    });

    renderBooks(books);
});