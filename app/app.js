
import {state,renderSheet} from "../core/core.js";

function init(){
  document.getElementById("race").addEventListener("change",e=>{
    state.race=e.target.value;
    renderSheet();
  });

  document.getElementById("subset").addEventListener("change",e=>{
    state.subset=e.target.value;
    renderSheet();
  });

  renderSheet();
}

window.addEventListener("DOMContentLoaded",init);
