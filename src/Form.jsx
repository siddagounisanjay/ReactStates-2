import { useState } from "react"

export default function Form(){
   let [form,setformdata]=useState({
    fullname:"",
    username:"",
    password:""
   });

    // let gig=(w)=>{
    //     // console.log(w.target.value);
    //     setfullname(w.target.value)
        
    // }
    // let gi=(w)=>{
    //     setusername(w.target.value)
    // } we used onchange={gi}
        
    let handleinputchange=(w)=>{
        // let fieldname=w.target.name;
        // let fieldvalue=w.target.value;
        // console.log(fieldvalue);
        setformdata((curr)=>{
            // curr[fieldname]=fieldvalue;
            // return {...curr,[fieldname]:fieldvalue}
            return {...curr,[w.target.name]:w.target.value}
        })
        
    }
let handlesubmit=(e)=>{
    e.preventDefault();
    console.log(form);
    
    setformdata({
        fullname:"",
    username:"",
    password:""
    });
}
    return (
        <form onSubmit={handlesubmit}>
            <label htmlFor="full">Fullname</label>
            <input  placeholder="enter here " value={form.fullname} name="fullname" onChange={handleinputchange}  id="full"/>
              <label htmlFor="user">username</label>
            <input  placeholder="enter here " value={form.username} name="username"  onChange={handleinputchange}
            id="user"/>
             <input  placeholder="enter here " value={form.password} name="password"  onChange={handleinputchange}
            id="user"/>
            <button>Submit</button>
        </form>
    )
}