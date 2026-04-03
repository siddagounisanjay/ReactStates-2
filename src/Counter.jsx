import { useState,useEffect } from "react"

export default function Counter(){
    let [countx,setcountx]=useState(0);
    let [county,setcounty]=useState(0);
    let b=()=>{
        
        setcountx((co)=>co+1);
    }
     let c=()=>{
        
        setcounty((co)=>co+1);
    }
    useEffect(function printsomething(){
        console.log("there is something");
        
    },[countx,county])
    //[] we can apply empty array so we eant only one time to reerender
    return (
        <div>
            <p>countx={countx}</p>
            <button onClick={b}>submit</button>
            <p>county={county}</p>
            <button onClick={c}>submit</button>
        </div>
    )
}