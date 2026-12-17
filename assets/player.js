(function(){
  var v=document.getElementById('vid'), D=window.PART;
  var chs=[].slice.call(document.querySelectorAll('.ch')), cues=[].slice.call(document.querySelectorAll('.cue'));
  var tbox=document.querySelector('.transcript'), cbox=document.querySelector('.chapters');
  var lastCh=-1,lastCue=-1,hover=false;
  tbox.addEventListener('mouseenter',function(){hover=true});tbox.addEventListener('mouseleave',function(){hover=false});
  function seek(t){v.currentTime=t+0.01;v.play();}
  chs.forEach(function(b){b.addEventListener('click',function(){seek(+b.dataset.t)})});
  cues.forEach(function(b){b.addEventListener('click',function(){seek(+b.dataset.t)})});
  function idx(list,t){var k=-1;for(var i=0;i<list.length;i++){if(+list[i].dataset.t<=t+0.05)k=i;else break}return k}
  function keep(box,el){var r=el.offsetTop-box.offsetTop, h=box.clientHeight; if(r<box.scrollTop||r>box.scrollTop+h-40) box.scrollTop=r-h/3;}
  v.addEventListener('timeupdate',function(){
    var t=v.currentTime, c=idx(chs,t), q=idx(cues,t);
    if(q>=0 && t>+cues[q].dataset.e+0.6 && (q+1>=cues.length)) q=-1;
    if(c!==lastCh){if(lastCh>=0)chs[lastCh].classList.remove('on');if(c>=0){chs[c].classList.add('on');keep(cbox,chs[c]);}lastCh=c;}
    if(q!==lastCue){if(lastCue>=0)cues[lastCue].classList.remove('on');if(q>=0){cues[q].classList.add('on');if(!hover)keep(tbox,cues[q]);}lastCue=q;}
  });
  [].forEach.call(document.querySelectorAll('[data-rate]'),function(b){
    b.addEventListener('click',function(){v.playbackRate=+b.dataset.rate;
      [].forEach.call(document.querySelectorAll('[data-rate]'),function(x){x.setAttribute('aria-pressed',x===b)});});
  });
  [].forEach.call(document.querySelectorAll('.prompt button'),function(b){
    b.addEventListener('click',function(){var t=b.parentNode.querySelector('q').textContent;
      (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='복사됨';setTimeout(function(){b.textContent='복사'},1400)},function(){b.textContent='선택해서 복사'});});
  });
  var m=location.hash.match(/t=(\d+(?:\.\d+)?)/); if(m) v.addEventListener('loadedmetadata',function(){v.currentTime=+m[1]},{once:true});
})();
