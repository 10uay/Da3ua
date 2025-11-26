import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import type { Certificate } from "../types/certificate.type";
import { MdCancel } from "react-icons/md";
import { useTranslation } from "react-i18next";

type CertificateInputsProps = {
  certificate: Certificate;
  setCertificate: React.Dispatch<React.SetStateAction<Certificate>>;
}

export default function CertificateInputs({ certificate, setCertificate }: CertificateInputsProps) {
  const { t } = useTranslation()

  return (
    <div className="select-none flex gap-3 lg:flex-row flex-col justify-center items-start lg:py-2 px-2">
      {/* IMAGES */}
      <div
        className="flex gap-4 flex-col justify-center items-center border
                  bg-secondary-background shadow-lg rounded-lg px-4 py-4"
      >
        {certificate?.images?.map((image, index) => {
          return (
            <div key={index} className={`${image.url.trim() === "" && "hidden"} flex flex-col space-y-1.5`}>
              <div className="flex justify-between items-center">
                <Label className="ms-2 text-start">{t(`common.image`)} {index + 1}</Label>
                <MdCancel
                  className={
                    `cursor-pointer ${document.querySelector<HTMLInputElement>(`#imageInput-${index}`)?.value || certificate.images[index].url !== '' ? "" : 'hidden'}`
                  }
                  onClick={() => {
                    setCertificate(prev => {
                      const images = [...(prev.images ?? [])];
                      images[index] = { url: "", size: [0, 0], rounded: 0, position: [0, 0], opacity: 1 };
                      return { ...prev, images };
                    });
                    const input = document.querySelector<HTMLInputElement>(`#imageInput-${index}`);
                    if (input) input.value = "";
                  }} />
              </div>
              <Input
                className=" placeholder:text-gray-800 dark:placeholder:text-gray-400 cursor-pointer"
                type="file"
                id={`imageInput-${index}`}
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;

                  const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
                  if (!allowedTypes.includes(file.type)) {
                    toast.error(t("cert.please_select_an_image"));
                    e.target.value = ""; // reset input
                    return;
                  }

                  const url = URL.createObjectURL(file);
                  const previewImg = new Image();

                  previewImg.onload = () => {
                    setCertificate((prev) => {
                      const images = [...(prev.images ?? [])];

                      const existing = images[index] ?? {
                        size: undefined,
                        rounded: undefined,
                        position: undefined,
                        opacity: undefined,
                      };

                      images[index] = {
                        ...existing,
                        url, // override only url
                      };

                      return { ...prev, images };
                    });
                  };

                  previewImg.onerror = () => {
                    toast.error(t("cert.unable_to_load_image"));
                    URL.revokeObjectURL(url);
                  };

                  previewImg.src = url;
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  )
}
