
export const RACES = {
  human:{ id:"human", name:"Human", hpBase:10, drBase:2 },
  ghoul:{ id:"ghoul", name:"Ghoul", hpBase:12, drBase:2 },
  robot:{ id:"robot", name:"Robot", hpBase:15, drBase:4 },
  mutant:{ id:"mutant", name:"Super Mutant", hpBase:20, drBase:5 }
};

export const SUBSETS = {
  protectron:{ id:"protectron", race:"robot", drMod:1 },
  mr_handy:{ id:"mr_handy", race:"robot", drMod:-1 },
  default:{ id:"default", race:null, drMod:0 }
};
