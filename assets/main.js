/* ============================================================
   MXDOL 官网 — 交互脚本（零依赖）
   ============================================================ */

(function(){
  'use strict';

  /* ---------- 移动端菜单 ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.menu');
  if(toggle && menu){
    toggle.addEventListener('click', function(){
      menu.classList.toggle('open');
    });
    // 点击链接后自动收起
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ menu.classList.remove('open'); });
    });
  }

  /* ---------- 当前页导航高亮 ---------- */
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.menu a[data-page]').forEach(function(a){
    if(a.getAttribute('data-page') === path){
      a.classList.add('active');
    }
  });

  /* ---------- FAQ 折叠 ---------- */
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click', function(){
      var item = q.parentElement;
      var wasOpen = item.classList.contains('open');
      // 手风琴：先关掉其他
      document.querySelectorAll('.faq-item.open').forEach(function(it){
        it.classList.remove('open');
      });
      if(!wasOpen) item.classList.add('open');
    });
  });

  /* ---------- 滚动显现 ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.classList.add('show');
          io.unobserve(e.target);
        }
      });
    }, {threshold:0.12});
    reveals.forEach(function(el){ io.observe(el); });
  }else{
    reveals.forEach(function(el){ el.classList.add('show'); });
  }

  /* ---------- 猫眼配色切换：琥珀怀旧 / 宝蓝青春 ---------- */
  (function(){
    var KEY='mxdol-eye-theme';
    var THEMES={
      amber:{label:'琥珀怀旧',cls:'',img:'assets/img/device_cat_amber.svg',fav:'amber'},
      sapphire:{label:'宝蓝青春',cls:'theme-sapphire',img:'assets/img/device_cat_sapphire.svg',fav:'sapphire'}
    };
    var saved=null;
    try{ saved=localStorage.getItem(KEY); }catch(e){}
    var cur=(saved==='sapphire')?'sapphire':'amber';

    function apply(t){
      var cfg=THEMES[t];
      document.body.classList.toggle('theme-sapphire', t==='sapphire');
      // 外部 SVG（img 加载）CSS 变量穿不进去，直接换文件
      document.querySelectorAll('img[src*="device_cat"]').forEach(function(img){
        img.src=cfg.img+'?v=20261210f';
      });
      // favicon 随主题切换（齿轮图标，琥珀/宝蓝两套）
      var ver='?v=20261210f';
      var svgIcon=document.querySelector('link[rel="icon"][type="image/svg+xml"]');
      if(svgIcon) svgIcon.href='assets/favicon_'+cfg.fav+'.svg'+ver;
      var ico=document.querySelector('link[rel="icon"][sizes="32x32"]:not([type])');
      if(ico) ico.href='assets/favicon_'+cfg.fav+'.ico'+ver;
      var png32=document.querySelector('link[rel="icon"][sizes="32x32"][type="image/png"]');
      if(png32) png32.href='assets/favicon-32_'+cfg.fav+'.png'+ver;
      var png192=document.querySelector('link[rel="icon"][sizes="192x192"]');
      if(png192) png192.href='assets/favicon-192_'+cfg.fav+'.png'+ver;
      var apple=document.querySelector('link[rel="apple-touch-icon"]');
      if(apple) apple.href='assets/apple-touch-icon_'+cfg.fav+'.png'+ver;
      var name=document.querySelector('#theme-switch .theme-name');
      if(name) name.textContent=cfg.label;
      try{ localStorage.setItem(KEY,t); }catch(e){}
    }
    apply(cur);

    var btn=document.createElement('button');
    btn.className='theme-switch';
    btn.id='theme-switch';
    btn.type='button';
    btn.setAttribute('aria-label','切换整站配色');
    btn.innerHTML='<span class="swatch"></span><span class="theme-name">'+THEMES[cur].label+'</span>';
    btn.addEventListener('click',function(){
      cur=(cur==='amber')?'sapphire':'amber';
      apply(cur);
    });
    document.body.appendChild(btn);
  })();

  /* ---------- 页脚年份 ---------- */
  var y = document.querySelector('[data-year]');
  if(y) y.textContent = new Date().getFullYear();

  /* ---------- 图片署名（Pexels 免费授权，署名非强制） ---------- */
  var footer = document.querySelector('footer');
  if(footer && document.querySelector('img[src*="assets/img/"]')){
    var credit = document.createElement('div');
    credit.className = 'wrap photo-credit';
    credit.innerHTML = '站点配图来自 <a href="https://www.pexels.com/" target="_blank" rel="noopener">Pexels</a>（免费可商用授权），图片本地托管。';
    footer.appendChild(credit);
  }

})();
