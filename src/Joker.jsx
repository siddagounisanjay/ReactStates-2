import { useEffect, useState } from "react";

export default function Joker(){
   
    let [joke,setjoke]=useState({});
    // let [joke,setjoke]=useState(getjoke);
    const url= "https://official-joke-api.appspot.com/random_joke";
    let getjoke=async ()=>{
      let f= await fetch(url);
      let jsonformat=await f.json();
      console.log(jsonformat);
    //   return jsonformat;
      setjoke({setup:jsonformat.setup,punchline:jsonformat.punchline});
      
    }
      useEffect(()=> {async function getfirstjoke(){
            let f= await fetch(url);
      let jsonformat=await f.json();
      console.log(jsonformat);
    //   return jsonformat;
      setjoke({setup:jsonformat.setup,punchline:jsonformat.punchline});
      
      }
    getfirstjoke()},[])
    return (
        <div>
            joker
            <h1>{joke.setup}</h1>
            <h1>{joke.punchline}</h1>
            <button onClick={getjoke}>click</button>
        </div>
    )
}