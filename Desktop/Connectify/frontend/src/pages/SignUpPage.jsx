import { useState } from 'react';
import { ShipWheelIcon } from "lucide-react";
import { Link } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { axiosInstance } from '../lib/axios';
import { signup } from '../lib/api';
import useSignUp from '../hooks/useSignUp';
// import useSignUp from "../hooks/useSignUp";
const SignUpPage = () => {
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const queryClient = useQueryClient();
//without using custom hook
  // we are using react query this is our mutation Part
  // const { mutate:signupMutation, isPending, error } = useMutation({
  //   mutationFn: signup, 
    // wth of QueryKey we can refer to App.jsx
  //   onSuccess: () => queryClient.invalidateQueries({ queryKey: ["authUser"]}),
  // });

  //Custom hook Use sign up
  const {isPending,error,signupMutation} = useSignUp()


  // This is how we did it using our custom hook - optimized version
  // const { isPending, signupMutation } = useSignUp();

  const handleSignup = (e) => {
    e.preventDefault();
    // When wee submit the form we call this method
    //We are calling signup method with sign up data
    signupMutation(signupData);
  };
  // You can change it to anything  data-theme="forest"
  return <div className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8" data-theme="forest">
    <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden">

      {/* Signup Form - Left Side */}

      <div className="w-full lg:w-1/2 p-4 sm:p-8 flex flex-col">
        {/* Logo */}
        <div className='mb-4 flex items-center justify-start gap-2'>
          <ShipWheelIcon className="size-9 text-primary" />
          <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
            Connectify
          </span>
        </div>

        {/* If Error Occured */}
        {error && (
          <div className='alert alert-error mb-4'>
            {/* The error msg is coming from axios */}
            <span>{error.response.data.message}</span>
          </div>
        )}

        <div className='w-full'>
          <form onSubmit={handleSignup}>
            <div className="space-y-4">

              <div>
                <h2 className='text-xl font-semibold'>Create an Account</h2>
                <p className='text-sm opacity-70'>
                  Join Connectify and start your language learning journey!
                </p>
              </div>

              <div className='space-y-3'>

                {/* Full Name */}
                <div className='form-control w-full'>
                  <label className="label">
                    <span className="label-text"> Full Name</span>
                  </label>

                  <input type='text' placeholder='Enter Your Name' className='input input-bordered w-full' value={signupData.fullName} onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })} required />
                </div>

                {/* for email */}
                <div className='form-control w-full'>
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  {/* Take only the Email */}
                  <input type='email' placeholder='Enter Your Email' className='input input-bordered w-full' value={signupData.email} onChange={(e) => setSignupData({ ...signupData, email: e.target.value })} required />
                </div>

                {/* Password */}
                <div className='form-control w-full'>
                  <label className="label">
                    <span className="label-text">Password</span>
                  </label>
                  {/* Take only the Password */}
                  <input type='password' placeholder='Enter Your Password' className='input input-bordered w-full' value={signupData.password} onChange={(e) => setSignupData({ ...signupData, password: e.target.value })} required />
                  <p className='text-xs opacity-70 mt-1'>
                    Password must be at least 8 characters long and contain a mix of letters, numbers, and special characters.
                  </p>
                </div>

                <div className='form-control'>
                  <label className="label cursor-pointer justify-start gap-2">
                    <input type="checkbox" className="checkbox checkbox-sm" required />
                    <span className="text-xs leading-tight">
                       I agree to the{" "}
                        <span className="text-primary hover:underline">terms of service</span> and{" "}
                        <span className="text-primary hover:underline">privacy policy</span>
                    </span>
                  </label>
                </div>

              </div>

              <button className='btn btn-primary w-full' type="submit">
                {isPending ? (
                  <>
                    <span className='loading loading-spinner loading-xs'></span>
                    Loading...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>

              <div className="text-center mt-4">
                  <p className="text-sm">
                    Already have an account?{" "}
                    <Link to="/login" className="text-primary hover:underline">
                      Sign in
                    </Link>
                  </p>
                </div>

            </div>
          </form>

        </div>

      </div>

      {/* Signup Form - Right Side */}

      <div className="hidden lg:flex w-full lg:w-1/2 bg-primary/10 items-center justify-center">
          <div className="max-w-md p-8">
            {/* Illustration */}
            <div className="relative aspect-square max-w-sm mx-auto">
              <img src="/i.png" alt="Language connection illustration" className="w-full h-full" />
            </div>

            <div className="text-center space-y-3 mt-6">
              <h2 className="text-xl font-semibold">Speak. Learn. Bond.</h2>
              <p className="opacity-70">
                Find global language partners and turn practice into friendship.
              </p>
            </div>
          </div>
        </div>

    </div>

  </div>;
};

export default SignUpPage;