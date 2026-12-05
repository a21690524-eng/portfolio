# Full-Stack Portfolio Website

HTML/CSS/JavaScript frontend, Node.js + Express backend, MongoDB database.
Project cards and contact-form messages are both stored in MongoDB.

## Structure
```
server.js          Express app, serves /public and /api
routes/api.js      GET/POST/DELETE /api/projects, POST /api/contact
models/            Mongoose schemas (Project, Message)
public/            index.html, style.css, script.js
seed.js            Loads sample projects into the database
```

## Run locally
1. Install Node 18+ and create a free MongoDB Atlas cluster (https://www.mongodb.com/atlas).
   In Atlas: Database Access → add a user; Network Access → allow your IP (use 0.0.0.0/0 for deployment).
2. `npm install`
3. `cp .env.example .env` and paste your connection string into `MONGODB_URI`.
4. `npm run seed` to add sample projects, then `npm run dev`.
5. Open http://localhost:3000

## API
| Method | Route | Notes |
|---|---|---|
| GET | /api/projects | Public |
| POST | /api/projects | Needs header `x-admin-key: <ADMIN_KEY>` |
| DELETE | /api/projects/:id | Needs `x-admin-key` |
| POST | /api/contact | JSON: name, email, message |

Add a project:
```
curl -X POST http://localhost:3000/api/projects \
  -H "Content-Type: application/json" -H "x-admin-key: change-me" \
  -d '{"title":"My App","description":"What it does","tech":["Node.js"],"liveUrl":"https://example.com"}'
```

## Deploy on Render (free tier, supports Express)
1. Push this folder to a GitHub repo (`.env` is git-ignored).
2. On https://render.com: New → Web Service → connect the repo.
3. Build command: `npm install`  ·  Start command: `npm start`
4. Add environment variables `MONGODB_URI` and `ADMIN_KEY`.
5. Deploy, then run `npm run seed` locally once (it writes to the same Atlas database).

Heroku also works (add a `Procfile`: `web: node server.js`), but it no longer has a free tier.
Netlify and Vercel host static sites or serverless functions, so this Express app needs small changes to run there; Render is the simplest option.

## Customise
Replace "Your Name", the About text, the social links in `public/index.html`, and your projects in `seed.js`.
