/* Offline portfolio compatibility shim.
   Ad-network MRAID features are intentionally unavailable in this demo. */
window.mraid = window.mraid || {
  getState: function () { return "default"; },
  addEventListener: function () {},
  removeEventListener: function () {},
  open: function (url) {
    if (url) window.open(url, "_blank");
  }
};
