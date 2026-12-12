# Mirrahim Mirvalishli: Portfolio
 
Personal portfolio for **SITE 1101: Principles of Information Systems** (ADA University).
You can read it like a normal website, or walk around a small snowy town and talk to the buildings.
 
- **Live site:** https://anamazingcat.github.io/portfolio/
- **Repository:** https://github.com/anamazingcat/portfolio
 
## Two ways to see it
 
When you open the site you get a start screen with two options:
 
| Option | What it is |
| --- | --- |
| **Classic portfolio** | Home, About and Projects pages with a navigation bar and footer. Project images open the YouTube video of that project. |
| **Playable** | A Snowdin-style town. Walk up to a building and press Z to open a shop-style menu with information about me. |
 
In the town:
 
| Building | What is inside |
| --- | --- |
| Snowtel | Education and achievements |
| Grillby's | Projects (Logic Gates, Hour of Code, Robotics), with links to their videos |
| Shop | Skills and tools |
| Christmas tree | About me and my GitHub link |
 
**Controls:** arrow keys or WASD to move, Z or Enter to talk and confirm, X to go back, M to mute.
On phones there is an on-screen pad. When a text ends with "Z: OPEN LINK", Z opens the link in a new tab.
 
Sound: the start screen and the town have looping music, menu choices have a select sound, and switching between the
classic site and the game plays a short sound effect. If your browser blocks sound, press any key once.
 
## Project structure
 
```
.
├── index.html        start screen (pick Playable or Classic)
├── play.html         the game page
├── home.html         classic site: home
├── about.html        classic site: about
├── projects.html     classic site: projects
├── css/
│   └── style.css     styles for the start screen, game page and classic site
├── js/
│   ├── content.js    ALL text and links live here (name, about, education, skills, projects)
│   ├── classic.js    builds the navbar, footer and pages of the classic site from content.js
│   ├── game.js       the game: map, player, collision, dialogue boxes, menus
│   └── audio.js      music, select sound and the switch sound
└── assets/           profile photo, project screenshots, sprite, sounds
```
 
The game and the classic pages both read `js/content.js`, so I only edit my text in one place.
The pages are small HTML files that load a script, no frameworks and no build step.
 
## Run it locally
 
You only need a browser and Python (or the VS Code Live Server extension):
 
```bash
git clone https://github.com/anamazingcat/portfolio.git
cd portfolio
python3 -m http.server 8000
```
 
Then open http://localhost:8000. Opening `index.html` directly by double clicking can block some features, so use a local server.
 
## How it is built
 
- Plain HTML, CSS and JavaScript, hosted on GitHub Pages.
- The game uses an HTML5 canvas. The map, buildings, trees and snow are drawn in code, not loaded as images.
- Development was done with an AI assistant (Claude) in a step by step conversation. The full chat export is submitted with the project.
  I tested every change in the browser and wrote the text of the portfolio myself.
- Version control with git: small commits for each step (sprites, content, sounds, links, homepage).
 
## Credits and notes
 
- The idea and style are inspired by **Undertale** by Toby Fox. This is a fan-made, non-commercial school project, it is not affiliated with Undertale.
- The player sprite (`assets/subaru-sprite.png`) is AI-generated fan art of Natsuki Subaru, a character from **Re:Zero** (by Tappei Nagatsuki).
  The map, buildings and trees are my own code, not copied from the game.
- The music and sound effects (Undertale's "Menu (Full)" and "Snowdin Town", the Undertale select sound, and a Re:Zero "Return by Death" sound)
  belong to their original owners. They are included only for this course project and will be removed if the owners ask.
- Project videos and screenshots are from our team projects in this course (logic gates, Hour of Code, line follower robot).
- Honor code: the code, text and structure here were made by me with AI assistance as the course allows. Third-party material is listed above.
 