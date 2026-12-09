(function(){
  var d=document.documentElement;
  function set(l){
    d.lang=l; d.dir=(l==='ar')?'rtl':'ltr';
    var t=d.getAttribute('data-title-'+l); if(t) document.title=t;
    var m=document.querySelector('meta[name=description]'), ds=d.getAttribute('data-desc-'+l); if(m&&ds) m.setAttribute('content',ds);
    document.getElementById('btn-en').setAttribute('aria-pressed',l==='en');
    document.getElementById('btn-ar').setAttribute('aria-pressed',l==='ar');
    try{localStorage.setItem('lang',l);}catch(e){}
    if(location.protocol==='file:'){
      document.querySelectorAll('a[href]').forEach(function(a){
        var h=a.getAttribute('href');
        if(/^(https?:|mailto:|#)/.test(h)) return;
        a.setAttribute('href',h.replace(/\?lang=\w+/,'').replace(/(#.*)?$/,function(x){return '?lang='+l+(x||'');}));
      });
    }
  }
  var q=(location.search.match(/lang=(en|ar)/)||[])[1], s=null;
  try{s=localStorage.getItem('lang');}catch(e){}
  set(q||s||'en');
  document.querySelectorAll('[data-set]').forEach(function(b){b.addEventListener('click',function(){set(b.getAttribute('data-set'));});});
  var mb=document.getElementById('menu'), nav=document.getElementById('nav');
  mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
})();
