/* 桃雪 Momoyuki 看门小助手：仅首页，头像大小 */
(function () {
  if (location.pathname !== '/' && location.pathname !== '/index.html') return;
  var phrases = [
    '桃雪 Momoyuki 看门中 🐾',
    '欢迎来到 Oumirejie 的小角落',
    '今天也要把日子过成喜欢的样子',
    '博客刚搬好家，内容慢慢填 🌱',
    '点我可以换句话哦'
  ];
  var i = 0;
  var wrap = document.createElement('div');
  wrap.id = 'muse-mascot';
  wrap.innerHTML =
    '<div id="muse-mascot-bubble">' + phrases[0] + '</div>' +
    '<video autoplay loop muted playsinline poster="/img/muse-mascot.jpg" aria-label="桃雪 Momoyuki 看门中">' +
    '<source src="/img/muse-mascot.mp4" type="video/mp4"></video>';
  document.body.appendChild(wrap);
  wrap.addEventListener('click', function () {
    i = (i + 1) % phrases.length;
    document.getElementById('muse-mascot-bubble').textContent = phrases[i];
  });
  setInterval(function () {
    i = (i + 1) % phrases.length;
    var b = document.getElementById('muse-mascot-bubble');
    if (b) b.textContent = phrases[i];
  }, 8000);
})();
