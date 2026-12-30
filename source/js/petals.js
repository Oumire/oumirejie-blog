/* 轻量飘落粒子：花瓣/星点，尊重 prefers-reduced-motion */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.createElement('canvas'); c.id = 'oumi-petals';
  document.body.appendChild(c);
  var ctx = c.getContext('2d'), W, H, parts = [];
  var colors = ['rgba(125,211,252,.55)','rgba(255,214,90,.5)','rgba(255,183,197,.5)','rgba(110,215,150,.45)'];
  function resize(){ W=c.width=innerWidth; H=c.height=innerHeight; }
  resize(); addEventListener('resize', resize);
  for (var i=0;i<36;i++) parts.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:2+Math.random()*4,s:.4+Math.random()*.9,ph:Math.random()*6.28,col:colors[i%colors.length]});
  (function tick(t){
    ctx.clearRect(0,0,W,H);
    parts.forEach(function(p){
      p.y += p.s; p.x += Math.sin(t/900 + p.ph) * .6;
      if (p.y > H + 10) { p.y = -10; p.x = Math.random()*W; }
      ctx.beginPath(); ctx.ellipse(p.x,p.y,p.r,p.r*.62,p.ph+t/1600,0,6.29);
      ctx.fillStyle = p.col; ctx.fill();
    });
    requestAnimationFrame(tick);
  })(0);
})();
