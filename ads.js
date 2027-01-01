(function () {
  var ENABLED = true;
  var NATIVE = { src: 'https://bauval.org/21/c6d7f39358f4fa4892d5bac85e48ce99', id: 'container-c6d7f39358f4fa4892d5bac85e48ce99' };
  var SMALL = { key: '9339f9939e2605b64b31a43c44f2fbac', w: 320, h: 50 };
  var BIG = { key: '3daa1214cf85568f02584f17bb088a59', w: 300, h: 250 };
  var NATIVE_AFTER = 10, BIG_EVERY = 15, BIG_MAX = 20, MAX_LOADS = 5;
  var loads = {};
  var timer;
  var nativeBox;

  function mk(name) {
    var d = document.createElement('div');
    d.className = 'ad';
    d.setAttribute('data-ad', name);
    d.innerHTML = '<small>Advertisement</small>';
    return d;
  }

  function getNative() {
    if (nativeBox) return nativeBox;
    nativeBox = mk('n');
    nativeBox.classList.add('show');
    var c = document.createElement('div');
    c.id = NATIVE.id;
    nativeBox.appendChild(c);
    var sc = document.createElement('script');
    sc.async = true;
    sc.setAttribute('data-cfasync', 'false');
    sc.src = NATIVE.src;
    nativeBox.appendChild(sc);
    return nativeBox;
  }

  function bannerHtml(b) {
    return '<script>atOptions={"key":"' + b.key + '","format":"iframe","height":' + b.h + ',"width":' + b.w + ',"params":{}};<\/script>' +
      '<script src="https://bauval.org/22/' + b.key + '"><\/script>';
  }

  function build(el, html, w, h) {
    var f = document.createElement('iframe');
    f.setAttribute('scrolling', 'no');
    f.setAttribute('title', 'Advertisement');
    f.style.border = '0';
    f.style.display = 'block';
    f.style.margin = '0 auto';
    f.style.maxWidth = '100%';
    f.width = w;
    f.height = h;
    f.srcdoc = '<!DOCTYPE html><html><head><meta charset="utf-8"><base target="_blank"></head><body style="margin:0">' + html + '</body></html>';
    f.onload = function () { el.classList.add('show'); };
    el.appendChild(f);
  }

  function run() {
    var slots = document.querySelectorAll('#list .ad');
    for (var i = 0; i < slots.length; i++) {
      var el = slots[i];
      var name = el.getAttribute('data-ad');
      if (name === 'n' || el.querySelector('iframe')) continue;
      loads[name] = (loads[name] || 0) + 1;
      if (loads[name] > MAX_LOADS) continue;
      var b = name === 's' ? SMALL : BIG;
      build(el, bannerHtml(b), b.w, b.h);
    }
  }

  function place() {
    clearTimeout(timer);
    if (!ENABLED) return;
    var list = document.getElementById('list');
    if (!list) return;
    var rows = Array.prototype.slice.call(list.querySelectorAll('.row'));
    if (!rows.length) return;
    if (rows.length > NATIVE_AFTER) {
      rows[NATIVE_AFTER - 1].insertAdjacentElement('afterend', getNative());
    }
    var n = 0;
    for (var i = BIG_EVERY - 1; i < rows.length - 1 && n < BIG_MAX; i += BIG_EVERY) {
      n++;
      rows[i].insertAdjacentElement('afterend', mk('b' + n));
    }
    list.appendChild(mk('s'));
    timer = setTimeout(run, 1200);
  }

  var oldList = renderList;
  renderList = function () { oldList(); place(); };
  if (S.loaded) { renderList(); }
})();
