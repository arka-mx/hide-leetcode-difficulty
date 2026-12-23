const defaults = { difficulty: true, rate: false };

chrome.storage.sync.get(defaults).then((settings) => {
  for (const [key, value] of Object.entries(settings)) {
    const box = document.getElementById(key);
    box.checked = value;
    box.addEventListener("change", () => chrome.storage.sync.set({ [key]: box.checked }));
  }
});
