# TereBra Shule and TereBra Wellness

## Adding courses, events and centres

- Courses: `courses` in `src/data/courses.js`. Until there is one, `/shule` shows the planned subjects.
- Hikes, yoga, workshops: `events` in `src/data/wellness.js`. The notes at the top of that file explain `status`.
  Start with `planned`. Move to `open`, with a price and places, once there is a leader, a venue or permit, an
  emergency plan and insurance. Events drop off the page the day after they happen.
- Wellness centres: `centres` in the same file, once each has agreed in writing.

## Bookings

A booking is a **request**. It goes through the ERP's enquiries endpoint like the other forms: staff get
an email and an alert, then confirm with the customer. Nothing is reserved and no payment is taken. The ERP
keeps a fixed list of fields, so the date and group size are sent inside the message.

## Opening the assistant

`api/shule-chat.js` answers questions using Claude. It is **closed** until all of this is done:

1. Set `ANTHROPIC_API_KEY` in Vercel (server-side, never `VITE_`), with a monthly spend limit on the key.
2. Update the privacy policy: questions go to Anthropic, an AI provider outside Kenya.
3. Add a Vercel Firewall rate limit on `/api/shule-chat`. The limit in the code is per server instance.
4. Set `VITE_SHULE_CHAT=on` and redeploy.
5. Ask it a health question, a price question and a Swahili question, and check the answers.

`npm run dev` does not run `api/`. Use `vercel dev`. `SHULE_CHAT_MODEL` changes the model.

## Since the v3 design (28 December 2026)

`/wellness` lists `activities` from `src/data/wellness.js`, without dates. The dated `events` and
`EventCalendar.jsx` are kept but not shown, until the dates are agreed.
