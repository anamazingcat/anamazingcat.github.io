# Mirrahim's Portfolio: Snowdin Edition
 
My personal website for **SITE 1101 (Principles of Information Systems)** at ADA University.
I didn't want to make one more page with a photo and a list of skills, so the site has two versions of itself:
a normal portfolio, and a small snowy town you can walk around and talk to.
 
- Live site: https://anamazingcat.github.io/
- Repository: https://github.com/anamazingcat/anamazingcat.github.io
 
## What you can do here
 
The start screen asks you to pick one:
 
**Classic portfolio**: Home, About and Projects pages with a navbar and footer. The Home page types out a short intro,
and each project image opens the YouTube video of that project.
 
**Playable**: walk around a Snowdin-style town with a character. Stand at a door and press Z to open a menu:
 
| Building | What you get |
| --- | --- |
| Snowtel | Education and achievements |
| Grillby's | My three projects, each with a link to its video |
| Shop | Languages and tools |
| Christmas tree | About me and my GitHub link |
 
Controls: **arrows / WASD** move, **Z or Enter** talk and confirm, **X** go back, **M** mute.
There is an on-screen pad on phones. When a text ends with "Z: OPEN LINK", Z opens that link in a new tab.
 
Sound is part of it: menu music, town music, a select sound when you move through choices, typing beeps while text appears,
and a short sound when you jump between the game and the classic site. If your browser blocks sound, press any key once.
 
## Projects shown on the site
 
1. **Logic Gates**: AND, OR, XOR and NAND gates built from transistors (team 67).
2. **Hour of Code**: we ran Hour of Ai (the new name of Hour of Code) with a community that needed our support.
3. **Robotics**: a line follower robot that solves both a simple rectangular track and a complex one.
 
## Files
 
```
index.html        start screen
play.html         game page
home.html         classic site: home
about.html        classic site: about
projects.html     classic site: projects
css/style.css     styles
js/content.js     all text and links (edit this to change anything I say)
js/classic.js     builds the navbar, footer and pages of the classic site
js/game.js        the game: map, player, collision, dialogue boxes, menus
js/audio.js       music, select sound, typing sound, switch sound
assets/           photo, screenshots, sprite, sounds
```
 
The game and the classic pages both read `js/content.js`, so the text exists in one place only.
There are no frameworks and no build step, just HTML, CSS and JavaScript, so GitHub Pages can host it as is.
 
## Run it on your computer
 
```bash
git clone https://github.com/anamazingcat/portfolio.git
cd portfolio
python3 -m http.server 8000
```
 
Open http://localhost:8000. Use a server like this (or VS Code Live Server) instead of double clicking the files,
because browsers block some features on `file://` pages.
 
## How it was made
 
- The town, buildings, trees and snow are drawn with code on an HTML5 canvas, not loaded from images.
- I built it step by step with an AI assistant (Claude), testing each change in the browser and committing as I went.
  The full chat is submitted with the project. The text of the portfolio is mine.
 
## Credits and honest notes
 
- The look and feel is inspired by **Undertale** by Toby Fox. This is a non-commercial school project and is not affiliated with it.
- The player sprite (`assets/subaru-sprite.png`) is AI-generated fan art of Natsuki Subaru from **Re:Zero** (by Tappei Nagatsuki).
- The music and sounds belong to their owners: Undertale's "Menu (Full)", "Snowdin Town", the select sound and a
  Flowey-style dialogue beep, plus a Re:Zero "Return by Death" sound. They are here only for this course project
  and I will remove them if the owners ask.
- Screenshots and videos come from our team projects in this course.
 
