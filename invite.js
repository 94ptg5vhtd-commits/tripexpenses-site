// Roamabout Invite Landing Card (CSP-safe external script; zero third-party requests)
(function () {
  "use strict";

  function parseInviteParameters() {
    var searchParams = null;
    var hashParams = null;
    var hashPath = "";

    try {
      searchParams = new URLSearchParams(window.location.search || "");
    } catch (_e) {
      searchParams = null;
    }

    try {
      var rawHash = window.location.hash || "";
      var qIdx = rawHash.indexOf("?");
      if (qIdx !== -1) {
        hashPath = rawHash.slice(0, qIdx);
        hashParams = new URLSearchParams(rawHash.slice(qIdx + 1));
      } else {
        hashPath = rawHash;
      }
    } catch (_e2) {
      hashPath = "";
      hashParams = null;
    }

    function getParam(key) {
      var val =
        (searchParams && searchParams.get(key)) ||
        (hashParams && hashParams.get(key)) ||
        "";
      return typeof val === "string" ? val.trim() : "";
    }

    var rawCode =
      getParam("code") ||
      getParam("c") ||
      getParam("join") ||
      getParam("invite") ||
      getParam("inviteCode");

    if (!rawCode) {
      var pathname = window.location.pathname || "";
      var pathMatch = pathname.match(/\/(?:join|trip)\/([A-Za-z0-9]{4,32})(?:\/|$)/);
      if (pathMatch && pathMatch[1]) {
        rawCode = pathMatch[1];
      }
    }

    if (!rawCode && hashPath) {
      var hashMatch = hashPath.match(/^#\/(?:trip|join)\/([A-Za-z0-9]{4,32})(?:\/|$)/);
      if (hashMatch && hashMatch[1]) {
        rawCode = hashMatch[1];
      }
    }

    var rawMember = getParam("member") || getParam("name") || getParam("user");

    var cleanCode = String(rawCode || "")
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .slice(0, 32);

    var cleanMember = String(rawMember || "").trim().slice(0, 80);

    return {
      cleanCode: cleanCode,
      cleanMember: cleanMember
    };
  }

  var activeCode = "";
  var copyResetTimer = null;

  function applyInviteBanner(autoOpenOnIOS) {
    var parsed = parseInviteParameters();
    var cleanCode = parsed.cleanCode;
    var cleanMember = parsed.cleanMember;

    if (!cleanCode) return;
    activeCode = cleanCode;

    var inviteCard = document.getElementById("inviteCard");
    var inviteGreeting = document.getElementById("inviteGreeting");
    var inviteSubtext = document.getElementById("inviteSubtext");
    var memberClaimBadge = document.getElementById("memberClaimBadge");
    var memberNameDisplay = document.getElementById("memberNameDisplay");
    var tripCodeDisplay = document.getElementById("tripCodeDisplay");
    var openAppBtn = document.getElementById("openAppBtn");
    var openWebCompanionBtn = document.getElementById("openWebCompanionBtn");

    var deepLink = "roamabout://join?code=" + encodeURIComponent(cleanCode);
    var webCompanionUrl =
      "https://tripexpenses-64d08.web.app/?code=" +
      encodeURIComponent(cleanCode) +
      (cleanMember ? "&member=" + encodeURIComponent(cleanMember) : "");

    if (cleanMember) {
      deepLink += "&member=" + encodeURIComponent(cleanMember);

      if (inviteGreeting) {
        inviteGreeting.textContent = "👋 Hi " + cleanMember + ", You're Invited!";
      }
      if (inviteSubtext) {
        inviteSubtext.textContent = "You've been invited to join this trip on Roamabout.";
      }
      if (memberClaimBadge && memberNameDisplay) {
        memberNameDisplay.textContent = cleanMember;
        memberClaimBadge.style.display = "inline-flex";
      }
    }

    if (tripCodeDisplay) {
      tripCodeDisplay.textContent = cleanCode;
    }

    if (openAppBtn) {
      openAppBtn.href = deepLink;
    }

    var smartBannerMeta = document.querySelector('meta[name="apple-itunes-app"]');
    if (smartBannerMeta) {
      smartBannerMeta.setAttribute("content", "app-id=6812955865, app-argument=" + deepLink);
    }

    if (openWebCompanionBtn) {
      openWebCompanionBtn.href = webCompanionUrl;
    }

    if (inviteCard) {
      inviteCard.style.display = "block";
    }

    if (autoOpenOnIOS) {
      var isRealIOS =
        (/iPhone|iPod/.test(navigator.userAgent) ||
          (/iPad/.test(navigator.userAgent) && !/Macintosh/.test(navigator.userAgent)) ||
          (navigator.platform === "MacIntel" &&
            navigator.maxTouchPoints > 1 &&
            !/Macintosh/.test(navigator.userAgent))) &&
        !window.MSStream;

      if (isRealIOS) {
        window.setTimeout(function () {
          window.location.href = deepLink;
        }, 350);
      }
    }
  }

  function bindCopyButton() {
    var copyBtn = document.getElementById("copyCodeBtn");
    if (!copyBtn) return;

    copyBtn.addEventListener("click", function () {
      if (!activeCode) return;
      var originalLabel = "📋 Copy Code";

      function showCopiedState() {
        if (copyResetTimer) {
          window.clearTimeout(copyResetTimer);
        }
        copyBtn.textContent = "✅ Copied!";
        copyBtn.style.borderColor = "#10B981";
        copyResetTimer = window.setTimeout(function () {
          copyResetTimer = null;
          copyBtn.textContent = originalLabel;
          copyBtn.style.borderColor = "var(--border)";
        }, 2000);
      }

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(activeCode).then(showCopiedState).catch(function () {
          copyBtn.textContent = "Code: " + activeCode;
        });
      } else {
        copyBtn.textContent = "Code: " + activeCode;
      }
    });
  }

  bindCopyButton();
  applyInviteBanner(true);
  window.addEventListener("hashchange", function () {
    applyInviteBanner(false);
  });
})();
