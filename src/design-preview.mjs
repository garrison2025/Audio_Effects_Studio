// Preview-only structural studies. Native controls, one set of IDs and actual DSP.
const name=document.documentElement.dataset.uiRelease==='fusion'?'fusion':new URLSearchParams(location.search).get('design');
const w=document.querySelector('.workspace'),track=w?.querySelector('.track'),rail=w?.querySelector('.tool-rail'),sidebar=w?.querySelector('.sidebar');
if(w&&track&&rail&&sidebar&&['signal','sculpt','flow','fusion'].includes(name)){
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
 const label=document.createElement('span');label.className='design-edition';label.textContent={signal:'01 / SIGNAL',sculpt:'02 / SCULPT',flow:'03 / FLOW',fusion:'04 / FUSION'}[name];
 w.querySelector('.workspace-head').prepend(label);
}

if(w&&track&&rail&&sidebar&&name==='fusion'){
 const root=document.documentElement;
 root.toggleAttribute('data-fusion-home',location.pathname==='/');
 const timeline=track.querySelector('.timeline'),source=track.querySelector('.design-source'),exportArea=w.querySelector('#export-area');
 const header=w.querySelector('.workspace-head'),nav=w.querySelector('.quick-workflow-nav');
 const label=rail.querySelector('summary span');label.textContent='Tools';rail.querySelector('summary').setAttribute('aria-label','Browse 23 audio tools');
 header.append(rail);rail.open=false;
 const originalLogo=document.querySelector('.brand img');
 if(originalLogo){const mark=document.createElement('span');mark.className='fusion-mark';mark.setAttribute('aria-hidden','true');mark.innerHTML='<svg viewBox="0 0 40 40" width="36" height="36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 20H12L16 11L22 29L27 15L30 20H33"/><path d="M7 8H13M27 32H33" opacity=".55"/></svg>';originalLogo.replaceWith(mark);}
 // Compact task stack. Keep actual controls and reading order, never duplicate IDs.
 track.insertBefore(sidebar,track.querySelector('#preset-shelf'));
 const controls=document.createElement('details');controls.className='fusion-more';
 const summary=document.createElement('summary');summary.textContent='Presets, history & studio settings';controls.append(summary);
 for(const child of [...sidebar.children])if(!child.matches('.panel-heading,#params'))controls.append(child);
 sidebar.append(controls);
 const tools=document.createElement('details');tools.className='fusion-wave-tools';const toolSummary=document.createElement('summary');toolSummary.textContent='Waveform navigation & selection';tools.append(toolSummary);
 for(const sel of ['.wave-navigation','.wave-touch-controls','#wave-key-help','#selection-panel']){const el=timeline.querySelector(sel);if(el)tools.append(el);}
 timeline.append(tools);
 const primary=document.createElement('div');primary.className='fusion-deck';
 track.prepend(primary);primary.append(source,timeline,sidebar,exportArea);
 // Reapply task composition when the incumbent engine changes tools without reloading.
 const analysis=w.querySelector('#analysis'),analysisAnchor=analysis?.nextSibling;
 const imageTools=['/waveform-image/','/spectrogram/','/music-visualizer/'];
 const resultTools=['/bpm-key-finder/','/vocal-tuner/','/audio-metadata-editor/'];
 function syncFusionTask(path){
   root.toggleAttribute('data-fusion-home',path==='/');
   const kind=imageTools.includes(path)?'visual':resultTools.includes(path)?'result':'audio';
   root.dataset.fusionTask=kind;
   // Restore original sequence before applying the next task's actual DOM order.
   primary.append(source,timeline,sidebar,exportArea);
   if(analysis){
     if(kind==='audio'){
       track.insertBefore(analysis,analysisAnchor?.parentNode===track?analysisAnchor:null);
       analysis.removeAttribute('aria-label');
     }else{
       primary.insertBefore(analysis,timeline);
       if(kind==='visual')primary.insertBefore(sidebar,timeline);
       analysis.setAttribute('aria-label',kind==='visual'?'Generated visual':'Analysis & editing');
     }
   }
   sidebar.querySelector('.panel-heading h2').textContent=kind==='visual'?'Visual settings':kind==='result'&&path!=='/audio-metadata-editor/'?'Analysis settings':'Sound settings';
   tools.open=w.classList.contains('studio-mode')||['/audio-trimmer/','/reverse-audio/'].includes(path);
   controls.open=w.classList.contains('studio-mode');
   rail.open=false;
 }
 syncFusionTask(location.pathname);
 document.addEventListener('aes-preview-route',e=>syncFusionTask(e.detail.path));

 const utility=document.createElement('div');utility.className='fusion-utility';utility.append(nav);primary.after(utility);
 const studio=document.getElementById('studio'),quick=document.getElementById('quick');
 studio.addEventListener('click',()=>{controls.open=true;tools.open=true;});
 quick.addEventListener('click',()=>{controls.open=false;if(!['/audio-trimmer/','/reverse-audio/'].includes(location.pathname))tools.open=false;});
 if(['/audio-trimmer/','/reverse-audio/'].includes(location.pathname))tools.open=true;
 // Keep menu disclosure state independent from viewport changes, including full-page screenshots.
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&rail.open){rail.open=false;rail.querySelector('summary').focus();}});
}
