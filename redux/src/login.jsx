import React,{useState} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify';

function login() {

    const navigate = useNavigate();

    const [loginData,setLoginData] = useState({
        username:"",
        password:""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        // console.log(loginData); 

        try{
            const response = await axios.post("http://localhost:3000/api/auth/login",loginData);
            const token = response.data.token;
            localStorage.setItem("token",token);
            console.log(response.data);
            navigate("/todo");
        }catch(e){
            toast.error(e.response.data.message);
            // console.log("Error :",e.response.data);
        }
    }

  return (
    
    <>

        <div className="flex justify-center items-center h-screen w-full">
            <div className="flex flex-col gap-4 w-[300px]">
                <input type="text" placeholder="Username" className="border border-gray-300 rounded-md p-2" onChange={(e)=>setLoginData({...loginData,username:e.target.value})}/>
                <input type="password" placeholder="Password" className="border border-gray-300 rounded-md p-2" onChange={(e)=>setLoginData({...loginData,password:e.target.value})}/>
                <button className="bg-blue-500 text-white rounded-md p-2" onClick={handleSubmit}>Login</button>
            </div>
        </div>
    
    </>
    
  )
}

export default login