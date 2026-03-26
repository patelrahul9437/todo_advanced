import React,{useState} from 'react'
import axios from 'axios';
import { FaUserGroup } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {Check} from "@gravity-ui/icons";
import {Link,Description, Input, Label,FieldError,Button,Form,TextField,Card} from "@heroui/react";


function Register() {

    const navigate = useNavigate();

    const [loginData,setLoginData] = useState({
        username:"",
        password:""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            await axios.post("http://localhost:3000/api/auth/register",loginData);
            toast.success("User Registered Successfully");
            navigate("/login");
        }catch(e){
            toast.error(e.response.data.message);
        }
    }

  return (
    
    <>

        <div className="flex flex-col justify-center items-center h-screen w-full gap-4">
            <Card className="w-[500px] p-20 border-0 outline-0 ">
                            <Card.Header className='w-full flex flex-col justify-center items-center'>
                                <Card.Title>Register</Card.Title>
                                <Card.Description>Enter your credentials to register</Card.Description>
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
                                    <Input className="w-full" placeholder="john@example.com" onChange={(e)=>setLoginData({...loginData,username:e.target.value})}/>
                                    <FieldError />
                                </TextField>
                                <TextField
                                    isRequired
                                    validate={(value) => {
                                    if (value.length < 8) {
                                        return "Password must be at least 8 characters";
                                    }
                                    if (!/[A-Z]/.test(value)) {
                                        return "Password must contain at least one uppercase letter";
                                    }
                                    if (!/[0-9]/.test(value)) {
                                        return "Password must contain at least one number";
                                    }
                                    return null;
                                    }}
                                    name="password"
                                    type="password"
                                >
                                    <Label>Password</Label>
                                    <Input className="w-full" placeholder="Enter your password" onChange={(e)=>setLoginData({...loginData,password:e.target.value})}/>
                                    <FieldError />
                                </TextField>
                                <div className="flex justify-center">
                                    <Link href="/login">Already have an account? Login</Link>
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

export default Register