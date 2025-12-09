// IMPORT firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.9.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  updateDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.9.0/firebase-firestore.js";

// -------------------------------------------------
// PASTE YOUR FIREBASE CONFIG HERE
// -------------------------------------------------

const firebaseConfig = {
  apiKey: "AIzaSyC8pUeUrhxyFyUuizB3fGE9yEmun8kdUCk",
  authDomain: "book-app-e9eff.firebaseapp.com",
  projectId: "book-app-e9eff",
  storageBucket: "book-app-e9eff.firebasestorage.app",
  messagingSenderId: "1008286449458",
  appId: "1:1008286449458:web:4be2e7066fa83a5f55a12b"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// -------------------------------------------------
// REALTIME FETCH BOOKS
// -------------------------------------------------

const bookList = document.getElementById("bookList");

onSnapshot(collection(db, "books"), (snapshot) => {
  bookList.innerHTML = "";

  snapshot.forEach((docObj) => {
    let book = docObj.data();
    book.id = docObj.id;
    renderBook(book);
  });
});

// -------------------------------------------------
// RENDER BOOK CARD
// -------------------------------------------------

function renderBook(book) {
  let card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <img src="${book.coverImageURL}">
    <h3>${book.title}</h3>
    <p>Author: ${book.author}</p>
    <p>Price: ₹${book.price}</p>

    <button onclick="updateAuthor('${book.id}')">Update Author</button>
    <button onclick="deleteBook('${book.id}')">Delete</button>
    <button onclick="alert('Title: ${book.title}\nAuthor: ${book.author}\nPrice: ${book.price}')">View</button>
  `;

  bookList.appendChild(card);
}

// -------------------------------------------------
// ADD BOOK
// -------------------------------------------------

document.getElementById("bookForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  let book = {
    title: title.value,
    author: author.value,
    price: +price.value,
    coverImageURL: image.value
  };

  await addDoc(collection(db, "books"), book);

  e.target.reset();
});

// -------------------------------------------------
// DELETE BOOK
// -------------------------------------------------

window.deleteBook = async function(id) {
  await deleteDoc(doc(db, "books", id));
};

// -------------------------------------------------
// UPDATE AUTHOR
// -------------------------------------------------

window.updateAuthor = async function(id) {
  let newAuthor = prompt("Enter new author:");

  if (newAuthor) {
    await updateDoc(doc(db, "books", id), { author: newAuthor });
  }
};
