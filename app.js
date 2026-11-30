const input = document.getElementById("file-input");
const list = document.getElementById("file-list");
const count = document.getElementById("file-count");
const mergeButton = document.getElementById("merge-button");
const clearButton = document.getElementById("clear-button");
const status = document.getElementById("status");
const outputName = document.getElementById("output-name");
const blankPagesOption = document.getElementById("insert-blank-pages");
const contentsOption = document.getElementById("add-contents-page");
const contentsHeadingField = document.getElementById("contents-heading-field");
const contentsHeadingInput = document.getElementById("contents-heading");
const contentsLanguage = document.getElementById("contents-language");

const CONTENTS_LABELS = {
  en: "Contents",
  de: "Inhaltsverzeichnis",
  fr: "Sommaire",
  es: "Índice",
  it: "Indice",
  nl: "Inhoud",
  pl: "Spis treści"
};

let files = [];
let draggedFile = null;
let activePointerId = null;

contentsOption.addEventListener("change", () => {
  contentsHeadingField.hidden = !contentsOption.checked;
});

const formatSize = bytes => bytes < 1024 * 1024
  ? `${Math.max(1, Math.round(bytes / 1024))} KB`
  : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

function moveFileBefore(dragged, target, placeAfter = false) {
  if (!dragged || !target || dragged === target) return;
  const from = files.indexOf(dragged);
  let to = files.indexOf(target);
  if (from < 0 || to < 0) return;
  files.splice(from, 1);
  if (from < to) to--;
  if (placeAfter) to++;
  files.splice(to, 0, dragged);
  const rows = Array.from(list.querySelectorAll(".file-row"));
  const draggedRow = rows.find(row => row._file === dragged);
  const targetRow = rows.find(row => row._file === target);
  if (draggedRow && targetRow) {
    list.insertBefore(draggedRow, placeAfter ? targetRow.nextSibling : targetRow);
    Array.from(list.querySelectorAll(".file-row")).forEach((row, index) => {
      row.dataset.index = String(index);
    });
  }
}

function render() {
  count.textContent = `${files.length} ${files.length === 1 ? "file" : "files"}`;
  mergeButton.disabled = files.length < 2;
  clearButton.disabled = files.length === 0;
  if (!files.length) {
    list.innerHTML = '<li class="empty">No PDFs selected yet.</li>';
    status.textContent = "Add at least two PDF files to begin.";
    return;
  }
  list.innerHTML = "";
  files.forEach((file, index) => {
    const li = document.createElement("li");
    li.className = "file-row";
    li.dataset.index = String(index);
    li._file = file;

    const handle = document.createElement("button");
    handle.type = "button";
    handle.className = "drag-handle";
    handle.textContent = "⠿";
    handle.title = "Drag to reorder";
    handle.setAttribute("aria-label", `Drag to reorder ${file.name}`);
    handle.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;
      event.preventDefault();
      draggedFile = file;
      activePointerId = event.pointerId;
      li.classList.add("is-dragging");
    });

    const icon = document.createElement("div");
    icon.className = "pdf-icon";
    icon.textContent = "PDF";
    const info = document.createElement("div");
    info.className = "file-info";
    const name = document.createElement("div");
    name.className = "file-name";
    name.textContent = file.name;
    const size = document.createElement("div");
    size.className = "file-size";
    size.textContent = formatSize(file.size);
    info.append(name, size);

    const actions = document.createElement("div");
    actions.className = "actions";
    const up = document.createElement("button");
    up.type = "button";
    up.textContent = "↑"; up.title = "Move up"; up.setAttribute("aria-label", `Move ${file.name} up`);
    up.disabled = index === 0;
    up.addEventListener("click", () => { [files[index - 1], files[index]] = [files[index], files[index - 1]]; render(); });
    const down = document.createElement("button");
    down.type = "button";
    down.textContent = "↓"; down.title = "Move down"; down.setAttribute("aria-label", `Move ${file.name} down`);
    down.disabled = index === files.length - 1;
    down.addEventListener("click", () => { [files[index + 1], files[index]] = [files[index], files[index + 1]]; render(); });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "×"; remove.title = "Remove"; remove.className = "remove";
    remove.setAttribute("aria-label", `Remove ${file.name}`);
    remove.addEventListener("click", () => { files.splice(index, 1); render(); });
    actions.append(up, down, remove);
    li.append(handle, icon, info, actions);
    list.append(li);
  });
  status.textContent = "Ready to merge. The order above will be used.";
}

document.addEventListener("pointermove", event => {
  if (!draggedFile || event.pointerId !== activePointerId) return;
  const underPointer = document.elementFromPoint(event.clientX, event.clientY);
  const targetRow = underPointer && underPointer.closest(".file-row");
  if (!targetRow) return;
  const targetFile = files[Number(targetRow.dataset.index)];
  const rect = targetRow.getBoundingClientRect();
  const after = event.clientY > rect.top + rect.height / 2;
  moveFileBefore(draggedFile, targetFile, after);
});
function finishDrag(event) {
  if (!draggedFile || (event && event.pointerId !== activePointerId)) return;
  draggedFile = null;
  activePointerId = null;
  document.querySelectorAll(".file-row.is-dragging").forEach(row => row.classList.remove("is-dragging"));
  render();
}
document.addEventListener("pointerup", finishDrag);
document.addEventListener("pointercancel", finishDrag);

input.addEventListener("change", () => {
  const incoming = Array.from(input.files || []);
  for (const file of incoming) {
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") continue;
    if (!files.some(existing => existing.name === file.name && existing.size === file.size && existing.lastModified === file.lastModified)) files.push(file);
  }
  input.value = "";
  render();
});

clearButton.addEventListener("click", () => {
  files = [];
  render();
});

function wrapText(text, font, fontSize, maxWidth) {
  const words = String(text).replace(/\u00a0/g, " ").split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      if (font.widthOfTextAtSize(word, fontSize) <= maxWidth) {
        line = word;
      } else {
        let part = "";
        for (const char of word) {
          if (font.widthOfTextAtSize(part + char, fontSize) > maxWidth && part) {
            lines.push(part);
            part = char;
          } else part += char;
        }
        line = part;
      }
    }
  }
  if (line) lines.push(line);
  return lines;
}

function addContentsPages(document, documentFiles, fonts, headingText, contentsLabel) {
  const { regular, bold } = fonts;
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const margin = 58;
  const contentWidth = pageWidth - margin * 2;
  const fontSize = 11;
  const lineHeight = 17;
  let page;
  let y;

  const newPage = continuation => {
    page = document.addPage([pageWidth, pageHeight]);
    const heading = continuation ? `${headingText} (continued)` : headingText;
    const headingLines = wrapText(heading, bold, 21, contentWidth);
    const headingTop = pageHeight - 68;
    headingLines.forEach((line, index) => {
      page.drawText(line, {
        x: margin, y: headingTop - index * 26, size: 21, font: bold,
        color: PDFLib.rgb(0.10, 0.16, 0.25)
      });
    });
    const subtitleY = headingTop - headingLines.length * 26 - 1;
    page.drawText(contentsLabel, {
      x: margin, y: subtitleY, size: 10, font: regular,
      color: PDFLib.rgb(0.42, 0.47, 0.55)
    });
    const ruleY = subtitleY - 16;
    page.drawLine({
      start: { x: margin, y: ruleY },
      end: { x: pageWidth - margin, y: ruleY },
      thickness: 1, color: PDFLib.rgb(0.84, 0.87, 0.91)
    });
    y = ruleY - 34;
  };

  newPage(false);
  documentFiles.forEach((file, index) => {
    const displayName = file.name.replace(/\.pdf$/i, "");
    const lines = wrapText(displayName, regular, fontSize, contentWidth - 36);
    const required = Math.max(lineHeight, lines.length * lineHeight) + 10;
    if (y - required < 58) newPage(true);
    page.drawText(`${index + 1}.`, {
      x: margin, y, size: fontSize, font: bold, color: PDFLib.rgb(0.22, 0.31, 0.45)
    });
    lines.forEach((line, lineIndex) => {
      page.drawText(line, {
        x: margin + 30, y: y - lineIndex * lineHeight, size: fontSize,
        font: regular, color: PDFLib.rgb(0.16, 0.19, 0.24)
      });
    });
    y -= required;
  });
}

async function loadContentsFonts(document) {
  if (!window.fontkit) throw new Error("The font support library could not be loaded. Please reconnect and reload the app.");
  document.registerFontkit(window.fontkit);
  const [regularBytes, boldBytes] = await Promise.all([
    fetch("./NotoSans-Regular.ttf").then(response => {
      if (!response.ok) throw new Error("Could not load the regular font.");
      return response.arrayBuffer();
    }),
    fetch("./NotoSans-Bold.ttf").then(response => {
      if (!response.ok) throw new Error("Could not load the bold font.");
      return response.arrayBuffer();
    })
  ]);
  const regular = await document.embedFont(regularBytes, { subset: true });
  const bold = await document.embedFont(boldBytes, { subset: true });
  return { regular, bold };
}

mergeButton.addEventListener("click", async () => {
  if (files.length < 2) return;
  if (!window.PDFLib) {
    status.textContent = "PDF engine not available. Connect to the internet once, reload, then try again.";
    return;
  }
  mergeButton.disabled = true;
  clearButton.disabled = true;
  status.textContent = "Merging locally…";
  try {
    const merged = await PDFLib.PDFDocument.create();
    const orderedFiles = [...files];

    if (contentsOption.checked) {
      status.textContent = "Creating contents page…";
      const fonts = await loadContentsFonts(merged);
      const customHeading = contentsHeadingInput.value.trim() || "Documents included";
      const label = CONTENTS_LABELS[contentsLanguage.value] || CONTENTS_LABELS.en;
      addContentsPages(merged, orderedFiles, fonts, customHeading, label);
    }

    for (let i = 0; i < orderedFiles.length; i++) {
      const file = orderedFiles[i];
      status.textContent = `Processing ${i + 1} of ${orderedFiles.length}: ${file.name}`;
      const bytes = await file.arrayBuffer();
      const source = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: false });
      const sourcePages = source.getPages();
      const pages = await merged.copyPages(source, source.getPageIndices());
      pages.forEach(page => merged.addPage(page));
      if (blankPagesOption.checked) {
        const lastPage = sourcePages[sourcePages.length - 1];
        const { width, height } = lastPage.getSize();
        merged.addPage([width, height]);
      }
    }

    const output = await merged.save();
    const blob = new Blob([output], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = (outputName.value.trim() || "merged-document").replace(/[\\/:*?"<>|]+/g, "-");
    a.href = url; a.download = `${safeName}.pdf`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    const additions = [
      contentsOption.checked ? "contents page" : null,
      blankPagesOption.checked ? "blank separator pages" : null
    ].filter(Boolean);
    status.textContent = `Done — ${orderedFiles.length} PDFs merged${additions.length ? ` with ${additions.join(" and ")}` : ""}. Your download should begin now.`;
  } catch (error) {
    console.error(error);
    status.textContent = error && /encrypt/i.test(error.message)
      ? "One of the PDFs appears to be password-protected. Remove its protection first."
      : (error && error.message && /font|library|load/i.test(error.message)
        ? error.message
        : "Could not merge the PDFs. One may be damaged or use unsupported encryption.");
  } finally {
    mergeButton.disabled = files.length < 2;
    clearButton.disabled = files.length === 0;
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
render();
