/* All course content is here. Later these become database tables: courses and lessons.
   youtube: paste a video link or ID between the quotes, e.g. "https://youtu.be/XXXXXXXXXXX" */
const lesson = (title, text, code, youtube = "https://www.youtube.com/embed/t10QcFx7d5k?si=wCatZuITs9X3fvqJ") => ({ title, text, code, youtube });

const COURSES = [
  { id: "django", icon: "dns", name: "Django", about: "Build web applications with Python.", lessons: [
    lesson("Setup and first project", "Django is a Python web framework. Create a virtual environment, install Django, then start a project.", "python -m venv venv\npip install django\ndjango-admin startproject mysite\npython manage.py runserver"),
    lesson("Models", "A model is a Python class that describes a database table. After changing models, create and apply migrations.", "class Course(models.Model):\n    title = models.CharField(max_length=200)\n\npython manage.py makemigrations\npython manage.py migrate"),
    lesson("Views and URLs", "A view receives a request and returns a response. The URL configuration decides which view runs.", "def home(request):\n    return render(request, 'home.html')\n\nurlpatterns = [path('', home)]"),
    lesson("Forms and authentication", "Django forms validate user input. The built-in auth system handles users, password hashing and sessions.", "from django.contrib.auth.decorators import login_required\n\n@login_required\ndef dashboard(request):\n    return render(request, 'dashboard.html')")
  ]},
  { id: "react", icon: "hub", name: "React and Next.js", about: "Build interactive user interfaces.", lessons: [
    lesson("Components", "A component is a function that returns markup. You build a page by combining small components.", "function Welcome() {\n  return <h1>Hello</h1>;\n}"),
    lesson("Props and state", "Props pass data into a component. State is data the component remembers and can change.", "const [count, setCount] = useState(0);"),
    lesson("Effects", "An effect synchronizes a component with something outside React, such as a network request.", "useEffect(() => {\n  document.title = `Count ${count}`;\n}, [count]);"),
    lesson("Next.js routing", "In the App Router, folders inside app/ become routes and page.js shows the page.", "app/page.js          ->  /\napp/courses/page.js  ->  /courses")
  ]},
  { id: "sql", icon: "database", name: "SQL Database", about: "Store and query data.", lessons: [
    lesson("Tables and keys", "A table has columns and rows. A primary key identifies each row.", "CREATE TABLE courses (\n  id INT PRIMARY KEY AUTO_INCREMENT,\n  title VARCHAR(200) NOT NULL\n);"),
    lesson("SELECT queries", "SELECT reads data. WHERE filters rows and ORDER BY sorts them.", "SELECT title FROM courses\nWHERE id > 1\nORDER BY title;"),
    lesson("Joins", "A join combines rows from related tables.", "SELECT c.title, l.title\nFROM courses c\nJOIN lessons l ON l.course_id = c.id;"),
    lesson("Insert, update, delete", "These commands change data. Always check the WHERE part before updating or deleting.", "INSERT INTO courses (title) VALUES ('SQL');\nUPDATE courses SET title = 'MySQL' WHERE id = 1;\nDELETE FROM courses WHERE id = 1;")
  ]},
  { id: "docker", icon: "deployed_code", name: "Docker", about: "Run apps in containers.", lessons: [
    lesson("Images and containers", "An image is a template. A container is a running copy of an image.", "docker pull nginx\ndocker run -d -p 8080:80 nginx\ndocker ps"),
    lesson("Dockerfile", "A Dockerfile lists the steps to build your own image.", "FROM php:8-apache\nCOPY . /var/www/html/"),
    lesson("Volumes", "A volume keeps data when a container is removed.", "docker volume create dbdata"),
    lesson("Docker Compose", "Compose starts several services from one file.", "services:\n  web:\n    build: .\n    ports:\n      - \"8080:80\"")
  ]},
  { id: "apis", icon: "api", name: "APIs", about: "Connect the front end and back end.", lessons: [
    lesson("What is an API", "An API lets programs talk to each other. Web APIs usually send JSON over HTTP.", "{ \"id\": 1, \"title\": \"Django\" }"),
    lesson("HTTP methods", "GET reads, POST creates, PUT and PATCH update, DELETE removes.", "GET    /courses\nPOST   /courses\nDELETE /courses/1"),
    lesson("Fetching data", "In the browser, fetch() requests data from an API.", "const response = await fetch('api/courses.php');\nconst courses = await response.json();"),
    lesson("A simple PHP API", "PHP can return JSON by setting a header and encoding an array.", "<?php\nheader('Content-Type: application/json');\necho json_encode([['id' => 1, 'title' => 'Django']]);")
  ]},
  { id: "deployment", icon: "cloud_upload", name: "Deployment", about: "Put your project online.", lessons: [
    lesson("Git and GitHub", "Git records versions of your code. GitHub stores a copy online.", "git init\ngit add .\ngit commit -m \"First version\""),
    lesson("Hosting", "Static sites need only file hosting. PHP sites need a server that runs PHP and usually a database.", "php -S localhost:8000"),
    lesson("Domains and HTTPS", "A domain is the address of your site. HTTPS encrypts traffic between the browser and server.", "https://example.com"),
    lesson("Environment settings", "Keep passwords and keys out of your code and out of Git.", "# .gitignore\n.env\nconfig.local.php")
  ]}
];
