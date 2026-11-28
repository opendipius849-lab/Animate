# Animate AI — AI workspace

A React + Vite front end and Express backend with AI chat, Writer, Coding and Study modes, image generation, account registration/login, and SQLite-backed chat history.

## Requirements
- Node.js 20+ and npm
- OpenAI API key with API billing/access enabled for the selected models

## Local setup
1. Extract this folder.
2. In a terminal, open this folder and run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your OpenAI API key to `OPENAI_API_KEY`.
5. Replace `JWT_SECRET` with a long random secret (32+ random characters).
6. Run `npm run dev` and open the Vite URL shown (usually `http://localhost:5173`). The Express API runs at port 3001.
7. Create an account through the signup form, then try AI chat. You must configure an API key for live AI responses.

## Production
Run `npm run build`, then `npm start`. Express serves the built `dist` website and API. Configure `PORT` for your hosting service. Ensure the hosting provider has persistent disk storage for `DB_PATH` and backups for the SQLite database. Do not commit `.env`, database files, or expose the API key in client code.

## Included API routes
- `POST /api/auth/register` — create account
- `POST /api/auth/login` — login
- `GET /api/auth/me` — validate token and get profile
- `GET /api/chats` — retrieve account chat history
- `PUT /api/chats/:id` — save/update a chat
- `DELETE /api/chats/:id` — delete a chat
- `POST /api/chat` — AI text response
- `POST /api/image` — AI image generation
- `GET /api/health` — service status

Passwords are bcrypt-hashed, and protected endpoints use signed bearer tokens. Before a public launch, add rate limiting, email verification, password reset, stronger abuse monitoring, HTTPS, privacy policy/terms, and backups. Review image generation API access/cost and model availability for your account.

## Configuration
See `.env.example`. `OPENAI_MODEL` lets you set the model name supported by your API account. `DB_PATH` chooses the SQLite file location.
