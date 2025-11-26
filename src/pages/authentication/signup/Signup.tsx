import SignUpStepper, { Step } from "@/components/bits/Steppers/SignUpStepper";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useGlobals } from "@/context/GlobalContext";
import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { handleCheckEmail } from "../functions/handleCheckEmail";
import toast from "react-hot-toast";
import { handleSignup } from "./components/handleSignup";
import { PasswordInput } from "../../../components/base/PasswordInput";
import { handleDetails } from "./components/handleDetails";
import { TextPressure } from "@/utils/imports";

export default function Signup() {
  const { domain } = useGlobals()
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    conPassword: '',
    username: '',
    idCard: ''
  });

  // Handler for input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // handle Check Details
  const mutationDetails = useMutation({
    mutationFn: () => handleDetails({ domain, formData }),
    onError: (err: Error) => toast.error(err.message)
  });

  // handle Check Email
  const mutationEmail = useMutation({
    mutationFn: () => handleCheckEmail({ domain, email: formData.email, purpose: 'signup' }),
    onError: (err: Error) => toast.error(err.message)
  });

  // handle Sign Up
  const mutationSignup = useMutation({
    mutationFn: () => handleSignup({ domain, formData }),
    onError: (err: Error) => toast.error(err.message),
    onSuccess: () => {
      navigate('/verify-account')
      localStorage.setItem('email', formData.email.trim())
    }
  });

  return (
    <div className="container mx-auto lg:w-[600px] w-full mt-10 sm:mb-18">
      <div className="relative sm:h-[250px] h-[150px] select-none">
        <TextPressure
          text="signup!"
          flex={true}
          alpha={false}
          stroke={false}
          width={true}
          weight={true}
          italic={true}
          // textColor="#000"
          // strokeColor="#ff0000"
          minFontSize={36}
        />
      </div>

      <SignUpStepper
        initialStep={1}
        // onNext={(step) => {
        //   if (step === 2) {
        //     mutationEmail.mutate();
        //   } if (step === 3) {
        //     mutationSignup.mutate();
        //   }
        // }}
        beforeNext={async (step) => {
          try {
            if (step === 2) {
              const res = await mutationDetails.mutateAsync();
              return !!res;
            }
            if (step === 3) {
              await mutationEmail.mutateAsync(); // const res =
              // return !!res;
            }
            if (step === 4) {
              const res = await mutationSignup.mutateAsync();
              return !!res;
            }
            return true;
          } catch {
            // 🚫 Stop stepper movement if any mutation fails
            return false;
          }
        }}

        mutation={mutationEmail as UseMutationResult}
        backButtonText="Previous"
        nextButtonText="Next"
      >
        <Step>
          <h2 className="text-xl font-bold dark:text-white">Welcome to your website!</h2>
          <p>Check out the next step!</p>
          <Link to='/login' className="block capitalize underline dark:text-main-color text-secondary-color !mt-4">or go to login!</Link>
        </Step>

        {/* Details */}
        <Step>
          <Label htmlFor="username" className="text-xl capitalize mb-1 dark:text-white">Enter username:</Label>
          <ul className="text-sm mb-2">
            <li>- it must be 3–20 characters</li>
            <li>- Only numbers and letters</li>
          </ul>
          <Input
            id="username"
            type="text"
            placeholder="Ex. Abdullah"
            className="mb-6"
            name="username"
            onChange={handleChange}
            value={formData.username}
          />

          <Label htmlFor="idCard" className="text-xl capitalize mb-1 dark:text-white">Enter your ID card:</Label>
          <ul className="text-sm mb-2">
            <li>- it must be 9-12 numbers</li>
          </ul>
          <Input
            id="idCard"
            type="text"
            placeholder="Ex. 123456789"
            className="mb-1"
            name="idCard"
            onChange={handleChange}
            value={formData.idCard}
          />
        </Step>

        {/* Email */}
        <Step>
          <Label htmlFor="email" className="text-xl dark:text-white capitalize mb-2">Enter your email:</Label>
          <Input
            id="email"
            type="email"
            placeholder="Email"
            className="mb-1"
            name="email"
            onChange={handleChange}
            value={formData.email}
          />
        </Step>

        {/* Passwords */}
        <Step>
          <Label className="text-xl dark:text-white capitalize mb-2">Enter the password:</Label>
          <ul className="text-sm mb-3">
            <li>- Password must be 8–32 characters</li>
            <li>- Include at least one uppercase letter</li>
            <li>- One lowercase letter</li>
            <li>- One number</li>
            <li>- One special character</li>
          </ul>
          <PasswordInput
            id="password"
            placeholder="****"
            className="mb-2"
            name="password"
            onChange={handleChange}
            value={formData.password}
          />
          <PasswordInput
            id="conPassword"
            placeholder="****"
            className="mb-1"
            name="conPassword"
            onChange={handleChange}
            value={formData.conPassword}
          />
        </Step>

        {/* nothing */}
        <Step>
          lll
        </Step>
      </SignUpStepper>
    </div>
  )
}
