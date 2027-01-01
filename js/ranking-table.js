(function () {
  "use strict";
  var table = document.getElementById("ranking-table");
  if (!table) return;
  var body = document.getElementById("ranking-body");
  var toggle = document.getElementById("ranking-toggle");
  var controls = document.getElementById("ranking-controls");
  var status = document.getElementById("ranking-status");
  var headers = Array.prototype.slice.call(table.querySelectorAll("thead th"));
  var rows = Array.prototype.slice.call(body.rows);
  var limit = 15;
  var expanded = false;
  var sortedBy = "rank order";

  function render() {
    rows.forEach(function (row, i) {
      row.hidden = !expanded && i >= limit;
    });
    toggle.textContent = expanded ? "Show top 15 only" : "Show all " + rows.length;
    toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    status.textContent = (expanded ? "Showing all " + rows.length + " leads" :
      "Showing the first " + Math.min(limit, rows.length) + " of " + rows.length + " leads") +
      " · " + sortedBy;
  }

  headers.forEach(function (header, index) {
    var button = header.querySelector("button");
    button.addEventListener("click", function () {
      var current = header.getAttribute("aria-sort");
      var direction;
      if (current === "ascending") direction = "descending";
      else if (current === "descending") direction = "ascending";
      else direction = header.getAttribute("data-initial") || "ascending";

      rows.sort(function (a, b) {
        var av = a.cells[index].getAttribute("data-value");
        var bv = b.cells[index].getAttribute("data-value");
        var am = av === null || av === "";
        var bm = bv === null || bv === "";
        var result = 0;
        if (am || bm) {
          if (am !== bm) return am ? 1 : -1;
        } else if (header.getAttribute("data-type") === "number") {
          result = Number(av) - Number(bv);
        } else {
          result = av.localeCompare(bv, "en", { numeric: true });
        }
        if (result !== 0) return direction === "ascending" ? result : -result;
        return Number(a.getAttribute("data-rank")) - Number(b.getAttribute("data-rank"));
      });

      headers.forEach(function (h) {
        h.setAttribute("aria-sort", h === header ? direction : "none");
      });
      var fragment = document.createDocumentFragment();
      rows.forEach(function (row) { fragment.appendChild(row); });
      body.appendChild(fragment);
      sortedBy = header.querySelector("button span").textContent + ", " + direction;
      render();
    });
  });

  toggle.addEventListener("click", function () {
    expanded = !expanded;
    render();
  });

  controls.hidden = false;
  render();
})();
