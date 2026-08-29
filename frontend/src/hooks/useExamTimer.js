import { useState, useEffect, useRef } from 'react'
export function useExamTimer(seconds, onExpire) {
  const [t,setT]=useState(seconds);const[run,setRun]=useState(true);const ref=useRef(onExpire)
  useEffect(()=>{ref.current=onExpire},[onExpire])
  useEffect(()=>{
    if(!run)return;if(t<=0){ref.current?.();return}
    const id=setInterval(()=>setT(p=>{if(p<=1){clearInterval(id);setRun(false);ref.current?.();return 0}return p-1}),1000)
    return()=>clearInterval(id)
  },[run])
  const fmt=(s)=>{const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sc=s%60;return(h?String(h).padStart(2,'0')+':':'')+String(m).padStart(2,'0')+':'+String(sc).padStart(2,'0')}
  return{timeLeft:t,display:fmt(t),isLow:t<600,stop:()=>setRun(false)}
}
