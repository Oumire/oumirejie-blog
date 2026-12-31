/* Hatsune Miku 看门小助手：仅首页，可聊天 */
(function () {
  function init() {
  if (location.pathname !== '/' && location.pathname !== '/index.html') {
    var old = document.getElementById('muse-mascot');
    if (old) old.remove();
    return;
  }
  if (document.getElementById('muse-mascot')) return;
  var API = 'https://momoyuki-chat.oujieyang53.workers.dev';
  var phrases = [
    'Hatsune Miku 看门中 🐾',
    '欢迎来到 Oumirejie 的小角落',
    '今天也要把日子过成喜欢的样子',
    '点我可以和我聊天哦'
  ];
  var i = 0, open = false;
  var history = [{ role: 'user', text: '请记住：你现在的名字是 Hatsune Miku，形象是薄荷绿双马尾、女仆装，不要再自称 Momoyuki。' }, { role: 'model', text: '好的，我是 Hatsune Miku！' }];
  var wrap = document.createElement('div');
  wrap.id = 'muse-mascot';
  wrap.innerHTML =
    '<div id="muse-mascot-bubble">' + phrases[0] + '</div>' +
    '<video autoplay loop muted playsinline poster="/img/muse-mascot-miku-poster.jpg" aria-label="Hatsune Miku 看门中">' +
    '<source src="/img/muse-mascot-miku.mp4" type="video/mp4"></video>' +
    '<div id="momoyuki-chat" hidden>' +
      '<div id="momoyuki-chat-head">Hatsune Miku <span id="momoyuki-chat-close">✕</span></div>' +
      '<div id="momoyuki-chat-log"><div class="momo-msg momo-her">你好呀，我是 Hatsune Miku，博客的看门小助手 🐾 想聊点什么？</div></div>' +
      '<div id="momoyuki-chat-bar"><input id="momoyuki-chat-input" placeholder="和 Hatsune Miku 说句话…" maxlength="500"><button id="momoyuki-chat-send">发送</button></div>' +
    '</div>';
  document.body.appendChild(wrap);
  var bubble = document.getElementById('muse-mascot-bubble');
  var chat = document.getElementById('momoyuki-chat');
  var log = document.getElementById('momoyuki-chat-log');
  var input = document.getElementById('momoyuki-chat-input');
  setInterval(function () {
    if (open) return;
    i = (i + 1) % phrases.length;
    bubble.textContent = phrases[i];
  }, 8000);
  wrap.querySelector('video').addEventListener('click', function () {
    open = !open;
    chat.hidden = !open;
    bubble.style.display = open ? 'none' : '';
    if (open) input.focus();
  });
  document.getElementById('momoyuki-chat-close').addEventListener('click', function (e) {
    e.stopPropagation();
    open = false; chat.hidden = true; bubble.style.display = '';
  });
  function addMsg(text, cls) {
    var d = document.createElement('div');
    d.className = 'momo-msg ' + cls;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function send() {
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    addMsg(text, 'momo-me');
    history.push({ role: 'user', text: text });
    var wait = addMsg('Hatsune Miku 思考中…', 'momo-her');
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ history: history })
    }).then(function (r) { return r.json(); }).then(function (d) {
      wait.textContent = d.text || '呜，刚才走神了，再说一次好不好？';
      history.push({ role: 'model', text: wait.textContent });
    }).catch(function () {
      wait.textContent = '网络好像开小差了，等会儿再聊好不好？';
    });
  }
  document.getElementById('momoyuki-chat-send').addEventListener('click', send);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') send(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  document.addEventListener('pjax:complete', init);
})();
