// Constructor for Book
function Book(title, author, image, genre) {
  this.title = title;
  this.author = author;
  this.image = image;
  this.genre = genre;
}

// Library array
let myLibrary = [
  new Book(
    "Art Of Seduction",
    "Robert Greene",
    "https://booktankbd.com/cdn/shop/files/44035736-d3eb-4e0f-866b-604880fef490.jpg?v=1741679526",
    "Non-Fiction"
  )
];

// Function to add a book
function addBookToLibrary(title, author, image, genre) {
  myLibrary.push(new Book(title, author, image, genre));
  displayBooks();
}

// Display books in the container
function displayBooks() {
  const container = document.getElementById("book-container"); // better to give your div an id
  container.innerHTML = ""; // clear previous books

  for (let item of myLibrary) {
    const div = document.createElement("div");
    div.classList.add("book-box")

    const bookName = document.createElement("h2");
    bookName.textContent = "Book Name: " + item.title;

    const authorName = document.createElement("h3");
    authorName.textContent = "Author Name: " + item.author;

    const genre = document.createElement("h3");
    genre.textContent = "Genre: " + item.genre;

    const bookImage = document.createElement("img");
    bookImage.src = item.image;
    bookImage.classList.add("image");

    // Append elements
    div.append(bookName, authorName, genre, bookImage);
    container.appendChild(div);
  }
}

// Event listener for the button
document.querySelector("button").addEventListener("click", function (e) {
  e.preventDefault();

  const title = document.getElementById("b-name").value;
  const author = document.getElementById("a-name").value;
  const genre = document.getElementById("g-name").value;
  const image = document.getElementById("i-link").value;

  // Clear input fields
  document.getElementById("b-name").value = "";
  document.getElementById("a-name").value = "";
  document.getElementById("g-name").value = "";
  document.getElementById("i-link").value = "";

  document.getElementById("b-name").focus();

  addBookToLibrary(title, author, image, genre);
});

// Initial display
displayBooks();