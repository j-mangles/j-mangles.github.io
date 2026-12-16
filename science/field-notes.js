(function fieldNotes(){
"use strict";
const H=window.HUB;if(!H)return;
// Share one draft between each lesson's investigation and the original model below it.
H.fieldNotes=function(el,id,model,init){
 const host=el.querySelector("#"+id+"-case");
 const key="science:field:"+id+":1";
 let data={};
 try{data=JSON.parse(sessionStorage.getItem(key))||{}}catch{}
 const game=init(host,data.activity||{});
 if(data.model)model.restore(data.model);
 const controls=[...el.querySelectorAll("textarea[id]")];
 for(const input of controls)if(typeof data.text?.[input.id]==="string")input.value=data.text[input.id];
 function save(){
  const text=Object.fromEntries(controls.map(t=>[t.id,t.value]));
  try{sessionStorage.setItem(key,JSON.stringify({model:model.read(),activity:game.read(),text}))}catch{}
 }
 for(const event of ["input","change","click","drop","keydown"])el.addEventListener(event,save);
 const reset=el.querySelector("#"+id+"-erase");
 reset.onclick=()=>{
  if(!confirm("Clear this investigation, including the model trials and all your writing?"))return;
  for(const input of controls)input.value="";
  model.reset();game.reset();save();
  host.focus({preventScroll:true});host.scrollIntoView({block:"start"});
 };
 return game;
};
})();
