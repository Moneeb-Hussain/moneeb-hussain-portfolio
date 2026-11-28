export function notifyResumeDownload() {
  if (typeof window === "undefined") return;

  void fetch("/api/resume-download", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      page: window.location.href,
      referrer: document.referrer || "direct",
    }),
  }).catch(() => {
    /* download still proceeds */
  });
}
