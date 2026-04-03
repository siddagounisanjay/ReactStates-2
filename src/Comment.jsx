import { useState } from "react"
import "./Comment.css"
import Commentsform from "./Commentsform"
export default function Comment({}){
    let [comments,setcomments]=useState([{
        fullname:"@dk",
        remarks:"great job",
        rating:5
    }])
    let addNewComment=(comment)=>{
        setcomments((curr)=>[...curr,comment])
       
    }
       return (
        <div>
            <h3>comments</h3>
            {
                comments.map((comment,idx)=>(
                    <div className="Comment" key={idx}>
                        <span>{comment.remarks}</span>
                        &nbsp;
                        <span>{comment.rating}</span>
                        &nbsp;
                        <span>{comment.fullname}</span>
                    </div>
                ))
            }
            
            <Commentsform addNewComment={addNewComment}></Commentsform>
        </div>
    )
}