/* Courses, course, blog and dashboard. Each part runs only on its own page. */
const byId = id => document.getElementById(id);
const escapeHtml = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const params = new URLSearchParams(location.search);

// Progress is kept in this browser only, until the backend exists
function getDone() {
  try {
    const list = JSON.parse(localStorage.getItem("doneLessons"));
    return Array.isArray(list) ? list : [];
  } catch { return []; }
}
function saveDone(list) {
  try { localStorage.setItem("doneLessons", JSON.stringify(list)); } catch {}
}
const doneIn = (course, done) => course.lessons.filter((_, i) => done.includes(`${course.id}-${i}`)).length;

// Accepts a YouTube link or an 11-character video ID
function youtubeId(value) {
  const match = value.trim().match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/|^)([\w-]{11})(?=$|[?&#/])/);
  return match ? match[1] : "";
}

// ----- Courses -----
const COURSE_INFO = {
  django: { level: "Beginner", text: "For people who are new to Django. Set up a project, then learn models, views, forms and authentication." },
  react: { level: "Intermediate", text: "Learn components, props, state and effects, then see how routing works in Next.js." },
  sql: { level: "Beginner", text: "Create tables, read data with SELECT and joins, and change data safely." },
  docker: { level: "Intermediate", text: "Learn images, containers, Dockerfiles, volumes and Docker Compose." },
  apis: { level: "Intermediate", text: "Learn what an API is, the HTTP methods, fetching data and a simple PHP API." },
  deployment: { level: "Beginner", text: "Learn Git, hosting, domains, HTTPS and how to keep secrets out of your code." }
};

if (byId("courseList")) {
  byId("courseList").innerHTML = COURSES.map(c => {
    const info = COURSE_INFO[c.id] || { level: "Beginner", text: c.about };
    const picture = info.image
      ? `<img src="${info.image}" alt="">`
      : `<span class="icon">${c.icon}</span>`;
    return `
      <article class="course-row">
        <div>
          <h2>${c.name}</h2>
          <p>${info.text}</p>
          <p class="level"><span class="icon">signal_cellular_alt</span> ${info.level}</p>
          <a class="btn" href="course.html?id=${c.id}">Start</a>
        </div>
        <div class="course-art">${picture}</div>
      </article>`;
  }).join("");
}

// ----- One course -----
if (byId("coursePage")) {
  const course = COURSES.find(c => c.id === params.get("id")) || COURSES[0];
  let current = Number(params.get("lesson")) || 0;
  if (!course.lessons[current]) current = 0;

  function showLesson(reloadVideo) {
    const item = course.lessons[current];
    const done = getDone();
    const video = youtubeId(item.youtube);
    if (reloadVideo) {
      byId("video").innerHTML = video
        ? `<iframe src="https://www.youtube-nocookie.com/embed/${video}" title="Lesson video" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`
        : `<div><span class="icon">play_circle</span><p>Video space. Add the YouTube link in js/data.js</p></div>`;
    }
    byId("watchLink").hidden = !video;
    byId("watchLink").href = `https://www.youtube.com/watch?v=${video}`;
    byId("lessonTitle").textContent = item.title;
    byId("noteLink").href = `blog.html?note=${course.id}-${current}`;
    byId("doneBtn").textContent = done.includes(`${course.id}-${current}`) ? "Done ✓ (undo)" : "Mark as done";
    byId("lessonList").innerHTML = course.lessons.map((l, i) => `
      <li><button type="button" data-index="${i}" class="${i === current ? "active" : ""}">
        <span class="icon">${done.includes(`${course.id}-${i}`) ? "check_circle" : "play_circle"}</span>${l.title}
      </button></li>`).join("");
  }

  document.title = `${course.name} | Haramaya E-Learning Portal`;
  byId("courseTitle").textContent = course.name;
  byId("courseText").textContent = course.about;
  byId("lessonList").addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    current = Number(button.dataset.index);
    showLesson(true);
  });
  byId("doneBtn").addEventListener("click", () => {
    const key = `${course.id}-${current}`;
    const done = getDone();
    saveDone(done.includes(key) ? done.filter(k => k !== key) : [...done, key]);
    showLesson(false);
  });
  showLesson(true);
}

// ----- Blog (notes) -----
if (byId("noteBrowser")) {
  const notes = COURSES.flatMap(c => c.lessons.map((l, i) => ({ ...l, key: `${c.id}-${i}`, course: c, index: i })));
  const open = notes.find(n => n.key === params.get("note"));

  if (open) {
    byId("noteBrowser").hidden = true;
    byId("note").hidden = false;
    byId("note").innerHTML = `
      <p><a href="blog.html" class="blue-link">← All notes</a></p>
      <span class="tag">${open.course.name}</span>
      <h2>${open.title}</h2>
      <p>${escapeHtml(open.text)}</p>
      <pre><code>${escapeHtml(open.code)}</code></pre>
      <a class="btn" href="course.html?id=${open.course.id}&lesson=${open.index}">Watch the lesson</a>`;
  }

  byId("courseFilter").insertAdjacentHTML("beforeend", COURSES.map(c => `<option value="${c.id}">${c.name}</option>`).join(""));

  function showNotes() {
    const words = byId("search").value.trim().toLowerCase();
    const chosen = byId("courseFilter").value;
    const found = notes.filter(n => (!chosen || n.course.id === chosen) &&
      `${n.title} ${n.text} ${n.course.name}`.toLowerCase().includes(words));
    byId("noteList").innerHTML = found.map(n => `
      <article class="course-row">
        <div>
          <h2>${n.title}</h2>
          <p>${escapeHtml(n.text)}</p>
          <p class="level"><span class="icon">menu_book</span> ${n.course.name}</p>
          <a class="btn" href="blog.html?note=${n.key}">Read</a>
        </div>
        <div class="course-art"><span class="icon">${n.course.icon}</span></div>
      </article>`).join("");
    byId("noNotes").hidden = found.length > 0;
  }
  byId("search").addEventListener("input", showNotes);
  byId("courseFilter").addEventListener("change", showNotes);
  showNotes();
}

// ----- Dashboard -----
if (byId("progressList")) {
  function showDashboard() {
    const done = getDone();
    const total = COURSES.reduce((sum, c) => sum + c.lessons.length, 0);
    const finished = COURSES.reduce((sum, c) => sum + doneIn(c, done), 0);
    byId("doneCount").textContent = finished;
    byId("startedCount").textContent = COURSES.filter(c => doneIn(c, done)).length;
    byId("percent").textContent = `${Math.round(finished / total * 100)}%`;

    const course = COURSES.find(c => doneIn(c, done) && doneIn(c, done) < c.lessons.length)
      || COURSES.find(c => doneIn(c, done) < c.lessons.length);
    if (course) {
      const i = course.lessons.findIndex((_, n) => !done.includes(`${course.id}-${n}`));
      byId("next").innerHTML = `<h3>${finished ? "Continue learning" : "Start learning"}</h3>
        <p>${course.name}: ${course.lessons[i].title}</p>
        <a class="btn" href="course.html?id=${course.id}&lesson=${i}">Open lesson</a>`;
    } else {
      byId("next").innerHTML = "<h3>All lessons done</h3><p>You finished every course.</p>";
    }

    byId("progressList").innerHTML = COURSES.map(c => `
      <a class="row-item" href="course.html?id=${c.id}">
        <div><span>${c.name}</span><span>${doneIn(c, done)} / ${c.lessons.length}</span></div>
        <div class="meter"><span style="width:${doneIn(c, done) / c.lessons.length * 100}%"></span></div>
      </a>`).join("");
  }
  byId("resetBtn").addEventListener("click", () => {
    if (confirm("Clear your progress?")) { saveDone([]); showDashboard(); }
  });
  showDashboard();
}