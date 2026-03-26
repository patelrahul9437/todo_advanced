import React,{useState} from 'react'
import axios from 'axios';

function Register() {

    const [loginData,setLoginData] = useState({
        username:"",
        password:""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            const response = await axios.post("http://localhost:3000/api/auth/register",loginData);
            console.log(response.data);
        }catch(e){
            console.log("Error :",e.response.data);
        }
    }

  return (
    
    <>

        <div className="flex flex-col justify-center items-center h-screen w-full gap-4">
            <h1 className="text-2xl font-bold">Register Page</h1>
            <div className="flex flex-col gap-4 w-[300px]">
                <input type="text" placeholder="Username" className="border border-gray-300 rounded-md p-2" onChange={(e)=>setLoginData({...loginData,username:e.target.value})}/>
                <input type="password" placeholder="Password" className="border border-gray-300 rounded-md p-2" onChange={(e)=>setLoginData({...loginData,password:e.target.value})}/>
                <button className="bg-blue-500 text-white rounded-md p-2" onClick={handleSubmit}>Register</button>
            </div>
        </div>
    
    </>
    
  )
}

export default Register