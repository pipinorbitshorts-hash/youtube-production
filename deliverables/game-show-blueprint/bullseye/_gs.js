// narration plus matching captions
export function talk(S,lines,{voice='am_puck'}={}){for(const[t,say,caps]of lines){S.vo(t,say,{voice,speed:1.12});for(const[a,b,s,o]of caps)S.cap(a,b,s,o)}}
