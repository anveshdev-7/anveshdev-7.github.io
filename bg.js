/* Lightweight background video: static poster on mobile, reduced-motion and data-saver. */
(function(){
  var v=document.querySelector(".bgvid");
  if(!v)return;
  var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  var saveData=navigator.connection&&navigator.connection.saveData;
  var small=matchMedia("(max-width:760px)").matches;
  if(reduce||saveData||small){v.remove();return;}
  var KEY="bgTime",started=false;
  function start(){
    if(started||document.hidden)return;
    started=true;
    v.muted=true;
    v.playsInline=true;
    v.preload="none";
    v.src="bg.mp4";
    v.load();
    v.addEventListener("loadedmetadata",function(){
      try{var t=parseFloat(sessionStorage.getItem(KEY));if(t>0&&t<v.duration)v.currentTime=t}catch(e){}
      var p=v.play();if(p&&p.catch)p.catch(function(){});
    },{once:true});
  }
  if("requestIdleCallback" in window)requestIdleCallback(start,{timeout:1800});
  else setTimeout(start,700);
  document.addEventListener("visibilitychange",function(){
    if(document.hidden){if(!v.paused)v.pause();try{sessionStorage.setItem(KEY,v.currentTime)}catch(e){}}
    else if(started){var p=v.play();if(p&&p.catch)p.catch(function(){})}
    else start();
  });
  addEventListener("pagehide",function(){try{sessionStorage.setItem(KEY,v.currentTime)}catch(e){}});
})();