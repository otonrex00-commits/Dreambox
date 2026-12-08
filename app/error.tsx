"use client";
import {useEffect} from "react";
export default function ErrorPage({error,reset}:{error:Error&{digest?:string};reset:()=>void}){useEffect(()=>{console.error(error)},[error]);return <main className="db-not-found"><span>ERROR</span><h1>Something interrupted the experience.</h1><p>Try again. If the issue continues, return to Dreambox.</p><button onClick={()=>reset()}>Try again</button></main>}
