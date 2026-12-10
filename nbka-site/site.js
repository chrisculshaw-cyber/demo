/* NBKA site behaviour: mobile menu and form submission to the Cloudflare Worker. */
(function () {
  document.documentElement.classList.remove("no-js");

  // Demo copy (GitHub Pages or a local file): show a banner so nobody mistakes it for the live site.
  if (!/northantsbees\.org\.uk$/.test(location.hostname)) {
    var demo = document.createElement("div");
    demo.className = "demo-banner";
    demo.setAttribute("role", "note");
    demo.textContent = "Draft design for discussion. This is not the live NBKA website, and nothing on it is final.";
    document.body.insertBefore(demo, document.body.firstChild);
  }

  // Mobile menu
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  if (header && toggle) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Forms with data-endpoint post JSON to the Worker (see README).
  // A response of { redirect: "https://..." } sends the visitor on, e.g. to the payment page.
  document.querySelectorAll("form[data-endpoint]").forEach(function (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // Demo copy (GitHub Pages or a local file): there is no Worker behind the forms yet.
      if (!/northantsbees\.org\.uk$/.test(location.hostname)) {
        if (status) { status.textContent = "Demo site: this form will work once the new website goes live."; status.classList.remove("error"); }
        return;
      }
      var button = form.querySelector('[type="submit"]');
      var data = {};
      new FormData(form).forEach(function (value, key) {
        if (data[key] !== undefined) {
          data[key] = [].concat(data[key], value);
        } else {
          data[key] = value;
        }
      });
      if (button) button.disabled = true;
      if (status) { status.textContent = "Sending…"; status.classList.remove("error"); }

      fetch(form.getAttribute("data-endpoint"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json().catch(function () { return {}; });
        })
        .then(function (body) {
          if (body && body.redirect) {
            window.location.href = body.redirect;
            return;
          }
          if (status) status.textContent = form.getAttribute("data-success") || "Thank you.";
          form.reset();
        })
        .catch(function () {
          if (status) {
            status.textContent = "That didn't go through. Please try again, or email generalenquiries@northantsbees.org.uk.";
            status.classList.add("error");
          }
        })
        .finally(function () {
          if (button) button.disabled = false;
        });
    });
  });
})();

/* News page filters */
(function () {
  var buttons = document.querySelectorAll(".chip-filter");
  if (!buttons.length) return;
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-filter");
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.querySelectorAll(".post").forEach(function (post) {
        post.hidden = !(cat === "all" || post.getAttribute("data-cat") === cat);
      });
    });
  });
})();
