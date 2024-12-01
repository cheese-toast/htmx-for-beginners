import express from 'express';
import createHomepageTemplate from './views/index.js';
import createListTemplate from './views/list.js';
import createBookTemplate from './views/book.js';
import createEditFormTemplate from './views/edit.js';

import BOOKS_DATA from './data/data.js';

// create app
const app = express();
app.use(express.urlencoded({extended: false}));

// static assets
app.use(express.static('public'));

// routes
app.get('/', (req, res) => {
  res.send(createHomepageTemplate());
});

app.post('/books/search', (req, res) => {
  const { search } = req.body;
  const filteredBooks = BOOKS_DATA.filter(book => book.title.toLowerCase().includes(search.toLowerCase()));

  console.log('filteredBooks', filteredBooks);
  res.send(createListTemplate(filteredBooks));
});

app.get('/books/:id', (req, res) => {
  const { id } = req.params;
  const book = BOOKS_DATA.find(book => book.id === id);

  if (!book) {
    res.status(404).send('Book not found');
  }

  res.send(createBookTemplate(book));
});

app.get('/books', (req, res) => {
  res.send(createListTemplate(BOOKS_DATA));
});

app.post('/books', (req, res) => {
  const { title, author } = req.body;
  const id = Math.random().toString();

  BOOKS_DATA.push({ id, title, author });

  res.redirect(`/books/${id}`);
});

app.delete('/books/:id', (req, res) => {
  const id = req.params.id;
  const bookIndex = BOOKS_DATA.findIndex(book => book.id === id);

  if (bookIndex === -1) {
    res.status(404).send('Book not found');
  }

  BOOKS_DATA.splice(bookIndex, 1);

  res.send(); // essentially deletes the book from frontend, by replacing the book html with empty html
});

app.put('/books/:id', (req, res) => {
  const id = req.params.id;
  const { title, author } = req.body;

  const updatedBook = {
    id,
    title,
    author
  };
  
  const bookIndex = BOOKS_DATA.findIndex(book => book.id === id);
  BOOKS_DATA[bookIndex] = updatedBook;

  res.send(createBookTemplate(updatedBook));
});

app.get('/books/edit/:id', (req, res) => {
  const id = req.params.id;
  const book = BOOKS_DATA.find(book => book.id === id);

  res.send(createEditFormTemplate(book));
});

// listen to port
app.listen(3000, () => {
  console.log('App listening on port 3000');
});