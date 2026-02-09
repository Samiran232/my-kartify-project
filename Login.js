import React, { useContext, useState } from 'react'
import loginicons from '../assest/signin.gif' 
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import SummaryApi from '../common';
import { toast } from 'react-toastify';
import Context from '../context';

const Login = () => {
   const [showPassword,setshowpassword] = useState (false)
   const [data,setData] = useState ({
       email : "",
        password : ""
   })
    const navigate = useNavigate()
 const { fetchUserDetails,fetchUserAddToCart } = useContext(Context)
 
    const handleOnChange = (e) => {
     const { name , value } = e.target
  
       setData((preve)=>{
        return{
           ...preve,
            [name] : value
        }
       })
    }

    const handleSubmit = async(e) =>{
        e.preventDefault()
    
        const dataResponse = await fetch(SummaryApi.signIn.url,{
            method : SummaryApi.signIn.method,
            credentials : 'include',
            headers : {
              "content-type" : "application/json"
            },
            body : JSON.stringify(data)
           })

           const dataApi = await dataResponse.json()
               
           if(dataApi.success){
            toast.success(dataApi.message)
            navigate('/')
            fetchUserDetails()
            fetchUserAddToCart()
           }
       
           if(dataApi.error){
             toast.error(dataApi.message)
           }

      }

      console.log("data login",data)
  
   return (
   <section id="login">
       <div className='mx auto container p-4'>

        <div className='bg-white w-19 -h-40 p-4 w-full max-w-sm mx-auto  mx-autorounded '>
                   <div className='w-20 -h-20 mx-auto '>
                   <img src={loginicons} alt='login icon'/>
           </div>

               <form className='pt-5 flex-col gap-3' onSubmit={handleSubmit}>
                  <div className='grid'>
                        <label>Email : </label>
                        <div className='bg-slate-300 p-2 mt-2 '>
                        <input 
                             type='email' 
                             placeholder='Enter Email here'
                             name='email'
                             value={data.email}
                             onChange={handleOnChange}
                              className='w-full h-full outlin-none bg-transparent'/>
                             </div>
                        </div>
      
                      <div>
                        <label>Password : </label>
                        <div className='bg-slate-300 p-2 flex mt-2 '>
                              <input 
                                type={showPassword ? "text" : "password"}
                                placeholder='Enter Password here '
                               value={data.password}
                                name='password'
                                onChange={handleOnChange}
                                className='w-full h-full outlin-none bg-transparent flex-row '/>
                              <div className='cursor-pointer text-xl' onClick={()=>setshowpassword((preve)=>!preve)}>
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
                           
                           <Link to={'/Forgot-Password'} className='block w-fit ml-auto hover:underline hover:text-yellow-600'>
                                Forgot Password?
                           </Link>
                       </div>
   
                                 <button className='bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2 w-full max-w-[150px] rounded-full hover:scale-105 transaction-all mx-auto block mt-5'> Login </button>
                                      <div className='bg-white p-2'>
                                            </div>
                                        </form>

                                        <p className='my-4'>Don't have an account ? <Link to={"/sign-up"} className= ' text-tellow-500 hover:text-yellow-600 hover:underline'>Sign Up</Link> </p>
    
                              </div>
      
      
       </div>
   </section>
  )
}

export default Login