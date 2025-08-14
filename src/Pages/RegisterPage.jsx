
// Registerpage.jsx

// import React, { useState } from 'react';
// import { Input, Button, Select, SelectItem } from "@heroui/react";
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { registerApi } from '../Services/authServices.js';
// import { useNavigate } from 'react-router-dom';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faUser } from '@fortawesome/free-solid-svg-icons';
// import { schema } from '../schema/RegisterSchema.js'; // تأكد إن اسم الـ export هو 'schema'

// export default function Registerpage() {
//   const [isLoding, setIsLoding] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");
//   const [sucssMessage, setSucssMessage] = useState("");
//   const navigate = useNavigate();

//   const { handleSubmit, register, formState: { errors } } = useForm({
//     defaultValues: {
//       name: "",
//       email: "",
//       password: "",
//       rePassword: "",
//       dateOfBirth: "",
//       gender: ""
//     },
//     resolver: zodResolver(schema),
//   });

//   async function handelRegister(formdata) {
//     setIsLoding(true);
//     try {
//       const data = await registerApi(formdata);
//       setIsLoding(false);
//       if (data.error) {
//         setErrorMessage(data.error);
//         setSucssMessage("");
//       } else {
//         setErrorMessage("");
//         setSucssMessage(data.message);
//         navigate('/login');
//       }
//       console.log(data);
//     } catch (error) {
//       setIsLoding(false);
//       console.error("Registration failed:", error);
//       setErrorMessage("An error occurred during registration. Please try again.");
//       setSucssMessage("");
//     }
//   }

//   return (
//     // الـ div الرئيسي اللي بيحتوي على الخلفية والدوائر المتحركة
//     <div className='relative w-screen min-h-screen overflow-hidden bg-gradient-to-tr from-slate-900 via-myorange to-slate-800'>
      
//       {/* الدوائر المتحركة (ممكن تضيف أكتر منها بأحجام وأماكن مختلفة) */}
//       <div className="absolute top-[10%] left-[20%] w-16 h-16 rounded-full bg-slate-300 opacity-20 animate-float-slow"></div>
//       <div className="absolute top-[50%] left-[70%] w-24 h-24 rounded-full bg-slate-400 opacity-15 animate-float-medium"></div>
//       <div className="absolute top-[80%] left-[40%] w-12 h-12 rounded-full bg-slate-500 opacity-25 animate-float-fast"></div>

//       {/* محتوى الصفحة بتاعك */}
//       <div className="relative z-10 py-20 flex justify-center items-center">
//         <div className="container max-w-xl px-4 py-20 my-10 mx-auto rounded-xl shadow-2xl">
//           <form onSubmit={handleSubmit(handelRegister)} >
//             <div className='flex justify-center'>
//               <FontAwesomeIcon icon={faUser} className="text-2xl rounded-full bg-slate-700 p-4 text-white" />
//             </div>

//             <h1 className='text-center text-3xl text-shadow-lg text-slate-800 p-5'>Welcome</h1>

//             <div className=" flex flex-col gap-6 text-white" >
//               <Input
//                 isInvalid={Boolean(errors.name?.message)}
//                 errorMessage={errors.name?.message}
//                 variant='bordered'
//                 label="Name"
//                 type="text" // تم تصحيح الـ type هنا
//                 {...register('name')}
//                 className='text-white' // تم إضافة كلاس لتغيير لون النص
//               />

//               <Input
//                 isInvalid={Boolean(errors.email?.message)}
//                 errorMessage={errors.email?.message}
//                 variant='bordered'
//                 label="Email"
//                 type="email"
//                 {...register('email')}
//                 className='text-white'
//               />

//               <Input
//                 isInvalid={Boolean(errors.password?.message)}
//                 errorMessage={errors.password?.message}
//                 variant='bordered'
//                 label="Password"
//                 type="password"
//                 {...register('password')}
//                 className='text-white'
//               />

//               <Input
//                 isInvalid={Boolean(errors.rePassword?.message)}
//                 errorMessage={errors.rePassword?.message}
//                 variant='bordered'
//                 label="Confirm password"
//                 type="password"
//                 {...register('rePassword')}
//                 className='text-white'
//               />
              
//               <div className="flex gap-6 ">
//                 <Input
//                   isInvalid={Boolean(errors.dateOfBirth?.message)}
//                   errorMessage={errors.dateOfBirth?.message}
//                   variant='bordered'
//                   label="Date"
//                   type="date"
//                   {...register('dateOfBirth')}
//                   className='text-white'
//                 />

//                 <Select
//                   isInvalid={Boolean(errors.gender?.message)}
//                   errorMessage={errors.gender?.message}
//                   variant='bordered'
//                   label="gender"
//                   placeholder="Select Gender"
//                   {...register('gender')}
//                   className='text-white'
//                 >
//                   <SelectItem key={"male"}>Male</SelectItem>
//                   <SelectItem key={"female"}>Female</SelectItem>
//                 </Select>
//               </div>

//               <Button
//                 isLoding={isLoding}
//                 type='Submit'
//                 color="primary"
//                 variant="shadow"
//                 className='bg-slate-700 w-fit ml-60 text-slate-300 rounded-2xl hover:bg-slate-800'
//               >
//                 Register
//               </Button>
//               <p className='text-slate-800 text-center'>
//                 Already have an account?
//                 <a href="login" className='text-slate-400'> Sign in here</a>
//               </p>

//               {errorMessage && <p className='text-sm bg-red-200 rounded-xl w-fit mx-auto p-1 text-red-800 text-center mt-0'>{errorMessage}</p>}
//               {sucssMessage && <p className='text-sm bg-green-200 rounded-xl w-fit mx-auto p-1 text-green-800 text-center mt-0'>{sucssMessage}</p>}
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }









import React, { useState } from 'react'
import {Input,Button,Select,SelectItem} from "@heroui/react";
import {useForm} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod';
import {RegisterSchema} from '../schema/RegisterSchema.js'
import { useNavigate } from 'react-router-dom';
import { registerApi } from '../Services/authServices.js';
// import { formdata } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';






export default function Registerpage() {
  
const[isLoading,setIsLoading]=useState(false)
const[errorMessage,setErrorMessage]=useState("")
const[sucssMessage,setSucssMessage]=useState("")
const navigate=useNavigate()

  const{handleSubmit,register, formState:{errors} ,reset}=useForm({
    
    
 defaultValues:{
    
    name: "",
    email:"",
    password:"",
    rePassword:"",
    dateOfBirth:"",
    gender:""
  },

  resolver:zodResolver(RegisterSchema),

  });
// mood:onTutch;

 async function handelRegister(formdata){
  setIsLoading(true)
  const data=await registerApi(formdata)
  setIsLoading(false)
  if(data.error){
    setErrorMessage(data)
    setSucssMessage("")
  }else{
    setErrorMessage("")

    setSucssMessage(data.message)
    reset()
    setTimeout(()=>{
    navigate('/login')

    },2000)

    

    
  }
  // console.log(data);




  }

  return (
   
 
    
 <div className="py-20 bg-gradient-to-tr from-slate-900 via-[var(--color-mygray)] to-[var(--color-myblue)] animate-gradient">
<div className="container max-w-xl px-4 py-20 my-10 mx-auto rounded-xl shadow-2xl ">
    <form onSubmit={handleSubmit(handelRegister)} >
        <div className=' flex justify-center'>
              <FontAwesomeIcon icon={faUser} className="text-2xl rounded-full bg-slate-700 p-4 text-white bg-blend-soft-light" />
              </div>
      
     < h1 className='text-center text-3xl text-shadow-lg text-slate-800 p-5'>Wealcom </h1>

        <div className=" flex flex-col gap-6 text-white" >
      <Input isInvalid={Boolean(errors.name?.message)} errorMessage={errors.name?.message}  variant='bordered' label="Name"  type="name  " {...register('name')}/>
      
      <Input isInvalid={Boolean(errors.email?.message)} errorMessage={errors.email?.message} variant='bordered'  label="Email" type="email" {...register('email')} />
      <Input isInvalid={Boolean(errors.password?.message)} errorMessage={errors.password?.message} variant='bordered' label="Password" type="password" {...register('password')}/>
      <Input isInvalid={Boolean(errors.rePassword?.message)} errorMessage={errors.rePassword?.message} variant='bordered' label="Confirm password"  type="password"{...register ('rePassword')}/>
<div className="flex gap-6 ">
    <Input  isInvalid={Boolean(errors.dateOfBirth?.message)} errorMessage={errors.dateOfBirth?.message} className='' variant='bordered' label="Date" type="date"{...register ('dateOfBirth')}/>

<Select isInvalid={Boolean(errors.gender?.message)} errorMessage={errors.gender?.message} variant='bordered' className="" label="gender" placeholder="Select Gender"{...register ('gender')}>
          <SelectItem key={"male"}>Male</SelectItem>
           <SelectItem key={"female"}>Female</SelectItem>

      </Select>
        

</div>
     <Button isLoading={isLoading} type="submit" color="" className=" w-fit mx-auto bg-slate-800 hover:bg-slate-600 text-slate-400" variant="bordered">
                            Register
                        </Button>
   <p className='text-slate-800 text-center'>Already have an account? <a href="login" className='text-primary-400'> Sign in here</a></p>

       {errorMessage && <p className='text-sm bg-red-200 rounded-xl w-fit mx-auto p-1 text-red-800 text-center mt-0'>{errorMessage}</p>}
      {sucssMessage&& <p className='text-sm bg-green-200 rounded-xl w-fit mx-auto p-1 text-green-800 text-center mt-0'>{sucssMessage}</p>}
                 

  
        </div>


      </form>


      </div>

     
    </div>
  )
}
