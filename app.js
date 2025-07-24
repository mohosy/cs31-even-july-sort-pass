const ui=document.getElementById('ui'); const out=document.getElementById('out');
ui.innerHTML='<textarea id="arr">9,1,8,2,7,3</textarea><button id="step">One Bubble Pass</button><button id="reset">Reset</button>';
let init=[9,1,8,2,7,3], a=[...init];
function pass(){for(let i=0;i<a.length-1;i++){if(a[i]>a[i+1])[a[i],a[i+1]]=[a[i+1],a[i]];}paint();}
function paint(){out.textContent=`Current: [${a.join(', ')}]`;}
ui.onclick=e=>{if(e.target.id==='step')pass(); if(e.target.id==='reset'){a=[...document.getElementById('arr').value.split(',').map(x=>Number(x.trim())).filter(v=>!Number.isNaN(v))]; if(!a.length)a=[...init];paint();}};paint();
