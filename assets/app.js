const CONTRACT = "0xEDC943E38F084A932FD47260BCE3E5dEc099f7cf";
document.getElementById("prepare").addEventListener("click", () => {
  const agent = document.getElementById("agent").value.trim();
  const task = document.getElementById("task").value.trim();
  const evidence = document.getElementById("evidence").value.trim();
  const out = document.getElementById("payload");
  if (!agent || !task || !evidence.startsWith("https://")) {
    out.textContent = "Fill agent name, task claim, and one public HTTPS evidence URL.";
    return;
  }
  out.textContent = JSON.stringify({
    contract: CONTRACT,
    method: "stamp_agent",
    args: [agent, task, evidence]
  }, null, 2);
});
