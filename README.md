# Divine Transformation Centre

The modern site uses React and Vite. The original HTML pages supply the existing page content and should remain in the project.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to create the production site in `dist`.

The contact form posts to the existing PHP endpoint. Sending messages requires a PHP-enabled web server with mail configured; Vite's development server does not execute PHP.