(function () {
  "use strict";

  function connectionAllowsGifs() {
    var connection = navigator.connection;
    if (!connection) {
      return true;
    }
    if (connection.saveData) {
      return false;
    }
    return ["slow-2g", "2g", "3g"].indexOf(connection.effectiveType) === -1;
  }

  function swapToGif(img) {
    var url = img.getAttribute("data-gif-src");
    var loader = new Image();
    loader.onload = function () {
      img.removeAttribute("srcset");
      img.src = url;
    };
    loader.src = url;
  }

  function start() {
    if (!connectionAllowsGifs()) {
      return;
    }
    var images = document.querySelectorAll("img[data-gif-src]");
    if (!("IntersectionObserver" in window)) {
      images.forEach(swapToGif);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          swapToGif(entry.target);
        }
      });
    }, { rootMargin: "200px" });
    images.forEach(function (img) {
      observer.observe(img);
    });
  }

  window.addEventListener("load", start);
})();
