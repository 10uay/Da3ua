import { useEffect } from "@/utils/imports";
import { useMutation } from "@tanstack/react-query";
import type { Certificate } from "./types/certificate.type";
import { toast, useState } from "@/utils/imports";
import { handleGetOne } from "./functions/handleGetOne";
import { useGlobals } from "@/context/GlobalContext";
import { useParams } from "react-router-dom";
import { handleUploadImages } from "./functions/handleUploadImages";
import Board from "./components/Board";
import CertificateInputs from "./components/CertificateInputs";
import CertificateDetails from "./components/CertificateDetails";
import Cost from "./components/Cost";
import Recipients from "./components/Recipients";
import type { Recipient } from "./types/recipient.type";
import { Button } from "@/components/ui/button";
import { handleMakeCertificates } from "./functions/handleMakeCertificates";
import { useNavigate } from "react-router-dom";
import { useUserStore } from '@/zustand/userStore';
import { useTranslation } from "react-i18next";

export default function MakeOneCertificate() {
  const { domain } = useGlobals()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { certId } = useParams<{ certId?: string }>();
  const defaultCertificate: Certificate = {
    id: "",
    classification: "other",
    name: "",
    accessibility: "private",
    owner: null,
    price: 1.0,
    language: "AR",
    background: {
      url: "/images/no-image.png",
      size: [0, 0],
    },
    images: [
      { url: "", size: [0, 0], rounded: 0, position: [0, 0], opacity: 1 },
      { url: "", size: [0, 0], rounded: 0, position: [0, 0], opacity: 1 },
      { url: "", size: [0, 0], rounded: 0, position: [0, 0], opacity: 1 },
    ],
    texts: [
      { content: "", size: [200, 50], position: [0, 0], fontSize: 18, family: 'Cairo', color: '#000000', opacity: 1, weight: 'Regular', align: 'left' },
      { content: "", size: [200, 50], position: [0, 0], fontSize: 18, family: 'Cairo', color: '#000000', opacity: 1, weight: 'Regular', align: 'left' },
      { content: "", size: [200, 50], position: [0, 0], fontSize: 18, family: 'Cairo', color: '#000000', opacity: 1, weight: 'Regular', align: 'left' },
      { content: "", size: [200, 50], position: [0, 0], fontSize: 18, family: 'Cairo', color: '#000000', opacity: 1, weight: 'Regular', align: 'left' },
      { content: "", size: [200, 50], position: [0, 0], fontSize: 18, family: 'Cairo', color: '#000000', opacity: 1, weight: 'Regular', align: 'left' },
    ],
    qr: {
      color: "#000000",
      width: 100,
      position: [100, 100],
    },
  };
  const [certificate, setCertificate] = useState<Certificate>(defaultCertificate);
  const defaultrecipient: Recipient = {
    username: "",
    email: "",
    text1: "",
    text2: "",
    text3: "",
    text4: "",
    text5: "",
  }
  const [recipients, setRecipients] = useState<Recipient[]>([defaultrecipient])
  const [singleRecipient, setSingleRecipient] = useState<Recipient>(defaultrecipient)

  // GET ONE BY ID
  const mutationGetOne = useMutation({
    mutationFn: () => handleGetOne(domain, certId),
    onError: (err: Error) => {
      toast.error(err.message)
    },
    onSuccess: (res) => {
      // console.log(typeof certificate.price)
      setCertificate(res.certificate);
      toast.success("Certificate fetched successfully!");
    }
  });

  // HANDLE UPLOAD IMAGES & MAKE CERTIFICATES
  const mutationUploadImgs = useMutation({
    mutationFn: async () => { return await handleUploadImages('image', domain) },
    onError: (err: unknown) => {
      if (err instanceof Error) {
        toast.error(err.message);
      } else {
        toast.error("Unknown error occurred");
      }
    },
    onSuccess: (res: {
      success: boolean,
      urls: string[],
    }) => {
      toast.success("Images uploaded successfully!");
      setCertificate(prev => {
        const newUrls = [...res.urls];
        return {
          ...prev,
          images: prev.images.map(img => ({
            ...img,
            url: img.url === '' ? '' : newUrls.shift() ?? ''
          }))
        };
      });
    }
  });

  // MAKE CERTIFICATES
  const mutationMakeCertificates = useMutation({
    mutationFn: (vars: { certificate: Certificate }) =>
      handleMakeCertificates(domain, certId, recipients, vars.certificate),
    onError: (err: Error) => toast.error(err.message),
    onSuccess: (res) => {
      toast.success("Certificates made successfully!");
      useUserStore.getState().updateBalance(res.balance);
      navigate("/documents");
    },
  });

  useEffect(() => {
    if (!certId) {
      setCertificate(defaultCertificate);
      return;
    } else mutationGetOne.mutate()
  }, [certId]);

  // console.log(certificate.images?.[0].url)

  return (
    <div className="container mx-auto w-full flex flex-col gap-7 items-center justify-start ">
      <CertificateDetails certificate={certificate} />

      <CertificateInputs certificate={certificate} setCertificate={setCertificate} />

      <Board
        domain={domain}
        certificate={certificate}
        singleRecipient={singleRecipient}
      />

      <Recipients
        certificate={certificate}
        // recipients={recipients}
        setRecipients={setRecipients}
        setSingleRecipient={setSingleRecipient}
      />

      <Cost certificate={certificate} recipientsCount={recipients.length} />

      {/* BTN "make certificates" */}
      {recipients.length > 0 && (
        <div>
          <Button
            className="capitalize cursor-pointer text-md"
            disabled={mutationUploadImgs.isPending || mutationMakeCertificates.isPending}
            onClick={async () => {
              const inputs = [
                document.querySelector<HTMLInputElement>('#imageInput-0'),
                document.querySelector<HTMLInputElement>('#imageInput-1'),
                document.querySelector<HTMLInputElement>('#imageInput-2')
              ];

              const hasFiles = inputs.some((input) => input?.files && input.files.length > 0);

              if (hasFiles) {
                // console.log('hasFiles');
                const uploadRes = await mutationUploadImgs.mutateAsync();

                if (uploadRes?.success) {
                  // compute the new certificate manually
                  const newCertificate = {
                    ...certificate,
                    images: certificate.images.map((img) => ({
                      ...img,
                      url: img.url === '' ? '' : uploadRes.urls.shift() ?? ''
                    })),
                  };

                  // update state for UI consistency
                  setCertificate(newCertificate);

                  // run make certificates with the new certificate data
                  await mutationMakeCertificates.mutateAsync({
                    certificate: newCertificate
                  });
                }
              } else {
                await mutationMakeCertificates.mutateAsync({ certificate });
              }
            }}

          >
            {t("cert.make_them_real")}
          </Button>
        </div>
      )}
    </div >
  )
}
