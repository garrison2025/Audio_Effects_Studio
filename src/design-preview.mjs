// Preview-only structural studies. Native controls, one set of IDs and actual DSP.
const name=new URLSearchParams(location.search).get('design');
const w=document.querySelector('.workspace'),track=w?.querySelector('.track'),rail=w?.querySelector('.tool-rail'),sidebar=w?.querySelector('.sidebar');
if(w&&track&&rail&&sidebar&&['signal','sculpt','flow'].includes(name)){
 document.documentElement.dataset.design=name;
 const body=w.querySelector('.workspace-body'),timeline=track.querySelector('.timeline'),source=track.querySelector('#drop'),heading=track.querySelector('.panel-heading');
 const group=document.createElement('div');group.className='design-source';group.append(heading,source);
 track.prepend(group);
 // No cloned or duplicate controls. Preserve same state and live regions.
 if(name==='sculpt'){track.insertBefore(sidebar,timeline);}
 if(name==='signal'){track.insertBefore(sidebar,track.querySelector('#preset-shelf'));}
 if(name==='flow'){track.insertBefore(sidebar,track.querySelector('#preset-shelf'));}
 // App rail initializes from viewport; collapse desktop after that initialization.
 document.addEventListener('DOMContentLoaded',()=>{rail.open=false;},{once:true});
 const label=document.createElement('span');label.className='design-edition';label.textContent={signal:'01 / SIGNAL',sculpt:'02 / SCULPT',flow:'03 / FLOW'}[name];
 w.querySelector('.workspace-head').prepend(label);
}
