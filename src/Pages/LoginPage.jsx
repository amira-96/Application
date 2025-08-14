
// import React from 'react'
// import {Input,Button,Select,SelectItem} from "@heroui/react";
// import { zodResolver } from '@hookform/resolvers/zod';
// import {useForm} from 'react-hook-form'
// import { loginApi } from '../Services/authServices.js';
// import { useNavigate } from 'react-router-dom'; 
// import { useState } from 'react';
// // تأكد من اسم الـ export في ملف الـ schema
// import { LoginSchema } from '../schema/LoginSchema.js';

// // استيراد Font Awesome بالشكل الصحيح
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faUser } from '@fortawesome/free-solid-svg-icons';
// import { motion } from 'framer-motion';

// export default function LoginPage() {
//   const[isLoding,setIsLoding]=useState(false)
//   const[errorMessage,setErrorMessage]=useState("")
//   const[succssMessage,setSuccssMessage]=useState("")
//   const navigate=useNavigate()

//   const getEmailFromLocalStorage = () => {
//       return localStorage.getItem('userEmail') || '';
//   };
  
//   const{handleSubmit,register, formState:{errors}}=useForm({
//     defaultValues:{
//       email: getEmailFromLocalStorage(),
//       password:""
//     },
//     resolver:zodResolver(LoginSchema),
//   });
    
//   async function handelLogin(formdata){
//     // ...
//   }
  
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{ duration: 1 }}
//       className="bg-gradient-to-tr from-slate-900 via-myorange to-slate-800"
//     >
//       <div className="container max-w-xl px-4 py-20 my-10 mx-auto rounded-xl shadow-2xl">
//         <form onSubmit={handleSubmit(handelLogin)} >
//           <div className="flex justify-center">
//             {/* استخدام Font Awesome بالشكل الصحيح */}

//             <FontAwesomeIcon icon={faUser} className="text-5xl text-slate-600 bg-blend-soft-light" />
//           </div>

//           <h1 className='text-center text-shadow-lg text-slate-600 m-5 text-4xl'>Welcome Back</h1>
          
//           <div className=" flex flex-col gap-6" >
//             <Input isInvalid={Boolean(errors.email?.message)} errorMessage={errors.email?.message} variant='bordered'  label="Email" type="email" {...register('email')} />
//             <Input isInvalid={Boolean(errors.password?.message)} errorMessage={errors.password?.message} variant='bordered' label="Password" type="password" {...register('password')}/>
//             <Button isLoding={isLoding} type='Submit' color="primary" variant="shadow" className='bg-slate-700 w-fit ml-60 text-slate-300 rounded-2xl hover:bg-slate-800'>
//               Sign in
//             </Button>
//             <p className='text-slate-800 text-center'>Don't have an account? <a href="" className='text-slate-400'> Create one now</a></p>
//             {errorMessage && <p className='text-sm bg-red-200 rounded-xl w-fit mx-auto p-1 text-red-800 text-center mt-0'>{errorMessage}</p>}
//             {succssMessage && <p className='text-sm bg-green-200 rounded-xl w-fit mx-auto p-1 text-green-800 text-center mt-0'>{succssMessage}</p>}
//           </div>
//         </form>
//       </div>
//     </motion.div>
//   )
// }



import React, { useContext } from 'react'
import {Input,Button,Select,SelectItem} from "@heroui/react";
import { zodResolver } from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form'
import { loginApi } from '../Services/authServices.js';
import { Link, useNavigate } from 'react-router-dom'; 
import { useState } from 'react';
import { LoginSchema } from '../schema/LoginSchema.js';
// في الملف اللي عايز تستخدم فيه الأيقونة
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import { authContext } from '../context/authContext.jsx';
// ...
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
  className="bg-slate-900"
>
  </motion.div>

export default function LoginPage() {
  
const[isLoding,setIsLoding]=useState(false)
const[errorMessage,setErrorMessage]=useState("")
const[succssMessage,setSuccssMessage]=useState("")
const navigate=useNavigate()
const {setIsLoggedIn}=useContext(authContext)
const getEmailFromLocalStorage = () => {
    return localStorage.getItem('userEmail') || ''; // لو مفيش إيميل، رجّع نص فاضي
  };
  
  
    const{handleSubmit,register, formState:{errors},reset}=useForm({
      
   defaultValues:{
      

      email:getEmailFromLocalStorage(),
      password:""
    },
  
    resolver:zodResolver(LoginSchema),
  
    });
    
     async function handelLogin(formdata){
      setIsLoding(true);
      const data=await loginApi(formdata)
      setIsLoding(false)
      if(data.message=="success"){
        localStorage.setItem("token",data.token)
        setIsLoggedIn(true);
      // setIsLoding(true);
      reset()
        navigate('/')
      }else{
        setErrorMessage(data)
    


      }
      console.log(data.errorMessage);
    
    
    
    
      }
  
  return (
   

  
   
 <div className="py-20 bg-gradient-to-tr from-slate-900 via-[var(--color-mygray)] to-[var(--color-myblue)] animate-gradient">
  
<div className="container max-w-xl px-4 py-20 my-10 mx-auto rounded-xl shadow-2xl  bg-white/30 backdrop-blur-none">
    <form onSubmit={handleSubmit(handelLogin)} >
      <div className=' flex justify-center'>
        <FontAwesomeIcon icon={faUser} className="text-2xl rounded-full bg-slate-700 p-4 text-white bg-blend-soft-light" />
        </div>


    
      < h1 className='text-center text-shadow-lg text-slate-600 m-5 text-4xl'>Wealcom Back</h1>

    
        <div className=" flex flex-col gap-6" >
      
      <Input isInvalid={Boolean(errors.email?.message)} errorMessage={errors.email?.message} variant='bordered'  label="Email" type="email" {...register('email')} />
      <Input isInvalid={Boolean(errors.password?.message)} errorMessage={errors.password?.message} variant='bordered' label="Password" type="password" {...register('password')}/>
 
    
    <Button 
  isLoading={isLoding} 
  type='submit' color="primary"  variant="shadow" className='relative bg-slate-700 w-fit ml-60 text-slate-300 rounded-2xl hover:bg-slate-800'
>
    Sign in
</Button>
      {/* <p className='text-slate-800 text-center'>Don't have an account? <Link to="register" className='text-slate-400'> Create one now</Link></p> */}
                 <p className='text-slate-800 text-center'>Don't have an account? <Link to={"/register"} className='text-primary-400'> Create one now</Link></p>
      
            {errorMessage && <p className='text-sm bg-red-200 rounded-xl w-fit mx-auto p-1 text-red-800 text-center mt-0'>{errorMessage}</p>}
            {succssMessage && <p className='text-sm bg-green-200 rounded-xl w-fit mx-auto p-1 text-green-800 text-center mt-0'>{succssMessage}</p>}
          

  
        </div>


      </form>


      </div>

     
    </div>
  
  )
}
