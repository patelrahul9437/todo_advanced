import React from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { checkAuth } from '../features/AuthSlice'
import { toast } from 'react-toastify'

function Auth({children}) {


    const navigate = useNavigate();
    const dispatch = useDispatch();

    useEffect(() => {
        const token = localStorage.getItem("token")

        if (!token) {
            navigate("/login")
            return
        }

        dispatch(checkAuth(token))
            .unwrap()
            .catch(() => {
            toast.error("Session expired. Please login again.")
            localStorage.removeItem("token")

            setTimeout(() => {
                navigate("/login")
            }, 1000)
            })

    }, [dispatch, navigate])

        return children
        }

export default Auth