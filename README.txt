HOW TO OPEN
Open this folder in VS Code and use "Live Server", or run:  php -S localhost:8000
(YouTube videos often fail if you only double-click the HTML file.)

ADD VIDEOS
In js/data.js, find the lesson and put the YouTube link as the 4th value:
  lesson("Models", "text...", "code...", "https://youtu.be/YOUR_VIDEO")

FILES
index, courses, course, blog (notes), dashboard, login, register  (.html)
css/style.css = colors and shared parts, css/pages.css, css/auth.css
js/data.js = courses, videos, notes

FOR THE PHP BACKEND (next step)
- HEADER and FOOTER comments mark what moves into includes/header.php and footer.php
- Login and register forms already have method="post" and name="" fields.
  Remove event.preventDefault() in js/auth.js when the PHP is ready.
- js/data.js becomes the courses and lessons tables.
- Dashboard progress (browser storage) becomes a progress table.
