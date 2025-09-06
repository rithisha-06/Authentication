import React, { useState } from 'react'
import { Link,  useNavigate } from 'react-router-dom'
import API from './api';

export default function Login() {
    const[error,setError] = useState('');
  const navigate=useNavigate();
    const [data,setData]=useState({  
        email:'',
        password:''
    })
   const handelChange=(e)=>{
    setData(pre=>({...pre,[e.target.name]:e.target.value}))
  }
  const handelSubmit =async(e)=>{
    e.preventDefault();
    setError('')
    try{
        const{data:res}=await API.post('api/auth',data);
        localStorage.setItem('token',res.token);
        navigate('/');
    }catch(err){
        const msg=err?.response?.data||err?.response?.message||'Login failed';
        setError(typeof msg ==='string'?msg:'Login failed')
    }
  }
  return (
    <div className="container py-5">
        <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-md-6">
                <div className="card shadow-sm">
                    <div className="card-body p-4">
                        <h3 className="mb-4 text-center">Create Account</h3>
                        {error&&<div className='alert alert-danger'>{error}</div>}
                        <form onSubmit={handelSubmit}>
                            <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                    type='text'
                                    name='email'
                                    className='form-control'
                                    placeholder='srii123@gmail.com'
                                    onChange={handelChange}
                                    required/>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                    type='password'
                                    name='password'
                                    className='form-control'
                                    placeholder='min 6  characters'
                                    onChange={handelChange}
                                    required/>
                                </div>
                                <button type='submit' className='btn btn-primary w-100'>Login</button>
                        </form>
                        <div className='text-center mt-3'>
                            <span>Not Registered?</span>
                             <Link to="/signup">Sign Up</Link>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

