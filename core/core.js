
import {RACES,SUBSETS} from "../data/races.js";
import {SKILLS} from "../data/skills.js";

export const state = {
  name:"",
  level:1,
  race:"human",
  subset:"default",
  special:{STR:5,PER:5,END:5,CHA:5,INT:5,AGI:5,LCK:5},
  skills:{},
  tags:[]
};

// Init skills
SKILLS.forEach(s=>state.skills[s]=0);

export function scoreToMod(v){
  return v-5;
}

export function getRace(){
  return RACES[state.race];
}

export function getSubset(){
  return SUBSETS[state.subset] || SUBSETS.default;
}

export function getHP(){
  const r = getRace();
  return r.hpBase + (state.special.END*2) + state.level;
}

export function getAP(){
  return 5 + Math.floor((state.special.AGI-5)/2);
}

export function getCarry(){
  return state.special.STR * 10;
}

export function getDR(){
  const r = getRace();
  const s = getSubset();
  return r.drBase + (s.drMod||0);
}

export function getFinalSkill(name){
  let v = state.skills[name]||0;
  if(state.tags.includes(name)) v+=3;
  return v;
}

export function renderSheet(){
  renderVitals();
  renderCombat();
  renderSpecial();
  renderSkills();
}

function renderVitals(){
  document.getElementById("hp").textContent = getHP();
  document.getElementById("ap").textContent = getAP();
}

function renderCombat(){
  document.getElementById("dr").textContent = getDR();
  document.getElementById("carry").textContent = getCarry();
}

function renderSpecial(){
  const el=document.getElementById("specialRow");
  el.innerHTML="";
  Object.entries(state.special).forEach(([k,v])=>{
    const m=scoreToMod(v);
    el.innerHTML+=`
      <div class="spec">
        <div>${k}</div>
        <div class="num">${v}</div>
        <div>(${m>=0?"+":""}${m})</div>
      </div>`;
  });
}

function renderSkills(){
  const el=document.getElementById("skillTotals");
  el.innerHTML="";
  Object.keys(state.skills).forEach(k=>{
    const v=getFinalSkill(k);
    el.innerHTML+=`<div class="skill"><span>${k}</span><span>${v>=0?"+":""}${v}</span></div>`;
  });
}
