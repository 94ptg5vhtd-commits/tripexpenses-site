// CSP-clean 404 route handler for /join/{CODE} and /trip/{CODE} links
(function () {
  "use strict";
  var path = window.location.pathname || "";
  var match = path.match(/\/(?:join|trip)\/([A-Za-z0-9]{4,32})(?:\/|$)/);
  var rawCode = match && match[1] ? match[1] : "";
  var cleanCode = rawCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 32);
  var search = window.location.search || "";
  var extraParams = search.length > 1 ? "&" + search.slice(1).replace(/^\?/, "") : "";

  var isRealIOS =
    (/iPhone|iPod/.test(navigator.userAgent) ||
      (/iPad/.test(navigator.userAgent) && !/Macintosh/.test(navigator.userAgent)) ||
      (navigator.platform === "MacIntel" &&
        navigator.maxTouchPoints > 1 &&
        !/Macintosh/.test(navigator.userAgent))) &&
    !window.MSStream;

  if (cleanCode) {
    var dest = isRealIOS
      ? "/?code=" + encodeURIComponent(cleanCode) + extraParams
      : "https://tripexpenses-64d08.web.app/?code=" + encodeURIComponent(cleanCode) + extraParams;
    window.location.replace(dest);
  } else {
    window.location.replace("/" + search);
  }
})();
