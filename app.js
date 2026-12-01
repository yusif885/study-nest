const STORAGE_KEY = "study-nest-data-v1";
const COLORS = [
  { id: "violet", name: "Violet", dot: "#8b81ed", light: "#6d63d9", lightText: "#554bc3", lightSoft: "#eeedff", dark: "#7266c2", darkText: "#c0b8ff", darkSoft: "#302d49" },
  { id: "blue", name: "Blue", dot: "#5590da", light: "#3975c2", lightText: "#2c5e9f", lightSoft: "#eaf2ff", dark: "#4777b4", darkText: "#b5d0ff", darkSoft: "#26364f" },
  { id: "teal", name: "Teal", dot: "#45a99e", light: "#26867d", lightText: "#206a64", lightSoft: "#e5f5f2", dark: "#347b73", darkText: "#a2e3db", darkSoft: "#233b3a" },
  { id: "green", name: "Green", dot: "#78a354", light: "#648b3c", lightText: "#4e712f", lightSoft: "#eef5e5", dark: "#618444", darkText: "#c4e59e", darkSoft: "#303c29" },
  { id: "orange", name: "Orange", dot: "#e3a04d", light: "#bd7826", lightText: "#985e1d", lightSoft: "#fff1df", dark: "#a36a2b", darkText: "#ffd29b", darkSoft: "#493524" },
  { id: "rose", name: "Rose", dot: "#db788d", light: "#bf5a73", lightText: "#a1445b", lightSoft: "#ffedf0", dark: "#a65269", darkText: "#ffc0cc", darkSoft: "#492d37" }
];

const elements = {
  subjectList: document.querySelector("#subject-list"),
  mobileSubjects: document.querySelector("#mobile-subjects"),
  sidebarStudySection: document.querySelector("#study-sidebar-section"),
  content: document.querySelector("#content"),
  mainContent: document.querySelector(".main-content"),
  dialog: document.querySelector("#editor-dialog"),
  form: document.querySelector("#editor-form"),
  dialogTitle: document.querySelector("#dialog-title"),
  dialogEyebrow: document.querySelector("#dialog-eyebrow"),
  dialogFields: document.querySelector("#dialog-fields"),
  saveButton: document.querySelector("#save-button"),
  toast: document.querySelector("#toast"),
  importFile: document.querySelector("#import-file")
};

const themeButtons = [
  document.querySelector("#desktop-theme-toggle"),
  document.querySelector("#mobile-theme-toggle")
];
const themeColor = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  const subject = activeSubject();
  const subjectIndex = subject ? data.subjects.indexOf(subject) : 0;
  const palette = COLORS.find(color => color.id === subject?.color) || COLORS[Math.max(subjectIndex, 0) % COLORS.length];
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--purple", isDark ? palette.dark : palette.light);
  rootStyle.setProperty("--purple-dark", isDark ? palette.darkText : palette.lightText);
  rootStyle.setProperty("--purple-soft", isDark ? palette.darkSoft : palette.lightSoft);
  themeColor.content = isDark ? "#141520" : "#f6f7fb";
  themeButtons.forEach(button => {
    button.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
    button.title = `Switch to ${isDark ? "light" : "dark"} mode`;
    button.textContent = isDark ? "☀ Light mode" : "☾ Dark mode";
    if (button.id === "mobile-theme-toggle") button.textContent = isDark ? "☀" : "☾";
  });
}

function toggleTheme() {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("study-nest-theme", nextTheme);
  } catch (error) {
    console.error("Could not save your appearance preference.", error);
    showToast("Couldn't remember the theme setting.");
  }
  applyTheme(nextTheme);
}

let startupWarning = null;
let data = loadData();
if (!Array.isArray(data.homework)) data.homework = [];
let activeSubjectId = data.subjects[0]?.id ?? null;
let activeChapterId = null;
let activeSection = "study";
let toastTimer;
let editorSubmit;
const reminderTimers = new Map();

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"subjects":[]}');
    if (!isValidData(saved)) throw new Error("Saved study data has an unexpected format.");
    return saved;
  } catch (error) {
    console.error("Could not read saved study data.", error);
    startupWarning = "Saved data couldn't be read. You can try restoring a backup.";
    return { subjects: [] };
  }
}

function isValidData(value) {
  return Boolean(value && Array.isArray(value.subjects) && value.subjects.every(subject =>
    subject && typeof subject.id === "string" && typeof subject.name === "string" &&
    (subject.color === undefined || COLORS.some(color => color.id === subject.color)) &&
    Array.isArray(subject.chapters) && subject.chapters.every(chapter =>
      chapter && typeof chapter.id === "string" && typeof chapter.name === "string" &&
      Array.isArray(chapter.topics) && Array.isArray(chapter.parts) && chapter.parts.every(part =>
        part && typeof part.id === "string" && typeof part.name === "string" && Array.isArray(part.topics) &&
        part.topics.every(isValidTopic)) && chapter.topics.every(isValidTopic))) &&
    (value.homework === undefined || Array.isArray(value.homework) && value.homework.every(isValidHomework)));
}

function isValidHomework(item) {
  return item && typeof item.id === "string" && typeof item.title === "string" &&
    typeof item.subject === "string" && typeof item.dueAt === "string" &&
    Number.isFinite(Date.parse(item.dueAt)) && typeof item.completed === "boolean" &&
    (item.remind === undefined || typeof item.remind === "boolean");
}

function isValidTopic(topic) {
  return topic && typeof topic.id === "string" && typeof topic.title === "string" &&
    typeof topic.content === "string" && (topic.kind === "note" || topic.kind === "formula") &&
    ["image", "drawing"].every(key => topic[key] === undefined ||
      typeof topic[key] === "string" && topic[key].length <= 1200000 && /^data:image\/(?:jpeg|png|webp);base64,/.test(topic[key]));
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    render();
    if (startupWarning) showToast(startupWarning);
    return true;
  } catch (error) {
    console.error("Could not save study data.", error);
    showToast("Couldn't save. Your phone storage may be full.");
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function activeSubject() {
  return data.subjects.find(subject => subject.id === activeSubjectId) || null;
}

function activeChapter() {
  return activeSubject()?.chapters.find(chapter => chapter.id === activeChapterId) || null;
}

function render() {
  renderSubjects();
  document.querySelectorAll("[data-section-target]").forEach(button => {
    const active = button.dataset.sectionTarget === activeSection;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  elements.sidebarStudySection.hidden = activeSection !== "study";
  elements.mobileSubjects.hidden = activeSection !== "study";
  document.querySelector("#mobile-add-subject").hidden = activeSection !== "study";
  if (activeSection === "homework") {
    renderHomework();
  } else {
    const subject = activeSubject();
    if (!subject) {
      activeChapterId = null;
      renderWelcome();
    } else {
      const chapter = activeChapter();
      if (chapter) renderChapter(subject, chapter);
      else renderSubject(subject);
    }
  }
  applyTheme(document.documentElement.dataset.theme || "light");
  scheduleHomeworkReminders();
}

function selectSection(section) {
  activeSection = section;
  elements.mainContent.scrollTop = 0;
  render();
}

function renderSubjects() {
  elements.subjectList.innerHTML = "";
  elements.mobileSubjects.innerHTML = "";
  data.subjects.forEach((subject, index) => {
    const color = COLORS.find(option => option.id === subject.color) || COLORS[index % COLORS.length];
    const desktop = document.createElement("button");
    desktop.type = "button";
    desktop.className = `subject-item${subject.id === activeSubjectId ? " active" : ""}`;
    desktop.innerHTML = `<span class="subject-dot" style="--dot:${color.dot}"></span><span>${escapeHtml(subject.name)}</span>`;
    desktop.addEventListener("click", () => selectSubject(subject.id));
    elements.subjectList.append(desktop);

    const mobile = document.createElement("button");
    mobile.type = "button";
    mobile.className = `mobile-subject${subject.id === activeSubjectId ? " active" : ""}`;
    mobile.innerHTML = `<span class="subject-dot" style="--dot:${color.dot}"></span>${escapeHtml(subject.name)}`;
    mobile.addEventListener("click", () => selectSubject(subject.id));
    elements.mobileSubjects.append(mobile);
  });
}

function selectSubject(id) {
  activeSubjectId = id;
  activeChapterId = null;
  render();
}

function renderWelcome() {
  elements.content.innerHTML = `
    <div class="page-topline">
      <div><h1>Your subjects</h1></div>
    </div>
    <section class="empty-state">
      <div class="empty-illustration" aria-hidden="true">▤</div>
      <h2>Add a subject</h2>
      <button class="button button-primary" type="button" data-action="add-subject">＋ Subject</button>
    </section>`;
}

function renderSubject(subject) {
  const chapterCount = subject.chapters.length;
  elements.content.innerHTML = `
    <div class="page-topline">
      <div><h1>${escapeHtml(subject.name)}</h1></div>
      <div class="page-actions">
        <button class="icon-button" type="button" data-action="edit-subject" aria-label="Edit subject">✎</button>
        <button class="button button-primary" type="button" data-action="add-chapter" aria-label="Add chapter">＋</button>
      </div>
    </div>
    ${chapterCount ? `<div class="chapter-grid">${subject.chapters.map((chapter, index) => chapterCard(chapter, index)).join("")}</div>` : `
      <section class="empty-state">
        <div class="empty-illustration" aria-hidden="true">▤</div>
        <h2>Add a chapter</h2>
        <button class="button button-primary" type="button" data-action="add-chapter" aria-label="Add chapter">＋</button>
      </section>`}
    <div class="subject-menu"><button class="text-button" type="button" data-action="delete-subject">Delete this subject</button></div>`;
}

function chapterCard(chapter, index) {
  const topicCount = chapter.topics.length + chapter.parts.reduce((sum, part) => sum + part.topics.length, 0);
  const parts = chapter.parts.length;
  return `<article class="chapter-card">
    <button class="chapter-open" type="button" data-action="open-chapter" data-id="${escapeHtml(chapter.id)}">
      <span class="chapter-number">${index + 1}</span>
      <span class="chapter-title">Chapter</span>
      <span class="chapter-meta">${parts} ${parts === 1 ? "part" : "parts"} · ${topicCount} ${topicCount === 1 ? "topic" : "topics"}</span>
    </button>
    <span class="card-menu">
      <button class="icon-button" type="button" data-action="delete-chapter-item" data-id="${escapeHtml(chapter.id)}" aria-label="Delete Chapter ${index + 1}">×</button>
    </span>
  </article>`;
}

function renderChapter(subject, chapter) {
  const directTopics = chapter.topics;
  const chapterLabel = `Chapter ${subject.chapters.indexOf(chapter) + 1}`;
  elements.content.innerHTML = `
    <div class="breadcrumb"><button type="button" data-action="back-subject">${escapeHtml(subject.name)}</button><span>›</span><span>${chapterLabel}</span></div>
    <div class="page-topline">
      <div><h1>${chapterLabel}</h1></div>
      <div class="page-actions">
        <button class="button button-primary" type="button" data-action="add-part" aria-label="Add part">＋</button>
      </div>
    </div>
    <div class="section-heading"><h2>Topics</h2><div class="topic-add-actions">
      <button class="button button-outline" type="button" data-action="add-chapter-topic" aria-label="Add note">＋</button>
      <button class="button button-outline" type="button" data-action="add-chapter-formula" aria-label="Draw formula">✎</button>
    </div></div>
    ${directTopics.length ? `<div class="topic-list">${directTopics.map(topic => topicCard(topic, "chapter")).join("")}</div>` : ""}
    <div class="section-heading"><h2>Parts</h2><button class="button button-outline" type="button" data-action="add-part" aria-label="Add part">＋</button></div>
    ${chapter.parts.length ? `<div class="part-list">${chapter.parts.map((part, index) => `
      <section class="part-card">
        <div class="part-heading"><h3>Part ${index + 1}</h3><div class="part-actions">
          <button class="icon-button" type="button" data-action="add-part-topic" data-id="${escapeHtml(part.id)}" aria-label="Add topic to Part ${index + 1}">＋</button>
          <button class="icon-button" type="button" data-action="add-part-formula" data-id="${escapeHtml(part.id)}" aria-label="Draw formula in Part ${index + 1}">✎</button>
          <button class="icon-button" type="button" data-action="delete-part" data-id="${escapeHtml(part.id)}" aria-label="Delete part ${index + 1}">×</button>
        </div></div>
        <div class="part-topics">${part.topics.map(topic => topicCard(topic, "part", part.id)).join("")}</div>
      </section>`).join("")}</div>` : ""}
    <div class="subject-menu"><button class="text-button" type="button" data-action="delete-chapter">Delete this chapter</button></div>`;
}

function formatDueDate(dueAt) {
  return new Intl.DateTimeFormat(undefined, {
    month: "short", day: "numeric", hour: "numeric", minute: "2-digit"
  }).format(new Date(dueAt));
}

function homeworkCard(item) {
  const overdue = !item.completed && Date.parse(item.dueAt) < Date.now();
  return `<article class="homework-card${item.completed ? " completed" : ""}">
    <button class="homework-check${item.completed ? " checked" : ""}" type="button" data-action="toggle-homework" data-id="${escapeHtml(item.id)}" aria-label="${item.completed ? "Reopen" : "Complete"} ${escapeHtml(item.title)}">${item.completed ? "✓" : ""}</button>
    <div class="homework-details">
      <h2>${escapeHtml(item.title)}</h2>
      <span class="homework-subject">${escapeHtml(item.subject)}</span>
      <time class="homework-due${overdue ? " overdue" : ""}" datetime="${escapeHtml(item.dueAt)}">${overdue ? "Overdue · " : ""}${formatDueDate(item.dueAt)}</time>
    </div>
    <div class="homework-actions">
      <button class="icon-button" type="button" data-action="edit-homework" data-id="${escapeHtml(item.id)}" aria-label="Edit ${escapeHtml(item.title)}">✎</button>
      <button class="icon-button" type="button" data-action="delete-homework" data-id="${escapeHtml(item.id)}" aria-label="Delete ${escapeHtml(item.title)}">×</button>
    </div>
  </article>`;
}

function renderHomework() {
  const pending = data.homework.filter(item => !item.completed)
    .sort((left, right) => Date.parse(left.dueAt) - Date.parse(right.dueAt));
  const completed = data.homework.filter(item => item.completed)
    .sort((left, right) => Date.parse(right.dueAt) - Date.parse(left.dueAt));
  const allItems = [...pending, ...completed];
  elements.content.innerHTML = `
    <div class="page-topline">
      <h1>Homework</h1>
      <button class="button button-primary" type="button" data-action="add-homework" aria-label="Add homework">＋</button>
    </div>
    ${allItems.length ? `<div class="homework-list">${pending.length ? `<section><h2 class="homework-group-title">To do</h2>${pending.map(homeworkCard).join("")}</section>` : ""}
      ${completed.length ? `<section><h2 class="homework-group-title">Done</h2>${completed.map(homeworkCard).join("")}</section>` : ""}</div>` : `
      <section class="empty-state homework-empty">
        <div class="empty-illustration" aria-hidden="true">✓</div>
        <h2>All clear</h2>
        <button class="button button-primary" type="button" data-action="add-homework">＋ Homework</button>
      </section>`}`;
}

function topicCard(topic, location, partId = "") {
  const kindLabel = topic.kind === "formula" ? "FORMULA" : "NOTE";
  const visuals = [topic.image, topic.drawing].filter(Boolean).map((visual, index) =>
    `<img class="topic-visual" src="${escapeHtml(visual)}" alt="${index ? "Hand-drawn formula or diagram" : "Formula picture"}">`).join("");
  return `<article class="topic-card">
    <div class="topic-card-header"><div class="topic-title-wrap"><span class="topic-type${topic.kind === "formula" ? " formula" : ""}">${kindLabel}</span><h3 class="topic-title">${escapeHtml(topic.title)}</h3></div>
      <div class="part-actions">
        <button class="icon-button" type="button" data-action="edit-topic" data-id="${escapeHtml(topic.id)}" data-location="${location}" data-part-id="${escapeHtml(partId)}" aria-label="Edit ${escapeHtml(topic.title)}">✎</button>
        <button class="icon-button" type="button" data-action="delete-topic" data-id="${escapeHtml(topic.id)}" data-location="${location}" data-part-id="${escapeHtml(partId)}" aria-label="Delete ${escapeHtml(topic.title)}">×</button>
      </div>
    </div>
    <div class="topic-content${topic.kind === "formula" ? " formula-content" : ""}">${escapeHtml(topic.content)}</div>
    ${visuals ? `<div class="topic-visuals">${visuals}</div>` : ""}
  </article>`;
}

function showEditor({ title, eyebrow = "ADD TO YOUR STUDY NEST", fields, submit, saveText = "Save", focusFirst = true }) {
  elements.dialogTitle.textContent = title;
  elements.dialogEyebrow.textContent = eyebrow;
  elements.saveButton.textContent = saveText;
  elements.dialogFields.innerHTML = fields;
  editorSubmit = submit;
  elements.dialog.showModal();
  if (focusFirst) elements.dialog.querySelector("input, textarea, select")?.focus();
}

function textField(label, name, value = "", placeholder = "", required = true) {
  return `<div class="field"><label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" ${required ? "required" : ""} maxlength="100"></div>`;
}

function colorOptions(selectedColor) {
  const selected = COLORS.some(color => color.id === selectedColor) ? selectedColor : COLORS[0].id;
  return `<fieldset class="color-field"><legend>Subject color</legend><div class="color-options">${COLORS.map(color => `
    <label class="color-option">
      <input type="radio" name="color" value="${color.id}" ${selected === color.id ? "checked" : ""}>
      <span class="color-swatch" style="--swatch:${color.dot}"></span>${color.name}
    </label>`).join("")}</div></fieldset>`;
}

function openSubjectEditor(subject = null) {
  const subjectIndex = subject ? data.subjects.indexOf(subject) : data.subjects.length;
  const defaultColor = subject?.color || COLORS[Math.max(subjectIndex, 0) % COLORS.length].id;
  showEditor({
    title: subject ? "Edit subject" : "Add a subject",
    fields: `${textField("Subject name", "name", subject?.name || "", "e.g. Biology")}${colorOptions(defaultColor)}`,
    submit: values => {
      if (subject) {
        subject.name = values.get("name").trim();
        subject.color = values.get("color");
      }
      else {
        const created = { id: makeId(), name: values.get("name").trim(), color: values.get("color"), chapters: [] };
        data.subjects.push(created);
        activeSubjectId = created.id;
        activeChapterId = null;
      }
      saveData();
    }
  });
}

function addChapter(subject) {
  subject.chapters.push({ id: makeId(), name: "", parts: [], topics: [] });
  saveData();
}

function addPart(chapter) {
  chapter.parts.push({ id: makeId(), name: "", topics: [] });
  saveData();
}

function localDateTimeValue(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function openHomeworkEditor(item = null) {
  const subjectValue = item?.subject || activeSubject()?.name || "";
  const subjectOptions = data.subjects.map(subject => `<option value="${escapeHtml(subject.name)}"></option>`).join("");
  showEditor({
    title: item ? "Edit homework" : "Add homework",
    eyebrow: "HOMEWORK",
    fields: `${textField("Task", "title", item?.title || "", "What do you need to do?", false)}
      <div class="field"><label for="field-subject">Subject</label><input id="field-subject" name="subject" list="homework-subjects" value="${escapeHtml(subjectValue)}" placeholder="Choose or type a subject" required maxlength="100"><datalist id="homework-subjects">${subjectOptions}</datalist></div>
      <div class="field"><label for="field-dueAt">Due date and time</label><input id="field-dueAt" name="dueAt" type="datetime-local" value="${localDateTimeValue(item?.dueAt)}" required></div>
      <label class="reminder-option"><input type="checkbox" name="remind" ${item?.remind !== false ? "checked" : ""}><span>Remind me while the app is open</span></label>`,
    submit: async values => {
      let remind = values.get("remind") === "on";
      let reminderNotice = "";
      if (remind) {
        if (!window.isSecureContext || !("Notification" in window)) {
          remind = false;
          reminderNotice = "Browser notifications aren't available here.";
        } else if (Notification.permission !== "granted") {
          const permission = Notification.permission === "denied" ? "denied" : await Notification.requestPermission();
          if (permission !== "granted") {
            remind = false;
            reminderNotice = "Allow notifications in browser settings to get reminders.";
          }
        }
      }

      const updated = {
        id: item?.id || makeId(),
        title: values.get("title").trim() || "Homework",
        subject: values.get("subject").trim(),
        dueAt: new Date(values.get("dueAt")).toISOString(),
        completed: item?.completed || false,
        remind
      };
      const index = item ? data.homework.findIndex(entry => entry.id === item.id) : -1;
      const previous = index >= 0 ? data.homework[index] : null;
      if (index >= 0) data.homework[index] = updated;
      else data.homework.push(updated);
      if (!saveData()) {
        if (previous) data.homework[index] = previous;
        else data.homework.pop();
        return false;
      }
      if (reminderNotice) showToast(reminderNotice);
      return true;
    }
  });
}

function openTopicEditor(topics, topic = null, defaultKind = "note") {
  let uploadedImageRemoved = false;
  let drawingCanvas;
  let drawingChanged = false;
  let clearDrawing = false;
  const startingKind = topic?.kind || defaultKind;
  showEditor({
    title: topic ? "Edit topic" : "Add a topic",
    focusFirst: startingKind !== "formula",
    fields: `${textField("Title", "title", topic?.title || "", "Optional", false)}
      <div class="field"><label for="field-kind">Type</label><select id="field-kind" name="kind">
        <option value="note" ${startingKind !== "formula" ? "selected" : ""}>Note / rule</option>
        <option value="formula" ${startingKind === "formula" ? "selected" : ""}>Formula</option>
      </select></div>
      <div class="field"><label for="field-content">Notes</label><textarea id="field-content" name="content" maxlength="5000" placeholder="Optional">${escapeHtml(topic?.content || "")}</textarea></div>
      <section class="formula-visual-fields"${startingKind === "formula" ? "" : " hidden"} aria-label="Formula visual aids">
        <div class="field"><label for="formula-image">Photo</label><input id="formula-image" name="image" type="file" accept="image/*">
          <div id="image-preview-wrap"${topic?.image ? "" : " hidden"}>${topic?.image ? `<img class="visual-preview" src="${escapeHtml(topic.image)}" alt="Saved formula picture">` : ""}</div>
          <button id="remove-formula-image" class="text-button remove-visual"${topic?.image ? "" : " hidden"} type="button">Remove picture</button>
        </div>
        <div class="field"><label for="formula-drawing">Draw formula</label><canvas id="formula-drawing" class="drawing-canvas" width="900" height="300" aria-label="Draw your formula or diagram here"></canvas>
          <div class="drawing-controls"><span class="field-hint">Draw with your finger</span><button id="clear-formula-drawing" class="text-button" type="button">Clear</button></div>
        </div>
      </section>`,
    submit: async values => {
      const kind = values.get("kind");
      let image = uploadedImageRemoved ? "" : topic?.image || "";
      const file = values.get("image");
      if (file instanceof File && file.size > 0) image = await prepareUploadedImage(file);
      const drawing = clearDrawing ? "" : drawingChanged ? drawingCanvas.toDataURL("image/png") : topic?.drawing || "";
      const updated = {
        id: topic?.id || makeId(),
        title: values.get("title").trim() || (kind === "formula" ? "Formula" : "Note"),
        kind,
        content: values.get("content").trim(),
        image,
        drawing
      };
      const previous = topic ? { ...topic } : null;
      if (topic) Object.assign(topic, updated);
      else topics.push(updated);
      if (!saveData()) {
        if (topic && previous) Object.assign(topic, previous);
        else topics.pop();
        return false;
      }
      return true;
    }
  });
  const kindSelect = elements.dialog.querySelector("#field-kind");
  const visualFields = elements.dialog.querySelector(".formula-visual-fields");
  kindSelect.addEventListener("change", () => { visualFields.hidden = kindSelect.value !== "formula"; });
  const imageInput = elements.dialog.querySelector("#formula-image");
  const imagePreviewWrap = elements.dialog.querySelector("#image-preview-wrap");
  const removeImageButton = elements.dialog.querySelector("#remove-formula-image");
  imageInput.addEventListener("change", () => {
    const [file] = imageInput.files || [];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      imageInput.value = "";
      showToast("Choose an image file.");
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      imageInput.value = "";
      showToast("Choose an image smaller than 12 MB.");
      return;
    }
    uploadedImageRemoved = false;
    const preview = new Image();
    preview.className = "visual-preview";
    preview.alt = "Picture selected for this formula";
    preview.src = URL.createObjectURL(file);
    preview.onload = () => URL.revokeObjectURL(preview.src);
    imagePreviewWrap.replaceChildren(preview);
    imagePreviewWrap.hidden = false;
    removeImageButton.hidden = false;
  });
  removeImageButton.addEventListener("click", () => {
    imageInput.value = "";
    imagePreviewWrap.replaceChildren();
    imagePreviewWrap.hidden = true;
    removeImageButton.hidden = true;
    uploadedImageRemoved = true;
  });
  drawingCanvas = setupDrawingCanvas(elements.dialog.querySelector("#formula-drawing"), topic?.drawing || "", () => {
    drawingChanged = true;
    clearDrawing = false;
  });
  elements.dialog.querySelector("#clear-formula-drawing").addEventListener("click", () => {
    const context = drawingCanvas.getContext("2d");
    context.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
    drawingChanged = true;
    clearDrawing = true;
  });
}

function setupDrawingCanvas(canvas, existingDrawing, onDraw) {
  const context = canvas.getContext("2d");
  context.lineWidth = 7;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = "#20243a";
  if (existingDrawing) {
    const savedDrawing = new Image();
    savedDrawing.onload = () => context.drawImage(savedDrawing, 0, 0, canvas.width, canvas.height);
    savedDrawing.src = existingDrawing;
  }
  canvas.addEventListener("pointerdown", event => {
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    onDraw();
    const bounds = canvas.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * canvas.width / bounds.width;
    const y = (event.clientY - bounds.top) * canvas.height / bounds.height;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x, y);
    context.stroke();
  });
  canvas.addEventListener("pointermove", event => {
    if (!canvas.hasPointerCapture(event.pointerId)) return;
    event.preventDefault();
    const bounds = canvas.getBoundingClientRect();
    context.lineTo((event.clientX - bounds.left) * canvas.width / bounds.width, (event.clientY - bounds.top) * canvas.height / bounds.height);
    context.stroke();
  });
  canvas.addEventListener("pointerup", event => {
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
  });
  return canvas;
}

function prepareUploadedImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);
    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      let quality = 0.82;
      let result = canvas.toDataURL("image/jpeg", quality);
      while (result.length > 1100000 && quality > 0.5) {
        quality -= 0.1;
        result = canvas.toDataURL("image/jpeg", quality);
      }
      if (result.length > 1200000) {
        reject(new Error("That picture is too large to save. Try a smaller image."));
        return;
      }
      resolve(result);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Couldn't open that image. Try choosing a different picture."));
    };
    image.src = objectUrl;
  });
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("visible"), 2600);
}

function scheduleHomeworkReminders() {
  reminderTimers.forEach(timer => clearTimeout(timer));
  reminderTimers.clear();
  if (!("Notification" in window) || window.Notification.permission !== "granted") return;
  for (const item of data.homework) {
    if (item.completed || item.remind !== true) continue;
    const delay = Date.parse(item.dueAt) - Date.now();
    if (delay <= 0) continue;
    const timer = setTimeout(() => {
      reminderTimers.delete(item.id);
      const current = data.homework.find(entry => entry.id === item.id);
      if (!current || current.completed || current.remind !== true) return;
      if (Date.parse(current.dueAt) > Date.now()) {
        scheduleHomeworkReminders();
        return;
      }
      current.remind = false;
      const reminder = { ...current };
      saveData();
      displayHomeworkReminder(reminder);
    }, Math.min(delay, 2147483647));
    reminderTimers.set(item.id, timer);
  }
}

async function displayHomeworkReminder(item) {
  try {
    const options = {
      body: `${item.subject} · Due now`,
      icon: "./icon.png",
      tag: `homework-${item.id}`
    };
    const registration = "serviceWorker" in navigator ? await navigator.serviceWorker.getRegistration() : null;
    if (registration && typeof registration.showNotification === "function") {
      await registration.showNotification(item.title, options);
    } else {
      new window.Notification(item.title, options);
    }
  } catch (error) {
    console.error("Could not display a homework reminder.", error);
    showToast("Couldn't display the homework reminder.");
  }
}

function confirmDelete(message) {
  return window.confirm(message);
}

function handleAction(button) {
  const action = button.dataset.action;
  const subject = activeSubject();
  const chapter = activeChapter();
  if (action === "add-subject") openSubjectEditor();
  if (action === "edit-subject" && subject) openSubjectEditor(subject);
  if (action === "delete-subject" && subject && confirmDelete(`Delete "${subject.name}" and everything inside it? This cannot be undone.`)) {
    data.subjects = data.subjects.filter(item => item.id !== subject.id);
    activeSubjectId = data.subjects[0]?.id ?? null;
    activeChapterId = null;
    saveData();
  }
  if (action === "add-chapter" && subject) addChapter(subject);
  if (action === "delete-chapter-item" && subject) {
    const selected = subject.chapters.find(item => item.id === button.dataset.id);
    const number = subject.chapters.indexOf(selected) + 1;
    if (selected && confirmDelete(`Delete Chapter ${number} and all its parts and topics? This cannot be undone.`)) {
      subject.chapters = subject.chapters.filter(item => item.id !== selected.id);
      saveData();
    }
  }
  if (action === "open-chapter" && subject) { activeChapterId = button.dataset.id; render(); }
  if (action === "back-subject") { activeChapterId = null; render(); }
  if (action === "delete-chapter" && subject && chapter && confirmDelete(`Delete Chapter ${subject.chapters.indexOf(chapter) + 1} and all its parts and topics? This cannot be undone.`)) {
    subject.chapters = subject.chapters.filter(item => item.id !== chapter.id);
    activeChapterId = null;
    saveData();
  }
  if (action === "add-part" && chapter) addPart(chapter);
  if (action === "delete-part" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    const number = chapter.parts.indexOf(part) + 1;
    if (part && confirmDelete(`Delete Part ${number} and all its topics? This cannot be undone.`)) {
      chapter.parts = chapter.parts.filter(item => item.id !== part.id);
      saveData();
    }
  }
  if (action === "add-chapter-topic" && chapter) openTopicEditor(chapter.topics);
  if (action === "add-chapter-formula" && chapter) openTopicEditor(chapter.topics, null, "formula");
  if (action === "add-part-topic" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    if (part) openTopicEditor(part.topics);
  }
  if (action === "add-part-formula" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    if (part) openTopicEditor(part.topics, null, "formula");
  }
  if ((action === "edit-topic" || action === "delete-topic") && chapter) {
    const topics = button.dataset.location === "part"
      ? chapter.parts.find(part => part.id === button.dataset.partId)?.topics
      : chapter.topics;
    const topic = topics?.find(item => item.id === button.dataset.id);
    if (!topic || !topics) return;
    if (action === "edit-topic") openTopicEditor(topics, topic);
    else if (confirmDelete(`Delete "${topic.title}"? This cannot be undone.`)) {
      const index = topics.findIndex(item => item.id === topic.id);
      topics.splice(index, 1);
      saveData();
    }
  }
  if (action === "add-homework") openHomeworkEditor();
  if (action === "edit-homework") {
    const item = data.homework.find(entry => entry.id === button.dataset.id);
    if (item) openHomeworkEditor(item);
  }
  if (action === "toggle-homework") {
    const item = data.homework.find(entry => entry.id === button.dataset.id);
    if (item) {
      item.completed = !item.completed;
      if (item.completed) item.remind = false;
      saveData();
    }
  }
  if (action === "delete-homework") {
    const item = data.homework.find(entry => entry.id === button.dataset.id);
    if (item && confirmDelete(`Delete "${item.title}"? This cannot be undone.`)) {
      data.homework = data.homework.filter(entry => entry.id !== item.id);
      saveData();
    }
  }
}

document.querySelector("#add-subject").addEventListener("click", () => openSubjectEditor());
document.querySelector("#mobile-add-subject").addEventListener("click", () => openSubjectEditor());
document.querySelectorAll("[data-section-target]").forEach(button => {
  button.addEventListener("click", () => selectSection(button.dataset.sectionTarget));
});
themeButtons.forEach(button => button.addEventListener("click", toggleTheme));
document.querySelector("#mobile-export-data").addEventListener("click", downloadBackup);
document.querySelector("#mobile-import-data").addEventListener("click", () => elements.importFile.click());
elements.content.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (button) handleAction(button);
});
elements.form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!elements.form.reportValidity()) return;
  const values = new FormData(elements.form);
  try {
    const saved = await editorSubmit?.(values);
    if (saved !== false) elements.dialog.close();
  } catch (error) {
    console.error("Could not save the topic.", error);
    showToast(error instanceof Error ? error.message : "Couldn't save this topic.");
  }
});
elements.dialog.querySelectorAll(".close-button, .cancel-button").forEach(button => button.addEventListener("click", () => elements.dialog.close()));
elements.dialog.addEventListener("click", event => {
  if (event.target === elements.dialog) elements.dialog.close();
});
document.querySelector("#export-data").addEventListener("click", downloadBackup);
function downloadBackup() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `study-nest-backup-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
  showToast("Backup downloaded.");
}
elements.importFile.addEventListener("change", async () => {
  const [file] = elements.importFile.files || [];
  if (!file) return;
  try {
    const restored = JSON.parse(await file.text());
    if (!isValidData(restored)) throw new Error("The selected file is not a valid Study Nest backup.");
    if (confirmDelete("Replace the subjects on this device with the backup?")) {
      data = restored;
      if (!Array.isArray(data.homework)) data.homework = [];
      activeSubjectId = data.subjects[0]?.id ?? null;
      activeChapterId = null;
      saveData();
      showToast("Backup restored.");
    }
  } catch (error) {
    console.error("Could not restore study backup.", error);
    showToast(error instanceof SyntaxError ? "That file isn't valid JSON." : error.message);
  } finally {
    elements.importFile.value = "";
  }
});

render();
applyTheme(document.documentElement.dataset.theme || "light");
if (startupWarning) showToast(startupWarning);

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
systemTheme.addEventListener?.("change", event => {
  try {
    if (!localStorage.getItem("study-nest-theme")) applyTheme(event.matches ? "dark" : "light");
  } catch (error) {
    console.error("Could not read your appearance preference.", error);
  }
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.error("Could not enable offline support.", error);
    });
  });
}
