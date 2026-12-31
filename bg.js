/* Background video disabled: all portfolio pages use the shared static wallpaper asset. */
(function(){
  var v=document.querySelector('.bgvid');
  if(v)v.remove();
})();

/* One-time homepage announcement. Change the version and storage key for the next update. */
(function(){
  var path=window.location.pathname.replace(/\/+$/,"")||"/";
  if(path!=="/"&&path!=="/index.html")return;

  var STORAGE_KEY="portfolio_update_7.0_seen";
  try{
    if(window.localStorage.getItem(STORAGE_KEY)==="1")return;
  }catch(e){}

  function showUpdate(){
    if(document.getElementById("portfolio-update-overlay"))return;

    var style=document.createElement("style");
    style.id="portfolio-update-styles";
    style.textContent=`
      #portfolio-update-overlay{
        position:fixed;inset:0;z-index:1000;display:grid;place-items:center;
        padding:22px;background:rgba(3,4,10,.76);
        -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
        animation:portfolioUpdateFade .28s ease both;
      }
      #portfolio-update-card{
        position:relative;width:min(100%,420px);padding:34px 28px 28px;
        color:#f6f6f8;text-align:left;border:1px solid rgba(255,255,255,.16);
        border-radius:28px;
        background:linear-gradient(155deg,rgba(255,255,255,.12),rgba(255,255,255,.025) 55%),rgba(9,10,20,.97);
        box-shadow:0 24px 80px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.16);
        animation:portfolioUpdateRise .38s cubic-bezier(.2,.75,.2,1) both;
      }
      #portfolio-update-close{
        position:absolute;top:17px;right:17px;width:34px;height:34px;
        display:grid;place-items:center;border:1px solid rgba(255,255,255,.15);
        border-radius:12px;background:rgba(255,255,255,.06);color:rgba(255,255,255,.8);
        font-size:20px;line-height:1;cursor:pointer;
      }
      #portfolio-update-kicker{
        display:inline-flex;align-items:center;gap:8px;margin-bottom:22px;
        padding:6px 10px;border:1px solid rgba(255,255,255,.17);
        border-radius:999px;color:rgba(255,255,255,.78);
        font:600 10px/1.2 "Figtree",system-ui,sans-serif;letter-spacing:.13em;
      }
      #portfolio-update-kicker:before{
        content:"";width:6px;height:6px;border-radius:50%;background:#fff;
      }
      #portfolio-update-title{
        margin:0 38px 10px 0;color:#fff;
        font:600 clamp(28px,7vw,36px)/1.05 "Figtree",system-ui,sans-serif;
        letter-spacing:-.045em;
      }
      #portfolio-update-copy{
        margin:0 0 25px;color:rgba(255,255,255,.66);
        font:400 14px/1.65 "Figtree",system-ui,sans-serif;
      }
      #portfolio-update-confirm{
        width:100%;min-height:48px;padding:12px 18px;border:0;border-radius:15px;
        background:#f4f4f5;color:#111;font:600 13px "Figtree",system-ui,sans-serif;
        cursor:pointer;transition:transform .2s ease,background .2s ease;
      }
      #portfolio-update-confirm:hover{transform:translateY(-1px);background:#fff}
      #portfolio-update-confirm:focus-visible,#portfolio-update-close:focus-visible{
        outline:2px solid #fff;outline-offset:3px;
      }
      @keyframes portfolioUpdateFade{from{opacity:0}to{opacity:1}}
      @keyframes portfolioUpdateRise{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}
      @media(prefers-reduced-motion:reduce){
        #portfolio-update-overlay,#portfolio-update-card{animation:none}
        #portfolio-update-confirm{transition:none}
      }
    `;
    document.head.appendChild(style);

    var overlay=document.createElement("div");
    overlay.id="portfolio-update-overlay";
    overlay.innerHTML=
      '<section id="portfolio-update-card" role="dialog" aria-modal="true" aria-labelledby="portfolio-update-title" aria-describedby="portfolio-update-copy">'+
        '<button id="portfolio-update-close" type="button" aria-label="Close announcement">&times;</button>'+
        '<div id="portfolio-update-kicker">PORTFOLIO UPDATE</div>'+
        '<h2 id="portfolio-update-title">New Update 7.0</h2>'+
        '<p id="portfolio-update-copy">The latest version of my portfolio is here. Take a look around.</p>'+
        '<button id="portfolio-update-confirm" type="button">Got it</button>'+
      '</section>';

    var previousOverflow=document.body.style.overflow;
    var previousFocus=document.activeElement;
    document.body.appendChild(overlay);
    document.body.style.overflow="hidden";

    function dismiss(){
      try{window.localStorage.setItem(STORAGE_KEY,"1")}catch(e){}
      overlay.remove();
      style.remove();
      document.body.style.overflow=previousOverflow;
      if(previousFocus&&typeof previousFocus.focus==="function")previousFocus.focus();
      document.removeEventListener("keydown",onKeyDown);
    }
    function onKeyDown(event){
      if(event.key==="Escape")dismiss();
    }

    overlay.addEventListener("click",function(event){
      if(event.target===overlay)dismiss();
    });
    overlay.querySelector("#portfolio-update-close").addEventListener("click",dismiss);
    overlay.querySelector("#portfolio-update-confirm").addEventListener("click",dismiss);
    document.addEventListener("keydown",onKeyDown);
    overlay.querySelector("#portfolio-update-confirm").focus();
  }

  if(document.readyState==="loading"){
    document.addEventListener("DOMContentLoaded",showUpdate,{once:true});
  }else{
    showUpdate();
  }
})();
