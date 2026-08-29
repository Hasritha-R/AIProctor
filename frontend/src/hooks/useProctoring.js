import { useState, useEffect, useRef } from 'react'
import { proctoringApi } from '../api/examApi.js'
export function useProctoring({sessionId,webcamRef,enabled=true}){
  const[tabSwitches,setTabSwitches]=useState(0)
  const[mouseExits,setMouseExits]=useState(0)
  const[warnings,setWarnings]=useState(0)
  const[showWarning,setShowWarning]=useState(false)
  const[warningMsg,setWarningMsg]=useState('')
  const wsRef=useRef(null);const frameRef=useRef(null)
  useEffect(()=>{
    if(!enabled||!sessionId)return
    try{
      const ws=new WebSocket(import.meta.env.VITE_WS_URL||'ws://localhost:8081/ws')
      wsRef.current=ws
      ws.onopen=()=>{frameRef.current=setInterval(()=>{if(webcamRef?.current&&ws.readyState===WebSocket.OPEN){const s=webcamRef.current.getScreenshot();if(s)ws.send(JSON.stringify({type:'FRAME',sessionId:String(sessionId),data:s}))}},500)}
      ws.onmessage=evt=>{try{const m=JSON.parse(evt.data);if(m.alerts?.length>0)trigger(m.alerts[0].replace(/_/g,' '))}catch(_){}}
      ws.onerror=()=>{};ws.onclose=()=>clearInterval(frameRef.current)
    }catch(_){}
    return()=>{clearInterval(frameRef.current);wsRef.current?.close()}
  },[sessionId,enabled])
  useEffect(()=>{
    if(!enabled)return
    const h=()=>{if(document.hidden){setTabSwitches(n=>n+1);setWarnings(n=>n+1);trigger('Tab switch detected. Flagged.');if(sessionId)proctoringApi.logEvent(sessionId,'TAB_SWITCH','')}}
    document.addEventListener('visibilitychange',h);return()=>document.removeEventListener('visibilitychange',h)
  },[sessionId,enabled])
  useEffect(()=>{
    if(!enabled)return
    const h=(e)=>{if(!e.relatedTarget&&!e.toElement){setMouseExits(n=>n+1);if(sessionId)proctoringApi.logEvent(sessionId,'MOUSE_EXIT','')}}
    document.addEventListener('mouseout',h);return()=>document.removeEventListener('mouseout',h)
  },[sessionId,enabled])
  useEffect(()=>{
    if(!enabled)return
    const req=()=>{if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})}
    req()
    const h=()=>{if(!document.fullscreenElement){setWarnings(n=>n+1);trigger('Fullscreen exited. Please stay fullscreen.');setTimeout(req,1000)}}
    document.addEventListener('fullscreenchange',h);return()=>document.removeEventListener('fullscreenchange',h)
  },[enabled])
  function trigger(msg){setWarningMsg(msg);setShowWarning(true)}
  return{tabSwitches,mouseExits,warnings,showWarning,warningMsg,dismissWarning:()=>setShowWarning(false)}
}
