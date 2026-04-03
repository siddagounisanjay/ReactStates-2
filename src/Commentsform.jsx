import { useState } from "react"
import { useFormik } from "formik"
export default function Commentsform({addNewComment}){
    let [formdata,setformdata]=useState({
        fullname:"",
        remarks:"",
        rating:5
    })
    let handle=(w)=>{
        setformdata(
            (curr)=>{
                return {...curr,[w.target.name]:w.target.value}
            }
        )
    }
    let submit=(e)=>{
        console.log(formdata);
       
        e.preventDefault();
        addNewComment(formdata);
        setformdata({
            fullname:"",
        remarks:"",
        rating:5
        });
    }
    return (
        <div>
            <form onSubmit={submit}>
            <label htmlFor="fullname">fullname</label>
                <input type="text" placeholder="enter here" value={formdata.fullname} onChange={handle} name="fullname" />
                <br /><br />
                <label htmlFor="remarks">remarks</label>
                <textarea id="remarks" value={formdata.remarks} placeholder="add remarks" onChange={handle} name="remarks">reamrks</textarea>
                <br />
                <label htmlFor="rating">rating</label>
                <input type="number" id="rating" min={1} max={10} value={formdata.rating} onChange={handle} name="rating"/>
                <br /><br /><br />
                <button>Submit add</button>
            </form>
        </div>
    )
}