import React,{useState} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import {toast} from 'react-toastify';
import {Check} from "@gravity-ui/icons";
import {Link,Description, Input, Label,FieldError,Button,Form,TextField,Card} from "@heroui/react";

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

        <div className="flex flex-col justify-center items-center h-screen w-full gap-4">
            <Card className="w-[500px] p-20 border-0 outline-none ">
                <Card.Header className='w-full flex flex-col justify-center items-center'>
                    <Card.Title>Login</Card.Title>
                    <Card.Description>Enter your credentials to login</Card.Description>
                </Card.Header>
                <Form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    <TextField
                        isRequired
                        name="email"
                        type="email"
                        validate={(value) => {
                        if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                            return "Please enter a valid email address";
                        }
                        return null;
                        }}
                    >
                        <Label>Email</Label>
                        <Input className="w-full" placeholder="john@example.com" value={loginData.username} onChange={(e)=>setLoginData({...loginData,username:e.target.value})}/>
                        <FieldError />
                    </TextField>
                    <TextField
                        isRequired
                        name="password"
                        type="password"
                    >
                        <Label>Password</Label>
                        <Input className="w-full" placeholder="Enter your password" value={loginData.password} onChange={(e)=>setLoginData({...loginData,password:e.target.value})}/>
                        <FieldError />
                    </TextField>
                    <div className="flex justify-center">
                        <Link href="/register">Don't have an account? Register</Link>
                    </div>
                    <div className="flex justify-center gap-2">
                        <Button type="submit">
                        <Check />
                        Submit
                        </Button>
                    </div>
                    </Form>
            </Card>
        </div>
    
    </>
    
  )
}

export default login