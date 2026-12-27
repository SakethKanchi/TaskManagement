<img src="docs/banner.webp" alt="Task Management banner">

# Task Management

A personal task board built with Next.js, Clerk, and MongoDB. Create tasks, assign due dates, and mark work as important or complete.

## Features

- Create, complete, and delete tasks.
- Switch between all, completed, incomplete, and important tasks.
- Sign in to see your own task list.

## How it works

The app calls its own `/api/tasks` routes. Clerk supplies the signed-in user ID, and Prisma uses that ID to scope MongoDB queries and changes to the task owner.

## Run it

```sh
npm ci
cp .env.example .env
```

Set `DATABASE_URL` for a MongoDB replica set and set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` from your Clerk project. Keep `.env` out of Git.

```sh
npm run dev
```

Open `http://localhost:3000`. For a production build, run `npm run build`.

## Project structure

- `app/api/tasks/`: task read and write routes.
- `app/components/` and `app/context/`: board, forms, and client state.
- `prisma/schema.prisma`: task fields and MongoDB connection.

## Limits

Task lists are private to one account. There are no shared boards or reminders. Local sign-in and task storage require configured Clerk and MongoDB services.
