"use client";
import { useState } from "react";
export default function LikeButton(){
    const [likes, setLikes] = useState(0);
    return(
        <button onClick={()=> setLikes(likes +1)} className="bg-blue-500 text-white px-3 py-1 rounded ml-140">
             👍{likes} 
        </button>
    )
}