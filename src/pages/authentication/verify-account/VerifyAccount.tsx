import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { useGlobals } from '@/context/GlobalContext'
import { TextPressure, toast, useState } from "@/utils/imports";
import { useNavigate } from "react-router-dom";
import CodeStepper, { Step } from "@/components/bits/Steppers/CodeStepper";
import { handle_resend_code } from "../functions/handle_resend_code";
import { handle_code } from "../functions/handle_code";

export default function VerifyAccount() {
  const { domain } = useGlobals()
  const navigate = useNavigate();
  const [code, setCode] = useState<string>('')
  const [cooldown, setCooldown] = useState<number>(0);

  // handle VERIFY ACCOUNT
  const mutationCode = useMutation({
    mutationFn: () => handle_code({ domain, endpoint: "verify-account", code }),
    onError: (err: Error) => toast.error(err.message),
    onSuccess: () => {
      navigate('/login')
      localStorage.removeItem('email')
    }
  });

  // handle RESEND VERIFICATION CODE
  const mutationResendCode = useMutation({
    mutationFn: () => handle_resend_code({ domain, endpoint: "resend-verification-code" }),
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

      <CodeStepper
        initialStep={1}
        // onNext={(step) => {
        //   if (step === 1) {
        //     mutationCode.mutate();
        //   }
        // }}
        beforeNext={async (step) => {
          if (step === 1) {
            const res = await mutationCode.mutateAsync();
            return !!res;
          }
          return true;
        }}
        mutation={mutationCode as UseMutationResult}
        nextButtonText="verify"
      >
        <Step>
          <Label htmlFor="code" className="text-xl dark:text-white mb-2">
            Enter the code that we sent to your email:
          </Label>
          <Input
            id="code"
            type="text"
            placeholder="Ex. 123456"
            className="mb-1"
            onChange={(e) => setCode(e.target.value)}
            value={code}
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
      </CodeStepper>
    </div>
  )
}
