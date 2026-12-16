https://github.com/suber66/backend-assignment1-Akhynbay

# Akhynbay Dias SE-2533 1 Books

## How to install and run

Need: Node.js version 22 or newer, with npm.<br>
From project directory run: npm install<br>
Then run: npm start

| Method | Endpoint | curl example |
|--------|----------|--------------|
| GET    | /        | curl -i http://localhost:3000/ |
| GET    |/api/books| curl -i http://localhost:3000/api/books |
| GET    |/api/books/:id| curl -i http://localhost:3000/api/books/42dee999-3391-479d-af43-c5386e0d9a61 |
| POST   |/api/books| curl -i -X POST http://localhost:3000/api/books -H "Content-Type: application/json" -d '{"tittle": "Before the Coffee Gets Cold", "author": "Toshikazu Kawaguchi", "year": 2015}'|
| PUT    |/api/books/:id| curl -i -X PUT http://localhost:3000/api/books/92702543-eab5-4116-8363-f8d72dc628d9 -H "Content-Type: application/json" -d '{"tittle": "Before the Coffee Gets Cold", "author": "Toshikazu Kawaguchi", "year": 2015, "isRead": true}'|
| PATCH  |/api/books/:id| curl -i -X PATCH http://localhost:3000/api/books/2fb0354a-e31f-488b-82a2-1941484c69b5 -H "Content-Type: application/json" -d '{"year": 1990, "isRead": true}'|
| DELETE |/api/books/:id| curl -i -X DELETE http://localhost:3000/api/books/ea741ee9-137e-4672-a30e-7109187571a8 |
