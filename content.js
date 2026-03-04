chrome.runtime.onMessage.addListener((request) => {
  if (request.action === "toggleDarkMode") {
    toggleDarkMode();
  }
});

function toggleDarkMode() {
  const existing = document.getElementById("dark-mode-extension-style");

  if (existing) {
    existing.remove();
  } else {
    const style = document.createElement("style");
    style.id = "dark-mode-extension-style";
    style.textContent = `
      html {
        background: #000 !important;
      }
      body {
        filter: invert(1) hue-rotate(180deg);
      }
      img, video, picture, canvas, iframe {
        filter: invert(1) hue-rotate(180deg);
      }
    `;
    document.head.appendChild(style);
  }
}
