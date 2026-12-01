const STORAGE_KEY = "study-nest-data-v1";
const THEME_KEY = "study-nest-theme";
const LANGUAGE_KEY = "study-nest-language";
const COLORS = [
  { id: "violet", name: "Violet", dot: "#8b81ed", light: "#6d63d9", lightText: "#554bc3", lightSoft: "#eeedff", dark: "#7266c2", darkText: "#c0b8ff", darkSoft: "#302d49" },
  { id: "blue", name: "Blue", dot: "#5590da", light: "#3975c2", lightText: "#2c5e9f", lightSoft: "#eaf2ff", dark: "#4777b4", darkText: "#b5d0ff", darkSoft: "#26364f" },
  { id: "teal", name: "Teal", dot: "#45a99e", light: "#26867d", lightText: "#206a64", lightSoft: "#e5f5f2", dark: "#347b73", darkText: "#a2e3db", darkSoft: "#233b3a" },
  { id: "green", name: "Green", dot: "#78a354", light: "#648b3c", lightText: "#4e712f", lightSoft: "#eef5e5", dark: "#618444", darkText: "#c4e59e", darkSoft: "#303c29" },
  { id: "orange", name: "Orange", dot: "#e3a04d", light: "#bd7826", lightText: "#985e1d", lightSoft: "#fff1df", dark: "#a36a2b", darkText: "#ffd29b", darkSoft: "#493524" },
  { id: "rose", name: "Rose", dot: "#db788d", light: "#bf5a73", lightText: "#a1445b", lightSoft: "#ffedf0", dark: "#a65269", darkText: "#ffc0cc", darkSoft: "#492d37" }
];
const BADINI_TRANSLATIONS = {
  "Study": "خوێندن",
  "Progress": "پێشڤەچوون",
  "Homework": "کارێن مالێ",
  "Settings": "ڕێکخستن",
  "SUBJECTS": "بابەت",
  "Subjects": "بابەت",
  "Your subjects": "بابەتێن تە",
  "Subject": "بابەت",
  "Add a subject": "بابەتەکێ زێدە بکە",
  "Add subject": "زێدەکرنا بابەتەکێ",
  "Add a chapter": "بەشەکێ زێدە بکە",
  "Chapter": "بەش",
  "Parts": "پشک",
  "Add part": "پشکەکێ زێدە بکە",
  "Part": "پشک",
  "Add topic": "بابەتەکێ زێدە بکە",
  "Add a topic": "بابەتەکێ زێدە بکە",
  "Topic": "بابەت",
  "Notes": "تێبینی",
  "Note / rule": "تێبینی / یاسا",
  "Formula": "فۆرمول",
  "FORMULA": "فۆرمول",
  "NOTE": "تێبینی",
  "Draw": "نەخشە بکێشە",
  "Title": "ناڤ",
  "Type": "جۆر",
  "Photo": "وێنە",
  "Draw formula": "فۆرمولێ بکێشە",
  "Remove picture": "وێنە ژێببە",
  "Clear": "پاک بکە",
  "Draw with your finger": "بە انگشتێ خۆ بکێشە",
  "Edit": "دەستکاری",
  "Done": "تەواو",
  "Edit subject": "دەستکاریا بابەتێ",
  "Edit topic": "دەستکاریا بابەتێ",
  "Edit homework": "دەستکاریا کاری مالێ",
  "Delete subject": "بابەتێ ژێببە",
  "Delete": "ژێببە",
  "Add chapter": "بەشەکێ زێدە بکە",
  "Add homework": "کاری مالێ زێدە بکە",
  "All clear": "هەموو تشت تەواوە",
  "To do": "ماوە بۆ کرن",
  "study items": "تشتێن خوێندنێ",
  "Appearance": "دیمەن",
  "Theme": "ڕەنگ",
  "Light": "روون",
  "Dark": "تاریک",
  "Auto": "خۆکار",
  "Backup": "پاشەکەفت",
  "Help": "یارمەتی",
  "Quick guide": "ڕێنماییا کورت",
  "Open quick guide": "ڕێنماییا کورت ڤەکە",
  "QUICK GUIDE": "ڕێنماییا کورت",
  "Welcome to Study Nest": "ب خێر هاتی بۆ Study Nest",
  "Three quick tips to get started.": "سێ ئامۆژگاریێن کورت بۆ دەستپێکرنێ.",
  "Your study path": "ڕێکا خوێندنا تە",
  "Add subjects, then chapters, parts, and topics.": "بابەتان زێدە بکە، پاشی بەش، پشک و بابەتان زێدە بکە.",
  "Edit and draw": "دەستکاری بکە و نەخشە بکێشە",
  "Tap Edit to add content. Draw formulas with your finger.": "بۆ زێدەکرنا ناڤەروکێ، دوگمەیا دەستکاری بکار بینە. فۆرمولان ب انگشتێ خۆ بکێشە.",
  "Keep track": "چاڤدێری بکە",
  "Mark chapters and parts complete in Progress. Add homework with due dates.": "بەش و پشک ل پێشڤەچوونێ تەواو بکە. کارێن مالێ ب رۆژا تەمامکرنێ زێدە بکە.",
  "Start studying": "دەست ب خوێندنێ بکە",
  "Download backup": "پاشەکەفتێ دابگرە",
  "Restore backup": "پاشەکەفتێ ڤەگەڕینە",
  "Language": "زمان",
  "English": "ئینگلیزی",
  "Kurdish Badini": "کوردی بادینی",
  "Save": "پاشەکەفت بکە",
  "Cancel": "هەلوەشینە",
  "Close dialog": "پەنجەرێ داخە",
  "Close subjects": "بابەتان داخە",
  "Close subject switcher": "گوهۆڕینا بابەتان داخە",
  "Open subject switcher": "گوهۆڕینا بابەتان ڤەکە",
  "Add to your study nest": "زێدە بکە بۆ خوێندنا تە",
  "ADD TO YOUR STUDY NEST": "زێدە بکە بۆ خوێندنا تە",
  "Task": "کار",
  "Due date and time": "رۆژ و دەمێ تەمامکرنێ",
  "Remind me while the app is open": "دەمێ ئەپ ڤەکریە، بیرم بخە",
  "What do you need to do?": "تو پێدڤیە چ بکەی؟",
  "Choose or type a subject": "بابەتەکێ هەلبژێرە یان بنڤیسە",
  "Optional": "ئارەزوومەندانە",
  "Subject color": "ڕەنگێ بابەتێ",
  "Formula visual aids": "یارمەتیێن وێنەیی یێن فۆرمولێ",
  "Saved formula picture": "وێنەیا فۆرمولێ یا پاشەکەفتکری",
  "Picture selected for this formula": "وێنەیا هەلبژارتی بۆ ئەڤێ فۆرمولێ",
  "Hand-drawn formula or diagram": "فۆرمول یان نەخشەیا دەستکاری",
  "Formula picture": "وێنەیا فۆرمولێ",
  "Study progress": "پێشڤەچوونا خوێندنێ",
  "Add a subject first": "سەرەتا بابەتەکێ زێدە بکە",
  "Download a backup": "پاشەکەفتێ دابگرە",
  "Restore a backup": "پاشەکەفتێ ڤەگەڕینە",
  "Backup downloaded.": "پاشەکەفت هاتە داگرتن.",
  "Backup restored.": "پاشەکەفت هاتە ڤەگەڕاندن.",
  "That file isn't valid JSON.": "ئەو فایل JSON نینە.",
  "That file isn't valid JSON": "ئەو فایل JSON نینە",
  "Couldn't save this setting.": "نەشیا ئەڤ ڕێکخستنە پاشەکەفت بکەت.",
  "Couldn't save. Your phone storage may be full.": "نەشیا پاشەکەفت بکەت؛ لەوانەیە بەرگەها تەلیفونێ تەماڤ بووبیت.",
  "Couldn't display the homework reminder.": "نەشیا ئاگەهداریا کاری مالێ نیشان بدەت.",
  "Browser notifications aren't available here.": "ئاگەهداریێن وێبگەڕێ ل ڤێرێ بەردەست نینن.",
  "Allow notifications in browser settings to get reminders.": "بۆ وەرگرتنا ئاگەهداریان، ل ڕێکخستنێن وێبگەڕێ ڕێ بدە.",
  "Choose an image file.": "فایلا وێنەیەکێ هەلبژێرە.",
  "Choose an image smaller than 12 MB.": "وێنەیەکێ بچووکتر ژ 12 MB هەلبژێرە.",
  "Couldn't open that image. Try choosing a different picture.": "نەشیا ئەو وێنە ڤەکەت؛ وێنەیەکا دی هەلبژێرە.",
  "That picture is too large to save. Try a smaller image.": "ئەو وێنە زۆر مەزنە؛ وێنەیەکا بچووکتر هەلبژێرە.",
  "Couldn't save this item.": "نەشیا ئەڤ تشتە پاشەکەفت بکەت.",
  "Saved data couldn't be read. You can try restoring a backup.": "نەشیا داتایێن پاشەکەفتکری بخوینیت؛ دەتوانی پاشەکەفتەکێ ڤەگەڕینی.",
  "That backup format isn't recognized. Choose a Study Nest JSON backup with a subjects list.": "فۆرماتێ ئەڤێ پاشەکەفتێ ناهێتە ناسین؛ پاشەکەفتەکا JSON یا Study Nest یان لیستەکا بابەتان هەلبژێرە.",
  "Some unsupported pictures were skipped.": "هندەک وێنەیێن پشتەڤانی نەکری هاتن پەڕاندن.",
  "Some homework without a readable due date was skipped.": "هندەک کارێن مالێ یێن بێ رۆژا دیار هاتن پەڕاندن.",
  "No homework due date": "رۆژا کاری مالێ نینە",
  "Overdue": "دەمێ وێ چوویە",
  "Overdue ·": "دەمێ وێ چوویە ·",
  "Due now": "دەمێ وێ ئێستایە"
};
const textSource = new WeakMap();
const attributeSource = new WeakMap();

const elements = {
  subjectList: document.querySelector("#subject-list"),
  mobileSubjects: document.querySelector("#mobile-subjects"),
  subjectDrawer: document.querySelector("#subject-drawer"),
  subjectMenuToggle: document.querySelector("#subject-menu-toggle"),
  mobileAddSubject: document.querySelector("#mobile-add-subject"),
  addSubject: document.querySelector("#add-subject"),
  sidebarStudySection: document.querySelector("#study-sidebar-section"),
  content: document.querySelector("#content"),
  mainContent: document.querySelector(".main-content"),
  dialog: document.querySelector("#editor-dialog"),
  quickGuideDialog: document.querySelector("#quick-guide-dialog"),
  form: document.querySelector("#editor-form"),
  dialogTitle: document.querySelector("#dialog-title"),
  dialogEyebrow: document.querySelector("#dialog-eyebrow"),
  dialogFields: document.querySelector("#dialog-fields"),
  saveButton: document.querySelector("#save-button"),
  toast: document.querySelector("#toast"),
  importFile: document.querySelector("#import-file")
};

const themeColor = document.querySelector('meta[name="theme-color"]');
let themePreference = readThemePreference();
let languagePreference = readLanguagePreference();
let isEditMode = false;

function isHexColor(value) {
  return typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
}

function readThemePreference() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return ["light", "dark", "system"].includes(saved) ? saved : "system";
  } catch (error) {
    console.error("Could not read your appearance preference.", error);
    return "system";
  }
}

function readLanguagePreference() {
  try {
    return localStorage.getItem(LANGUAGE_KEY) === "badini" ? "badini" : "english";
  } catch (error) {
    console.error("Could not read your language preference.", error);
    return "english";
  }
}

function shouldShowQuickGuide() {
  try {
    return localStorage.getItem("study-nest-guide-seen") !== "true" &&
      !localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.error("Could not check whether the quick guide has been seen.", error);
    return false;
  }
}

function markQuickGuideSeen() {
  try {
    localStorage.setItem("study-nest-guide-seen", "true");
  } catch (error) {
    console.error("Could not save the quick guide preference.", error);
  }
}

function openQuickGuide() {
  if (!elements.quickGuideDialog.open) elements.quickGuideDialog.showModal();
}

function localizedValue(value) {
  const trimmed = value.trim();
  const iconPrefix = trimmed.match(/^(?:＋|✎)\s*/)?.[0] || "";
  const source = trimmed.slice(iconPrefix.length);
  let translated = BADINI_TRANSLATIONS[source];
  if (!translated && source.startsWith("Backup restored. ")) {
    const warnings = source.slice("Backup restored. ".length).match(/[^.]+\./g) || [];
    translated = `${BADINI_TRANSLATIONS["Backup restored."]} ${warnings.map(warning =>
      BADINI_TRANSLATIONS[warning.trim()] || warning.trim()).join(" ")}`;
  }
  if (!translated) {
    let match = source.match(/^(Chapter|Part) (\d+)$/);
    if (match) translated = `${match[1] === "Chapter" ? "بەش" : "پشک"} ${match[2]}`;
    match = source.match(/^(\d+) (?:part|parts) · (\d+) (?:topic|topics)$/);
    if (!translated && match) translated = `${match[1]} پشک · ${match[2]} بابەت`;
    match = source.match(/^(\d+) of (\d+) chapters$/);
    if (!translated && match) translated = `${match[1]} ژ ${match[2]} بەش`;
    match = source.match(/^(\d+) of (\d+) study items$/);
    if (!translated && match) translated = `${match[1]} ژ ${match[2]} تشتێن خوێندنێ`;
    match = source.match(/^Delete Chapter (\d+)$/);
    if (!translated && match) translated = `بەش ${match[1]} ژێببە`;
    match = source.match(/^Delete part (\d+)$/i);
    if (!translated && match) translated = `پشک ${match[1]} ژێببە`;
    match = source.match(/^Delete Chapter (\d+) and all its parts and topics\? This cannot be undone\.$/);
    if (!translated && match) translated = `بەش ${match[1]} و هەمی پشک و بابەتێن وێ ژێببە؟ ئەڤ کارە ناگەڕێتەڤە.`;
    match = source.match(/^Delete Part (\d+) and all its topics\? This cannot be undone\.$/);
    if (!translated && match) translated = `پشک ${match[1]} و هەمی بابەتێن وێ ژێببە؟ ئەڤ کارە ناگەڕێتەڤە.`;
    match = source.match(/^Delete "(.+)" and everything inside it\? This cannot be undone\.$/);
    if (!translated && match) translated = `بابەتێ "${match[1]}" و هەمی تشتێن ناڤ وێ ژێببە؟ ئەڤ کارە ناگەڕێتەڤە.`;
    match = source.match(/^Delete "(.+)"\? This cannot be undone\.$/);
    if (!translated && match) translated = `"${match[1]}" ژێببە؟ ئەڤ کارە ناگەڕێتەڤە.`;
    match = source.match(/^Edit (.+)$/);
    if (!translated && match) translated = `${match[1]} دەستکاری بکە`;
    match = source.match(/^(Complete|Reopen) (.+)$/);
    if (!translated && match) translated = `${match[1] === "Complete" ? "تەواو بکە" : "دوبارە بکە"}: ${match[2]}`;
    match = source.match(/^Delete (.+)$/);
    if (!translated && match) translated = `${match[1]} ژێببە`;
  }
  if (!translated) return value;
  const start = value.indexOf(trimmed);
  return `${value.slice(0, start)}${iconPrefix}${translated}${value.slice(start + trimmed.length)}`;
}

function applyLanguage() {
  const isBadini = languagePreference === "badini";
  document.documentElement.lang = isBadini ? "ku-Arab" : "en";
  document.documentElement.dir = isBadini ? "rtl" : "ltr";
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (node.parentElement.closest("[data-user-content]")) continue;
    if (!textSource.has(node)) textSource.set(node, node.nodeValue);
    const source = textSource.get(node);
    node.nodeValue = isBadini ? localizedValue(source) : source;
  }
  const attributes = ["aria-label", "placeholder", "title", "alt"];
  document.body.querySelectorAll("*").forEach(element => {
    let sources = attributeSource.get(element);
    if (!sources) {
      sources = new Map();
      attributeSource.set(element, sources);
    }
    attributes.forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      if (!sources.has(attribute)) sources.set(attribute, element.getAttribute(attribute));
      const source = sources.get(attribute);
      element.setAttribute(attribute, isBadini ? localizedValue(source) : source);
    });
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  const subject = activeSubject();
  const subjectIndex = subject ? data.subjects.indexOf(subject) : 0;
  const palette = COLORS.find(color => color.id === subject?.color) || COLORS[Math.max(subjectIndex, 0) % COLORS.length];
  const rootStyle = document.documentElement.style;
  if (isHexColor(subject?.color)) {
    const customColor = subject.color;
    rootStyle.setProperty("--purple", isDark ? `color-mix(in srgb, ${customColor} 78%, white)` : customColor);
    rootStyle.setProperty("--purple-dark", isDark
      ? `color-mix(in srgb, ${customColor} 58%, white)`
      : `color-mix(in srgb, ${customColor} 76%, #20243a)`);
    rootStyle.setProperty("--purple-soft", isDark
      ? `color-mix(in srgb, ${customColor} 20%, #1d1e2c)`
      : `color-mix(in srgb, ${customColor} 13%, white)`);
  } else {
    rootStyle.setProperty("--purple", isDark ? palette.dark : palette.light);
    rootStyle.setProperty("--purple-dark", isDark ? palette.darkText : palette.lightText);
    rootStyle.setProperty("--purple-soft", isDark ? palette.darkSoft : palette.lightSoft);
  }
  themeColor.content = isDark ? "#141520" : "#f6f7fb";
}

function effectiveTheme(preference = themePreference) {
  return preference === "system"
    ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : preference;
}

function setThemePreference(preference) {
  themePreference = preference;
  try {
    localStorage.setItem(THEME_KEY, preference);
  } catch (error) {
    console.error("Could not save your appearance preference.", error);
    showToast("Couldn't save this setting.");
  }
  applyTheme(effectiveTheme());
  if (activeSection === "settings") {
    renderSettings();
    applyLanguage();
  }
}

function setLanguagePreference(preference) {
  if (preference !== "english" && preference !== "badini") return;
  languagePreference = preference;
  try {
    localStorage.setItem(LANGUAGE_KEY, preference);
  } catch (error) {
    console.error("Could not save your language preference.", error);
    showToast("Couldn't save this setting.");
  }
  render();
}

let startupWarning = null;
let data = loadData();
const dataNeedsMigration = normalizeData(data);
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
    return { subjects: [], homework: [] };
  }
}

function isValidData(value) {
  if (!value || typeof value !== "object" || Array.isArray(value) || !Array.isArray(value.subjects)) return false;
  if (value.homework !== undefined && (!Array.isArray(value.homework) || !value.homework.every(isValidHomework))) return false;
  return value.subjects.every(isValidSubject);
}

function isValidSubject(subject) {
  return Boolean(subject && typeof subject === "object" && typeof subject.name === "string" &&
    (subject.id === undefined || typeof subject.id === "string") &&
    (subject.color === undefined || COLORS.some(color => color.id === subject.color) || isHexColor(subject.color)) &&
    Array.isArray(subject.chapters) && subject.chapters.every(isValidChapter));
}

function isValidChapter(chapter) {
  return Boolean(chapter && typeof chapter === "object" &&
    (chapter.id === undefined || typeof chapter.id === "string") &&
    (chapter.name === undefined || typeof chapter.name === "string") &&
    (chapter.topics === undefined || Array.isArray(chapter.topics) && chapter.topics.every(isValidTopic)) &&
    (chapter.completed === undefined || typeof chapter.completed === "boolean") &&
    (chapter.parts === undefined || Array.isArray(chapter.parts) && chapter.parts.every(isValidPart)));
}

function isValidPart(part) {
  return Boolean(part && typeof part === "object" &&
    (part.id === undefined || typeof part.id === "string") &&
    (part.name === undefined || typeof part.name === "string") &&
    (part.completed === undefined || typeof part.completed === "boolean") &&
    (part.topics === undefined || Array.isArray(part.topics) && part.topics.every(isValidTopic)));
}

function normalizeData(value) {
  let changed = false;
  if (!Array.isArray(value.homework)) {
    value.homework = [];
    changed = true;
  }
  for (const subject of value.subjects) {
    if (subject.id === undefined) {
      subject.id = makeId();
      changed = true;
    }
    for (const chapter of subject.chapters) {
      if (chapter.id === undefined) {
        chapter.id = makeId();
        changed = true;
      }
      if (chapter.name === undefined) {
        chapter.name = "";
        changed = true;
      }
      if (!Array.isArray(chapter.parts)) {
        chapter.parts = [];
        changed = true;
      }
      if (chapter.completed === undefined) {
        chapter.completed = false;
        changed = true;
      }
      for (const part of chapter.parts) {
        if (part.id === undefined) {
          part.id = makeId();
          changed = true;
        }
        if (part.name === undefined) {
          part.name = "";
          changed = true;
        }
        if (part.completed === undefined) {
          part.completed = false;
          changed = true;
        }
        if (!Array.isArray(part.topics)) {
          part.topics = [];
          changed = true;
        }
      }
      if (Array.isArray(chapter.topics)) {
        if (chapter.topics.length) {
          if (!chapter.parts.length) chapter.parts.push({ id: makeId(), name: "", completed: false, topics: [] });
          chapter.parts[0].topics.push(...chapter.topics);
        }
        delete chapter.topics;
        changed = true;
      }
    }
  }
  return changed;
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

function normalizeBackup(parsed) {
  const candidates = [];
  if (typeof parsed === "string") {
    try {
      candidates.push(JSON.parse(parsed.replace(/^\uFEFF/, "")));
    } catch (error) {
      console.warn("Could not read the backup's JSON text.", error);
    }
  } else candidates.push(parsed);
  const wrapperKeys = ["data", "backup", "studyNest", "StudyNest", "studyNestData", "studyNestBackup", "backupData", "backupContents", "studyData", "exportedData", "payload", "study-nest", STORAGE_KEY];
  for (let index = 0; index < candidates.length; index += 1) {
    const candidate = candidates[index];
    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) continue;
    wrapperKeys.forEach(key => {
      const wrapped = candidate[key];
      if (typeof wrapped === "string") {
        try {
          candidates.push(JSON.parse(wrapped.replace(/^\uFEFF/, "")));
        } catch (error) {
          console.warn(`Could not read nested backup data at "${key}".`, error);
        }
      } else if (wrapped && typeof wrapped === "object") {
        candidates.push(wrapped);
      }
    });
  }
  const sources = candidates.filter(candidate => candidate && typeof candidate === "object" &&
    !Array.isArray(candidate) && Array.isArray(candidate.subjects) &&
    candidate.subjects.every(item => item && typeof item === "object" && !Array.isArray(item)));
  let emptyBackup = null;
  for (const source of sources) {
    const restored = normalizeBackupCandidate(source);
    if (restored?.data.subjects.length) return restored;
    if (restored) emptyBackup = restored;
  }
  return emptyBackup;
}

function normalizeBackupCandidate(source) {
  const backup = { subjects: [], homework: [] };
  const warnings = { removedMedia: false, skippedHomework: false };
  for (const [subjectIndex, item] of source.subjects.entries()) {
    const name = typeof item.name === "string" ? item.name : typeof item.title === "string" ? item.title : `Subject ${subjectIndex + 1}`;
    const color = COLORS.some(option => option.id === item.color) || isHexColor(item.color)
      ? item.color
      : COLORS[subjectIndex % COLORS.length].dot;
    const chapters = item.chapters === undefined ? [] : item.chapters;
    if (!Array.isArray(chapters)) return null;
    const subject = { id: typeof item.id === "string" ? item.id : makeId(), name, color, chapters: [] };
    for (const oldChapter of chapters) {
      if (!oldChapter || typeof oldChapter !== "object" || Array.isArray(oldChapter)) return null;
      const oldParts = oldChapter.parts === undefined ? [] : oldChapter.parts;
      if (!Array.isArray(oldParts)) return null;
      const chapter = {
        id: typeof oldChapter.id === "string" ? oldChapter.id : makeId(),
        name: typeof oldChapter.name === "string" ? oldChapter.name : "",
        completed: oldChapter.completed === true,
        parts: []
      };
      for (const oldPart of oldParts) {
        if (!oldPart || typeof oldPart !== "object" || Array.isArray(oldPart)) return null;
        const oldTopics = oldPart.topics === undefined ? [] : oldPart.topics;
        if (!Array.isArray(oldTopics)) return null;
        const part = {
          id: typeof oldPart.id === "string" ? oldPart.id : makeId(),
          name: typeof oldPart.name === "string" ? oldPart.name : "",
          completed: oldPart.completed === true,
          topics: []
        };
        for (const oldTopic of oldTopics) {
          const topic = normalizeBackupTopic(oldTopic, warnings);
          if (!topic) return null;
          part.topics.push(topic);
        }
        chapter.parts.push(part);
      }
      const oldChapterTopics = oldChapter.topics === undefined ? [] : oldChapter.topics;
      if (!Array.isArray(oldChapterTopics)) return null;
      if (oldChapterTopics.length) {
        if (!chapter.parts.length) chapter.parts.push({ id: makeId(), name: "", completed: false, topics: [] });
        for (const oldTopic of oldChapterTopics) {
          const topic = normalizeBackupTopic(oldTopic, warnings);
          if (!topic) return null;
          chapter.parts[0].topics.push(topic);
        }
      }
      subject.chapters.push(chapter);
    }
    backup.subjects.push(subject);
  }

  if (source.homework != null && !Array.isArray(source.homework)) return null;
  for (const oldItem of source.homework || []) {
    const item = normalizeBackupHomework(oldItem);
    if (!item) {
      warnings.skippedHomework = true;
      continue;
    }
    backup.homework.push(item);
  }
  return isValidData(backup) ? { data: backup, warnings } : null;
}

function normalizeBackupTopic(item, warnings) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return null;
  const kind = item.kind === "formula" || item.type === "formula" ? "formula" : "note";
  const title = typeof item.title === "string" ? item.title : typeof item.name === "string" ? item.name : kind === "formula" ? "Formula" : "Note";
  const content = typeof item.content === "string" ? item.content
    : typeof item.text === "string" ? item.text : typeof item.notes === "string" ? item.notes : "";
  const topic = { id: typeof item.id === "string" ? item.id : makeId(), title, content, kind };
  for (const key of ["image", "drawing"]) {
    if (item[key] === undefined || item[key] === "") continue;
    if (typeof item[key] === "string" && item[key].length <= 1200000 && /^data:image\/(?:jpeg|png|webp);base64,/.test(item[key])) {
      topic[key] = item[key];
    } else {
      warnings.removedMedia = true;
    }
  }
  return topic;
}

function normalizeBackupHomework(item) {
  if (!item || typeof item !== "object" || Array.isArray(item)) return null;
  const title = typeof item.title === "string" ? item.title
    : typeof item.task === "string" ? item.task : typeof item.name === "string" ? item.name : "Homework";
  const subject = typeof item.subject === "string" ? item.subject
    : typeof item.subjectName === "string" ? item.subjectName : "Other";
  const dueValue = item.dueAt ?? item.dueDate ?? item.due ?? item.date;
  const dueDate = dueValue === undefined ? null : new Date(dueValue);
  if (!dueDate || Number.isNaN(dueDate.getTime())) return null;
  return {
    id: typeof item.id === "string" ? item.id : makeId(),
    title,
    subject,
    dueAt: dueDate.toISOString(),
    completed: item.completed === true || item.done === true,
    remind: item.remind === true
  };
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
  const showsSubjects = activeSection === "study" || activeSection === "progress";
  elements.sidebarStudySection.hidden = !showsSubjects;
  elements.subjectMenuToggle.hidden = !showsSubjects;
  elements.addSubject.hidden = !isEditMode;
  elements.mobileAddSubject.hidden = !isEditMode;
  if (!showsSubjects) closeSubjectDrawer();
  if (activeSection === "homework") renderHomework();
  else if (activeSection === "progress") renderProgress();
  else if (activeSection === "settings") renderSettings();
  else {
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
  applyTheme(effectiveTheme());
  scheduleHomeworkReminders();
  applyLanguage();
}

function selectSection(section) {
  activeSection = section;
  isEditMode = false;
  closeSubjectDrawer();
  if (section !== "study") activeChapterId = null;
  elements.mainContent.scrollTop = 0;
  render();
}

function renderSubjects() {
  elements.subjectList.innerHTML = "";
  elements.mobileSubjects.innerHTML = "";
  data.subjects.forEach((subject, index) => {
    const color = COLORS.find(option => option.id === subject.color) || COLORS[index % COLORS.length];
    const dot = isHexColor(subject.color) ? subject.color : color.dot;
    const active = subject.id === activeSubjectId;
    const subjectContent = className => `<button class="${className}${active ? " active" : ""}" type="button" data-action="select-subject" data-id="${escapeHtml(subject.id)}">
      <span class="subject-dot" style="--dot:${dot}"></span><span data-user-content>${escapeHtml(subject.name)}</span>
    </button>`;
    const swipe = (className, rowClass) => swipeItem(subjectContent(className), "delete-subject-item", subject.id, `Delete ${subject.name}`, rowClass);
    elements.subjectList.insertAdjacentHTML("beforeend", swipe("subject-item", "subject-swipe-row"));
    elements.mobileSubjects.insertAdjacentHTML("beforeend", swipe("mobile-subject", "subject-swipe-row"));
  });
}

function selectSubject(id) {
  closeSubjectDrawer();
  activeSubjectId = id;
  activeChapterId = null;
  render();
}

function openSubjectDrawer() {
  elements.subjectDrawer.hidden = false;
  elements.subjectMenuToggle.setAttribute("aria-expanded", "true");
  document.querySelector("#close-subject-menu").focus();
}

function closeSubjectDrawer() {
  elements.subjectDrawer.hidden = true;
  elements.subjectMenuToggle.setAttribute("aria-expanded", "false");
}

function swipeItem(content, action, id, label, extraClass = "", parentId = null) {
  const parentAttribute = parentId ? ` data-chapter-id="${escapeHtml(parentId)}"` : "";
  const deleteAction = isEditMode ? `<div class="swipe-delete-tray">
    <button class="swipe-delete-button" type="button" data-action="${action}" data-id="${escapeHtml(id)}"${parentAttribute} aria-label="${escapeHtml(label)}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/></svg>
    </button>
  </div>` : "";
  return `<div class="swipe-row ${extraClass}" data-swipe-enabled="${isEditMode}">${deleteAction}<div class="swipe-surface">${content}</div></div>`;
}

function renderWelcome() {
  elements.content.innerHTML = `
    <div class="page-topline">
      <h1>Your subjects</h1>${editModeButton()}
    </div>
    <section class="empty-state">
      <div class="empty-illustration" aria-hidden="true">▤</div>
      <h2>Add a subject</h2>
      ${isEditMode ? `<button class="button button-primary" type="button" data-action="add-subject">＋ Add subject</button>` : ""}
    </section>`;
}

function renderSubject(subject) {
  const chapterCount = subject.chapters.length;
  elements.content.innerHTML = `
    <div class="page-topline">
      <div><h1 data-user-content>${escapeHtml(subject.name)}</h1></div>
      <div class="page-actions">
        ${editModeButton()}
        ${isEditMode ? `<button class="icon-button" type="button" data-action="edit-subject" aria-label="Edit subject">✎</button>
        <button class="button button-primary" type="button" data-action="add-chapter">＋ Add chapter</button>` : ""}
      </div>
    </div>
    ${chapterCount ? `<div class="chapter-grid">${subject.chapters.map((chapter, index) => chapterCard(chapter, index)).join("")}</div>` : `
      <section class="empty-state">
        <div class="empty-illustration" aria-hidden="true">▤</div>
        <h2>Add a chapter</h2>
      </section>`}
    `;
}

function chapterCard(chapter, index) {
  const topicCount = chapter.parts.reduce((sum, part) => sum + part.topics.length, 0);
  const parts = chapter.parts.length;
  return swipeItem(`<article class="chapter-card">
    <button class="chapter-open" type="button" data-action="open-chapter" data-id="${escapeHtml(chapter.id)}">
      <span class="chapter-number">${index + 1}</span>
      <span class="chapter-title">Chapter</span>
      <span class="chapter-meta">${parts} ${parts === 1 ? "part" : "parts"} · ${topicCount} ${topicCount === 1 ? "topic" : "topics"}</span>
    </button>
  </article>`, "delete-chapter-item", chapter.id, `Delete Chapter ${index + 1}`, "chapter-swipe-row");
}

function renderChapter(subject, chapter) {
  const chapterLabel = `Chapter ${subject.chapters.indexOf(chapter) + 1}`;
  elements.content.innerHTML = `
    <div class="breadcrumb"><button type="button" data-action="back-subject"><span data-user-content>${escapeHtml(subject.name)}</span></button><span>›</span><span>${chapterLabel}</span></div>
    <div class="page-topline">
      <div><h1>${chapterLabel}</h1></div>
      <div class="page-actions">
        ${editModeButton()}
      </div>
    </div>
    <div class="section-heading"><h2>Parts</h2>${isEditMode ? `<button class="button button-primary" type="button" data-action="add-part">＋ Add part</button>` : ""}</div>
    ${chapter.parts.length ? `<div class="part-list">${chapter.parts.map((part, index) => swipeItem(`
      <section class="part-card">
        <div class="part-heading"><h3>Part ${index + 1}</h3>${isEditMode ? `<div class="part-actions">
          <button class="button button-quiet" type="button" data-action="add-part-topic" data-id="${escapeHtml(part.id)}">＋ Add topic</button>
          <button class="button button-outline" type="button" data-action="add-part-formula" data-id="${escapeHtml(part.id)}">✎ Draw</button>
        </div>` : ""}
        </div>
        <div class="part-topics">${part.topics.map(topic => topicCard(topic, "part", part.id)).join("")}</div>
      </section>`, "delete-part", part.id, `Delete part ${index + 1}`, "part-swipe-row", chapter.id)).join("")}</div>` : `<section class="empty-state parts-empty">
        <div class="empty-illustration" aria-hidden="true">▤</div>
        <h2>Add a part</h2>
      </section>`}`;
}

function formatDueDate(dueAt) {
  return new Intl.DateTimeFormat(languagePreference === "badini" ? "ku-Arab-IQ" : undefined, {
    month: "short", day: "numeric", hour: "numeric", minute: "2-digit"
  }).format(new Date(dueAt));
}

function homeworkCard(item) {
  const overdue = !item.completed && Date.parse(item.dueAt) < Date.now();
  return swipeItem(`<article class="homework-card${item.completed ? " completed" : ""}">
    <button class="homework-check${item.completed ? " checked" : ""}" type="button" data-action="toggle-homework" data-id="${escapeHtml(item.id)}" aria-label="${item.completed ? "Reopen" : "Complete"} ${escapeHtml(item.title)}">${item.completed ? "✓" : ""}</button>
    <div class="homework-details">
      <h2 data-user-content>${escapeHtml(item.title)}</h2>
      <span class="homework-subject" data-user-content>${escapeHtml(item.subject)}</span>
      <time class="homework-due${overdue ? " overdue" : ""}" datetime="${escapeHtml(item.dueAt)}">${overdue ? "Overdue · " : ""}${formatDueDate(item.dueAt)}</time>
    </div>
    ${isEditMode ? `<div class="homework-actions">
      <button class="icon-button" type="button" data-action="edit-homework" data-id="${escapeHtml(item.id)}" aria-label="Edit ${escapeHtml(item.title)}">✎</button>
    </div>` : ""}
  </article>`, "delete-homework", item.id, `Delete ${item.title}`, "homework-swipe-row");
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
      <div class="page-actions">${editModeButton()}${isEditMode ? `<button class="button button-primary" type="button" data-action="add-homework">＋ Add homework</button>` : ""}</div>
    </div>
    ${allItems.length ? `<div class="homework-list">${pending.length ? `<section><h2 class="homework-group-title">To do</h2>${pending.map(homeworkCard).join("")}</section>` : ""}
      ${completed.length ? `<section><h2 class="homework-group-title">Done</h2>${completed.map(homeworkCard).join("")}</section>` : ""}</div>` : `
      <section class="empty-state homework-empty">
        <div class="empty-illustration" aria-hidden="true">✓</div>
        <h2>All clear</h2>
      </section>`}`;
}

function renderProgress() {
  const subject = activeSubject();
  if (!subject) {
    elements.content.innerHTML = `<div class="page-topline"><h1>Progress</h1>${editModeButton()}</div>
      <section class="empty-state"><div class="empty-illustration" aria-hidden="true">◴</div>
        <h2>Add a subject first</h2>${isEditMode ? `<button class="button button-primary" type="button" data-action="add-subject">Add subject</button>` : ""}
      </section>`;
    return;
  }
  const total = subject.chapters.reduce((count, chapter) => count + 1 + chapter.parts.length, 0);
  const completed = subject.chapters.reduce((count, chapter) =>
    count + Number(chapter.completed) + chapter.parts.filter(part => part.completed).length, 0);
  const percent = total ? Math.round(completed / total * 100) : 0;
  const progressRows = subject.chapters.map((chapter, chapterIndex) => {
    const chapterRow = swipeItem(`
      <button class="progress-chapter${chapter.completed ? " complete" : ""}" type="button" data-action="toggle-chapter-complete" data-id="${escapeHtml(chapter.id)}" aria-pressed="${chapter.completed}">
        <span class="progress-check">${chapter.completed ? "✓" : ""}</span><span>Chapter ${chapterIndex + 1}</span>
      </button>`, "delete-chapter-item", chapter.id, `Delete Chapter ${chapterIndex + 1}`, "progress-swipe-row");
    const partRows = chapter.parts.map((part, partIndex) => swipeItem(`
      <button class="progress-part${part.completed ? " complete" : ""}" type="button" data-action="toggle-part-complete" data-id="${escapeHtml(part.id)}" data-chapter-id="${escapeHtml(chapter.id)}" aria-pressed="${part.completed}">
        <span class="progress-check">${part.completed ? "✓" : ""}</span><span>Part ${partIndex + 1}</span>
      </button>`, "delete-part", part.id, `Delete part ${partIndex + 1}`, "progress-part-swipe-row", chapter.id)).join("");
    return `<section class="progress-branch">${chapterRow}${partRows ? `<div class="progress-parts">${partRows}</div>` : ""}</section>`;
  }).join("");
  elements.content.innerHTML = `
    <div class="page-topline"><h1>Progress</h1><div class="page-actions">
      <span class="progress-subject" data-user-content>${escapeHtml(subject.name)}</span>${editModeButton()}
      ${isEditMode ? `<button class="button button-primary" type="button" data-action="add-chapter">＋ Add chapter</button>` : ""}
    </div></div>
    <section class="progress-summary">
      <div class="progress-summary-label"><strong>${percent}%</strong><span>${completed} of ${total} study items</span></div>
      <div class="progress-track" role="progressbar" aria-label="Study progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}">
        <span style="width:${percent}%"></span>
      </div>
    </section>
    ${total ? `<div class="progress-chapters">${progressRows}</div>` : `<section class="empty-state">
        <h2>Add a chapter</h2>
      </section>`}`;
}

function renderSettings() {
  elements.content.innerHTML = `
    <div class="page-topline"><h1>Settings</h1></div>
    <section class="settings-card">
      <h2>Language</h2>
      <div class="settings-row">
        <span>Language</span>
        <div class="theme-options" role="group" aria-label="Language">
          <button class="theme-choice${languagePreference === "english" ? " active" : ""}" type="button" data-action="set-language" data-language="english" aria-pressed="${languagePreference === "english"}">English</button>
          <button class="theme-choice${languagePreference === "badini" ? " active" : ""}" type="button" data-action="set-language" data-language="badini" aria-pressed="${languagePreference === "badini"}">Kurdish Badini</button>
        </div>
      </div>
    </section>
    <section class="settings-card">
      <h2>Appearance</h2>
      <div class="settings-row">
        <span>Theme</span>
        <div class="theme-options" role="group" aria-label="Theme">
          <button class="theme-choice${themePreference === "light" ? " active" : ""}" type="button" data-action="set-theme" data-theme="light" aria-pressed="${themePreference === "light"}">Light</button>
          <button class="theme-choice${themePreference === "dark" ? " active" : ""}" type="button" data-action="set-theme" data-theme="dark" aria-pressed="${themePreference === "dark"}">Dark</button>
          <button class="theme-choice${themePreference === "system" ? " active" : ""}" type="button" data-action="set-theme" data-theme="system" aria-pressed="${themePreference === "system"}">Auto</button>
        </div>
      </div>
    </section>
    <section class="settings-card">
      <h2>Backup</h2>
      <div class="settings-actions">
        <button class="button button-outline" type="button" data-action="export-data">Download backup</button>
        <button class="button button-outline" type="button" data-action="import-data">Restore backup</button>
      </div>
    </section>
    <section class="settings-card">
      <h2>Help</h2>
      <button class="button button-outline" type="button" data-action="open-guide">Open quick guide</button>
    </section>`;
}

function editModeButton() {
  return `<button class="edit-mode-button${isEditMode ? " active" : ""}" type="button" data-action="toggle-edit-mode" aria-pressed="${isEditMode}">${isEditMode ? "Done" : "Edit"}</button>`;
}

function topicCard(topic, location, partId = "") {
  const kindLabel = topic.kind === "formula" ? "FORMULA" : "NOTE";
  const visuals = [topic.image, topic.drawing].filter(Boolean).map((visual, index) =>
    `<img class="topic-visual" src="${escapeHtml(visual)}" alt="${index ? "Hand-drawn formula or diagram" : "Formula picture"}">`).join("");
  return `<article class="topic-card">
    <div class="topic-card-header"><div class="topic-title-wrap"><span class="topic-type${topic.kind === "formula" ? " formula" : ""}">${kindLabel}</span><h3 class="topic-title" data-user-content>${escapeHtml(topic.title)}</h3></div>
      ${isEditMode ? `<div class="part-actions">
        <button class="icon-button" type="button" data-action="edit-topic" data-id="${escapeHtml(topic.id)}" data-location="${location}" data-part-id="${escapeHtml(partId)}" aria-label="Edit ${escapeHtml(topic.title)}">✎</button>
        <button class="icon-button" type="button" data-action="delete-topic" data-id="${escapeHtml(topic.id)}" data-location="${location}" data-part-id="${escapeHtml(partId)}" aria-label="Delete ${escapeHtml(topic.title)}">×</button>
      </div>` : ""}
    </div>
    <div class="topic-content${topic.kind === "formula" ? " formula-content" : ""}" data-user-content>${escapeHtml(topic.content)}</div>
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
  applyLanguage();
  if (focusFirst) elements.dialog.querySelector("input, textarea, select")?.focus();
}

function textField(label, name, value = "", placeholder = "", required = true) {
  return `<div class="field"><label for="field-${name}">${label}</label><input id="field-${name}" name="${name}" value="${escapeHtml(value)}" placeholder="${escapeHtml(placeholder)}" ${required ? "required" : ""} maxlength="100"></div>`;
}

function colorOptions(selectedColor) {
  const selectedPalette = COLORS.find(color => color.id === selectedColor);
  const selected = isHexColor(selectedColor) ? selectedColor : selectedPalette?.dot || COLORS[0].dot;
  return `<div class="field"><label for="field-color">Subject color</label><input id="field-color" name="color" type="color" value="${selected}"></div>`;
}

function openSubjectEditor(subject = null) {
  const subjectIndex = subject ? data.subjects.indexOf(subject) : data.subjects.length;
  const defaultColor = subject?.color || COLORS[Math.max(subjectIndex, 0) % COLORS.length].dot;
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
  subject.chapters.push({ id: makeId(), name: "", parts: [], completed: false });
  saveData();
}

function addPart(chapter) {
  chapter.parts.push({ id: makeId(), name: "", topics: [], completed: false });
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
  applyLanguage();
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
      body: `${item.subject} · ${localizedValue("Due now")}`,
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
  return window.confirm(languagePreference === "badini" ? localizedValue(message) : message);
}

function handleAction(button) {
  const action = button.dataset.action;
  const subject = activeSubject();
  const chapter = activeChapter();
  if (action === "toggle-edit-mode") {
    isEditMode = !isEditMode;
    render();
  }
  if (action === "close-subject-drawer") closeSubjectDrawer();
  if (action === "select-subject") selectSubject(button.dataset.id);
  if (action === "add-subject") openSubjectEditor();
  if (action === "edit-subject" && subject) openSubjectEditor(subject);
  if (action === "delete-subject-item" || action === "delete-subject") {
    const selected = data.subjects.find(item => item.id === button.dataset.id) || subject;
    if (selected && confirmDelete(`Delete "${selected.name}" and everything inside it? This cannot be undone.`)) {
      data.subjects = data.subjects.filter(item => item.id !== selected.id);
      if (activeSubjectId === selected.id) {
        activeSubjectId = data.subjects[0]?.id ?? null;
        activeChapterId = null;
      }
      saveData();
    }
  }
  if (action === "add-chapter" && subject) addChapter(subject);
  if ((action === "delete-chapter-item" || action === "delete-chapter") && subject) {
    const selected = subject.chapters.find(item => item.id === button.dataset.id) || chapter;
    const number = subject.chapters.indexOf(selected) + 1;
    if (selected && confirmDelete(`Delete Chapter ${number} and all its parts and topics? This cannot be undone.`)) {
      subject.chapters = subject.chapters.filter(item => item.id !== selected.id);
      if (activeChapterId === selected.id) activeChapterId = null;
      saveData();
    }
  }
  if (action === "open-chapter" && subject) { activeChapterId = button.dataset.id; render(); }
  if (action === "back-subject") { activeChapterId = null; render(); }
  if (action === "toggle-chapter-complete" && subject) {
    const selected = subject.chapters.find(item => item.id === button.dataset.id);
    if (selected) {
      selected.completed = !selected.completed;
      saveData();
    }
  }
  if (action === "add-part" && chapter) addPart(chapter);
  if (action === "toggle-part-complete" && subject) {
    const parent = subject.chapters.find(item => item.id === button.dataset.chapterId);
    const selected = parent?.parts.find(item => item.id === button.dataset.id);
    if (selected) {
      selected.completed = !selected.completed;
      saveData();
    }
  }
  if (action === "delete-part" && subject) {
    const parent = subject.chapters.find(item => item.id === button.dataset.chapterId) || chapter;
    const part = parent?.parts.find(item => item.id === button.dataset.id);
    const number = parent?.parts.indexOf(part) + 1;
    if (part && parent && confirmDelete(`Delete Part ${number} and all its topics? This cannot be undone.`)) {
      parent.parts = parent.parts.filter(item => item.id !== part.id);
      saveData();
    }
  }
  if (action === "add-part-topic" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    if (part) openTopicEditor(part.topics);
  }
  if (action === "add-part-formula" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    if (part) openTopicEditor(part.topics, null, "formula");
  }
  if ((action === "edit-topic" || action === "delete-topic") && chapter) {
    const topics = chapter.parts.find(part => part.id === button.dataset.partId)?.topics;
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
  if (action === "set-theme") setThemePreference(button.dataset.theme);
  if (action === "set-language") setLanguagePreference(button.dataset.language);
  if (action === "export-data") downloadBackup();
  if (action === "import-data") elements.importFile.click();
  if (action === "open-guide") openQuickGuide();
  if (action === "close-guide") elements.quickGuideDialog.close();
}

document.querySelector("#add-subject").addEventListener("click", () => openSubjectEditor());
elements.mobileAddSubject.addEventListener("click", () => {
  closeSubjectDrawer();
  openSubjectEditor();
});
elements.subjectMenuToggle.addEventListener("click", () => {
  if (elements.subjectDrawer.hidden) openSubjectDrawer();
  else closeSubjectDrawer();
});
document.querySelector("#close-subject-menu").addEventListener("click", closeSubjectDrawer);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !elements.subjectDrawer.hidden) closeSubjectDrawer();
});
document.querySelectorAll("[data-section-target]").forEach(button => {
  button.addEventListener("click", () => selectSection(button.dataset.sectionTarget));
});
document.body.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (button) handleAction(button);
});
let swipeStart = null;
document.body.addEventListener("pointerdown", event => {
  const row = event.target.closest(".swipe-row[data-swipe-enabled='true']");
  if (event.target.closest(".swipe-delete-button")) {
    const openRow = event.target.closest(".swipe-row");
    if (openRow) delete openRow.dataset.suppressClick;
    return;
  }
  if (!row || event.button !== 0) return;
  document.querySelectorAll(".swipe-row.delete-revealed").forEach(openRow => {
    if (openRow !== row) {
      openRow.classList.remove("delete-revealed");
      delete openRow.dataset.swipeDirection;
    }
  });
  swipeStart = { row, x: event.clientX, y: event.clientY };
});
document.body.addEventListener("pointerup", event => {
  if (!swipeStart) return;
  const { row, x, y } = swipeStart;
  swipeStart = null;
  const distanceX = event.clientX - x;
  const distanceY = event.clientY - y;
  if (Math.abs(distanceX) > 56 && Math.abs(distanceX) > Math.abs(distanceY) * 1.4) {
    row.classList.add("delete-revealed");
    row.dataset.swipeDirection = distanceX < 0 ? "left" : "right";
    row.dataset.suppressClick = "true";
    window.setTimeout(() => { delete row.dataset.suppressClick; }, 250);
  }
});
document.body.addEventListener("pointercancel", () => { swipeStart = null; });
document.body.addEventListener("click", event => {
  const row = event.target.closest(".swipe-row");
  if (!row) return;
  if (row.dataset.suppressClick) {
    delete row.dataset.suppressClick;
    event.preventDefault();
    event.stopImmediatePropagation();
    return;
  }
  if (row.classList.contains("delete-revealed") && !event.target.closest(".swipe-delete-button")) {
    row.classList.remove("delete-revealed");
    delete row.dataset.swipeDirection;
  }
}, true);
elements.form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!elements.form.reportValidity()) return;
  const values = new FormData(elements.form);
  try {
    const saved = await editorSubmit?.(values);
    if (saved !== false) elements.dialog.close();
  } catch (error) {
    console.error("Could not save this item.", error);
    showToast(error instanceof Error ? error.message : "Couldn't save this item.");
  }
});
elements.dialog.querySelectorAll(".close-button, .cancel-button").forEach(button => button.addEventListener("click", () => elements.dialog.close()));
elements.dialog.addEventListener("click", event => {
  if (event.target === elements.dialog) elements.dialog.close();
});
elements.quickGuideDialog.addEventListener("close", markQuickGuideSeen);
elements.quickGuideDialog.addEventListener("click", event => {
  if (event.target === elements.quickGuideDialog) elements.quickGuideDialog.close();
});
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
    const parsed = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
    const restored = normalizeBackup(parsed);
    if (!restored) throw new Error("That backup format isn't recognized. Choose a Study Nest JSON backup with a subjects list.");
    if (confirmDelete("Replace all saved study and homework data with this backup?")) {
      const previousData = data;
      const previousSubjectId = activeSubjectId;
      const previousChapterId = activeChapterId;
      data = restored.data;
      normalizeData(data);
      activeSubjectId = data.subjects[0]?.id ?? null;
      activeChapterId = null;
      if (saveData()) {
        const warnings = [];
        if (restored.warnings.removedMedia) warnings.push("Some unsupported pictures were skipped.");
        if (restored.warnings.skippedHomework) warnings.push("Some homework without a readable due date was skipped.");
        showToast(warnings.length ? `Backup restored. ${warnings.join(" ")}` : "Backup restored.");
      }
      else {
        data = previousData;
        activeSubjectId = previousSubjectId;
        activeChapterId = previousChapterId;
        render();
      }
    }
  } catch (error) {
    console.error("Could not restore study backup.", error);
    showToast(error instanceof SyntaxError ? "That file isn't valid JSON." : error.message);
  } finally {
    elements.importFile.value = "";
  }
});

if (dataNeedsMigration) saveData();
else render();
if (startupWarning) showToast(startupWarning);
if (shouldShowQuickGuide()) openQuickGuide();

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
systemTheme.addEventListener?.("change", event => {
  if (themePreference === "system") applyTheme(event.matches ? "dark" : "light");
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(error => {
      console.error("Could not enable offline support.", error);
    });
  });
}
