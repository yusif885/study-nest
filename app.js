const STORAGE_KEY = "study-nest-data-v1";
const RECOVERY_STORAGE_KEY = "study-nest-data-recovery-v1";
const MAX_RECOVERY_COPY_LENGTH = 500000;
const INDEXED_DB_NAME = "study-nest-storage";
const INDEXED_DB_VERSION = 1;
const INDEXED_DB_STORE = "snapshots";
const THEME_KEY = "study-nest-theme";
const LANGUAGE_KEY = "study-nest-language";
const COLORS = [
  { id: "violet", name: "Violet", dot: "#8b81ed", light: "#6d63d9", lightSoft: "#eeedff", dark: "#7266c2", darkSoft: "#302d49" },
  { id: "blue", name: "Blue", dot: "#5590da", light: "#3975c2", lightSoft: "#eaf2ff", dark: "#4777b4", darkSoft: "#26364f" },
  { id: "teal", name: "Teal", dot: "#45a99e", light: "#26867d", lightSoft: "#e5f5f2", dark: "#347b73", darkSoft: "#233b3a" },
  { id: "green", name: "Green", dot: "#78a354", light: "#648b3c", lightSoft: "#eef5e5", dark: "#618444", darkSoft: "#303c29" },
  { id: "orange", name: "Orange", dot: "#e3a04d", light: "#bd7826", lightSoft: "#fff1df", dark: "#a36a2b", darkSoft: "#493524" },
  { id: "rose", name: "Rose", dot: "#db788d", light: "#bf5a73", lightSoft: "#ffedf0", dark: "#a65269", darkSoft: "#492d37" }
];
const icons = Object.freeze({
  book: '<path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13h-5a4 4 0 0 0-4 3 4 4 0 0 0-4-3z"/>',
  progress: '<path d="M21 12a9 9 0 1 1-9-9v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
  homework: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m8 12 3 3 5-6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  settings: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  close: '<path d="m18 6-12 12"/><path d="m6 6 12 12"/>',
  arrowLeft: '<path d="m15 18-6-6 6-6"/><path d="M20 12H9"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5"/><path d="M14 11v5"/>',
  refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12"/><path d="M4 12l2.8 5a7 7 0 0 0 11.6-2"/>',
  cloud: '<path d="M20 16.2A4.5 4.5 0 0 0 18 7.5h-1.3A6 6 0 1 0 5 15.5"/>',
  bookOpen: '<path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13h-5a4 4 0 0 0-4 3 4 4 0 0 0-4-3z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 20h16"/>',
  upload: '<path d="M12 21V9m-5 5 5-5 5 5M4 4h16"/>',
  up: '<path d="m5 12 7-7 7 7M12 5v14"/>',
  down: '<path d="m5 12 7 7 7-7M12 19V5"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-2"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h2"/>'
});

function icon(name, className = "icon") {
  const paths = icons[name];
  if (!paths) throw new Error(`Unknown icon: ${name}`);
  const directional = ["arrowLeft", "chevronRight"].includes(name) ? " icon-directional" : "";
  return `<svg class="${className}${directional}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function hydrateStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach(element => {
    element.innerHTML = icon(element.dataset.icon);
  });
}
const BADINI_TRANSLATIONS = {
  "Study": "خوێندن",
  "Choose subject": "بابەتەکێ هەلبژێرە",
  "Start by adding a subject for your course.": "سەرەتا بابەتەکێ بۆ وانەکەت زێدە بکە.",
  "Your study space starts here": "جهێ خوێندنا تە ل ڤێرێ دەست پێدکەت",
  "Study data needs recovery": "داتایێن خوێندنێ پێدڤی ب ڤەگەڕاندنێ دکەن",
  "The app couldn't read its saved data. It hasn't overwritten it. Try recovery or restore a downloaded backup.": "ئەپێ نەشیا داتایێن پاشەکەفتکری بخوینیت. ئەو داتایە نەهاتیە گوهۆڕین. هەوڵا ڤەگەڕاندنێ بدە یان پاشەکەفتەکا داگرتی ڤەگەڕێنە.",
  "Study Nest couldn't read saved data. Your saved data has not been changed.": "Study Nest نەشیا داتایێن پاشەکەفتکری بخوینیت. داتایێن تە نەهاتییە گوهۆڕین.",
  "Study data recovered from its backup copy.": "داتایێن خوێندنێ ژ پاشەکەفتا دووەم هاتن ڤەگەڕاندن.",
  "Changes are saved in the recovery copy; the main copy could not be updated.": "گوهۆڕین هاتن پاشەکەفتکرن، لێ نەشیا پاشەکەفتا سەرەکی نوو بکەت.",
  "Study data was saved, but its extra recovery copy could not be updated.": "داتایێن خوێندنێ هاتن پاشەکەفتکرن، لێ نەشیا پاشەکەفتا ڤەگەڕاندنێ نوو بکەت.",
  "Couldn't save changes. Keep this page open and download a backup before closing.": "نەشیا گوهۆڕینان پاشەکەفت بکەت. ڤێ پەڕێ ڤەکری بهێلە و بەرێ داخستنێ پاشەکەفتەکێ دابگرە.",
  "Your saved data could not be loaded. Restore a backup before making changes.": "نەشیا داتایێن پاشەکەفتکری بخوینیت. بەرێ گوهۆڕینان پاشەکەفتەکێ ڤەگەڕێنە.",
  "Try again": "دووبارە هەوڵ بدە",
  "Organize your course into chapters, parts and topics.": "بابەتەکەت ب بەش، پشک و بابەت ڕێک بخە.",
  "Press and hold a chapter to delete it.": "ژبۆ ژێبرنا بەشەکێ، پەنجێ خۆ ل سەر ڤەگرە.",
  "Tap a part to show or hide its topics. Press and hold for options.": "ژبۆ نیشادانان یان ڤەشارتنا بابەتان، ل سەر پشکەکێ بکە. ژبۆ هەلبژارتنان، پەنجێ خۆ ل سەر ڤەگرە.",
  "Chapters count more than parts.": "بەش ل پشکان گرنگترە.",
  "Track your completed chapters and parts.": "چاڤدێریا بەش و پشکێن تەواوکری بکە.",
  "No parts yet": "هێشتان پشک نینن",
  "Add parts in Study": "ل خوێندنێ پشکان زێدە بکە",
  "Topics": "بابەت",
  "Progress": "پێشڤەچوون",
  "Homework": "کارێن مالێ",
  "Completed": "تەواو بوو",
  "Looking ahead?": "ئەرکێن پاشەرۆژێ؟",
  "Add upcoming tasks or assignments.": "ئەرکێن پاشەرۆژێ یان کارێن نوو زێدە بکە.",
  "No completed homework yet": "هێشتان چ کارێن مالێ تەواو نەبوینە",
  "Keep assignments and due dates in one place.": "کار و رۆژێن تەمامکرنێ ل جهەکێ ڕێک بخە.",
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
  "Draw with your finger": "ب پەنجێ خۆ بکێشە",
  "Edit": "دەستکاری",
  "Done": "تەواو",
  "Edit subject": "دەستکاریا بابەتێ",
  "Edit topic": "دەستکاریا بابەتێ",
  "Edit homework": "دەستکاریا کاری مالێ",
  "Delete subject": "بابەتێ ژێببە",
  "Delete": "ژێببە",
  "Add chapter": "بەشەکێ زێدە بکە",
  "Add homework": "کاری مالێ زێدە بکە",
  "All clear": "هەمی تشت تەواوە",
  "To do": "یێن مایین",
  "study items": "تشتێن خوێندنێ",
  "Appearance": "دیمەن",
  "Preferences": "هەلبژاردە",
  "Data and help": "داتا و یارمەتی",
  "DATA & BACKUP": "داتا و پاشەکەفت",
  "HELP & SUPPORT": "یارمەتی",
  "Backup & Restore": "پاشەکەفت و ڤەگەڕاندن",
  "Open Quick Guide": "ڕێنماییا کورت ڤەکە",
  "Learn how to use Study Nest": "فێرببە Study Nest چەوا بکار بینیت",
  "About Study Nest": "دەربارێ Study Nest",
  "Version 1.2.0": "ڤەرژنا 1.2.0",
  "A calm place to organize your studies and homework.": "جهەکێ ئارام بۆ ڕێکخستنا خوێندن و کاری مالێ.",
  "Close": "داخستن",
  "Theme": "شێواز",
  "Light": "روون",
  "Dark": "تاریک",
  "Auto": "خۆکار",
  "Backup": "پاشەکەفت",
  "Help": "یارمەتی",
  "Quick guide": "ڕێنماییا کورت",
  "Back": "ڤەگەڕان",
  "Open quick guide": "ڕێنماییا کورت ڤەکە",
  "QUICK GUIDE": "ڕێنماییا کورت",
  "Welcome to Study Nest": "ب خێر هاتی بۆ Study Nest",
  "Three quick tips to get started.": "سێ ئامۆژگاریێن کورت بۆ دەستپێکرنێ.",
  "Your study path": "ڕێکا خوێندنا تە",
  "Add subjects, then chapters, parts, and topics.": "بابەتان زێدە بکە، پاشی بەش، پشک و بابەتان زێدە بکە.",
  "Edit and draw": "دەستکاری بکە و نەخشە بکێشە",
  "Press and hold an item to edit or delete it. Draw formulas with your finger.": "ژبۆ دەستکاری یان ژێبرنا تشتەکێ، پەنجێ خۆ ل سەر ڤەگرە. فۆرمولان ب پەنجێ خۆ بکێشە.",
  "Keep track": "چاڤدێری بکە",
  "Mark chapters and parts complete in Progress. Add homework, with or without a due date.": "بەش و پشک ل پێشڤەچوونێ تەواو بکە. کارێن مالێ ب رۆژا تەمامکرنێ یان بێ رۆژێ زێدە بکە.",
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
  "Due date and time (optional)": "رۆژ و دەمێ تەمامکرنێ   (ب دلێ تە)",
  "Remind me while the app is open": "دەمێ ئەپ ڤەکریە، بیرم بخە",
    "What do you need to do?": "تە پێدڤیە چ بکەی؟",
  "Choose or type a subject": "بابەتەکێ هەلبژێرە یان بنڤیسە",
  "Optional": "ب دلێ تە",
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
  "That file isn't valid JSON.": "ئەڤ فایلە JSON نینە.",
  "That file isn't valid JSON": "ئەڤ فایلە JSON نینە",
  "Couldn't save this setting.": "نەشیا ئەڤ ڕێکخستنە پاشەکەفت بکەت.",
  "Couldn't save. Your phone storage may be full.": "نەشیا پاشەکەفت بکەت؛ دبیت جهێ پاشەکەفتا تەلیفونێ پڕ بووبیت.",
  "Couldn't display the homework reminder.": "نەشیا ئاگەهداریا کاری مالێ نیشان بدەت.",
  "Browser notifications aren't available here.": "ئاگەهداریێن وێبگەڕێ ل ڤێرێ بەردەست نینن.",
  "Allow notifications in browser settings to get reminders.": "ژبۆ وەرگرتنا ئاگەهداریان، ل ڕێکخستنێن وێبگەڕێ ڕێ بدە.",
  "Choose an image file.": "فایلا وێنەیەکێ هەلبژێرە.",
  "Choose an image smaller than 12 MB.": "وێنەیەکێ بچووکتر ژ 12 MB هەلبژێرە.",
  "Couldn't open that image. Try choosing a different picture.": "نەشیا ئەڤ وێنە ڤەکەت؛ وێنەیەکا دی هەلبژێرە.",
  "That picture is too large to save. Try a smaller image.": "ئەڤ وێنە گەلەک مەزنە؛ وێنەیەکا بچووکتر هەلبژێرە.",
  "Couldn't save this item.": "نەشیا ئەڤ تشتە پاشەکەفت بکەت.",
  "Saved data couldn't be read. You can try restoring a backup.": "نەشیا داتایێن پاشەکەفتکری بخوینیت؛ تو دشێی پاشەکەفتەکێ ڤەگەڕینی.",
  "That backup format isn't recognized. Choose a Study Nest JSON backup with a subjects list.": "فۆرماتێ ئەڤێ پاشەکەفتێ ناهێتە ناسین؛ پاشەکەفتەکا JSON یا Study Nest یان لیستەکا بابەتان هەلبژێرە.",
  "Some unsupported pictures were skipped.": "هندەک وێنەیێن پشتەڤانی نەکری هاتن پەڕاندن.",
  "Some homework without a readable due date was skipped.": "هندەک کارێن مالێ یێن بێ رۆژا دیار هاتن پەڕاندن.",
  "No homework due date": "رۆژا کاری مالێ نینە",
  "No due date": "رۆژا دیارکری نینە",
  "Overdue": "دەمێ وێ چوویە",
  "Overdue ·": "دەمێ وێ چوویە ·",
  "Due now": "دەمێ وێ نھایە",
  "Chapters": "بەش",
  "Your data": "داتایێن تە",
  "Replaces everything on this device": "هەمی داتایێن ڤی ئامێری دگوهۆڕیت",
  "More options": "هەلبژارتنێن دی",
  "New chapter": "بەشەکا نوو",
  "Rename chapter": "ناڤێ بەشێ بگوهۆڕە",
  "Chapter name": "ناڤێ بەشێ",
  "New part": "پشکەکا نوو",
  "Rename part": "ناڤێ پشکێ بگوهۆڕە",
  "Part name": "ناڤێ پشکێ",
  "New topic": "بابەتەکێ نوو",
  "Rename": "ناڤێ بگوهۆڕە",
  "Mark as done": "تەواو بکە",
  "Mark as not done": "نە تەواو بکە",
  "Move up": "بەرە سەر",
  "Move down": "بەرە خوار",
  "This week": "ڤی هەفتەی",
  "Today": "ئەڤڕۆ",
  "Tomorrow": "سبەهی",
  "Later": "پاشی",
  "complete": "تەواو",
  "Already finished?": "تەواو کریە؟",
  "Counts towards your progress": "ل پێشڤەچوونا تە هێتە هژمارتن",
  "Picture": "وێنە",
  "Undo drawing": "نەخشێ بگەڕێنە",
  "Redo drawing": "نەخشێ دووبارە بکە"
};
const textSource = new WeakMap();
const attributeSource = new WeakMap();

const elements = {
  subjectOptions: document.querySelector("#subject-options"),
  subjectDrawer: document.querySelector("#subject-drawer"),
  subjectSwitcher: document.querySelector(".header-subject-switcher"),
  headerSubjectName: document.querySelector("#header-subject-name"),
  chapterBack: document.querySelector("#chapter-back"),
  addSubjectMenu: document.querySelector("#add-subject-menu"),
  content: document.querySelector("#content"),
  floatingAction: document.querySelector("#floating-action"),
  mainContent: document.querySelector(".main-content"),
  dialog: document.querySelector("#editor-dialog"),
  quickGuideDialog: document.querySelector("#quick-guide-dialog"),
  itemActionsDialog: document.querySelector("#item-actions-dialog"),
  itemActionsList: document.querySelector("#item-actions-list"),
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

function isHexColor(value) {
  return typeof value === "string" && /^#[\da-f]{6}$/i.test(value);
}

function relativeLuminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16) / 255);
  return channels.map(channel => channel <= 0.04045
    ? channel / 12.92
    : ((channel + 0.055) / 1.055) ** 2.4)
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
}

function mixHexColors(first, second, firstWeight) {
  const firstChannels = first.slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16));
  const secondChannels = second.slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16));
  const mixed = firstChannels.map((channel, index) =>
    Math.round(channel * firstWeight + secondChannels[index] * (1 - firstWeight)));
  return `#${mixed.map(channel => channel.toString(16).padStart(2, "0")).join("")}`;
}

function readThemePreference() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return ["light", "dark", "system"].includes(saved) ? saved : "dark";
  } catch (error) {
    console.error("Could not read your appearance preference.", error);
    return "dark";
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
  if (typeof value !== "string") return "";
  const trimmed = value.trim();
  const source = trimmed;
  let translated = Object.prototype.hasOwnProperty.call(BADINI_TRANSLATIONS, source) ? BADINI_TRANSLATIONS[source] : "";
  if (!translated) {
    let match = source.match(/^(\d+) chapters? · (\d+) parts$/);
    if (match) translated = `${match[1]} بەش · ${match[2]} پشک`;
    match = source.match(/^(\d+) of (\d+) chapters complete$/);
    if (!translated && match) translated = `${match[1]} ژ ${match[2]} بەش تەواو بوو`;
    match = source.match(/^(\d+) of (\d+) total parts$/);
    if (!translated && match) translated = `${match[1]} ژ ${match[2]} پشک`;
    match = source.match(/^(\d+)\/(\d+) parts$/);
    if (!translated && match) translated = `${match[1]}/${match[2]} پشک`;
    match = source.match(/^(\d+) (?:topic|topics)$/);
    if (!translated && match) translated = `${match[1]} بابەت`;
    match = source.match(/^(Due|Overdue ·) (.+)$/);
    if (!translated && match) translated = `${match[1] === "Due" ? "دەمێ تەمامکرنێ" : "دەمێ وێ چوویە ·"} ${match[2]}`;
  }
  if (!translated && source.startsWith("Backup restored. ")) {
    const warnings = source.slice("Backup restored. ".length).match(/[^.]+\./g) || [];
    translated = `${BADINI_TRANSLATIONS["Backup restored."]} ${warnings.map(warning =>
      BADINI_TRANSLATIONS[warning.trim()] || warning.trim()).join(" ")}`;
  }
  if (!translated) {
    let match = source.match(/^(To do|Completed) \((\d+)\)$/);
    if (match) translated = `${match[1] === "To do" ? "یێن مایین" : "تەواو بوو"} (${match[2]})`;
    match = source.match(/^(Chapter|Part) (\d+)$/);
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
  return `${value.slice(0, start)}${translated}${value.slice(start + trimmed.length)}`;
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
  const accent = isHexColor(subject?.color) ? subject.color : (isDark ? palette.dark : palette.light);
  const luminance = relativeLuminance(accent);
  const blackContrast = (luminance + 0.05) / 0.05;
  const whiteContrast = 1.05 / (luminance + 0.05);
  const surfaceColor = getComputedStyle(document.documentElement).getPropertyValue("--surface").trim();
  const surfaceLuminance = relativeLuminance(surfaceColor);
  const contrastAccent = isDark ? "#ffffff" : "#000000";
  let accentHover = accent;
  for (let accentWeight = 0.55; accentWeight >= 0; accentWeight -= 0.01) {
    const candidate = mixHexColors(accent, contrastAccent, accentWeight);
    const candidateLuminance = relativeLuminance(candidate);
    const contrast = (Math.max(candidateLuminance, surfaceLuminance) + 0.05) /
      (Math.min(candidateLuminance, surfaceLuminance) + 0.05);
    if (contrast >= 4.5) {
      accentHover = candidate;
      break;
    }
  }
  rootStyle.setProperty("--accent", accent);
  rootStyle.setProperty("--accent-hover", accentHover);
  rootStyle.setProperty("--accent-soft", isHexColor(subject?.color)
    ? `color-mix(in srgb, ${accent} 16%, var(--surface))`
    : (isDark ? palette.darkSoft : palette.lightSoft));
  rootStyle.setProperty("--on-accent", blackContrast >= whiteContrast ? "#000000" : "#ffffff");
  themeColor.content = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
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
let dataLoadFailed = false;
let localStorageHadData = false;
let recoveredSavedData = false;
let recoveryCopyNeedsSync = false;
let storageRevision = 0;
let indexedDbWriteQueue = Promise.resolve();
let indexedDbNeedsSync = false;
let data = loadData();
let dataNeedsMigration = normalizeData(data) || recoveredSavedData || recoveryCopyNeedsSync || indexedDbNeedsSync;
let activeSubjectId = data.subjects[0]?.id ?? null;
let activeChapterId = null;
let activeSection = "study";
const expandedPartIds = new Set();
const expandedProgressIds = new Set();
let completedHomeworkExpanded = false;
let orderingChapters = false;
let toastTimer;
let toastUndo = null;
let editorSubmit;
let contextItem = null;
const reminderTimers = new Map();

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadData() {
  startupWarning = null;
  dataLoadFailed = false;
  localStorageHadData = false;
  recoveredSavedData = false;
  recoveryCopyNeedsSync = false;
  storageRevision = 0;
  let primaryRaw;
  let recoveryRaw;
  try {
    primaryRaw = localStorage.getItem(STORAGE_KEY);
    recoveryRaw = localStorage.getItem(RECOVERY_STORAGE_KEY);
    localStorageHadData = primaryRaw !== null || recoveryRaw !== null;
  } catch (error) {
    console.error("Could not read saved study data.", error);
    dataLoadFailed = true;
    startupWarning = "Study Nest couldn't read saved data. Your saved data has not been changed.";
    return { subjects: [], homework: [] };
  }
  if (primaryRaw === null && recoveryRaw === null) return { subjects: [], homework: [] };

  const primary = parseStoredData(primaryRaw, "primary");
  const recovery = parseStoredData(recoveryRaw, "recovery");
  if (!primary && !recovery) {
    dataLoadFailed = true;
    startupWarning = "Study Nest couldn't read saved data. Your saved data has not been changed.";
    return { subjects: [], homework: [] };
  }
  const selected = recovery && (!primary || recovery.revision > primary.revision) ? recovery : primary;
  storageRevision = selected.revision;
  recoveredSavedData = selected.source === "recovery";
  recoveryCopyNeedsSync = selected.source === "primary" && primaryRaw.length <= MAX_RECOVERY_COPY_LENGTH &&
    (!recovery || recovery.revision < primary.revision || recoveryRaw !== primaryRaw);
  if (recoveredSavedData) startupWarning = "Study data recovered from its backup copy.";
  return selected.data;
}

function openStudyDatabase() {
  return new Promise((resolve, reject) => {
    let request;
    try {
      request = indexedDB.open(INDEXED_DB_NAME, INDEXED_DB_VERSION);
    } catch (error) {
      reject(error);
      return;
    }
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(INDEXED_DB_STORE)) {
        database.createObjectStore(INDEXED_DB_STORE);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open the study-data database."));
  });
}

async function readIndexedDbData() {
  if (!("indexedDB" in window)) return null;
  const database = await openStudyDatabase();
  try {
    const serialized = await new Promise((resolve, reject) => {
      const transaction = database.transaction(INDEXED_DB_STORE, "readonly");
      const request = transaction.objectStore(INDEXED_DB_STORE).get("current");
      request.onsuccess = () => resolve(request.result ?? null);
      request.onerror = () => reject(request.error || new Error("Could not read the study-data database."));
      transaction.onabort = () => reject(transaction.error || new Error("The study-data read was interrupted."));
    });
    return { found: serialized !== null, parsed: parseStoredData(serialized, "IndexedDB backup") };
  } finally {
    database.close();
  }
}

function writeIndexedDbData(serialized) {
  const write = indexedDbWriteQueue.then(async () => {
    const database = await openStudyDatabase();
    try {
      await new Promise((resolve, reject) => {
        const transaction = database.transaction(INDEXED_DB_STORE, "readwrite");
        transaction.objectStore(INDEXED_DB_STORE).put(serialized, "current");
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error || new Error("Could not write the study-data database."));
        transaction.onabort = () => reject(transaction.error || new Error("The study-data write was interrupted."));
      });
    } finally {
      database.close();
    }
  });
  indexedDbWriteQueue = write.catch(() => {});
  return write;
}

async function recoverFromIndexedDb() {
  if (!("indexedDB" in window)) return false;
  try {
    const stored = await readIndexedDbData();
    if (!stored.found) {
      indexedDbNeedsSync = storageRevision > 0 || data.subjects.length > 0 || data.homework.length > 0;
      return false;
    }
    const indexed = stored.parsed;
    if (!indexed) {
      if (dataLoadFailed || !localStorageHadData) {
        dataLoadFailed = true;
        startupWarning = "Study Nest couldn't read saved data. Your saved data has not been changed.";
      }
      return false;
    }
    if (!dataLoadFailed && indexed.revision <= storageRevision) {
      indexedDbNeedsSync = indexed.revision < storageRevision;
      return false;
    }
    data = indexed.data;
    storageRevision = indexed.revision;
    recoveredSavedData = true;
    recoveryCopyNeedsSync = true;
    indexedDbNeedsSync = true;
    dataLoadFailed = false;
    activeSubjectId = data.subjects[0]?.id ?? null;
    activeChapterId = null;
    startupWarning = "Study data recovered from its backup copy.";
    return true;
  } catch (error) {
    console.warn("Could not check the IndexedDB study-data copy.", error);
    indexedDbNeedsSync = !dataLoadFailed &&
      (storageRevision > 0 || data.subjects.length > 0 || data.homework.length > 0);
    return false;
  }
}

async function requestPersistentStorage() {
  if (!navigator.storage?.persist || !navigator.storage?.persisted) return;
  try {
    if (!(await navigator.storage.persisted()) && !(await navigator.storage.persist())) {
      console.info("The browser did not grant persistent storage for Study Nest.");
    }
  } catch (error) {
    console.warn("Could not request persistent browser storage.", error);
  }
}

function parseStoredData(raw, source) {
  if (raw === null) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed && parsed.format === "study-nest-storage" &&
        Number.isSafeInteger(parsed.revision) && parsed.revision >= 0 && isValidData(parsed.data)) {
      return { data: parsed.data, revision: parsed.revision, source };
    }
    if (isValidData(parsed)) return { data: parsed, revision: 0, source };
    throw new Error("Saved study data has an unexpected format.");
  } catch (error) {
    console.error(`Could not read the ${source} study-data copy.`, error);
    return null;
  }
}

async function retryDataLoad() {
  data = loadData();
  await recoverFromIndexedDb();
  if (dataLoadFailed) {
    render();
    showToast(startupWarning);
    return;
  }
  dataNeedsMigration = normalizeData(data) || recoveredSavedData || recoveryCopyNeedsSync || indexedDbNeedsSync;
  activeSubjectId = data.subjects[0]?.id ?? null;
  activeChapterId = null;
  if (dataNeedsMigration) saveData();
  else render();
  if (startupWarning) {
    showToast(startupWarning);
    startupWarning = null;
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
  for (const item of value.homework) {
    if (item.dueAt === undefined || item.dueAt === null) {
      item.dueAt = "";
      changed = true;
    }
    if (!item.dueAt && item.remind === true) {
      item.remind = false;
      changed = true;
    }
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
    typeof item.subject === "string" &&
    (item.dueAt === undefined || item.dueAt === null || item.dueAt === "" ||
      typeof item.dueAt === "string" && Number.isFinite(Date.parse(item.dueAt))) &&
    typeof item.completed === "boolean" &&
    (item.remind === undefined || typeof item.remind === "boolean");
}

function isValidTopic(topic) {
  return topic && typeof topic.id === "string" && typeof topic.title === "string" &&
    typeof topic.content === "string" && (topic.kind === "note" || topic.kind === "formula") &&
    ["image", "drawing"].every(key => topic[key] === undefined ||
      typeof topic[key] === "string" && topic[key].length <= 1200000 &&
      (topic[key] === "" || /^data:image\/(?:jpeg|png|webp);base64,/.test(topic[key])));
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
  const hasDueValue = dueValue !== undefined && dueValue !== null && dueValue !== "";
  const dueDate = hasDueValue ? new Date(dueValue) : null;
  if (hasDueValue && (!dueDate || Number.isNaN(dueDate.getTime()))) return null;
  return {
    id: typeof item.id === "string" ? item.id : makeId(),
    title,
    subject,
    dueAt: dueDate ? dueDate.toISOString() : "",
    completed: item.completed === true || item.done === true,
    remind: item.remind === true
  };
}

function saveData() {
  if (dataLoadFailed) {
    showToast("Your saved data could not be loaded. Restore a backup before making changes.");
    return false;
  }
  const revision = Math.max(Date.now(), storageRevision + 1);
  const serialized = JSON.stringify({ format: "study-nest-storage", revision, data });
  const indexedDbAvailable = "indexedDB" in window;
  let recoverySaved = false;
  let primarySaved = false;
  let recoveryError = null;
  let primaryError = null;
  if (serialized.length <= MAX_RECOVERY_COPY_LENGTH) {
    try {
      localStorage.setItem(RECOVERY_STORAGE_KEY, serialized);
      recoverySaved = true;
    } catch (error) {
      recoveryError = error;
      console.warn("Could not update the recovery copy of your study data.", error);
    }
  } else {
    try {
      localStorage.removeItem(RECOVERY_STORAGE_KEY);
    } catch (error) {
      recoveryError = error;
      console.warn("Could not free space for the primary study-data copy.", error);
    }
  }
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
    primarySaved = true;
  } catch (error) {
    primaryError = error;
    console.error("Could not save study data to its primary copy.", error);
  }
  if (indexedDbAvailable) {
    writeIndexedDbData(serialized).then(() => {
      if (storageRevision <= revision) indexedDbNeedsSync = false;
    }).catch(error => {
      if (storageRevision <= revision) indexedDbNeedsSync = true;
      console.error("Could not save the IndexedDB study-data copy.", error);
      showToast(primarySaved || recoverySaved
        ? "Study data was saved, but its extra recovery copy could not be updated."
        : "Couldn't save changes. Keep this page open and download a backup before closing.");
    });
  }
  if (!recoverySaved && !primarySaved && !indexedDbAvailable) {
    console.error("Could not save study data to either storage copy.", { recoveryError, primaryError });
    render();
    showToast("Couldn't save changes. Keep this page open and download a backup before closing.");
    startupWarning = null;
    return false;
  }
  storageRevision = revision;
  dataNeedsMigration = false;
  recoveredSavedData = !primarySaved && (recoverySaved || indexedDbAvailable);
  if (primarySaved || recoverySaved || indexedDbAvailable) dataLoadFailed = false;
  render();
  if (!primarySaved) {
    startupWarning = "Changes are saved in the recovery copy; the main copy could not be updated.";
    showToast(startupWarning);
    startupWarning = null;
  } else if (startupWarning) {
    showToast(startupWarning);
    startupWarning = null;
  }
  return true;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function activeSubject() {
  return data.subjects.find(subject => subject.id === activeSubjectId) || null;
}

function activeChapter() {
  return activeSubject()?.chapters.find(chapter => chapter.id === activeChapterId) || null;
}

function chapterProgress(chapter) {
  return chapter.parts.length
    ? chapter.parts.filter(part => part.completed).length / chapter.parts.length
    : Number(chapter.completed);
}

function subjectProgress(subject) {
  return subject.chapters.length
    ? Math.round(subject.chapters.reduce((sum, chapter) => sum + chapterProgress(chapter), 0) / subject.chapters.length * 100)
    : 0;
}

function itemLabel(type, index, name) {
  const label = `${type} ${index + 1}`;
  return name ? `${label} · ${escapeHtml(name)}` : label;
}

function moreButton(type, id, chapterId = "", partId = "") {
  return `<button class="icon-button more-button" type="button" data-action="show-item-actions" data-context-type="${type}" data-context-id="${escapeHtml(id)}" data-context-chapter-id="${escapeHtml(chapterId)}" data-context-part-id="${escapeHtml(partId)}" aria-label="More options">${icon("more")}</button>`;
}

function render() {
  renderSubjects();
  document.querySelectorAll("[data-section-target]").forEach(button => {
    const active = button.dataset.sectionTarget === activeSection;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  elements.headerSubjectName.textContent = activeSubject()?.name || (languagePreference === "badini" ? localizedValue("Choose subject") : "Choose subject");
  elements.subjectSwitcher.disabled = dataLoadFailed;
  elements.chapterBack.hidden = activeSection !== "study" || !activeChapter();
  document.querySelector(".mobile-header").hidden = activeSection !== "study";
  document.querySelector(".mobile-header").classList.toggle("in-chapter", Boolean(activeChapter()));
  elements.subjectSwitcher.setAttribute("aria-expanded", String(!elements.subjectDrawer.hidden));
  const active = activeSubject();
  const floatingAction = !dataLoadFailed && activeSection === "homework"
    ? "add-homework"
    : !dataLoadFailed && activeSection === "study" && active
      ? (activeChapter() ? "add-part" : "add-chapter") : "";
  elements.floatingAction.hidden = !floatingAction;
  if (floatingAction) {
    elements.floatingAction.dataset.action = floatingAction;
    const label = floatingAction === "add-homework" ? "Add homework" : floatingAction === "add-part" ? "Add part" : "Add chapter";
    elements.floatingAction.innerHTML = `${icon("plus")}<span>${label}</span>`;
  } else {
    delete elements.floatingAction.dataset.action;
  }
  if (dataLoadFailed) {
    elements.content.innerHTML = `<section class="empty-state data-recovery-state">
      <div class="empty-illustration" aria-hidden="true">${icon("refresh")}</div>
      <h2>Study data needs recovery</h2>
      <p>The app couldn't read its saved data. It hasn't overwritten it. Try recovery or restore a downloaded backup.</p>
      <div class="data-recovery-actions">
        <button class="button button-quiet" type="button" data-action="retry-data-load">Try again</button>
        <button class="button button-primary" type="button" data-action="import-data">Restore backup</button>
      </div>
    </section>`;
  } else if (activeSection === "homework") renderHomework();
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
  if (dataLoadFailed) return;
  activeSection = section;
  closeSubjectDrawer();
  if (section !== "study") activeChapterId = null;
  elements.mainContent.scrollTop = 0;
  render();
}

function renderSubjects() {
  elements.subjectOptions.innerHTML = "";
  data.subjects.forEach((subject, index) => {
    const color = COLORS.find(option => option.id === subject.color) || COLORS[index % COLORS.length];
    const dot = isHexColor(subject.color) ? subject.color : color.dot;
    const active = subject.id === activeSubjectId;
    const subjectContent = `<div class="subject-option"><button class="mobile-subject${active ? " active" : ""}" type="button" data-action="select-subject" data-id="${escapeHtml(subject.id)}" data-context-type="subject" data-context-id="${escapeHtml(subject.id)}">
      <span class="subject-dot" style="--dot:${dot}"></span><span data-user-content>${escapeHtml(subject.name)}</span>
    </button>${moreButton("subject", subject.id)}</div>`;
    elements.subjectOptions.insertAdjacentHTML("beforeend", subjectContent);
  });
}

function selectSubject(id) {
  closeSubjectDrawer();
  activeSubjectId = id;
  activeChapterId = null;
  render();
}

function openSubjectDrawer() {
  if (dataLoadFailed) return;
  elements.subjectDrawer.hidden = false;
  elements.subjectSwitcher.setAttribute("aria-expanded", "true");
  document.querySelector("#close-subject-menu").focus();
}

function closeSubjectDrawer() {
  elements.subjectDrawer.hidden = true;
  elements.subjectSwitcher.setAttribute("aria-expanded", "false");
}

function openItemActions(element) {
  const { contextType: type, contextId: id, contextChapterId: chapterId, contextPartId: partId } = element.dataset;
  if (!type || !id) return;
  const item = type === "subject" ? data.subjects.find(entry => entry.id === id)
    : type === "chapter" ? activeSubject()?.chapters.find(entry => entry.id === id)
      : type === "part" ? data.subjects.flatMap(entry => entry.chapters).find(chapter => chapter.id === chapterId)?.parts.find(entry => entry.id === id)
        : type === "topic" ? data.subjects.flatMap(entry => entry.chapters).flatMap(chapter => chapter.parts).find(part => part.id === partId)?.topics.find(entry => entry.id === id)
          : type === "homework" ? data.homework.find(entry => entry.id === id) : null;
  if (!item) return;
  contextItem = { type, id, chapterId, partId };
  const parentChapter = type === "part" ? data.subjects.flatMap(entry => entry.chapters).find(chapter => chapter.id === chapterId) : null;
  const title = type === "subject" ? item.name : type === "homework" || type === "topic" ? item.title
    : type === "chapter" ? `Chapter ${activeSubject().chapters.indexOf(item) + 1}${item.name ? ` · ${item.name}` : ""}`
      : `Part ${parentChapter.parts.indexOf(item) + 1}${item.name ? ` · ${item.name}` : ""}`;
  elements.itemActionsList.innerHTML = `${title ? `<div class="item-actions-title" data-user-content>${escapeHtml(title)}</div>` : ""}
    <button class="item-action-button" type="button" data-action="context-item-edit">${icon("edit")}<span>${type === "chapter" || type === "part" ? "Rename" : "Edit"}</span></button>
    ${type === "part" ? `<button class="item-action-button" type="button" data-action="context-part-add-topic">${icon("plus")}<span>Add topic</span></button><button class="item-action-button" type="button" data-action="context-part-toggle">${icon("check")}<span>${item.completed ? "Mark as not done" : "Mark as done"}</span></button>` : ""}
    ${type === "chapter" || type === "part" ? `<div class="context-reorder"><button class="item-action-button" type="button" data-action="context-move-up">${icon("up")}<span>Move up</span></button><button class="item-action-button" type="button" data-action="context-move-down">${icon("down")}<span>Move down</span></button></div>` : ""}
    <button class="item-action-button destructive" type="button" data-action="context-item-delete">${icon("trash")}<span>Delete ${type}</span></button>
    <button class="item-action-button cancel" type="button" data-action="close-item-actions">Cancel</button>`;
  elements.itemActionsDialog.showModal();
  applyLanguage();
}

function performContextItemAction(action) {
  const item = contextItem;
  elements.itemActionsDialog.close();
  if (!item) return;
  if (action === "edit" && item.type === "subject") {
    const subject = data.subjects.find(entry => entry.id === item.id);
    if (subject) openSubjectEditor(subject);
    return;
  }
  if (action === "edit" && item.type === "homework") {
    const homework = data.homework.find(entry => entry.id === item.id);
    if (homework) openHomeworkEditor(homework);
    return;
  }
  if (action === "edit" && item.type === "topic") {
    const part = data.subjects.flatMap(entry => entry.chapters).flatMap(chapter => chapter.parts).find(entry => entry.id === item.partId);
    const topic = part?.topics.find(entry => entry.id === item.id);
    if (part && topic) openTopicEditor(part.topics, topic);
    return;
  }
  if (action === "edit" && item.type === "chapter") {
    const subject = activeSubject();
    const chapter = subject?.chapters.find(entry => entry.id === item.id);
    if (subject && chapter) openChapterEditor(subject, chapter);
    return;
  }
  if (action === "edit" && item.type === "part") {
    const chapter = activeSubject()?.chapters.find(entry => entry.id === item.chapterId);
    const part = chapter?.parts.find(entry => entry.id === item.id);
    if (part && chapter) openPartEditor(chapter, part);
    return;
  }
  const actionByType = {
    subject: "delete-subject-item",
    chapter: "delete-chapter-item",
    part: "delete-part",
    topic: "delete-topic",
    homework: "delete-homework"
  };
  const button = document.createElement("button");
  button.dataset.action = actionByType[item.type];
  button.dataset.id = item.id;
  if (item.chapterId) button.dataset.chapterId = item.chapterId;
  if (item.partId) button.dataset.partId = item.partId;
  handleAction(button);
}

function renderWelcome() {
  elements.content.innerHTML = `
    <div class="page-topline">
      <div><h1>Study</h1><p class="page-subtitle">Start by adding a subject for your course.</p></div>
    </div>
    <section class="empty-state">
      <div class="empty-illustration" aria-hidden="true">${icon("bookOpen")}</div>
      <h2>Your study space starts here</h2>
      <button class="button button-primary" type="button" data-action="add-subject">${icon("plus")}<span>Add subject</span></button>
    </section>`;
}

function renderSubject(subject) {
  const chapterCount = subject.chapters.length;
  const partCount = subject.chapters.reduce((count, chapter) => count + chapter.parts.length, 0);
  const percent = subjectProgress(subject);
  elements.content.innerHTML = `
    <div class="page-topline"><div><h1 data-user-content>${escapeHtml(subject.name)}</h1><p class="page-subtitle">${chapterCount} ${chapterCount === 1 ? "chapter" : "chapters"} · ${partCount} parts</p></div></div>
    <div class="overview-progress"><div class="progress-track"><span style="width:${percent}%"></span></div><strong>${percent}% done</strong></div>
    <div class="section-heading"><h2>Chapters</h2>${chapterCount > 1 ? `<button class="order-button" type="button" data-action="toggle-chapter-order">${orderingChapters ? "Done" : "Edit order"}</button>` : ""}</div>
    ${chapterCount ? `<div class="chapter-grid">${subject.chapters.map((chapter, index) => chapterCard(chapter, index)).join("")}</div>` : `
      <section class="empty-state">
        <div class="empty-illustration" aria-hidden="true">${icon("bookOpen")}</div>
        <h2>Add a chapter</h2>
      </section>`}
    `;
}

function chapterCard(chapter, index) {
  const topicCount = chapter.parts.reduce((sum, part) => sum + part.topics.length, 0);
  const parts = chapter.parts.length;
  const done = chapter.parts.filter(part => part.completed).length;
  const percent = Math.round(chapterProgress(chapter) * 100);
  return `<article class="chapter-card" data-context-type="chapter" data-context-id="${escapeHtml(chapter.id)}">
    <button class="chapter-open" type="button" data-action="open-chapter" data-id="${escapeHtml(chapter.id)}">
      <span class="chapter-ring${chapter.completed ? " done" : ""}" style="--ring-progress:${percent}%">${chapter.completed ? icon("check") : `<span>${done}/${parts}</span>`}</span>
      <span class="chapter-card-info">
        <span class="chapter-number">Chapter ${index + 1}</span>
        ${chapter.name ? `<strong class="chapter-name" data-user-content>${escapeHtml(chapter.name)}</strong>` : ""}
        <span class="chapter-meta">${parts} ${parts === 1 ? "part" : "parts"} · ${topicCount} ${topicCount === 1 ? "topic" : "topics"}</span>
      </span>
    </button>
    ${orderingChapters ? `<div class="chapter-order"><button class="icon-button" type="button" data-action="move-chapter-up" data-id="${escapeHtml(chapter.id)}" aria-label="Move up" ${index === 0 ? "disabled" : ""}>${icon("up")}</button><button class="icon-button" type="button" data-action="move-chapter-down" data-id="${escapeHtml(chapter.id)}" aria-label="Move down" ${index === activeSubject().chapters.length - 1 ? "disabled" : ""}>${icon("down")}</button></div>` : moreButton("chapter", chapter.id)}
  </article>`;
}

function renderChapter(subject, chapter) {
  const chapterLabel = `Chapter ${subject.chapters.indexOf(chapter) + 1}`;
  const done = chapter.parts.filter(part => part.completed).length;
  const percent = Math.round(chapterProgress(chapter) * 100);
  elements.content.innerHTML = `
    <div class="chapter-page-heading"><div><div class="chapter-number">${chapterLabel}</div><h1${chapter.name ? ' data-user-content' : ""}>${chapter.name ? escapeHtml(chapter.name) : chapterLabel}</h1></div>${moreButton("chapter", chapter.id)}</div>
    <div class="overview-progress"><div class="progress-track"><span style="width:${percent}%"></span></div><strong>${done} of ${chapter.parts.length} parts done</strong></div>
    ${chapter.parts.length ? `<div class="part-list">${chapter.parts.map((part, index) => partCard(part, index, chapter)).join("")}</div>` : `      <section class="empty-state parts-empty">
        <div class="empty-illustration" aria-hidden="true">${icon("bookOpen")}</div>
        <h2>Add a part</h2>
      </section>`}`;
}

function partCard(part, index, chapter) {
  const expanded = expandedPartIds.has(part.id);
  const contentId = `part-topics-${part.id}`;
  const contents = part.topics.map(topic => topicCard(topic, "part", part.id)).join("");
  return `<section class="part-card" data-context-type="part" data-context-id="${escapeHtml(part.id)}" data-context-chapter-id="${escapeHtml(chapter.id)}">
    <div class="part-heading">
      <button class="part-done${part.completed ? " checked" : ""}" type="button" data-action="toggle-part-complete" data-id="${escapeHtml(part.id)}" data-chapter-id="${escapeHtml(chapter.id)}" aria-label="${part.completed ? "Mark as not done" : "Mark as done"}" aria-pressed="${part.completed}">${part.completed ? icon("check") : ""}</button>
      <button class="part-toggle" type="button" data-action="toggle-part" data-id="${escapeHtml(part.id)}" aria-controls="${escapeHtml(contentId)}" aria-expanded="${expanded}">
        <span class="part-label"><strong>${itemLabel("Part", index, part.name)}</strong><small>${part.topics.length ? `${part.topics.length} ${part.topics.length === 1 ? "topic" : "topics"}` : "No topics yet"}</small></span>
        ${icon("chevronDown", "icon part-chevron")}
      </button>
      ${moreButton("part", part.id, chapter.id)}
    </div>
    <div id="${escapeHtml(contentId)}" class="part-topics"${expanded ? "" : " hidden"}>${contents}<button class="add-topic-row" type="button" data-action="add-part-topic" data-id="${escapeHtml(part.id)}">${icon("plus")}<span>Add topic</span></button></div>
  </section>`;
}

function formatDueDate(dueAt) {
  const date = new Date(dueAt);
  const now = new Date();
  const day = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const currentDay = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const offset = (day - currentDay) / 86400000;
  const locale = languagePreference === "badini" ? "ku-Arab-IQ" : undefined;
  const time = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit" }).format(date);
  if (offset === 0) return time;
  if (offset === -1) return `${languagePreference === "badini" ? "دووماهیک" : "Yesterday"}, ${time}`;
  if (offset === 1) return `${languagePreference === "badini" ? "سبەی" : "Tomorrow"}, ${time}`;
  const dayLabel = new Intl.DateTimeFormat(locale, offset > 1 && offset < 7
    ? { weekday: "short" } : { month: "short", day: "numeric" }).format(date);
  return `${dayLabel}, ${time}`;
}

function homeworkDueTime(item) {
  const dueTime = typeof item.dueAt === "string" && item.dueAt ? Date.parse(item.dueAt) : NaN;
  return Number.isFinite(dueTime) ? dueTime : null;
}

function compareHomeworkDueDate(left, right, newestFirst = false) {
  const leftTime = homeworkDueTime(left);
  const rightTime = homeworkDueTime(right);
  if (leftTime === null) return rightTime === null ? 0 : 1;
  if (rightTime === null) return -1;
  return newestFirst ? rightTime - leftTime : leftTime - rightTime;
}

function homeworkCard(item) {
  const dueTime = homeworkDueTime(item);
  const overdue = dueTime !== null && !item.completed && dueTime < Date.now();
  const subject = data.subjects.find(entry => entry.name === item.subject);
  const palette = subject ? COLORS.find(color => color.id === subject.color) : null;
  const dot = isHexColor(subject?.color) ? subject.color : palette?.dot || "var(--accent)";
  return `<article class="homework-card${item.completed ? " completed" : ""}${overdue ? " overdue" : ""}" data-context-type="homework" data-context-id="${escapeHtml(item.id)}">
    <button class="homework-check${item.completed ? " checked" : ""}" type="button" data-action="toggle-homework" data-id="${escapeHtml(item.id)}" aria-label="${item.completed ? "Reopen" : "Complete"} ${escapeHtml(item.title)}">${item.completed ? icon("check") : ""}</button>
    <div class="homework-details"><h2 data-user-content>${escapeHtml(item.title)}</h2><div class="homework-meta"><span class="subject-dot" style="--dot:${dot}"></span><span data-user-content>${escapeHtml(item.subject)}</span>${dueTime === null ? "" : `<span aria-hidden="true">·</span><time class="${overdue ? "overdue" : ""}" datetime="${escapeHtml(item.dueAt)}">${formatDueDate(item.dueAt)}</time>`}</div></div>
    ${moreButton("homework", item.id)}
  </article>`;
}

function renderHomework() {
  const pending = data.homework.filter(item => !item.completed)
    .sort(compareHomeworkDueDate);
  const completed = data.homework.filter(item => item.completed)
    .sort((left, right) => compareHomeworkDueDate(left, right, true));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today); dayAfter.setDate(today.getDate() + 2);
  const weekEnd = new Date(today); weekEnd.setDate(today.getDate() + 7);
  const groups = [
    ["Overdue", item => homeworkDueTime(item) !== null && homeworkDueTime(item) < Date.now()],
    ["Today", item => homeworkDueTime(item) !== null && homeworkDueTime(item) >= Date.now() && homeworkDueTime(item) < tomorrow.getTime()],
    ["Tomorrow", item => homeworkDueTime(item) !== null && homeworkDueTime(item) >= tomorrow.getTime() && homeworkDueTime(item) < dayAfter.getTime()],
    ["This week", item => homeworkDueTime(item) !== null && homeworkDueTime(item) >= dayAfter.getTime() && homeworkDueTime(item) < weekEnd.getTime()],
    ["Later", item => homeworkDueTime(item) !== null && homeworkDueTime(item) >= weekEnd.getTime()],
    ["No due date", item => homeworkDueTime(item) === null]
  ];
  const sections = groups.map(([label, matches]) => {
    const items = pending.filter(matches);
    return items.length ? `<section class="homework-section"><h2 class="homework-group-title${label === "Overdue" ? " overdue" : ""}">${label}</h2><div class="homework-list">${items.map(homeworkCard).join("")}</div></section>` : "";
  }).join("") + (completed.length ? `<section class="homework-section"><button class="completed-toggle" data-action="toggle-completed" type="button" aria-expanded="${completedHomeworkExpanded}">${icon("check")}<span>Completed (${completed.length})</span>${icon("chevronDown")}</button>${completedHomeworkExpanded ? `<div class="homework-list">${completed.map(homeworkCard).join("")}</div>` : ""}</section>` : "");
  const overdueCount = pending.filter(item => homeworkDueTime(item) !== null && homeworkDueTime(item) < Date.now()).length;
  elements.content.innerHTML = `
    <div class="page-topline">
      <div><h1>Homework</h1><p class="page-subtitle">${pending.length} to do${overdueCount ? ` · ${overdueCount} overdue` : ""}</p></div>
    </div>
    ${sections || `<section class="empty-state homework-empty">
      <div class="empty-illustration" aria-hidden="true">${icon("check")}</div>
      <h2>All clear</h2>
      <p>Looking ahead?<br>Add upcoming tasks or assignments.</p>
    </section>`}`;
}

function renderProgress() {
  const subject = activeSubject();
  if (!subject) {
    elements.content.innerHTML = `<div class="page-topline"><div><h1>Progress</h1><p class="page-subtitle">Track your completed chapters and parts.</p></div></div>
      <section class="empty-state"><div class="empty-illustration" aria-hidden="true">${icon("progress")}</div>
        <h2>Add a subject first</h2><button class="button button-primary" type="button" data-action="add-subject">${icon("plus")}<span>Add subject</span></button>
      </section>`;
    return;
  }
  const chapterCount = subject.chapters.length;
  const completedChapters = subject.chapters.filter(chapter => chapter.completed).length;
  const partCount = subject.chapters.reduce((count, chapter) => count + chapter.parts.length, 0);
  const completedParts = subject.chapters.reduce((count, chapter) =>
    count + chapter.parts.filter(part => part.completed).length, 0);
  const percent = subjectProgress(subject);
  const progressRows = subject.chapters.map((chapter, chapterIndex) => {
    const chapterRow = `
      <div class="progress-chapter${chapter.completed ? " complete" : ""}">
        <button class="progress-check progress-chapter-check" type="button" data-action="toggle-chapter-complete" data-id="${escapeHtml(chapter.id)}" aria-label="Complete chapter" aria-pressed="${chapter.completed}">${chapter.completed ? icon("check") : ""}</button><span class="progress-item-title">${chapterIndex + 1}${chapter.name ? ` · ${escapeHtml(chapter.name)}` : ` · Chapter ${chapterIndex + 1}`}</span><span class="progress-count">${chapter.parts.filter(part => part.completed).length}/${chapter.parts.length}</span><button class="icon-button progress-expand" type="button" data-action="toggle-progress-expand" data-id="${escapeHtml(chapter.id)}" aria-label="Show parts" aria-expanded="${expandedProgressIds.has(chapter.id)}">${icon("chevronDown")}</button>
      </div>`;
    const partRows = chapter.parts.map((part, partIndex) => `
      <button class="progress-part${part.completed ? " complete" : ""}" type="button" data-action="toggle-part-complete" data-id="${escapeHtml(part.id)}" data-chapter-id="${escapeHtml(chapter.id)}" data-context-type="part" data-context-id="${escapeHtml(part.id)}" data-context-chapter-id="${escapeHtml(chapter.id)}" aria-pressed="${part.completed}">
        <span class="progress-check">${part.completed ? icon("check") : ""}</span><span class="progress-item-title">${itemLabel("Part", partIndex, part.name)}</span>
      </button>`).join("");
    return `<section class="progress-branch">${chapterRow}${partRows && expandedProgressIds.has(chapter.id) ? `<div class="progress-parts">${partRows}</div>` : ""}</section>`;
  }).join("");
  elements.content.innerHTML = `
    <div class="page-topline"><div><h1>Progress</h1><p class="page-subtitle"><span class="subject-dot"></span> <span data-user-content>${escapeHtml(subject.name)}</span></p></div></div>
    <section class="progress-summary">
      <div class="progress-summary-label"><strong>${percent}%</strong><span>complete</span></div>
      <div class="progress-track" role="progressbar" aria-label="Study progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}">
        <span style="width:${percent}%"></span>
      </div>
      <div class="progress-breakdown"><span><strong>${completedChapters} of ${chapterCount}</strong> chapters</span><span><strong>${completedParts} of ${partCount}</strong> parts</span></div>
    </section>
    ${chapterCount ? `<div class="section-heading"><h2>Chapters</h2></div><div class="progress-chapters">${progressRows}</div>` : `<section class="empty-state">
        <h2>Add a chapter</h2>
      </section>`}`;
}

function renderSettings() {
  elements.content.innerHTML = `
    <div class="page-topline"><div><h1>Settings</h1></div></div>
    <section class="settings-group">
      <h2 class="settings-group-title">Appearance</h2>
      <div class="settings-card settings-preferences">
        <div class="settings-row">
        <span>Theme</span>
        <div class="theme-options" role="group" aria-label="Theme">
          <button class="theme-choice${themePreference === "light" ? " active" : ""}" type="button" data-action="set-theme" data-theme="light" aria-pressed="${themePreference === "light"}">Light</button>
          <button class="theme-choice${themePreference === "dark" ? " active" : ""}" type="button" data-action="set-theme" data-theme="dark" aria-pressed="${themePreference === "dark"}">Dark</button>
          <button class="theme-choice${themePreference === "system" ? " active" : ""}" type="button" data-action="set-theme" data-theme="system" aria-pressed="${themePreference === "system"}">Auto</button>
        </div>
        </div>
        <div class="settings-row">
        <span>Language</span>
        <div class="theme-options" role="group" aria-label="Language">
          <button class="theme-choice${languagePreference === "english" ? " active" : ""}" type="button" data-action="set-language" data-language="english" aria-pressed="${languagePreference === "english"}" data-user-content>English</button>
          <button class="theme-choice${languagePreference === "badini" ? " active" : ""}" type="button" data-action="set-language" data-language="badini" aria-pressed="${languagePreference === "badini"}" data-user-content>کوردی بادینی</button>
        </div>
        </div>
      </div>
    </section>
    <section class="settings-group">
      <h2 class="settings-group-title">Your data</h2>
      <div class="settings-card settings-help">
        <button class="settings-link" type="button" data-action="export-data"><span class="settings-link-icon accent-icon">${icon("download")}</span><span><strong>Download backup</strong></span>${icon("chevronRight", "icon settings-link-arrow")}</button>
        <button class="settings-link" type="button" data-action="import-data"><span class="settings-link-icon accent-icon">${icon("upload")}</span><span><strong>Restore backup</strong><small>Replaces everything on this device</small></span>${icon("chevronRight", "icon settings-link-arrow")}</button>
      </div>
    </section>
    <section class="settings-group">
      <h2 class="settings-group-title">Help</h2>
      <div class="settings-card settings-help">
        <button class="settings-link" type="button" data-action="open-guide"><span class="settings-link-icon">${icon("bookOpen")}</span><span><strong>Quick guide</strong></span>${icon("chevronRight", "icon settings-link-arrow")}</button>
        <button class="settings-link" type="button" data-action="open-about"><span class="settings-link-icon">${icon("info")}</span><span><strong>About Study Nest</strong></span><small>v1.2.0</small>${icon("chevronRight", "icon settings-link-arrow")}</button>
      </div>
    </section>
    `;
}

function topicCard(topic, location, partId = "") {
  const kindLabel = topic.kind === "formula" ? "FORMULA" : "NOTE";
  const visuals = [[topic.image, "Formula picture"], [topic.drawing, "Hand-drawn formula or diagram"]].filter(([visual]) => visual).map(([visual, alt]) =>
    `<img class="topic-visual" src="${escapeHtml(visual)}" alt="${alt}">`).join("");
  return `<article class="topic-card" data-context-type="topic" data-context-id="${escapeHtml(topic.id)}" data-context-part-id="${escapeHtml(partId)}">
    <div class="topic-card-header"><div class="topic-title-wrap"><span class="topic-type${topic.kind === "formula" ? " formula" : ""}">${kindLabel}</span><h3 class="topic-title" data-user-content>${escapeHtml(topic.title)}</h3></div>
    ${moreButton("topic", topic.id, "", partId)}</div>
    <div class="topic-content${topic.kind === "formula" ? " formula-content" : ""}" data-user-content>${escapeHtml(topic.content)}</div>
    ${visuals ? `<div class="topic-visuals">${visuals}</div>` : ""}
  </article>`;
}

function showEditor({ title, eyebrow = "ADD TO YOUR STUDY NEST", fields, submit, saveText = "Save", focusFirst = true }) {
  elements.dialogTitle.textContent = title;
  elements.dialogEyebrow.textContent = eyebrow;
  elements.saveButton.textContent = saveText;
  elements.dialog.classList.toggle("topic-editor", title === "New topic" || title === "Edit topic");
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

function openChapterEditor(subject, chapter = null) {
  showEditor({
    title: chapter ? "Rename chapter" : "New chapter",
    saveText: chapter ? "Save" : "Add chapter",
    fields: textField("Chapter name", "name", chapter?.name || "", "Optional", false),
    submit: values => {
      if (chapter) chapter.name = values.get("name").trim();
      else subject.chapters.push({ id: makeId(), name: values.get("name").trim(), parts: [], completed: false });
      return saveData();
    }
  });
}

function openPartEditor(chapter, part = null) {
  const number = part ? chapter.parts.indexOf(part) + 1 : chapter.parts.length + 1;
  showEditor({
    title: part ? "Rename part" : "New part",
    saveText: part ? "Save" : "Add part",
    fields: `${textField("Part name", "name", part?.name || "", "e.g. Inheritance patterns", false)}
      <p class="field-hint">Optional. If you leave it empty, it shows as “Part ${number}”.</p>
      <label class="finished-option"><span><strong>Already finished?</strong><small>Counts towards your progress</small></span><input type="checkbox" name="completed" ${part?.completed ? "checked" : ""}></label>`,
    submit: values => {
      const completed = values.get("completed") === "on";
      if (part) { part.name = values.get("name").trim(); part.completed = completed; }
      else chapter.parts.push({ id: makeId(), name: values.get("name").trim(), topics: [], completed });
      chapter.completed = chapter.parts.length > 0 && chapter.parts.every(entry => entry.completed);
      return saveData();
    }
  });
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
      <div class="field"><label for="field-dueAt">Due date and time (optional)</label><input id="field-dueAt" name="dueAt" type="datetime-local" value="${localDateTimeValue(item?.dueAt)}"></div>
      <label id="homework-reminder-option" class="reminder-option"${homeworkDueTime(item || {}) === null ? " hidden" : ""}><input type="checkbox" name="remind" ${item?.remind !== false ? "checked" : ""}><span>Remind me while the app is open</span></label>`,
    submit: async values => {
      let remind = values.get("remind") === "on" && Boolean(values.get("dueAt"));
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
        dueAt: values.get("dueAt") ? new Date(values.get("dueAt")).toISOString() : "",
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
  const dueAtInput = elements.dialogFields.querySelector("#field-dueAt");
  const reminderOption = elements.dialogFields.querySelector("#homework-reminder-option");
  const reminderCheckbox = reminderOption.querySelector("input");
  dueAtInput.addEventListener("input", () => {
    reminderOption.hidden = !dueAtInput.value;
    if (!dueAtInput.value) reminderCheckbox.checked = false;
  });
}

function openTopicEditor(topics, topic = null, defaultKind = "note") {
  let uploadedImageRemoved = false;
  let drawingCanvas;
  let drawingChanged = false;
  let clearDrawing = false;
  const startingKind = topic?.kind || defaultKind;
  const subject = activeSubject();
  const chapter = subject?.chapters.find(entry => entry.parts.some(part => part.topics === topics));
  const part = chapter?.parts.find(entry => entry.topics === topics);
  const chapterName = chapter ? chapter.name || `Chapter ${subject.chapters.indexOf(chapter) + 1}` : "";
  const partName = part ? `Part ${chapter.parts.indexOf(part) + 1}${part.name ? ` · ${part.name}` : ""}` : "";
  showEditor({
    title: topic ? "Edit topic" : "New topic",
    focusFirst: startingKind !== "formula",
    fields: `${part ? `<div class="topic-context"><span class="subject-dot"></span><span data-user-content>${escapeHtml(chapterName)}</span><span aria-hidden="true">›</span><strong data-user-content>${escapeHtml(partName)}</strong></div>` : ""}
      ${textField("Title", "title", topic?.title || "", "Optional", false)}
      <div class="field"><label for="field-kind">Type</label><select id="field-kind" name="kind" hidden>
        <option value="note" ${startingKind !== "formula" ? "selected" : ""}>Note / rule</option>
        <option value="formula" ${startingKind === "formula" ? "selected" : ""}>Formula</option>
      </select><div class="topic-kind-options" role="group" aria-label="Type"><button type="button" class="theme-choice${startingKind === "note" ? " active" : ""}" data-kind="note">Note</button><button type="button" class="theme-choice${startingKind === "formula" ? " active" : ""}" data-kind="formula">Formula</button></div></div>
      <div class="field"><label for="field-content">Notes</label><textarea id="field-content" name="content" maxlength="5000" placeholder="Optional">${escapeHtml(topic?.content || "")}</textarea></div>
      <section class="formula-visual-fields"${startingKind === "formula" ? "" : " hidden"} aria-label="Formula visual aids">
        <div class="visual-heading"><strong>Picture</strong><div class="picture-tabs"><button type="button" class="active" data-picture-tab="draw">Draw</button><button type="button" data-picture-tab="photo">Photo</button></div></div>
        <div class="field photo-panel" hidden><label for="formula-image">Photo</label><input id="formula-image" name="image" type="file" accept="image/*">
          <div id="image-preview-wrap"${topic?.image ? "" : " hidden"}>${topic?.image ? `<img class="visual-preview" src="${escapeHtml(topic.image)}" alt="Saved formula picture">` : ""}</div>
          <button id="remove-formula-image" class="text-button remove-visual"${topic?.image ? "" : " hidden"} type="button">Remove picture</button>
        </div>
        <div class="field drawing-panel"><canvas id="formula-drawing" class="drawing-canvas" width="900" height="300" aria-label="Draw your formula or diagram here"></canvas>
          <div class="drawing-controls"><button id="undo-drawing" class="icon-button" type="button" aria-label="Undo drawing" disabled>${icon("undo")}</button><button id="redo-drawing" class="icon-button" type="button" aria-label="Redo drawing" disabled>${icon("redo")}</button><div class="pen-colors" role="group" aria-label="Pen color"><button type="button" class="pen-color active" data-pen-color="#20243a" aria-label="Dark pen"></button><button type="button" class="pen-color" data-pen-color="#6d63d9" aria-label="Purple pen"></button><button type="button" class="pen-color" data-pen-color="#e34351" aria-label="Red pen"></button></div><button id="clear-formula-drawing" class="text-button" type="button">Clear</button></div>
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
  elements.dialog.querySelectorAll("[data-kind]").forEach(button => button.addEventListener("click", () => {
    kindSelect.value = button.dataset.kind;
    kindSelect.dispatchEvent(new Event("change"));
    elements.dialog.querySelectorAll("[data-kind]").forEach(choice => choice.classList.toggle("active", choice === button));
  }));
  elements.dialog.querySelectorAll("[data-picture-tab]").forEach(button => button.addEventListener("click", () => {
    elements.dialog.querySelector(".drawing-panel").hidden = button.dataset.pictureTab !== "draw";
    elements.dialog.querySelector(".photo-panel").hidden = button.dataset.pictureTab !== "photo";
    elements.dialog.querySelectorAll("[data-picture-tab]").forEach(choice => choice.classList.toggle("active", choice === button));
  }));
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
  const drawingContext = drawingCanvas.getContext("2d");
  const undoDrawing = elements.dialog.querySelector("#undo-drawing");
  const redoDrawing = elements.dialog.querySelector("#redo-drawing");
  const undoStack = [];
  const redoStack = [];
  const snapshot = () => drawingContext.getImageData(0, 0, drawingCanvas.width, drawingCanvas.height);
  const updateHistory = () => { undoDrawing.disabled = !undoStack.length; redoDrawing.disabled = !redoStack.length; };
  const recordDrawing = () => { undoStack.push(snapshot()); if (undoStack.length > 20) undoStack.shift(); redoStack.length = 0; updateHistory(); };
  drawingCanvas.addEventListener("pointerdown", recordDrawing, { capture: true });
  undoDrawing.addEventListener("click", () => {
    if (!undoStack.length) return;
    redoStack.push(snapshot());
    drawingContext.putImageData(undoStack.pop(), 0, 0);
    drawingChanged = true;
    clearDrawing = false;
    updateHistory();
  });
  redoDrawing.addEventListener("click", () => {
    if (!redoStack.length) return;
    undoStack.push(snapshot());
    drawingContext.putImageData(redoStack.pop(), 0, 0);
    drawingChanged = true;
    clearDrawing = false;
    updateHistory();
  });
  elements.dialog.querySelectorAll("[data-pen-color]").forEach(button => button.addEventListener("click", () => {
    drawingContext.strokeStyle = button.dataset.penColor;
    elements.dialog.querySelectorAll("[data-pen-color]").forEach(choice => choice.classList.toggle("active", choice === button));
  }));
  elements.dialog.querySelector("#clear-formula-drawing").addEventListener("click", () => {
    recordDrawing();
    drawingContext.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
    drawingChanged = true;
    clearDrawing = true;
  });
}

function setupDrawingCanvas(canvas, existingDrawing, onDraw) {
  const context = canvas.getContext("2d");
  context.lineWidth = 7;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = getComputedStyle(canvas).getPropertyValue("--canvas-ink").trim();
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
      context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--canvas").trim();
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

function showToast(message, undo = null) {
  elements.toast.textContent = message;
  toastUndo = undo;
  if (undo) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.action = "undo-delete";
    button.textContent = "Undo";
    elements.toast.append(" ", button);
  }
  elements.toast.classList.add("visible");
  applyLanguage();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { elements.toast.classList.remove("visible"); toastUndo = null; }, undo ? 6000 : 2600);
}

function removeWithUndo(list, id, label, update = () => {}) {
  const owner = data;
  const index = list.findIndex(entry => entry.id === id);
  if (index < 0) return;
  const [removed] = list.splice(index, 1);
  update(false, removed);
  if (!saveData()) {
    list.splice(index, 0, removed);
    update(true, removed);
    render();
    return;
  }
  showToast(`${label} deleted`, () => {
    const reachable = data === owner && (list === data.subjects || list === data.homework ||
      data.subjects.some(subject => list === subject.chapters ||
        subject.chapters.some(chapter => list === chapter.parts || chapter.parts.some(part => list === part.topics))));
    if (!reachable) { showToast("Couldn't undo because the containing item is no longer available."); return; }
    if (list.some(entry => entry.id === removed.id)) return;
    list.splice(Math.min(index, list.length), 0, removed);
    update(true, removed);
    saveData();
  });
}

function scheduleHomeworkReminders() {
  reminderTimers.forEach(timer => clearTimeout(timer));
  reminderTimers.clear();
  if (!("Notification" in window) || window.Notification.permission !== "granted") return;
  for (const item of data.homework) {
    const dueTime = homeworkDueTime(item);
    if (item.completed || item.remind !== true || dueTime === null) continue;
    const delay = dueTime - Date.now();
    if (delay <= 0) continue;
    const timer = setTimeout(() => {
      reminderTimers.delete(item.id);
      const current = data.homework.find(entry => entry.id === item.id);
      if (!current || current.completed || current.remind !== true) return;
      if (homeworkDueTime(current) !== null && homeworkDueTime(current) > Date.now()) {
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
  if (action === "undo-delete") {
    const undo = toastUndo;
    toastUndo = null;
    elements.toast.classList.remove("visible");
    if (undo) undo();
    return;
  }
  if (action === "retry-data-load") {
    retryDataLoad();
    return;
  }
  if (dataLoadFailed && action !== "import-data") return;
  const subject = activeSubject();
  const chapter = activeChapter();
  if (action === "close-subject-drawer") closeSubjectDrawer();
  if (action === "toggle-subject-menu") {
    if (elements.subjectDrawer.hidden) openSubjectDrawer();
    else closeSubjectDrawer();
  }
  if (action === "close-item-actions") elements.itemActionsDialog.close();
  if (action === "show-item-actions") openItemActions(button);
  if (action === "context-item-edit") performContextItemAction("edit");
  if (action === "context-item-delete") performContextItemAction("delete");
  if (action === "context-part-add-topic" && contextItem?.type === "part") {
    const parent = subject?.chapters.find(entry => entry.id === contextItem.chapterId);
    const part = parent?.parts.find(entry => entry.id === contextItem.id);
    if (part) {
      elements.itemActionsDialog.close();
      expandedPartIds.add(part.id);
      openTopicEditor(part.topics);
    }
  }
  if (action === "context-part-toggle" && contextItem?.type === "part") {
    const parent = subject?.chapters.find(entry => entry.id === contextItem.chapterId);
    const part = parent?.parts.find(entry => entry.id === contextItem.id);
    if (part && parent) {
      part.completed = !part.completed;
      parent.completed = parent.parts.every(entry => entry.completed);
      elements.itemActionsDialog.close();
      saveData();
    }
  }
  if ((action === "context-move-up" || action === "context-move-down") && contextItem) {
    const list = contextItem.type === "chapter" ? subject?.chapters
      : subject?.chapters.find(entry => entry.id === contextItem.chapterId)?.parts;
    const index = list?.findIndex(entry => entry.id === contextItem.id) ?? -1;
    const destination = index + (action === "context-move-up" ? -1 : 1);
    if (list && index >= 0 && destination >= 0 && destination < list.length) {
      [list[index], list[destination]] = [list[destination], list[index]];
      elements.itemActionsDialog.close();
      saveData();
    }
  }
  if (action === "select-subject") selectSubject(button.dataset.id);
  if (action === "add-subject") openSubjectEditor();
  if (action === "edit-subject" && subject) openSubjectEditor(subject);
  if (action === "delete-subject-item" || action === "delete-subject") {
    const selected = data.subjects.find(item => item.id === button.dataset.id) || subject;
    if (selected) removeWithUndo(data.subjects, selected.id, "Subject", (restored, item) => {
      if (restored) activeSubjectId = item.id;
      else if (activeSubjectId === item.id) { activeSubjectId = data.subjects[0]?.id ?? null; activeChapterId = null; }
    });
  }
  if (action === "add-chapter" && subject) openChapterEditor(subject);
  if (action === "toggle-chapter-order") { orderingChapters = !orderingChapters; render(); }
  if ((action === "move-chapter-up" || action === "move-chapter-down") && subject) {
    const index = subject.chapters.findIndex(entry => entry.id === button.dataset.id);
    const destination = index + (action === "move-chapter-up" ? -1 : 1);
    if (index >= 0 && destination >= 0 && destination < subject.chapters.length) {
      [subject.chapters[index], subject.chapters[destination]] = [subject.chapters[destination], subject.chapters[index]];
      saveData();
    }
  }
  if ((action === "delete-chapter-item" || action === "delete-chapter") && subject) {
    const selected = subject.chapters.find(item => item.id === button.dataset.id) || chapter;
    if (selected) removeWithUndo(subject.chapters, selected.id, "Chapter", (restored, item) => {
      if (!restored && activeChapterId === item.id) activeChapterId = null;
    });
  }
  if (action === "open-chapter" && subject) { activeChapterId = button.dataset.id; render(); }
  if (action === "back-subject") { activeChapterId = null; render(); }
  if (action === "toggle-chapter-complete" && subject) {
    const selected = subject.chapters.find(item => item.id === button.dataset.id);
    if (selected) {
      selected.completed = !selected.completed;
      selected.parts.forEach(part => { part.completed = selected.completed; });
      saveData();
    }
  }
  if (action === "add-part" && chapter) openPartEditor(chapter);
  if (action === "toggle-progress-expand") {
    if (expandedProgressIds.has(button.dataset.id)) expandedProgressIds.delete(button.dataset.id);
    else expandedProgressIds.add(button.dataset.id);
    render();
  }
  if (action === "toggle-completed") { completedHomeworkExpanded = !completedHomeworkExpanded; render(); }
  if (action === "toggle-part-complete" && subject) {
    const parent = subject.chapters.find(item => item.id === button.dataset.chapterId);
    const selected = parent?.parts.find(item => item.id === button.dataset.id);
    if (selected) {
      selected.completed = !selected.completed;
      parent.completed = parent.parts.length > 0 && parent.parts.every(part => part.completed);
      saveData();
    }
  }
  if (action === "delete-part" && subject) {
    const parent = subject.chapters.find(item => item.id === button.dataset.chapterId) || chapter;
    const part = parent?.parts.find(item => item.id === button.dataset.id);
    if (part && parent) removeWithUndo(parent.parts, part.id, "Part", () => {
      parent.completed = parent.parts.length > 0 && parent.parts.every(entry => entry.completed);
    });
  }
  if (action === "toggle-part" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    if (!part) return;
    const expanded = !expandedPartIds.has(part.id);
    if (expanded) expandedPartIds.add(part.id);
    else expandedPartIds.delete(part.id);
    button.setAttribute("aria-expanded", String(expanded));
    const topicList = document.getElementById(button.getAttribute("aria-controls"));
    if (topicList) topicList.hidden = !expanded;
    button.closest(".part-card")?.classList.toggle("expanded", expanded);
  }
  if (action === "add-part-topic" && chapter) {
    const part = chapter.parts.find(item => item.id === button.dataset.id);
    if (part) {
      expandedPartIds.add(part.id);
      const card = button.closest(".part-card");
      card.querySelector(".part-toggle")?.setAttribute("aria-expanded", "true");
      const topicList = card.querySelector(".part-topics");
      if (topicList) topicList.hidden = false;
      openTopicEditor(part.topics);
    }
  }
  if ((action === "edit-topic" || action === "delete-topic") && chapter) {
    const topics = chapter.parts.find(part => part.id === button.dataset.partId)?.topics;
    const topic = topics?.find(item => item.id === button.dataset.id);
    if (!topic || !topics) return;
    if (action === "edit-topic") openTopicEditor(topics, topic);
    else removeWithUndo(topics, topic.id, "Topic");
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
    if (item) removeWithUndo(data.homework, item.id, "Homework");
  }
  if (action === "set-theme") setThemePreference(button.dataset.theme);
  if (action === "set-language") setLanguagePreference(button.dataset.language);
  if (action === "export-data") downloadBackup();
  if (action === "import-data") elements.importFile.click();
  if (action === "open-guide") openQuickGuide();
  if (action === "open-about") document.querySelector("#about-dialog").showModal();
  if (action === "close-about") document.querySelector("#about-dialog").close();
  if (action === "close-guide") elements.quickGuideDialog.close();
}

elements.addSubjectMenu.addEventListener("click", () => {
  closeSubjectDrawer();
  openSubjectEditor();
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
let holdTimer = null;
let heldElement = null;
let holdOrigin = null;
let suppressHeldClickUntil = 0;
function cancelItemHold() {
  clearTimeout(holdTimer);
  holdTimer = null;
  heldElement = null;
  holdOrigin = null;
}
document.body.addEventListener("pointerdown", event => {
  if (event.button !== 0 || event.target.closest("#item-actions-dialog")) return;
  const element = event.target.closest("[data-context-type]");
  if (!element) return;
  cancelItemHold();
  heldElement = element;
  holdOrigin = { x: event.clientX, y: event.clientY };
  holdTimer = window.setTimeout(() => {
    if (!heldElement?.isConnected) return;
    suppressHeldClickUntil = Date.now() + 900;
    openItemActions(heldElement);
    holdTimer = null;
  }, 550);
});
document.body.addEventListener("pointermove", event => {
  if (!holdOrigin) return;
  if (Math.hypot(event.clientX - holdOrigin.x, event.clientY - holdOrigin.y) > 12) cancelItemHold();
});
document.body.addEventListener("pointerup", cancelItemHold);
document.body.addEventListener("pointercancel", cancelItemHold);
document.body.addEventListener("click", event => {
  if (Date.now() > suppressHeldClickUntil || event.target.closest("#item-actions-dialog")) return;
  const target = event.target.closest("[data-context-type]");
  if (!target) return;
  suppressHeldClickUntil = 0;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);
document.body.addEventListener("contextmenu", event => {
  const element = event.target.closest("[data-context-type]");
  if (!element) return;
  event.preventDefault();
  openItemActions(element);
});
elements.itemActionsDialog.addEventListener("click", event => {
  if (event.target === elements.itemActionsDialog) elements.itemActionsDialog.close();
});
elements.itemActionsDialog.addEventListener("close", () => { contextItem = null; });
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
document.querySelector("#about-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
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
      const previousLoadFailed = dataLoadFailed;
      const previousWarning = startupWarning;
      dataLoadFailed = false;
      startupWarning = null;
      data = restored.data;
      normalizeData(data);
      activeSubjectId = data.subjects[0]?.id ?? null;
      activeChapterId = null;
      if (saveData()) {
        dataNeedsMigration = false;
        const warnings = [];
        if (restored.warnings.removedMedia) warnings.push("Some unsupported pictures were skipped.");
        if (restored.warnings.skippedHomework) warnings.push("Some homework without a readable due date was skipped.");
        showToast(warnings.length ? `Backup restored. ${warnings.join(" ")}` : "Backup restored.");
      }
      else {
        data = previousData;
        activeSubjectId = previousSubjectId;
        activeChapterId = previousChapterId;
        dataLoadFailed = previousLoadFailed;
        startupWarning = previousWarning;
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

async function initializeApp() {
  document.body.inert = true;
  document.body.setAttribute("aria-busy", "true");
  await recoverFromIndexedDb();
  dataNeedsMigration = normalizeData(data) || recoveredSavedData || recoveryCopyNeedsSync || indexedDbNeedsSync;
  if (dataLoadFailed) render();
  else if (dataNeedsMigration) saveData();
  else render();
  if (startupWarning) {
    showToast(startupWarning);
    startupWarning = null;
  }
  if (shouldShowQuickGuide()) openQuickGuide();
  void requestPersistentStorage();
  document.body.inert = false;
  document.body.removeAttribute("aria-busy");
}

hydrateStaticIcons();
initializeApp().catch(error => {
  console.error("Could not initialize Study Nest storage.", error);
  dataLoadFailed = true;
  startupWarning = "Study Nest couldn't read saved data. Your saved data has not been changed.";
  render();
  showToast(startupWarning);
  startupWarning = null;
  document.body.inert = false;
  document.body.removeAttribute("aria-busy");
});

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
