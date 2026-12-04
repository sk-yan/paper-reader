"use client";
import {useEffect,useRef,useState} from "react";
import type {SupabaseClient} from "@supabase/supabase-js";
import {withBasePath} from "../lib/site-url";
import type {ReadingStatus} from "../lib/cloud-reading";

const url = process.env.NEXT_PUBLIC_ATLAS_DB_URL;
const key = process.env.NEXT_PUBLIC_ATLAS_DB_KEY;
export const cloudConfigured = Boolean(url && key);
export function useCloudReading(){
 const client=useRef<SupabaseClient|null>(null), epoch=useRef(0), locked=useRef(false);
 const [phase,setPhase]=useState<"loading"|"guest"|"ready"|"denied"|"error">("loading");
 const [rows,setRows]=useState<Map<string,ReadingStatus>>(new Map());
 const [notice,setNotice]=useState(""), [busy,setBusy]=useState(false);
 const owner=useRef("");
 useEffect(()=>{
  if(!cloudConfigured)return;
  let live=true, unsub:(()=>void)|undefined;
  async function start(){
   const {createClient}=await import("@supabase/supabase-js");
   if(!live)return;
   const c=createClient(url!,key!,{auth:{flowType:"pkce",storageKey:"atlas-owner-auth-v1"}});
   client.current=c;
   const {data}=c.auth.onAuthStateChange((_event,session)=>{
    const id=++epoch.current;
    owner.current=""; setRows(new Map());setBusy(false);locked.current=false;setNotice("");
    if(!session){setPhase("guest");return;}
    setPhase("loading");
    // Do not await another auth operation from inside the auth callback.
    setTimeout(async()=>{
     if(!live||id!==epoch.current)return;
     try{
      const {data,error}=await c.auth.getUser();
      if(error||!data.user)throw Error();
      if(!live||id!==epoch.current)return;
      if(!data.user.identities?.some(i=>i.provider==="github" && i.id==="139631602")){
       setPhase("denied");return;
      }
      const r=await c.from("atlas_reading").select("slug,status").eq("user_id",data.user.id);
      if(r.error)throw Error();
      if(!live||id!==epoch.current)return;
      owner.current=data.user.id;setRows(new Map(r.data.map(x=>[x.slug,x.status])));setPhase("ready");
     }catch{if(live&&id===epoch.current)setPhase("error");}
    },0);
   });
   unsub=()=>data.subscription.unsubscribe();
  }
  start().catch(()=>{if(live)setPhase("error")});
  return ()=>{live=false;epoch.current++;owner.current="";unsub?.();client.current=null;};
 },[]);
 async function save(slugs:string[],status:ReadingStatus,onlyMissing=false){
  const c=client.current, uid=owner.current,id=epoch.current;
  if(phase!=="ready"||locked.current||!uid||!c||!slugs.length)return;
  locked.current=true;setBusy(true);setNotice("");
  try{
   const r=await c.from("atlas_reading").upsert(slugs.map(slug=>({user_id:uid,slug,status})),
    {onConflict:"user_id,slug",ignoreDuplicates:onlyMissing});
   if(r.error)throw Error();
   const latest=await c.from("atlas_reading").select("slug,status").eq("user_id",uid);
   if(latest.error)throw Error();
   if(id===epoch.current){setRows(new Map(latest.data.map(x=>[x.slug,x.status])));setNotice("云端已保存");}
  }catch{if(id===epoch.current){setPhase("error");setRows(new Map());setNotice("未能确认云端状态；刷新重试。");}}
  finally{if(id===epoch.current){locked.current=false;setBusy(false);}}
 }
 async function login(){
  try{const r=await client.current?.auth.signInWithOAuth({provider:"github",options:{
    redirectTo:new URL(withBasePath("/"),location.origin).href}});
    if(!r||r.error)throw Error();
  }catch{setNotice("登录未成功，请重试。");}
 }
 async function logout(){
  try{const r=await client.current?.auth.signOut({scope:"local"});if(r?.error)throw Error();}
  catch{setNotice("退出未成功，请重试。");}
 }
 return {phase,rows,busy,notice,save,login,logout};
}
