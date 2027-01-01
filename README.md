# Lucas · Full-stack developer portfolio

A bilingual portfolio template built around an animated pixel-art view of Cochabamba, Bolivia. English is the default language. The navigation switches between English and Spanish, while the landscape supports day and night scenes and a pause control.

## Run locally

Open index.html in a browser, or run the following from the repository root.

~~~sh
python3 -m http.server 8081 --bind 127.0.0.1
~~~

Visit http://127.0.0.1:8081. The site uses plain HTML, CSS and JavaScript with local assets. There is no build step.

## Customize

- index.html contains the English introduction, About section and scene elements.
- portfolio.js contains Spanish copy and the language, theme and motion controls.
- styles.css controls typography, colors and responsive page layout.
- landscape.css controls the cable car, clouds and birds. The track uses the same proportions as the background.
- assets/ contains two 480 × 182 pixel backgrounds and the cloud and bird sprites.

When replacing the artwork, keep the canvas dimensions and cable alignment or adjust the track and ride keyframes together. The initial presentation copy is editable template text.

## Check before publishing

- Open the page on desktop and mobile. Verify the cable car follows the cable.
- Switch languages and themes in both directions.
- Pause and resume the scene. Check that reduced motion starts paused.
- Verify the introduction and About copy in both languages.

## Next steps

Add real project case studies and contact details once the content is ready. The current template is a static landing page.
