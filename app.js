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
  content: document.querySelector("#content"),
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
let activeSubjectId = data.subjects[0]?.id ?? null;
let activeChapterId = null;
let toastTimer;
let editorSubmit;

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
        part.topics.every(isValidTopic)) && chapter.topics.every(isValidTopic))));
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
  const subject = activeSubject();
  if (!subject) {
    activeChapterId = null;
    renderWelcome();
  } else {
    const chapter = activeChapter();
    if (chapter) renderChapter(subject, chapter);
    else renderSubject(subject);
  }
  applyTheme(document.documentElement.dataset.theme || "light");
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
      <div><div class="eyebrow">A LITTLE SPACE FOR BIG IDEAS</div><h1>Your study nest</h1>
      <p class="page-subtitle">Keep every subject, chapter, topic and formula in one calm place.</p></div>
    </div>
    <section class="empty-state">
      <div class="empty-illustration" aria-hidden="true">✦</div>
      <h2>Start with your first subject</h2>
      <p>Add Biology, Physics, or whatever you're learning. You can organize it into chapters, parts and notes.</p>
      <button class="button button-primary" type="button" data-action="add-subject">＋ Add a subject</button>
    </section>`;
}

function renderSubject(subject) {
  const chapterCount = subject.chapters.length;
  elements.content.innerHTML = `
    <div class="page-topline">
      <div><div class="eyebrow">YOUR STUDY SPACE</div><h1>${escapeHtml(subject.name)}</h1>
      <p class="page-subtitle">${chapterCount} ${chapterCount === 1 ? "chapter" : "chapters"} · Everything for this subject, together.</p></div>
      <div class="page-actions">
        <button class="button button-outline" type="button" data-action="edit-subject">Edit</button>
        <button class="button button-primary" type="button" data-action="add-chapter">＋ Chapter</button>
      </div>
    </div>
    ${chapterCount ? `<div class="chapter-grid">${subject.chapters.map((chapter, index) => chapterCard(chapter, index)).join("")}</div>` : `
      <section class="empty-state">
        <div class="empty-illustration" aria-hidden="true">☼</div>
        <h2>Your first chapter goes here</h2>
        <p>Start with a chapter, then add parts, topics, notes or formulas whenever you need them.</p>
        <button class="button button-primary" type="button" data-action="add-chapter">＋ Add a chapter</button>
      </section>`}
    <div class="subject-menu"><button class="text-button" type="button" data-action="delete-subject">Delete this subject</button></div>`;
}

function chapterCard(chapter, index) {
  const topicCount = chapter.topics.length + chapter.parts.reduce((sum, part) => sum + part.topics.length, 0);
  const parts = chapter.parts.length;
  return `<article class="chapter-card">
    <button class="chapter-open" type="button" data-action="open-chapter" data-id="${escapeHtml(chapter.id)}">
      <span class="chapter-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="chapter-title">${escapeHtml(chapter.name)}</span>
      <span class="chapter-meta">${parts} ${parts === 1 ? "part" : "parts"} · ${topicCount} ${topicCount === 1 ? "topic" : "topics"}</span>
    </button>
    <span class="card-menu">
      <button class="icon-button" type="button" data-action="edit-chapter-item" data-id="${escapeHtml(chapter.id)}" aria-label="Edit ${escapeHtml(chapter.name)}">✎</button>
      <button class="icon-button" type="button" data-action="delete-chapter-item" data-id="${escapeHtml(chapter.id)}" aria-label="Delete ${escapeHtml(chapter.name)}">×</button>
    </span>
  </article>`;
}

function renderChapter(subject, chapter) {
  const directTopics = chapter.topics;
  elements.content.innerHTML = `
    <div class="breadcrumb"><button type="button" data-action="back-subject">${escapeHtml(subject.name)}</button><span>›</span><span>${escapeHtml(chapter.name)}</span></div>
    <div class="page-topline">
      <div><div class="eyebrow">${escapeHtml(subject.name.toUpperCase())} · CHAPTER</div><h1>${escapeHtml(chapter.name)}</h1>
      <p class="page-subtitle">Break this chapter into parts and keep its important things close.</p></div>
      <div class="page-actions">
        <button class="button button-outline" type="button" data-action="edit-chapter">Edit</button>
        <button class="button button-primary" type="button" data-action="add-part">＋ Part</button>
      </div>
    </div>
    <div class="section-heading"><h2>Topics in this chapter</h2><button class="button button-outline" type="button" data-action="add-chapter-topic">＋ Add topic</button></div>
    ${directTopics.length ? `<div class="topic-list">${directTopics.map(topic => topicCard(topic, "chapter")).join("")}</div>` : `<div class="inline-empty">Add chapter-wide notes, rules or formulas here.</div>`}
    <div class="section-heading"><h2>Parts <span class="chapter-meta">(${chapter.parts.length})</span></h2><button class="button button-outline" type="button" data-action="add-part">＋ Add part</button></div>
    ${chapter.parts.length ? `<div class="part-list">${chapter.parts.map(part => `
      <section class="part-card">
        <div class="part-heading"><h3>${escapeHtml(part.name)}</h3><div class="part-actions">
          <button class="icon-button" type="button" data-action="add-part-topic" data-id="${escapeHtml(part.id)}" aria-label="Add topic to ${escapeHtml(part.name)}">＋</button>
          <button class="icon-button" type="button" data-action="edit-part" data-id="${escapeHtml(part.id)}" aria-label="Edit ${escapeHtml(part.name)}">✎</button>
          <button class="icon-button" type="button" data-action="delete-part" data-id="${escapeHtml(part.id)}" aria-label="Delete ${escapeHtml(part.name)}">×</button>
        </div></div>
        <div class="part-topics">${part.topics.length ? part.topics.map(topic => topicCard(topic, "part", part.id)).join("") : `<div class="inline-empty">No topics in this part yet.</div>`}</div>
      </section>`).join("")}</div>` : `<div class="inline-empty">No parts yet. Add one to split this chapter into smaller sections.</div>`}
    <div class="subject-menu"><button class="text-button" type="button" data-action="delete-chapter">Delete this chapter</button></div>`;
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

function showEditor({ title, eyebrow = "ADD TO YOUR STUDY NEST", fields, submit, saveText = "Save" }) {
  elements.dialogTitle.textContent = title;
  elements.dialogEyebrow.textContent = eyebrow;
  elements.saveButton.textContent = saveText;
  elements.dialogFields.innerHTML = fields;
  editorSubmit = submit;
  elements.dialog.showModal();
  elements.dialog.querySelector("input, textarea, select")?.focus();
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

function openChapterEditor(subject, chapter = null) {
  showEditor({
    title: chapter ? "Edit chapter" : "Add a chapter",
    fields: textField("Chapter name", "name", chapter?.name || "", "e.g. Cell biology"),
    submit: values => {
      if (chapter) chapter.name = values.get("name").trim();
      else subject.chapters.push({ id: makeId(), name: values.get("name").trim(), parts: [], topics: [] });
      saveData();
    }
  });
}

function openPartEditor(chapter, part = null) {
  showEditor({
    title: part ? "Edit part" : "Add a part",
    fields: textField("Part name", "name", part?.name || "", "e.g. Cell structure"),
    submit: values => {
      if (part) part.name = values.get("name").trim();
      else chapter.parts.push({ id: makeId(), name: values.get("name").trim(), topics: [] });
      saveData();
    }
  });
}

function openTopicEditor(topics, topic = null) {
  let uploadedImageRemoved = false;
  let drawingCanvas;
  let drawingChanged = false;
  let clearDrawing = false;
  showEditor({
    title: topic ? "Edit topic" : "Add a topic",
    fields: `${textField("Topic name", "title", topic?.title || "", "e.g. Newton's second law")}
      <div class="field"><label for="field-kind">Type</label><select id="field-kind" name="kind">
        <option value="note" ${topic?.kind !== "formula" ? "selected" : ""}>Note / rule</option>
        <option value="formula" ${topic?.kind === "formula" ? "selected" : ""}>Formula</option>
      </select></div>
      <div class="field"><label for="field-content">Details</label><textarea id="field-content" name="content" maxlength="5000" placeholder="Write the explanation, formula, or reminder here...">${escapeHtml(topic?.content || "")}</textarea><span class="field-hint">Tip: use plain text for formulas, for example F = m × a.</span></div>
      <section class="formula-visual-fields"${topic?.kind === "formula" ? "" : " hidden"} aria-label="Formula visual aids">
        <div class="field"><label for="formula-image">Add a picture</label><input id="formula-image" name="image" type="file" accept="image/*"><span class="field-hint">Upload a photo or screenshot. It will be resized to fit on your phone.</span>
          <div id="image-preview-wrap"${topic?.image ? "" : " hidden"}>${topic?.image ? `<img class="visual-preview" src="${escapeHtml(topic.image)}" alt="Saved formula picture">` : ""}</div>
          <button id="remove-formula-image" class="text-button remove-visual"${topic?.image ? "" : " hidden"} type="button">Remove picture</button>
        </div>
        <div class="field"><label for="formula-drawing">Or draw it</label><canvas id="formula-drawing" class="drawing-canvas" width="900" height="300" aria-label="Draw your formula or diagram here"></canvas>
          <div class="drawing-controls"><span class="field-hint">Draw with your finger or mouse.</span><button id="clear-formula-drawing" class="text-button" type="button">Clear drawing</button></div>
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
        title: values.get("title").trim(),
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
  if (action === "add-chapter" && subject) openChapterEditor(subject);
  if ((action === "edit-chapter-item" || action === "delete-chapter-item") && subject) {
    const selected = subject.chapters.find(item => item.id === button.dataset.id);
    if (selected && action === "edit-chapter-item") openChapterEditor(subject, selected);
    if (selected && action === "delete-chapter-item" && confirmDelete(`Delete "${selected.name}" and all its parts and topics? This cannot be undone.`)) {
      subject.chapters = subject.chapters.filter(item => item.id !== selected.id);
      saveData();
    }
  }
  if (action === "open-chapter" && subject) { activeChapterId = button.dataset.id; render(); }
  if (action === "back-subject") { activeChapterId = null; render(); }
  if (action === "edit-chapter" && subject && chapter) openChapterEditor(subject, chapter);
  if (action === "delete-chapter" && subject && chapter && confirmDelete(`Delete "${chapter.name}" and all its parts and topics? This cannot be undone.`)) {
    subject.chapters = subject.chapters.filter(item => item.id !== chapter.id);
    activeChapterId = null;
    saveData();
  }
  if (action === "add-part" && chapter) openPartEditor(chapter);
  if (action === "edit-part" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    if (part) openPartEditor(chapter, part);
  }
  if (action === "delete-part" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    if (part && confirmDelete(`Delete "${part.name}" and all its topics? This cannot be undone.`)) {
      chapter.parts = chapter.parts.filter(item => item.id !== part.id);
      saveData();
    }
  }
  if (action === "add-chapter-topic" && chapter) openTopicEditor(chapter.topics);
  if (action === "add-part-topic" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    if (part) openTopicEditor(part.topics);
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
}

document.querySelector("#add-subject").addEventListener("click", () => openSubjectEditor());
document.querySelector("#mobile-add-subject").addEventListener("click", () => openSubjectEditor());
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
