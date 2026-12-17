# Overcooked — TypeScript migration starter

Run the JavaScript app with:

```sh
npm ci
npm run dev
```

Open the URL Vite prints. The home and detail pages fetch recipes from
[DummyJSON](https://dummyjson.com/docs/recipes), so they need internet access.
Search by recipe name, then open a result to see its instructions.

Sign-in is simulated in the browser. The form does not authenticate against a
server. The protected recipe creation page is a UI example without saving.

`npm run build` checks that Vite can bundle this starting state.
