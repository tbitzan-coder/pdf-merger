const input = document.getElementById("file-input");
const list = document.getElementById("file-list");
const count = document.getElementById("file-count");
const mergeButton = document.getElementById("merge-button");
const status = document.getElementById("status");
const outputName = document.getElementById("output-name");
let files = [];

const formatSize = bytes => bytes < 1024 * 1024
  ? `${Math.max(1, Math.round(bytes / 1024))} KB`
  : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

function render() {
  count.textContent = `${files.length} ${files.length === 1 ? "file" : "files"}`;
  mergeButton.disabled = files.length < 2;
  if (!files.length) {
    list.innerHTML = '<li class="empty">No PDFs selected yet.</li>';
    status.textContent = "Add at least two PDF files to begin.";
    return;
  }
  list.innerHTML = "";
  files.forEach((file, index) => {
    const li = document.createElement("li");
    li.className = "file-row";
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
    up.textContent = "↑"; up.title = "Move up"; up.setAttribute("aria-label", `Move ${file.name} up`);
    up.disabled = index === 0;
    up.addEventListener("click", () => { [files[index - 1], files[index]] = [files[index], files[index - 1]]; render(); });
    const down = document.createElement("button");
    down.textContent = "↓"; down.title = "Move down"; down.setAttribute("aria-label", `Move ${file.name} down`);
    down.disabled = index === files.length - 1;
    down.addEventListener("click", () => { [files[index + 1], files[index]] = [files[index], files[index + 1]]; render(); });
    const remove = document.createElement("button");
    remove.textContent = "×"; remove.title = "Remove"; remove.className = "remove";
    remove.setAttribute("aria-label", `Remove ${file.name}`);
    remove.addEventListener("click", () => { files.splice(index, 1); render(); });
    actions.append(up, down, remove);
    li.append(icon, info, actions);
    list.append(li);
  });
  status.textContent = "Ready to merge. The order above will be used.";
}

input.addEventListener("change", () => {
  const incoming = Array.from(input.files || []);
  for (const file of incoming) {
    if (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") continue;
    if (!files.some(existing => existing.name === file.name && existing.size === file.size && existing.lastModified === file.lastModified)) files.push(file);
  }
  input.value = "";
  render();
});

mergeButton.addEventListener("click", async () => {
  if (files.length < 2) return;
  if (!window.PDFLib) {
    status.textContent = "PDF engine not available. Connect to the internet once, reload, then try again.";
    return;
  }
  mergeButton.disabled = true;
  status.textContent = "Merging locally…";
  try {
    const merged = await PDFLib.PDFDocument.create();
    for (let i = 0; i < files.length; i++) {
      status.textContent = `Processing ${i + 1} of ${files.length}: ${files[i].name}`;
      const bytes = await files[i].arrayBuffer();
      const source = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: false });
      const pages = await merged.copyPages(source, source.getPageIndices());
      pages.forEach(page => merged.addPage(page));
    }
    const output = await merged.save();
    const blob = new Blob([output], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const safeName = (outputName.value.trim() || "merged-document").replace(/[\\/:*?"<>|]+/g, "-");
    a.href = url; a.download = `${safeName}.pdf`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    status.textContent = `Done — ${files.length} PDFs merged. Your download should begin now.`;
  } catch (error) {
    console.error(error);
    status.textContent = error && /encrypt/i.test(error.message)
      ? "One of the PDFs appears to be password-protected. Remove its protection first."
      : `Could not merge the PDFs. One may be damaged or use unsupported encryption.`;
  } finally {
    mergeButton.disabled = files.length < 2;
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
render();
