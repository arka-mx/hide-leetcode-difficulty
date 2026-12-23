const LABEL = /^(easy|medium|med\.?|hard)$/i;

// A data attribute survives LeetCode rewriting an element's class names
function check(el) {
  if (el) el.toggleAttribute("data-hide-difficulty", LABEL.test(el.textContent.trim()));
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
