import React, { useState } from 'react'
import loginicons from '../assest/signin.gif'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import imageTobase64 from '../helpers/imageTobase64';
import SummaryApi from '../common';
import { toast } from 'react-toastify';

const SignUp = () => {
  const [showPassword,setShowPassword] = useState(false)
  const [showConfirmPassword,setShowConfirmPassword] = useState(false)
  const [data,setData] = useState({
      email : "",
      password : "",
      name : "",
      confirmPassword : "",
      profilePic : "",
  })
 const navigate = useNavigate()

const handleOnChange = (e) =>{
  const { name , value } = e.target

  setData((preve)=>{
      return{
          ...preve,
          [name] : value
      }
  })
}
const handleUploadPic = async(e) =>{
  const file = e.target.files[0]
  
  const imagePic = await imageTobase64(file)
  
  setData((preve)=>{
    return{
      ...preve,
      profilePic : imagePic
    }
  })

}
         
const handleSubmit = async(e) =>{
  e.preventDefault()

  if(data.password === data.confirmPassword){

    const dataResponse = await fetch(SummaryApi.signUp.url,{
        method : SummaryApi.signUp.method,
        headers : {
            "content-type" : "application/json"
        },
        body : JSON.stringify(data)
      })

      const dataApi = await dataResponse.json()

      if(dataApi.success){
        toast.success(dataApi.message)
        navigate("/login")
      }

      if(dataApi.error){
        toast.error(dataApi.message)
      }

    }else{
      toast.error(("Please check password and confirm password"))
    }

}
       
       return (
    <section id='Sign up'>
       <div className='mx auto container p-4'>

        <div className='bg-white  -h-40 p-4 w-full max-w-sm mx-auto  mx-autorounded '>
                   
                   <div className='w-20 -h-20 mx-auto relative  overflow-hidden rounded-full'>
                  <div>
                  <img src={data.profilePic || loginicons} alt='login icons'/></div>
                   <form>
                    <label>
                    <div className='text-xs bg-slate-200 bg-opacity-80 cursor-pointer pb-3 text-center absolute bottom-0 w-full '>
                    K A R T I F Y
                  </div>
                  <input type='file' className='hidden' onChange={handleUploadPic}/>
                    </label>
                      </form>
                      </div>

               <form className='pt-5 flex-col gap-3' onSubmit={handleSubmit}>
               <div className='grid'>
                        <label>Name : </label>
                        <div className='bg-slate-300 p-2 mt-2 '>
                        <input 
                             type='text' 
                             placeholder='Enter your name'
                             name='name'
                             value={data.name}
                             onChange={handleOnChange}
                             required
                              className='w-full h-full outline-none bg-transparent'/>
                             </div>
                        </div>
                  <div className='grid'>
                        <label>Email : </label>
                        <div className='grid bg-slate-300 p-2 mt-2 '>
                        <input 
                                    type='email' 
                                    placeholder='enter email' 
                                    name='email'
                                    value={data.email}
                                    onChange={handleOnChange}
                                    required
                                    className=' grid w-full h-full outline-none bg-transparent'/>
                             </div>
                        </div>
      
                            <div>
                            <label>Password : </label>
                                <div className='bg-slate-300 p-2 flex mt-2 '>
                              <input 
                                 type={showPassword ? "text" : "password"} 
                                 placeholder='enter password'
                                 value={data.password}
                                 name='password' 
                                 onChange={handleOnChange}
                                 required
                                className='w-full h-full outline-none bg-transparent flex-row '/>
                              <div className='cursor-pointer text-xl'  onClick={()=>setShowPassword((preve)=>!preve)}>
                                <span>
                                {
                                            showPassword ? (
                                                <FaEyeSlash/>
                                            )
                                            :
                                            (
                                                <FaEye/>
                                            )
                                        }
                                
                                    </span>
                              </div>
                           </div> 
                           

                       </div>

                       <div>
                            <label>Confirm Password : </label>
                                <div className='bg-slate-300 p-2 flex mt-2 '>
                                <input 
                                    type={showConfirmPassword ? "text" : "password"} 
                                    placeholder='enter confirm password'
                                    value={data.confirmPassword}
                                    name='confirmPassword' 
                                    onChange={handleOnChange}
                                    required
                                className='w-full h-full outlin-none bg-transparent flex-row '/>
                              <div className='cursor-pointer text-xl' onClick={()=>setShowConfirmPassword((preve)=>!preve)}>
                                <span>
                                  {
                                    showConfirmPassword ? (
                                      <FaEyeSlash/>
                                    )
                                    :
                                    (
                                      <FaEye/>
                                    )
                                 }
                                
                                    </span>
                              </div>
                           </div> 
                         </div>
   
                                 <button className='bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2 w-full max-w-[150px] rounded-full hover:scale-105 transaction-all mx-auto block mt-5'>Sign Up</button>
                                      <div className='bg-white p-2'>
                                            </div>
                                        </form>

                                        <p className='my-4'>Already have an account ? <Link to={"/login"} className= ' text-tellow-500 hover:text-yellow-600 hover:underline'>Login</Link></p>
    
                      </div>
      
         </div>
    </section>
  )
}

export default SignUp