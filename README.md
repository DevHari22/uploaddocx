# UploadAI student reader

Class 8 textbook reader. The real book page is in the middle and an AI tutor sits beside it: Concept, Visual guide, Assessment, then the book's own chapter exercise, all on one screen.

## Run

    npm install
    copy .env.example .env.local     # put your OpenAI key in .env.local
    npm run dev                      # http://localhost:3000

Without a key everything works except the chat. Restart the server after changing `.env.local`.

Answers and chats are saved in `data/app.db` (SQLite, created on first run). For a hosted libSQL/Turso database, fill in the two database lines.

## AI tutor

- `src/lib/tutor.ts` holds the teaching rules, `src/lib/openai.ts` talks to OpenAI, `src/app/api/chat/route.ts` joins them. The key stays on the server.
- Each question is sent with the chapter text and the step the student is on. The student's name is not sent.
- Questions and answers pass OpenAI's moderation. Flagged messages have `flagged = 1` in the `chat` table.
- Daily limits are in `.env.local`. Also set a monthly budget in your OpenAI account.

## Live tutor

The chat floats over the reader. The student clicks a paragraph (or drags over lines) and asks for an explanation in Tanglish (Tamil in English letters, the default) or English, types a doubt, or taps the microphone and talks.

- A talk goes: microphone, Sarvam speech-to-text (`/api/voice/hear`), OpenAI (`/api/chat`), Sarvam text-to-speech, sentence by sentence. Then it listens again until the student taps End or stays silent.
- Put `SARVAM_API_KEY` in `.env.local`. Without it, or while the Sarvam account has no credit, OpenAI listens and speaks instead (`src/lib/openaiVoice.ts`). Sarvam is tried again every 3 minutes. OpenAI switches its speaking service off on 6 January 2027; after that the device's own voice is the reserve.
- `VOICE_MINUTES_STUDENT` and `VOICE_MINUTES_TOTAL` limit the voice minutes of a day.
- The app does not save sound. The written questions and answers are saved.
- Browsers allow the microphone only on HTTPS or localhost.
- `lines.json` beside the book pages holds the printed text that can be selected.

## Voice

Listen plays recordings in `public/voice`, so listening costs nothing per student. `src/content/voice.json` lists the recordings the app may use; a text without one is read by the device's own voice.

- English: recorded with Kokoro (open model, Apache 2.0). The steps are at the top of `scripts/make-voice-en.py`.
- Tamil: not recorded yet. Put the OpenAI key in `.env.local` and run `npm run voice:tamil` once, then build again. OpenAI switches this voice service off on 6 January 2027; the saved files keep working.
- When a text changes, its recording no longer matches and is not used. Record again and run `npx tsx scripts/voice-lines.ts`.

The app shows "AI voice" while a recording plays. OpenAI requires students to be told.

## Add a chapter

1. Render its pages and text: `python scripts/render-pages.py <book.pdf> public/books/<class>/<subject>/<chapter> <first> <last> <pdf-page-of-book-page-1> src/content/<chapter>/pages.json public/books/<class>/<subject>/<chapter>/lines.json`. `npm run check:content` then fails if any printed line on a lesson page has no explanation
2. Copy `src/content/forces/` and write the lessons, the four picture-story scenes of each lesson (`scenes.ts`, drawn as in `src/components/scenes-forces.tsx`: clean labelled diagrams, no cartoons), its activity (`src/components/activities/forces.tsx`) and the exercise. A `box` is left, top, width, height in % of the full PDF page. `spots.json` says where each exercise question is printed.
   A chapter that is not ready yet shows its first page from `public/books/class-<class>/<subject>/chapters/<number>.webp`.
3. List the unit in three places: `src/content/units.ts` (its lessons), `src/units/` (its drawings and activities, like `src/units/matter.ts`) and `src/lib/catalog.ts` (`unit: "..."`). Keep the `import()` calls: each unit is then downloaded only when a student opens it. Ids of units, lessons and questions must be different in the whole app.
4. Run `npm run outline`, then `npm run check:content`. Run the outline again whenever a lesson title, its first part or its questions change: the dashboard reads this short list instead of all lessons.

## Check

`npm run typecheck`, `npm run check:content`, and against a server with a test `DATABASE_URL`: `scripts/test-api.ts` (answers) and `scripts/test-chat.ts` (tutor, without using OpenAI).

The product name is in `src/lib/brand.ts`.
