# Kannada-English Translator

This repository contains a full stack Kannada to English translation demo using a Node.js backend and a React frontend.

## Project structure

- `server/` - Express backend exposing `/api/translate`
- `client/` - React frontend built with Vite

## Setup

1. Install server dependencies:

   ```bash
   cd server
   npm install
   ```

2. Install client dependencies:

   ```bash
   cd ..\client
   npm install
   ```

## Running the app

Open two terminals.

### Start backend

```bash
cd server
npm start
```

### Start frontend

```bash
cd client
npm run dev
```

Then open the local Vite URL shown in the terminal, usually `http://localhost:3000`.

## Usage

- Enter Kannada text in the left textarea.
- Click `Translate`.
- The English output will appear in the right textarea.

## Notes

- This translation demo uses a simple dictionary-based approach for common Kannada words.
- It is intended as a starter project and can be extended with a real translation API.
