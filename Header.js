import React, { useContext, useState } from 'react'
import Logo from './logo'
import { IoMdSearch } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import { BsCart3 } from "react-icons/bs"; 
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import SummaryApi from '../common';
import { toast } from 'react-toastify'
import { setUserDetails } from '../store/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import Context from '../context';
import ROLE from '../common/role';



const Header = () => {
  const user = useSelector(state => state?.user?.user)
  const dispatch =  useDispatch()
  const[menuDisplay,setMenuDisplay] = useState(false)
  const context = useContext(Context)
  const navigate = useNavigate()
  const searchInput = useLocation()
  const URLSearch = new URLSearchParams(searchInput?.search)
  const searchQuery = URLSearch.getAll("q")
  const [search,setSearch] = useState(searchQuery)

  
  
  const handleLogout = async() => {
 const fetchData = await fetch(SummaryApi.logout_user.url,{
  method : SummaryApi.logout_user.method,
  Credential : 'include'
 })


  const data = await fetchData.json()

  if(data.success){ 
    toast.success(data.message)
    dispatch(setUserDetails(null))
    Navigate("/")
  }

  if(data.error){
    toast.error(data.message)
  }


}

const handleSearch = (e)=>{
  const { value } = e.target
  setSearch(value)


  if(value){
    navigate(`/search?q=${value}`)
  }else{
    navigate("/search")
  }
}
return (
    <header className='h-16 shadow-md bg-white fixed w-full z-40'>
      <div className=' h-full container mx-auto flex Items-centre p-4 justify-between'>
        <div className=''>
           <Link to={"/"}>
                 <Logo w={80} h={40}/>
           </Link>
           </div>
      
        <div className=' hidden lg:flex items-center w-full justify-between max-w-sm border rounded-full focus-within:shadow-md pl-5'>
           <input type='text' placeholder='Search Product here...' className='w-full h-full outline-none'/>
           <div className='text-lg min-w-[80px] h-8 bg-yellow-500 flex items-center justify-center rounded-r-full'>
              <IoMdSearch/> 
           </div>
       </div>
    
     <div className='flex items-center gap-8 '>
     <div className='relative group flex justify-center'></div>
     <div className=' text-2xl  relative flex justify-center'>
       {
          user?._id && (
            <div className='text-3xl cursor-pointer relative flex justify-center' onClick={()=>setMenuDisplay(preve => !preve)}>
                {
                  user?.profilePic ? (
                   <img src={user.profilePic} className='w-10 h-10 rounded-full' alt={user?.name} />
                     ) : (
                    <FaUserCircle/>
                   )
                 }
               </div>
          )
        }  
          
          {
            menuDisplay && (
              <div className='absolute bg-white bottom-5 top-11 h-fit p-3 shadow-lg rounded text-xl'>
              <nav>
               {
                 user?.role ===ROLE.ADMIN && (
                <Link to={"/admin-panel/all-products"} className='whitespace-norwap hover:bg-slate-100'>Admin Panel</Link>
                 )
               }
                 </nav>
             </div>
            )
          }
       
            </div>

                  
          {
                     user?._id && (
                      <Link to={"/cart"} className='text-2xl relative'>
                          <span><BsCart3/></span>
      
                          <div className='bg-red-600 text-white w-5 h-5 rounded-full p-1 flex items-center justify-center absolute -top-2 -right-3'>
                              <p className='text-sm'>{context?.cartProductCount}</p>
                          </div>
                      </Link>
                      )
                  }
                    
        
                <div>
                  {
                    user?._id  ? (
                      <button onClick={handleLogout} className='px-3 py-1 rounded-full text-black bg-yellow-500 hover:bg-yellow-500'>Logout</button>
                    )
                    : (
                    <Link to={"/login"} className='px-3 py-1 rounded-full text-black bg-yellow-500 hover:bg-yellow-500'>Login</Link>
                    )
                  }
                    
                </div>
          </div>
       
     </div>
    </header>
 
  )
}

 export default Header
