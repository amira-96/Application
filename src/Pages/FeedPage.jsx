// import React, { useEffect, useState } from 'react'
// import { getAllPostsApi } from '../Services/PostsServices'
// import Post from './Post'


// export default function FeedPage() {
//   const[posts,setPosts]=useState([])
//       // const [isLoading, setIsLoading] = useState(true)


//   async function getAllPosts() {
//     const data= await getAllPostsApi()
//     // setIsLoading(false);
//     if(data.massage=="success"){
//       setPosts(data.posts);

//     }
//     console.log(data)
    
//   }
  
//   useEffect(()=>{
//     getAllPosts()
//   },[])

//   return (
    
    
    
//   <div className='grid gap-3 max-w-3xl mx-auto'>

//            {/* FeedPage */}
// {
//                     posts.map((post) => <Post key={post.id} post={post} />)
           
           
    
// }


// </div>

// )
// }
import React ,{ useContext, useEffect, useState } from 'react'

import { getAllPostsApi } from '../Services/PostsServices'
// import LoadingScreen from './LoadingScreen'

import Post from '../Components/Post'
import { counterContext } from '../context/CounterContext'
import LoadingScreen from './LodingScreen'

export default function FeedPage() {

    // const { counter, setCounter } = useContext(counterContext)
    const [posts, setPosts] = useState([])
    const [isLoading, setIsLoading] = useState(true)

    async function getAllPosts() {

        const data = await getAllPostsApi()
        setIsLoading(false)
        if (data.message == "success") {
            setPosts(data.posts);
        }


    }

    useEffect(() => {
        getAllPosts()
    }, [])

    return (
        <div className='grid gap-3 max-w-2xl mx-auto my-10 '>

            {
                isLoading ? <LoadingScreen /> :
                    posts.map((post) => <Post key={post.id} post={post} commentsLimt={1}/>)
            }





        </div>
    )


}
