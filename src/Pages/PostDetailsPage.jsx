import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSinglePostsApi } from '../Services/PostsServices';
import Post from '../Components/Post';

export default function PostDetailsPage() {
  const[post,setPost]=useState(null)
  const {id}=useParams()
   async function getSinglePost() {
     const res= await getSinglePostsApi(id)
   console.log(res);
   if(res.message=="success"){
    setPost(res.post)
   }

    
   }


  useEffect(()=>{
    getSinglePost()
  
  },[])
  return (
    <div>
      Postdetails
    {post && <Post post={post}/>}
    </div>
  )
}
