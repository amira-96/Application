import React, { useState } from 'react'
import Comment from './Comment'
import CardHeader from './Posts/CardHeader'
import Postbody from './Posts/Postbody'
import Postfooter from './Posts/Postfooter'
import PostAction from './Posts/PostAction'
import { Button, Input } from '@heroui/react'
import { addComment } from '../Services/CommentServices'

export default function Post({post,commentsLimt}) {
  const[visableComment,setVisableComment]=useState(5)
  const[isLoading,setIsLoading]=useState(false)
  const [CommentContent,setCommentContent]=useState("test")


  function handelLoadMoreComment(){

    setIsLoading(true);
    setTimeout(() => {
      setVisableComment(visableComment+5)
      setIsLoading(false)
      
    }, 200);
  }
  async function handelCommentSubmit(){
    console.log(CommentContent);

    const response=await addComment(CommentContent,post.id)
    console.log(response);

  }
  return (
   <div  className=" bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
            <div className="w-full h-16 items-center flex justify-between "> 
                <CardHeader avatar={post.user.photo} header={post.user.name} subheader={post.createdAt}/>
      <svg className="w-16" xmlns="http://www.w3.org/2000/svg" width={27} height={27} viewBox="0 0 24 24" fill="none" stroke="#b0b0b0" strokeWidth={2} strokeLinecap="square" strokeLinejoin="round"><circle cx={12} cy={12} r={1} /><circle cx={19} cy={12} r={1} /><circle cx={5} cy={12} r={1} /></svg>
            </div>

           <Postbody caption={post.body} image={post.image}/>
           <Postfooter numOfComent={post.comments.length}/>
           <PostAction postId={post.id}/>
           <div className="flex my-4">
            <Input value={CommentContent}onChange={(e)=>setCommentContent(e.target.value)} variant='bordered' placeholder='comment...' endContent={<Button onPress={handelCommentSubmit}>comment</Button>}/> 

           </div>
        
        {post.comments.slice(0,commentsLimt??visableComment).map((comment)=> <Comment key={comment.id} comment={comment} />)}
{post.comments.length>visableComment&&!commentsLimt&& <Button isLoading={isLoading} onPress={handelLoadMoreComment}  className='mx-auto block ' variant=''>View More</Button>}
        </div>

  )
}
