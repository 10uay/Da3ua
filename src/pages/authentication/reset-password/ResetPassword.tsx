import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useGlobals } from '@/context/GlobalContext'
import { TextPressure, toast, useState } from "@/utils/imports";
import { useNavigate } from "react-router-dom";
import { PasswordInput } from "@/components/base/PasswordInput";
import { handle_code } from "../functions/handle_code";
import { handle_resend_code } from "../functions/handle_resend_code";
import PasswordStepper, { Step } from "@/components/bits/Steppers/PasswordStepper";
import { handle_reset_password } from "./components/handle_reset_password";

export default function ResetPassword() {
  const { domain } = useGlobals()
  const navigate = useNavigate();
  const [cooldown, setCooldown] = useState<number>(0);
  const [formData, setFormData] = useState({
    code: '',
    password: '',
    conPassword: '',
  });

  // Handler for input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // handle CODE
  const mutationCode = useMutation({
    mutationFn: () => handle_code({ domain, endpoint: "confirm-password-code", code: formData.code }),
    onError: (err: Error) => toast.error(err.message),
    onSuccess: (res) => toast.success(res.message)
  });

  // handle RESEND CODE
  const mutationResendCode = useMutation({
    mutationFn: () => handle_resend_code({ domain, endpoint: "send-password-code" }),
    onError: (err: Error) => toast.error(err.message),
    onSuccess: (res) => {
      toast.success(res.message)
      // Start 60-second cooldown
      setCooldown(60);
      const timer = setInterval(() => {
        setCooldown(prev => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      // Clear interval when component unmounts
      return () => clearInterval(timer);
    }
  });

  // handle RESEND CODE
  const mutationResetPassword = useMutation({
    mutationFn: () => handle_reset_password({ domain, ...formData }),
    onError: (err: Error) => toast.error(err.message),
    onSuccess: (res) => {
      toast.success(res.message)
      navigate('/login')
    }
  });

  return (
    <div className="container mx-auto lg:w-[600px] w-full mt-10 sm:mb-10">
      <div className="relative sm:h-[250px] h-[150px] select-none">
        <TextPressure
          text="the code"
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

      <PasswordStepper
        initialStep={1}
        beforeNext={async (step) => {
          if (step === 1) {
            const res = await mutationCode.mutateAsync();
            return !!res;
          }
          if (step === 2) {
            const res = await mutationResetPassword.mutateAsync();
            return !!res;
          }
          return true;
        }}
        mutation={mutationCode as UseMutationResult}
        nextButtonText="verify"
      >
        {/* Code */}
        <Step>
          <Label htmlFor="code" className="text-xl dark:text-white mb-2">
            Enter the code that we sent to your email:
          </Label>
          <Input
            id="code"
            type="text"
            placeholder="Ex. 123456"
            className="mb-1"
            name="code"
            onChange={handleChange}
            value={formData.code}
          />
          <button
            onClick={() => mutationResendCode.mutateAsync()}
            disabled={cooldown > 0 || mutationResendCode.isPending}
            className="cursor-pointer hover:text-main-color text-secondary-color
                      transition-all duration-200 mt-2 capitalize ms-1"
          >
            {cooldown > 0 ? `Resend in ${cooldown}s` : mutationResendCode.isPending ? 'Sending...' : 'Resend Code'}
          </button>
        </Step>

        {/* Passwords */}
        <Step>
          <Label className="text-xl dark:text-white capitalize mb-2">Enter new password:</Label>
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
      </PasswordStepper>
    </div>
  )
}
