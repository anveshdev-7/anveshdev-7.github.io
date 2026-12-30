/* Background video on all screens (smaller file on phones); still photo for reduced-motion / data saver. */
(function(){
  var v=document.querySelector(".bgvid");
  if(!v)return;
  if(matchMedia("(prefers-reduced-motion:reduce)").matches||(navigator.connection&&navigator.connection.saveData)){v.remove();return}
  var KEY="bgTime";
  function play(){if(!document.hidden&&v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){})}}
  function save(){try{sessionStorage.setItem(KEY,v.currentTime)}catch(e){}}
  v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.autoplay=true;
  v.addEventListener("loadedmetadata",function(){
    try{var t=parseFloat(sessionStorage.getItem(KEY));if(t>0&&t<v.duration)v.currentTime=t}catch(e){}
    play();
  },{once:true});
  v.src=matchMedia("(max-width:760px)").matches?"bg-mobile.mp4":"bg.mp4";
  play();
  /* restart if the phone pauses it: after a tap or scroll, returning to the tab, or the Back button */
  v.addEventListener("pause",function(){setTimeout(play,300)});
  ["touchstart","touchend","click"].forEach(function(n){addEventListener(n,play,{passive:true})});
  addEventListener("pageshow",play);
  document.addEventListener("visibilitychange",function(){if(document.hidden)save();else play()});
  addEventListener("pagehide",save);
})();
