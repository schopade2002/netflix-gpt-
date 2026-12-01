import React, { useState } from 'react'


const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);

    const toggleSignInFom = () =>{
            setIsSignInForm(!isSignInForm);        
    }

    return (
        <div>
    

            <div className='absolute'>
                <img
                    src="https://assets.nflxext.com/ffe/siteui/vlv3/26b49bdf-9cd6-4414-aef6-c4e30cab8f78/web/IN-en-20261123-TRIFECTA-perspective_4df8ce38-dc38-4370-8067-7bb176a2cea8_large.jpg"
                    alt="background image"
                />
            </div>

            <form className='w-3/12 absolute p-12 my-36 mx-auto right-0 left-0 bg-black text-white bg-opacity-80 rounded-lg'>
                <h1 className='text-3xl font-bold py-4'> {isSignInForm ? "Sign In" : "Sign Up"}</h1>
                 {!isSignInForm && (
                    <input
                        type='name'
                        placeholder='Enter your name'
                        className='p-4 my-4 w-full bg-gray-700'
                    />
                )}
                   <input
                    type='email'
                    placeholder='Enter your email'
                    className='p-4 my-4 w-full bg-gray-700'
                />
        
                <input
                    type='password'
                    placeholder='Password'
                    className='p-4 my-4 w-full bg-gray-700'
                />
             
                <button className='bg-red-700 p-4 my-2 w-full rounded-lg'>
                   {isSignInForm ? "Sign In" : "Sign Up"}
                </button>

                <p className='py-6 cursor-pointer' onClick={() =>  toggleSignInFom()}>
                 {isSignInForm ? "New to Netflix? Sign Up Now" : "Already have an account? Sign In"}   
                </p>
            </form>
        </div>
    )
}

export default Login;