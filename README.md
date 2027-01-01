# Lucas Merida · Full-stack developer

[View the live portfolio](https://juanitosuperstar.github.io/portfolio/) · [Development plan](docs/PLAN.md)

My portfolio introduces my work on Loyalty Network at Jalasoft and four university projects. The animated landscape depicts Cochabamba, Bolivia, with the Cristo de la Concordia and a cable car crossing the valley.

## Explore the site

- **ES / EN** switches between Spanish and English without resetting the scene.
- **Night / Day** changes the skyline and color palette. Birds fly during the day.
- **Pause / Play** controls the cable car, clouds and birds together. The scene starts paused when the browser requests reduced motion.

## Run locally

The site uses HTML, CSS and vanilla JavaScript. To preview it with Python 3, run these commands from a terminal.

~~~sh
git clone https://github.com/JuanitoSuperStar/portfolio.git
cd portfolio
python3 -m http.server 8081 --bind 127.0.0.1
~~~

Open [localhost on port 8081](http://127.0.0.1:8081/). Press Ctrl+C to stop the server. There are no packages to install or build steps to run.

## Repository layout

~~~text
portfolio/
├── index.html          English content, navigation and contact links
├── css/
│   ├── styles.css      Layout, themes and controls
│   └── landscape.css   Scene positioning and animation
├── js/
│   └── portfolio.js    Spanish translations and interactive controls
├── assets/
│   ├── icons/          Six pixel-art control icons
│   └── scene/          Day and night backgrounds, clouds and birds
├── docs/
│   └── PLAN.md         Roadmap, release checks and recovery
└── README.md
~~~

## Update the content

Edit the English copy in index.html. For translated text, use the element's ID as the matching key in the Spanish dictionary in js/portfolio.js. The script reads the original English text on load. Keep translated elements text-only so switching languages preserves the layout.

Contact links live in the footer of index.html. To update the artwork, keep the backgrounds at 480 × 182 pixels and align the cable with the start and end positions of the ride animation in css/landscape.css.

## Publish changes

GitHub Pages serves the repository root on main. Keep paths relative so they resolve under /portfolio/. Before merging, check both languages, the day and night scenes, keyboard navigation and the contact links on mobile and desktop. With Node.js installed, run the optional syntax check.

~~~sh
node --check js/portfolio.js
~~~

After merging, check the [Pages deployment](https://github.com/JuanitoSuperStar/portfolio/actions) and open the [published site](https://juanitosuperstar.github.io/portfolio/) in a fresh browser window.
