async function updateNextRelease() {
  try {
    const response = await fetch("/next-release.json", { cache: "no-store" });
    if (!response.ok) return;

    const { tag } = await response.json();
    const release = /^v(2\.\d+\.\d+-(alpha|beta|rc)\.(\d+))$/.exec(tag);
    if (!release) return;

    const [, version, stage, number] = release;
    const label = `${stage === "rc" ? "RC" : stage[0].toUpperCase() + stage.slice(1)} ${number}`;
    const labels = { badge: label.toUpperCase(), download: `下载 ${label}`, version };

    for (const element of document.querySelectorAll("[data-next-release]")) {
      element.textContent = labels[element.dataset.nextRelease];
    }
    for (const link of document.querySelectorAll("[data-next-release-link]")) {
      link.href = `https://github.com/AimesSoft/NipaPlay-Reload/releases/tag/${tag}`;
    }
  } catch {
    // Keep the built-in preview labels and links if the manifest is unavailable.
  }
}

updateNextRelease();
