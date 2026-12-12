# DevAnswers Backend

DevAnswers Backend is a small MongoDB and Mongoose project that models the data behind a developer question-and-answer platform. It is intended for practicing schema design and common database operations; it does not currently expose an HTTP API or implement authentication.

## What it contains

The project defines three Mongoose models:

- **User** — name, unique email, password value, and account creation date.
- **Question** — title, description, tags, votes, vote count, views, author, and creation date.
- **Answer** — associated question and author, answer text, votes, vote count, and creation date.

Sample users, questions, and answers live in `data/`. The project also includes a script with 20 example queries covering lookups, filtering, aggregation, updates, and deletes.

## Requirements

- Node.js (ES modules are used)
- A MongoDB database you can connect to

## Setup

Install the dependencies:

```sh
npm install
```

Create a `.env` file in the project root and set your MongoDB connection string:

```dotenv
MONGODB_URI=mongodb://127.0.0.1:27017/devanswers
```

Use your own MongoDB URI if your database is hosted elsewhere.

## Run

Seed the database with the included sample data:

```sh
npm run populate
```

Run the example database queries:

```sh
npm run queries
```

The query script runs its examples in sequence. Some examples insert, update, or delete records, so running it changes the database. The sample user created by the script has a fixed email address; rerunning the script without reseeding may fail on the unique email constraint.

> **Warning:** Seeding is destructive. `npm run populate` deletes all existing documents in the `users`, `questions`, and `answers` collections before inserting the sample data. Do not point it at a database containing data you need to keep.

## Project layout

```text
data/                  Sample users, questions, and answers
models/                Mongoose schemas and models
scripts/populate_db.js Clears and seeds the database
queries.js             Example read and write operations
```

## Formatting

Check formatting with:

```sh
npm run format:check
```

Apply formatting with:

```sh
npm run format
```
