document.getElementById("toggle").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  try {
    await chrome.tabs.sendMessage(tab.id, { action: "toggleDarkMode" });
  } catch {
    // Content script not yet injected (page was open before extension loaded).
    // Inject it now, then send the message.
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"],
    });
    await chrome.tabs.sendMessage(tab.id, { action: "toggleDarkMode" });
  }
});
