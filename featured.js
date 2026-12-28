(function () {
  // Buyer add karne ke liye: {name:"", text:"", url:"https://", until:"2027-01-10"},
  var FEATURED = [
  ];
  var MAIL = "globaltoolsboxcontact@gmail.com";

  var box = document.createElement("div");
  box.style.cssText = "max-width:720px;margin:12px auto;padding:12px;border:1px solid #c98a1b;border-radius:10px;text-align:center";

  var now = new Date();
  FEATURED.forEach(function (f) {
    if (now > new Date(f.until + "T23:59:59")) return;
    var a = document.createElement("a");
    a.href = f.url;
    a.target = "_blank";
    a.rel = "sponsored noopener";
    a.style.cssText = "display:block;margin-bottom:8px;color:inherit";
    a.textContent = "Sponsored: " + f.name + " - " + f.text;
    box.appendChild(a);
  });

  var cta = document.createElement("a");
  cta.href = "mailto:" + MAIL + "?subject=" + encodeURIComponent("Featured spot request");
  cta.style.cssText = "color:inherit;font-size:14px";
  cta.textContent = "Feature your product here for 7 days - $5";
  box.appendChild(cta);

  var head = document.querySelector("header");
  if (head) head.insertAdjacentElement("afterend", box);
  else document.body.prepend(box);
})();
