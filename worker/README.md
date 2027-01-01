# AI backend for the chat

Free on the Cloudflare Workers Free plan (10,000 Workers AI neurons a day). No API key goes into this repo.

1. Sign up at dash.cloudflare.com.
2. Open **Workers & Pages**, create a Worker from the "Hello World" template, name it `portfolio-ai`, and deploy.
3. Choose **Edit code**, replace everything with the contents of `index.js`, and deploy.
4. In the Worker's **Bindings** (under Settings on some screens), add a **Workers AI** binding with the variable name `AI`, and deploy.
5. Copy the `https://portfolio-ai.<your-name>.workers.dev` address and put it in `AI_URL` in `src/ai.js`.

When the daily limit is used up, the chat goes back to its built-in answers until the limit resets (00:00 UTC).
