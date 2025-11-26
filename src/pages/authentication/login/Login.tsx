import LogInStepper, { Step } from "@/components/bits/Steppers/LogInStepper";
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link, useNavigate } from "react-router-dom";
import { handleCheckEmail } from "../functions/handleCheckEmail";
import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useGlobals } from '@/context/GlobalContext'
import { TextPressure, toast, useState } from "@/utils/imports";
import { PasswordInput } from "../../../components/base/PasswordInput";
import { useUserStore } from '@/zustand/userStore';
import { handleLogin } from "./functions/handleLogin";
import { handle_resend_code } from "../functions/handle_resend_code";

export default function Login() {
  const { domain } = useGlobals()
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')

  // handle CHECK EMAIL
  const mutationEmail = useMutation({
    mutationFn: () => handleCheckEmail({ domain, email, purpose: 'login' }),
    onError: (err: Error) => toast.error(err.message)
  });

  // handle RESEND CODE
  const mutationResendCode = useMutation({
    mutationFn: () => handle_resend_code({ domain, endpoint: "send-password-code" }),
    onError: (err: Error) => toast.error(err.message),
    onSuccess: (res) => toast.success(res.message)
  });

  // handle LOGIN
  const mutationLogin = useMutation({
    mutationFn: () => handleLogin({ domain, email, password }),
    onError: (err: Error) => {
      toast.error(err.message)
    },
    onSuccess: (res) => {
      useUserStore.getState().logInSuccess(res.user);
      localStorage.setItem('token', res.token);
    }
  });

  return (
    <div className="container mx-auto lg:w-[600px] w-full sm:mb-10">
      <div className="relative sm:h-[250px] h-[150px] select-none">
        <TextPressure
          text="login!"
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

      <LogInStepper
        initialStep={1}
        // onNext={(step) => {
        //   if (step === 2) {
        //     mutationEmail.mutate();
        //   } if (step === 3) {
        //     mutationLogin.mutate();
        //   }
        // }}
        beforeNext={async (step) => {
          if (step === 2) {
            // شغّل الـ mutation وانتظر نتيجته
            await mutationEmail.mutateAsync(); // const res =
            // return !!res; // ✅ ارجع true إذا نجح، false إذا فشل
          }

          if (step === 3) {
            const res = await mutationLogin.mutateAsync();
            return !!res; // ✅ ارجع true إذا نجح، false إذا فشل
          }

          return true; // تابع الخطوات الباقية بدون شرط
        }}
        mutation={mutationEmail as UseMutationResult}
        backButtonText="Previous"
        nextButtonText="Next"
      >
        <Step>
          <h2 className="text-xl font-bold dark:text-white">Welcome to your website!</h2>
          <p>Check out the next step!</p>
          <Link to='/signup' className="block underline dark:text-main-color text-secondary-color !mt-4">or go to signup!</Link>
        </Step>
        <Step>
          <Label htmlFor="email" className="text-xl dark:text-white mb-2">Enter your email:</Label>
          <Input id="email" type="email" placeholder="Email" className="mb-1" onChange={(e) => setEmail(e.target.value)} value={email} />
        </Step>
        <Step>
          <Label htmlFor="password" className="text-xl dark:text-white mb-2">Enter the password:</Label>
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
            className="mb-1"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          {/* forget pass btn */}
          <button
            onClick={() => {
              mutationResendCode.mutateAsync()
              navigate('/forget-password')
              localStorage.setItem('email', email)
            }}
            className="cursor-pointer hover:text-main-color text-secondary-color
                      transition-all duration-200 mt-2 capitalize ms-1"
          >
            forget password
          </button>
        </Step>
        <Step>
          <h2 className="dark:text-white" >Final Step, You logged in!</h2>
          <p>You made it!</p>
        </Step>
      </LogInStepper>
    </div>
  )
}
