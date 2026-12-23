const DIFFICULTY = /^(easy|medium|med\.?|hard)$/i;
const RATE = /^\d{1,3}\.\d%$/;

function check(el) {
  if (!el) return;
  const text = el.textContent.trim();
  if (DIFFICULTY.test(text)) el.setAttribute("data-hlc", "difficulty");
  else if (RATE.test(text)) el.setAttribute("data-hlc", "rate");
  else el.removeAttribute("data-hlc");
}

function scan(node) {
  if (node.nodeType === Node.TEXT_NODE) return check(node.parentElement);
  const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) check(walker.currentNode.parentElement);
}

// LeetCode loads content without page reloads, so watch for changes
new MutationObserver((mutations) => {
  for (const m of mutations) {
    if (m.type === "characterData") check(m.target.parentElement);
    else m.addedNodes.forEach(scan);
  }
}).observe(document.documentElement, {
  childList: true,
  subtree: true,
  characterData: true,
});

function apply({ difficulty = true, rate = false }) {
  document.documentElement.setAttribute("data-hlc-difficulty", difficulty ? "on" : "off");
  document.documentElement.setAttribute("data-hlc-rate", rate ? "on" : "off");
}

const load = () => chrome.storage.sync.get(["difficulty", "rate"]).then(apply);
load();
chrome.storage.onChanged.addListener(load);
