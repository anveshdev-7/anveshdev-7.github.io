/* Background video: keeps its place between pages; still photo for reduced-motion / data saver. */
(function(){
  var v=document.querySelector(".bgvid");
  if(!v)return;
  if(matchMedia("(prefers-reduced-motion:reduce)").matches||(navigator.connection&&navigator.connection.saveData))return;
  var KEY="bgTime";
  v.addEventListener("loadedmetadata",function(){
    try{var t=parseFloat(sessionStorage.getItem(KEY));if(t>0&&t<v.duration)v.currentTime=t}catch(e){}
  });
  addEventListener("pagehide",function(){try{sessionStorage.setItem(KEY,v.currentTime)}catch(e){}});
  v.muted=true;
  v.src="bg.mp4";
  function play(){var p=v.play();if(p)p.catch(function(){})}
  play();
  /* phones in low-power mode block autoplay until the first touch */
  addEventListener("touchstart",play,{once:true,passive:true});
  document.addEventListener("visibilitychange",function(){if(!document.hidden)play()});
})();
