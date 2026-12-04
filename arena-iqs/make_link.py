#!/usr/bin/env python3
"""Build the private-link edition of the phone IQS (claude.ai Artifact page) from ARENA_IQS_mobile.html.

Changes against the phone file, nothing else:
  * the embedded PDF reader and order book are gzip-compressed (unpacked in the browser on first use)
    so the page stays under the 16 MB link limit;
  * downloads go through the link's "save file" prompt (the link blocks direct downloads);
  * Word-HTML .doc exports are converted to real .docx (link_docx.js; the link refuses .doc);
  * alert / confirm become in-page messages (the link blocks pop-up dialogs);
    a confirm asks you to tap the same button again within 6 seconds;
  * browser storage falls back to memory if the browser refuses it (private window);
  * Install as app / Print button for the claude.ai desktop app; real binary .doc files are kept unconverted.
Run after make_mobile.py:
    python3 arena-iqs/make_link.py [output.html]
"""
import base64, gzip, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
SRC = HERE / 'ARENA_IQS_mobile.html'
DST = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / 'ARENA_IQS_link.html'
GZ_IDS = ['fri-pdfjs-src', 'fri-pdfjs-worker', 'ob-src']

HEAD = r"""<title>ARENA IQS Mobile</title>
<meta name="theme-color" content="#001529">
<script type="application/json" id="claude-artifacts-manifest">{"permissions": []}</script>
<script id="iqs-desktop-install">
(function(){
  function icon(){
    var c = document.createElement('canvas'); c.width = c.height = 256; var g = c.getContext('2d');
    g.fillStyle = '#001529'; g.beginPath(); if (g.roundRect) g.roundRect(0, 0, 256, 256, 56); else g.rect(0, 0, 256, 256); g.fill();
    g.fillStyle = '#DC5733'; g.fillRect(40, 186, 176, 14);
    g.fillStyle = '#ffffff'; g.font = 'bold 84px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('IQS', 128, 118);
    return c.toDataURL('image/png');
  }
  var tries = 0;
  function start(){
    if (!window.claude || typeof window.claude.use !== 'function') { if (++tries < 20) setTimeout(start, 500); return; }
    window.claude.use('desktop').then(function(d){
      if (!d) return;
      if (d.window) { // running as the installed app
        if (d.app && d.app.dock) d.app.dock.setIcon(icon()).catch(function(){});
        var doPrint = function(){
          return d.window.print().catch(function(e){
            var m = String(e && e.message || e);
            if (window.iqsToast) window.iqsToast(/EBUSY|ENOTSUP/.test(m) ? 'Click inside the IQS window, then press Print again.' : 'Printing failed: ' + m, 'warn');
          });
        };
        window.print = function(){ doPrint(); }; // the page's own Print buttons now open the system print dialog
        var p = document.createElement('button'); p.type = 'button'; p.id = 'iqs-print';
        p.textContent = 'Print'; p.setAttribute('aria-label', 'Print this page');
        p.style.cssText = 'position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px));z-index:99998;min-height:40px;padding:0 14px;border:0;border-radius:8px;background:#001529;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)';
        p.onclick = doPrint;
        var mq = window.matchMedia && window.matchMedia('print');
        var hide = function(){ p.style.visibility = 'hidden'; }, show = function(){ p.style.visibility = ''; };
        window.addEventListener('beforeprint', hide); window.addEventListener('afterprint', show);
        (document.body || document.documentElement).appendChild(p);
        document.addEventListener('keydown', function(ev){
          if ((ev.ctrlKey || ev.metaKey) && !ev.shiftKey && !ev.altKey && (ev.key === 'p' || ev.key === 'P')) { ev.preventDefault(); doPrint(); }
        }, true);
        if (d.Menu) d.Menu.setApplicationMenu([
          { label: 'File', submenu: [{ label: 'Print…', accelerator: 'CmdOrCtrl+P', click: function(){ doPrint(); } }] },
          { role: 'editMenu' }
        ]).catch(function(){});
        return;
      }
      if (!d.install) return;
      d.install.state().then(function(st){
        if (st !== 'available') return;
        var b = document.createElement('button'); b.type = 'button'; b.id = 'iqs-install-app';
        b.textContent = 'Install as app';
        b.setAttribute('aria-label', 'Install ARENA IQS as a desktop app');
        b.style.cssText = 'position:fixed;top:calc(10px + env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px));z-index:99998;min-height:40px;padding:0 14px;border:0;border-radius:8px;background:#DC5733;color:#fff;font:600 14px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)';
        b.onclick = function(){
          d.install.request().then(function(r){
            if (r === 'installed') b.remove();
            else if (r === 'failed' && window.iqsToast) window.iqsToast('Install did not complete. Try again from the artifact menu: Install as app.', 'warn');
          }).catch(function(){});
        };
        (document.body || document.documentElement).appendChild(b);
      }).catch(function(){});
    }).catch(function(){});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
</script>
<script id="iqs-link-shim">
(function(){
  // storage: fall back to memory when the browser refuses it
  try { var k = '__iqs_t'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); }
  catch (e) { var m = {}; var mem = { getItem: function(x){ return x in m ? m[x] : null; }, setItem: function(x, v){ m[x] = String(v); }, removeItem: function(x){ delete m[x]; }, clear: function(){ m = {}; }, key: function(i){ return Object.keys(m)[i] || null; }, get length(){ return Object.keys(m).length; } };
    try { Object.defineProperty(window, 'localStorage', { value: mem, configurable: true }); } catch (e2) {} }
  // in-page messages instead of pop-up dialogs
  function toast(text, kind){
    var b = document.getElementById('iqs-toast');
    if (!b) { b = document.createElement('div'); b.id = 'iqs-toast'; b.setAttribute('role', 'status');
      b.style.cssText = 'position:fixed;left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:99999;padding:12px 40px 12px 14px;border-radius:10px;font:14px/1.4 system-ui,sans-serif;white-space:pre-wrap;max-height:40vh;overflow:auto;box-shadow:0 6px 24px rgba(0,0,0,.25)';
      var x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Close');
      x.style.cssText = 'position:absolute;top:6px;right:8px;border:0;background:none;color:inherit;font-size:22px;cursor:pointer';
      x.onclick = function(){ b.hidden = true; }; b.appendChild(x); b.appendChild(document.createElement('span'));
      (document.body || document.documentElement).appendChild(b); }
    b.style.background = kind === 'warn' ? '#7A2E0E' : '#001529'; b.style.color = '#fff';
    b.lastChild.textContent = String(text); b.hidden = false;
    clearTimeout(b._t); b._t = setTimeout(function(){ b.hidden = true; }, kind === 'warn' ? 9000 : 6000);
  }
  window.iqsToast = toast;
  window.alert = function(m){ toast(m == null ? '' : m); };
  var pend = null;
  window.confirm = function(m){
    m = m == null ? '' : String(m);
    if (pend && pend.m === m && Date.now() - pend.t < 6000) { pend = null; document.getElementById('iqs-toast') && (document.getElementById('iqs-toast').hidden = true); return true; }
    pend = { m: m, t: Date.now() }; toast(m + '\n\nTap the same button again within 6 seconds to confirm.', 'warn'); return false;
  };
  window.prompt = function(){ toast('This step needs a text box that the link cannot show. Use the file version of the IQS for it.', 'warn'); return null; };
  window.print = function(){ toast('Printing is not available from the link. Use the exported file instead.', 'warn'); };
  // downloads: hand generated files to the link's save prompt
  var OK = /\.(gif|png|jpe?g|webp|mp4|webm|txt|json|md|docx|pptx|epub|csv|ttf|html|svg|pdf|xlsx|xlsm|xls|docm|zip)$/i;
  // generated files: keep each blob reachable even after the page releases its URL right after the click
  var blobs = new Map(), mk0 = URL.createObjectURL, rv0 = URL.revokeObjectURL;
  URL.createObjectURL = function(o){ var u = mk0.call(URL, o); if (o instanceof Blob) blobs.set(u, o); return u; };
  URL.revokeObjectURL = function(u){ setTimeout(function(){ blobs.delete(u); rv0.call(URL, u); }, 60000); };
  function save(href, name){
    name = name || 'download';
    var known = blobs.get(href);
    (known ? Promise.resolve(known) : fetch(href).then(function(r){ return r.blob(); })).then(function(blob){
      // Word-HTML .doc exports: the link refuses .doc, so convert them to a real .docx
      if (/\.doc$/i.test(name) && window.iqsHtmlToDocx) {
        return blob.slice(0, 4).arrayBuffer().then(function(h){
          var b = new Uint8Array(h);
          // a real (binary, OLE) Word .doc from a supplier: keep the original bytes, never convert
          if (b[0] === 0xD0 && b[1] === 0xCF && b[2] === 0x11 && b[3] === 0xE0) return { blob: blob, name: name };
          toast('Preparing ' + name.replace(/\.doc$/i, '.docx') + '…');
          return blob.text().then(window.iqsHtmlToDocx).then(function(dx){ return { blob: dx, name: name.replace(/\.doc$/i, '.docx') }; });
        });
      }
      return { blob: blob, name: name };
    }).then(function(f){
      if (!OK.test(f.name)) { toast('"' + f.name + '" cannot be saved from the link (file type not allowed).', 'warn'); return; }
      return window.claude && window.claude.use ? window.claude.use('downloads').then(function(d){
        if (!d) { toast('Saving files is not available in this view.', 'warn'); return; }
        return d.save({ filename: f.name, data: f.blob }).then(function(){ toast('Saved ' + f.name); }, function(e){
          var c = e && e.code; if (c === 'declined') return;
          toast(c === 'rate_limited' ? 'A save prompt is already open. Finish it, then try again.' : 'Could not save ' + f.name + (c ? ' (' + c + ')' : '') + '.', 'warn'); });
      }) : toast('Saving files is not available in this view.', 'warn');
    }).catch(function(e){ console.warn('save', e); toast('Could not prepare ' + name + ' for saving.', 'warn'); });
  }
  var click0 = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function(){
    if (this.hasAttribute('download') && /^(blob:|data:)/.test(this.href)) { save(this.href, this.getAttribute('download')); return; }
    return click0.apply(this, arguments);
  };
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest && e.target.closest('a[download]');
    if (a && /^(blob:|data:)/.test(a.href)) { e.preventDefault(); save(a.href, a.getAttribute('download')); }
  }, true);
  // compressed embedded blobs: unpack to plain base64 on first use
  window.iqsInflate = async function(ids){
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]); if (!el || !el.dataset.gz) continue;
      var s = atob(el.textContent.trim()), u = new Uint8Array(s.length); for (var j = 0; j < s.length; j++) u[j] = s.charCodeAt(j);
      var out = new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
      var parts = []; for (var k = 0; k < out.length; k += 0x8000) parts.push(String.fromCharCode.apply(null, out.subarray(k, k + 0x8000)));
      el.textContent = btoa(parts.join('')); delete el.dataset.gz;
    }
  };
})();
</script>
"""

TAIL = r"""
<script id="iqs-link-wrap">
(function(){
  if (typeof friLoadPdfJs === 'function') { var p0 = friLoadPdfJs; friLoadPdfJs = function(){ return iqsInflate(['fri-pdfjs-src', 'fri-pdfjs-worker']).then(function(){ return p0(); }); }; }
  if (typeof obOpen === 'function') { var o0 = obOpen; obOpen = function(){ iqsInflate(['ob-src']).then(function(){ o0(); }); }; }
})();
</script>
"""

def main():
    s = SRC.read_text(encoding='utf-8')
    for i in GZ_IDS:
        m = re.search(r'<script type="text/plain" id="%s">([^<]*)</script>' % re.escape(i), s)
        assert m, i
        raw = base64.b64decode(m.group(1).strip())
        gz = base64.b64encode(gzip.compress(raw, 9)).decode()
        s = s[:m.start()] + f'<script type="text/plain" id="{i}" data-gz="1">{gz}</script>' + s[m.end():]
    # the viewer adds its own document skeleton: drop ours, keep everything inside
    assert s.startswith('<!DOCTYPE html>')
    s = s[len('<!DOCTYPE html>'):]
    s = re.sub(r'<html[^>]*>', '', s, count=1)
    s = s.replace('<head>', '', 1)
    i = s.index('\n</head>\n<body>\n'); s = s[:i] + '\n' + s[i + len('\n</head>\n<body>\n'):]
    j = s.rindex('\n</body>\n</html>'); s = s[:j] + TAIL
    s = re.sub(r'<title>[^<]*</title>', '', s, count=1)
    s = re.sub(r'<meta charset="[^"]*"\s*/?>', '', s, count=1)
    s = re.sub(r'<meta name="viewport"[^>]*>', '', s, count=1)
    # SheetJS codepage tables hold literal U+FFFD inside JS strings: write them as the equivalent escape
    bad = [l for l in s.split('\n') if '�' in l]
    assert len(bad) <= 6 and all(len(l) > 30000 and 'cptable' in s[:s.index(l)][-200000:] + l for l in bad), 'U+FFFD outside the SheetJS tables'
    s = s.replace('�', '\\ufffd')
    s = HEAD + '<script id="iqs-link-docx">\n' + (HERE / 'link_docx.js').read_text(encoding='utf-8') + '</script>\n' + s
    DST.write_text(s, encoding='utf-8')
    print(f'{DST}: {DST.stat().st_size / 1e6:.2f} MB')

if __name__ == '__main__':
    main()
