/* Confidence badges: every figure on the landing page says where it comes from. */
(function () {
  var LABELS = {
    counted: "Independent",
    bbc: "BBC's own figure",
    advocacy: "Campaign group",
    industry: "Industry-funded",
    judgement: "Our judgement"
  };
  window.Badge = {
    LABELS: LABELS,
    html: function (kind) {
      if (!LABELS.hasOwnProperty(kind)) throw new Error("Unknown badge kind: " + kind);
      return '<span class="badge conf conf-' + kind + '">' + LABELS[kind] + "</span>";
    }
  };
})();
