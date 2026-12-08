/* BagSize 2026 v2 - Interactive Multi-Region Personal Item Size Checker */
(function () {
  var AIRLINES = [
  {
    "slug": "ryanair",
    "name": "Ryanair",
    "region": "Europe",
    "cm": [
      40,
      30,
      20
    ],
    "inches": [
      15.7,
      11.8,
      7.9
    ],
    "weight": "No official weight cap (must fit under seat)",
    "gate_fee": "Up to \u20ac70\u2013\u20ac75 at the boarding gate"
  },
  {
    "slug": "wizz-air",
    "name": "Wizz Air",
    "region": "Europe",
    "cm": [
      40,
      30,
      20
    ],
    "inches": [
      15.7,
      11.8,
      7.9
    ],
    "weight": "Max 10 kg (22 lbs)",
    "gate_fee": "Up to \u20ac60+ at the boarding gate (or WIZZ Priority)"
  },
  {
    "slug": "vueling",
    "name": "Vueling",
    "region": "Europe",
    "cm": [
      40,
      30,
      20
    ],
    "inches": [
      15.7,
      11.8,
      7.9
    ],
    "weight": "No official weight cap (must fit under seat)",
    "gate_fee": "Up to \u20ac60\u2013\u20ac75 at the boarding gate"
  },
  {
    "slug": "easyjet",
    "name": "easyJet",
    "region": "Europe",
    "cm": [
      45,
      36,
      20
    ],
    "inches": [
      17.7,
      14.2,
      7.9
    ],
    "weight": "Max 15 kg (33 lbs)",
    "gate_fee": "Around \u00a348\u2013\u00a360 at the boarding gate"
  },
  {
    "slug": "norwegian",
    "name": "Norwegian Air",
    "region": "Europe",
    "cm": [
      38,
      30,
      20
    ],
    "inches": [
      15.0,
      11.8,
      7.9
    ],
    "weight": "Max 10 kg (22 lbs)",
    "gate_fee": "Gate-check fee (approx. \u20ac65+ depending on route)"
  },
  {
    "slug": "british-airways",
    "name": "British Airways",
    "region": "Europe",
    "cm": [
      40,
      30,
      15
    ],
    "inches": [
      15.7,
      11.8,
      5.9
    ],
    "weight": "Max 23 kg (51 lbs)",
    "gate_fee": "Guaranteed cabin stowage only for 40 x 30 x 15 cm personal item"
  },
  {
    "slug": "lufthansa",
    "name": "Lufthansa",
    "region": "Europe",
    "cm": [
      40,
      30,
      10
    ],
    "inches": [
      15.7,
      11.8,
      3.9
    ],
    "weight": "Must fit under seat (8 kg cap applies to main carry-on)",
    "gate_fee": "Checked bag fee if oversized on Light fares"
  },
  {
    "slug": "jet2",
    "name": "Jet2",
    "region": "Europe",
    "cm": [
      40,
      30,
      15
    ],
    "inches": [
      15.7,
      11.8,
      5.9
    ],
    "weight": "Must fit under seat (10 kg cap on main cabin bag)",
    "gate_fee": "Gate-check fee if main cabin or under-seat bag is oversized"
  },
  {
    "slug": "frontier",
    "name": "Frontier Airlines",
    "region": "North America",
    "cm": [
      45,
      35,
      20
    ],
    "inches": [
      18.0,
      14.0,
      8.0
    ],
    "weight": "No official weight cap",
    "gate_fee": "Up to ~$99 at the boarding gate"
  },
  {
    "slug": "allegiant",
    "name": "Allegiant Air",
    "region": "North America",
    "cm": [
      45,
      35,
      20
    ],
    "inches": [
      18.0,
      14.0,
      8.0
    ],
    "weight": "No official weight cap",
    "gate_fee": "Up to $75 at the boarding gate"
  },
  {
    "slug": "american-airlines",
    "name": "American Airlines",
    "region": "North America",
    "cm": [
      45,
      35,
      20
    ],
    "inches": [
      18.0,
      14.0,
      8.0
    ],
    "weight": "No official weight cap",
    "gate_fee": "Checked bag fee if oversized on Basic Economy"
  },
  {
    "slug": "united-airlines",
    "name": "United Airlines",
    "region": "North America",
    "cm": [
      43,
      25.5,
      23
    ],
    "inches": [
      17.0,
      10.0,
      9.0
    ],
    "weight": "No official weight cap",
    "gate_fee": "$35+ checked fee plus $25 gate handling fee on Basic Economy"
  },
  {
    "slug": "jetblue",
    "name": "JetBlue",
    "region": "North America",
    "cm": [
      43,
      33,
      20
    ],
    "inches": [
      17.0,
      13.0,
      8.0
    ],
    "weight": "No official weight cap",
    "gate_fee": "Gate-check fee if oversized"
  },
  {
    "slug": "southwest",
    "name": "Southwest Airlines",
    "region": "North America",
    "cm": [
      47,
      34.3,
      22
    ],
    "inches": [
      18.5,
      13.5,
      8.7
    ],
    "weight": "No official weight cap",
    "gate_fee": "Must fit under seat or move to overhead bin"
  },
  {
    "slug": "air-canada",
    "name": "Air Canada",
    "region": "North America",
    "cm": [
      43,
      33,
      16
    ],
    "inches": [
      17.0,
      13.0,
      6.3
    ],
    "weight": "No official weight cap (must be light enough to stow)",
    "gate_fee": "C$35\u2013C$65+ carry-on/gate fee on Basic fares"
  },
  {
    "slug": "airasia",
    "name": "AirAsia",
    "region": "Asia-Pacific",
    "cm": [
      40,
      30,
      10
    ],
    "inches": [
      15.7,
      11.8,
      3.9
    ],
    "weight": "Max 7 kg (15.4 lbs) combined cabin total",
    "gate_fee": "Strict gate weight/size fee (often $30\u2013$60+)"
  }
];

  var unit = "cm";
  var region = "all";

  function sortDesc(arr) {
    return arr.slice().sort(function (a, b) { return b - a; });
  }

  function toCm(val) {
    return unit === "in" ? val * 2.54 : val;
  }

  function formatDim(valsCm) {
    if (unit === "in") {
      return valsCm.map(function (v) { return (v / 2.54).toFixed(1); }).join(" x ") + " in";
    }
    return valsCm.map(function (v) { return Number(v).toFixed(1).replace(/\.0$/, ""); }).join(" x ") + " cm";
  }

  function formatDelta(diffCm) {
    var val = unit === "in" ? (Math.abs(diffCm) / 2.54).toFixed(1) + " in" : Math.abs(diffCm).toFixed(1) + " cm";
    return diffCm > 0 ? "+" + val + " over" : val + " spare";
  }

  function evaluateBag(bagCm, airline) {
    var b = sortDesc(bagCm);
    var lim = sortDesc(airline.cm);
    var diffs = [b[0] - lim[0], b[1] - lim[1], b[2] - lim[2]];
    var ratios = [b[0] / lim[0], b[1] / lim[1], b[2] / lim[2]];
    var maxOver = Math.max(diffs[0], diffs[1], diffs[2]);
    var ok = maxOver <= 0.05;
    return { ok: ok, diffs: diffs, ratios: ratios, maxOver: maxOver };
  }

  function dimBarsHtml(ratios) {
    var labels = ["L", "W", "D"];
    return '<div class="dim-bars">' + ratios.map(function (r, idx) {
      var pct = Math.min(Math.round(r * 100), 100);
      var cls = r <= 1.005 ? "ok" : "over";
      return '<div class="dim-bar-row"><span>' + labels[idx] + '</span>' +
        '<div class="dim-track"><div class="dim-fill ' + cls + '" style="width:' + pct + '%"></div></div>' +
        '<span>' + Math.round(r * 100) + '%</span></div>';
    }).join("") + '</div>';
  }

  function renderResults() {
    var l = parseFloat(document.getElementById("bagLength").value);
    var w = parseFloat(document.getElementById("bagWidth").value);
    var d = parseFloat(document.getElementById("bagDepth").value);
    var filterEl = document.getElementById("airlineFilter");
    var selectedSlug = filterEl ? filterEl.value : "all";
    var out = document.getElementById("checkerResults");
    var summary = document.getElementById("summaryBar");
    if (!out) return;

    if (isNaN(l) || isNaN(w) || isNaN(d) || l <= 0 || w <= 0 || d <= 0) {
      out.innerHTML = '<div class="result-item fail"><strong>Please enter valid positive numbers for Length, Width, and Depth.</strong></div>';
      if (summary) summary.textContent = "Enter valid bag dimensions to calculate compliance.";
      return;
    }

    var bagCm = [toCm(l), toCm(w), toCm(d)];
    var list = AIRLINES.filter(function (a) {
      if (selectedSlug !== "all" && a.slug !== selectedSlug) return false;
      if (selectedSlug === "all" && region !== "all" && a.region !== region) return false;
      return true;
    });

    var passCount = 0;
    var cards = list.map(function (airline) {
      var res = evaluateBag(bagCm, airline);
      if (res.ok) passCount += 1;
      var statusClass = res.ok ? "pass" : "fail";
      var badgeText = res.ok ? "FITS FREE" : "OVERSIZED";
      var detail = res.ok
        ? "Fits inside " + formatDim(airline.cm) + " (" + formatDelta(res.maxOver) + ")."
        : "Exceeds " + formatDim(airline.cm) + " by " + formatDelta(res.maxOver) + ". Risk: " + airline.gate_fee + ".";
      return '<div class="result-item ' + statusClass + '">' +
        '<div class="result-head"><strong><a href="' + airline.slug + '.html">' + airline.name + '</a></strong>' +
        '<span class="badge ' + statusClass + '">' + badgeText + '</span></div>' +
        '<div class="result-meta">' + detail + '<br>Weight: ' + airline.weight + '</div>' +
        dimBarsHtml(res.ratios) +
      '</div>';
    });

    if (summary) {
      summary.innerHTML = '<span>Your bag (' + formatDim(bagCm) + ') fits <strong>' + passCount + ' / ' + list.length + '</strong> shown airlines free under the seat.</span>' +
        '<span>Auto-rotates L &times; W &times; D</span>';
    }
    out.innerHTML = cards.join("");
  }

  function setUnit(nextUnit) {
    if (unit === nextUnit) return;
    ["bagLength", "bagWidth", "bagDepth"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var v = parseFloat(el.value);
      if (!isNaN(v) && v > 0) {
        el.value = nextUnit === "in" ? (v / 2.54).toFixed(1) : (v * 2.54).toFixed(1);
      }
    });
    unit = nextUnit;
    document.querySelectorAll("[data-unit-btn]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-unit-btn") === unit);
    });
    document.querySelectorAll(".unit-label").forEach(function (s) {
      s.textContent = unit;
    });
    renderResults();
  }

  function applyPresetCm(cmArr) {
    var vals = unit === "in"
      ? cmArr.map(function (v) { return (v / 2.54).toFixed(1); })
      : cmArr.map(function (v) { return String(v); });
    document.getElementById("bagLength").value = vals[0];
    document.getElementById("bagWidth").value = vals[1];
    document.getElementById("bagDepth").value = vals[2];
    renderResults();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("checkerApp");
    if (!root) return;
    var defaultSlug = root.getAttribute("data-default-airline") || "all";
    var filterEl = document.getElementById("airlineFilter");
    if (filterEl) {
      filterEl.value = defaultSlug;
      filterEl.addEventListener("change", renderResults);
    }
    document.querySelectorAll("[data-unit-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () { setUnit(btn.getAttribute("data-unit-btn")); });
    });
    document.querySelectorAll("[data-region-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        region = btn.getAttribute("data-region-btn");
        document.querySelectorAll("[data-region-btn]").forEach(function (b) {
          b.classList.toggle("active", b.getAttribute("data-region-btn") === region);
        });
        if (filterEl) filterEl.value = "all";
        renderResults();
      });
    });
    document.querySelectorAll("[data-preset-cm]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var parts = btn.getAttribute("data-preset-cm").split(",").map(parseFloat);
        applyPresetCm(parts);
      });
    });
    ["bagLength", "bagWidth", "bagDepth"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", renderResults);
    });
    var checkBtn = document.getElementById("runCheckBtn");
    if (checkBtn) checkBtn.addEventListener("click", renderResults);
    renderResults();
  });
})();
