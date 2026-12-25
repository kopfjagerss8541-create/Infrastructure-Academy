/* Check the published release without touching application storage. */
(() => {
  "use strict";
  const installed = Number(document.querySelector('meta[name="academy-build"]').content);
  const dialog = document.getElementById("academy-update-dialog");
  const version = document.getElementById("academy-update-version");
  const status = document.getElementById("academy-update-status");
  const check = document.getElementById("academy-update-check");
  const install = document.getElementById("academy-update-install");
  const close = document.getElementById("academy-update-close");
  let checking = false;
  let latest = installed;
  version.textContent = "Installed version " + installed;

  async function checkRelease() {
    if (checking) return;
    checking = true;
    check.disabled = true;
    install.disabled = true;
    install.textContent = "Reload app";
    status.textContent = "Checking for updates…";
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const url = new URL("./version.json", window.location.href);
      url.searchParams.set("check", Date.now().toString());
      const response = await fetch(url.href, {cache: "no-store", credentials: "same-origin", signal: controller.signal});
      if (!response.ok) throw new Error("Version check failed");
      const release = await response.json();
      if (!Number.isSafeInteger(release.version) || release.version < 1 || release.version < installed) throw new Error("Invalid release");
      latest = release.version;
      const newer = latest > installed;
      status.textContent = newer ? "Version " + latest + " is available." : "You’re using the latest version.";
      install.textContent = newer ? "Update now" : "Reload app";
      install.disabled = false;
    } catch {
      status.textContent = "Could not check for updates. Make sure you’re connected and try again. Your saved progress is unchanged.";
    } finally {
      clearTimeout(timer);
      check.disabled = false;
      checking = false;
    }
  }

  window.academyOpenUpdates = () => {
    if (!dialog.open) dialog.showModal();
    checkRelease();
  };
  close.addEventListener("click", () => dialog.close());
  check.addEventListener("click", checkRelease);
  install.addEventListener("click", () => {
    if (checking || install.disabled) return;
    const url = new URL(window.location.href);
    url.searchParams.set("v", String(latest));
    url.searchParams.set("refresh", String(Date.now()));
    url.hash = "";
    install.disabled = true;
    status.textContent = "Loading the app…";
    window.location.replace(url.href);
  });
})();
