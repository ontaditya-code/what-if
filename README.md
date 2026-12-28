# What if?

Change one thing and see what could happen next. What if? turns a question such as "What if college tuition rose by 20%?" into a map of causes and effects that you can explore.

**[Try it online](https://ontaditya-code.github.io/what-if/)**. The online version uses the built-in scenarios and templates, not AI.

![A map of what could follow from a tuition increase](docs/scenario.png)

- **Built-in scenarios** about transport, water, energy, education and more.
- **Sliders** change the assumptions. An effect that gets stronger or weaker passes that on to everything it causes.
- **Click any effect** to see why it could happen, its benefits, its trade-offs and the assumption behind it.
- **Type your own question.** With an API key, Claude writes the map. Without one, you get a general template.

It is a thinking tool, not a forecast.

## Run it

Needs Node.js 20.6 or newer.

```bash
npm install
npm start          # http://localhost:3000
```

For AI answers, copy `.env.example` to `.env`, add an Anthropic API key and run `npm run start:ai`. On Vercel, add `ANTHROPIC_API_KEY` as an environment variable.

## How it works

| File | Job |
|---|---|
| `public/scenarios.js` | The scenarios and templates |
| `public/simulation.js` | Effect strengths, layout and checking of AI answers |
| `public/script.js` | The page |
| `lib/simulate.js` | The request to Claude, with a fixed answer format and a limit of 10 an hour per visitor |
| `server.js`, `api/` | Local server and Vercel function |

**Effect strength.** Each effect starts at 1. Its sliders move it up or down, and the result is multiplied by the strength of whatever caused it. That is how one slider can ripple through the graph.

**AI answers are not trusted.** They must match a schema, then loops, duplicates and disconnected effects are removed, and all text is escaped before it is shown.

## What I fixed from version 1

- The page always called `localhost`, so AI mode could not work online.
- The local server shared its whole folder, including the file that held the API key.
- The sliders only flashed the boxes. Now they change the result.
- Some boxes said an effect goes up while their details said it goes down.
- The glowing dark theme hid the map. The page now looks like a map drawn on paper, and one color marks effects that get stronger.

## Limits

- The numbers behind the sliders are a simple model I chose, not measured data.
- The hourly limit is kept in memory, so it resets when the server restarts.

## Tests

`npm test`

## Credits

Made by Aditya Kumar. Version 2, its tests and this README were written with help from an AI assistant (Claude Code).
