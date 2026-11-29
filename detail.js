(function () {
  var f = document.getElementById('fDesc');
  if (!f) return;
  var DET = {};
  var d = document.createElement('div');
  d.className = 'fld';
  d.innerHTML = '<label for="fDetail">Detailed description (optional)</label>' +
    '<textarea id="fDetail" style="min-height:170px" placeholder="Optional: 150 to 500 words about what your tool does, who it is for and how to use it. No links."></textarea>' +
    '<small id="dtCnt">0 words</small> <small>Products with a detailed description can appear in Google search.</small>';
  f.parentNode.parentNode.insertBefore(d, f.parentNode.nextSibling);
  var box = document.getElementById('fDetail');
  function wc(t) { t = t.trim(); return t ? t.split(/\s+/).length : 0; }
  function upd() { document.getElementById('dtCnt').textContent = wc(box.value) + ' words'; }
  box.addEventListener('input', upd);

  function loadDet(cb) {
    apiGet(CFG.MAIN_API, { action: 'details' }).then(function (r) {
      if (r && r.ok) DET = r.details || {};
      if (cb) cb();
    }).catch(function () { if (cb) cb(); });
  }
  loadDet();

  ['subBtn', 'subBtn2'].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener('click', function () { box.value = ''; upd(); });
  });

  var oldEdit = openEdit;
  openEdit = function (id) {
    oldEdit(id);
    box.value = DET[id] || '';
    upd();
    loadDet(function () {
      if (S.edit && String(S.edit.id) === String(id) && !box.value) { box.value = DET[id] || ''; upd(); }
    });
  };

  var oldPost = apiPost;
  apiPost = function (base, body, ms) {
    if (base === CFG.MAIN_API && body && (body.action === 'submit' || body.action === 'update')) {
      var txt = box.value.trim();
      var n = wc(txt);
      if (txt && (n < 150 || n > 500)) {
        return Promise.reject(new Error('Detailed description must be 150 to 500 words (now ' + n + '), or leave it empty.'));
      }
      if (/(https?:\/\/|www\.)/i.test(txt)) {
        return Promise.reject(new Error('Links are not allowed in the detailed description.'));
      }
      var upd2 = body.action === 'update';
      return oldPost(base, body, ms).then(function (r) {
        if (r && r.ok && (txt || (upd2 && DET[body.id]))) {
          var id = upd2 ? body.id : r.product.id;
          var key = upd2 ? body.key : r.key;
          oldPost(base, { action: 'savedetail', id: id, key: key, text: txt }).then(function (x) {
            if (x && x.ok) { DET[id] = txt; }
            else toast((x && x.error) || 'Detailed description was not saved.');
          }).catch(function () { toast('Detailed description could not be saved.'); });
        }
        return r;
      });
    }
    return oldPost(base, body, ms);
  };
})();
