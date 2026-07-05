window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"], ["$$", "$$"]],
    processEscapes: true,
    processEnvironments: true
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

document$.subscribe(() => {
  const typeset = () => {
    if (!window.MathJax || !MathJax.typesetPromise) {
      window.setTimeout(typeset, 100);
      return;
    }
    MathJax.typesetPromise();
  };
  typeset();
});
