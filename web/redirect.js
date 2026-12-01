// Redirect legacy /web/ bookmarks seamlessly to the canonical Firebase Hosting Web Companion
(function () {
  "use strict";
  var search = window.location.search || "";
  var hash = window.location.hash || "";
  var target = "https://tripexpenses-64d08.web.app/" + search + hash;
  var fallbackLink = document.getElementById("webCompanionFallbackLink");
  if (fallbackLink) {
    fallbackLink.href = target;
  }
  window.location.replace(target);
})();
