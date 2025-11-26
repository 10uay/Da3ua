import { useRef, useState } from "react";
import type { Certificate } from "../types/certificate.type";
import type { Recipient } from "../types/recipient.type";

type BoardProps = {
  domain: string;
  certificate: Certificate;
  singleRecipient: Recipient
}

export default function Board({ domain, certificate, singleRecipient }: BoardProps) {
  const bgRef = useRef<HTMLImageElement>(null)
  const fontWeightMap: Record<string, number | 'normal' | 'bold'> = {
    Thin: 100,
    ExtraLight: 200,
    Light: 300,
    Regular: 'normal', // or 400
    Medium: 500,
    SemiBold: 600,
    Bold: 'bold', // or 700
    ExtraBold: 800,
    Black: 900,
  };

  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  const handleLoad = () => {
    if (bgRef.current) {
      setWidth(bgRef.current.width);
      setHeight(bgRef.current.height);
    }
  };

  // console.log(certificate)
  const xPercent = width / certificate.background.size[0];
  const yPercent = height / certificate.background.size[1];

  // console.log(yPercent)

  return (
    <div className="select-none p-0 relative w-fit h-fit border-2 border-gray-300 border-dashed">
      {/* BACKGROUND */}
      <img
        ref={bgRef}
        src={certificate.background.url.startsWith("blob") || certificate.background.url.startsWith("/images/no") ? certificate.background.url : `${domain}/${certificate.background.url}`}
        alt="background of certificate"
        onLoad={handleLoad}
        className="relative"
      />

      {/* IMAGES */}
      {certificate.images?.map((image, index) => {
        if (image.url) return (
          <div className={`${image.url ? "" : "hidden"}`} key={index}>
            {image.url &&
              <div
                className="absolute overflow-hidden inline-block"
                style={{
                  borderRadius: `${image.rounded}px`,
                  top: `${image.position[1] * yPercent}px`,
                  left: `${image.position[0] * xPercent}px`,
                  width: `${xPercent * image.size[0]}px`,
                  height: `${yPercent * image.size[1]}px`
                }}
              >
                <img
                  src={certificate.images?.[index].url.startsWith("blob") ? image.url : `${domain}/${image.url}`}
                  alt={`dawoh-certificate image ${index + 1}`}
                  className="mx-auto object-contain w-full h-full"
                  style={{
                    pointerEvents: "none",
                    opacity: image.opacity ?? 1,
                    borderRadius: (image.rounded ?? 0) + 'px'
                  }}
                  loading="lazy"
                />
              </div>
            }
          </div>
        )
      }
      )}

      {/* QR */}
      <div
        className="absolute overflow-hidden inline-block"
        style={{
          top: `${certificate.qr.position[1] * yPercent}px`,
          left: `${certificate.qr.position[0] * xPercent}px`,
          width: `${xPercent * certificate.qr.width}px`,
          height: `${yPercent * certificate.qr.width}px`
        }}
      >
        <img
          src='/images/qr.png'
          alt='dawoh qr'
          className="w-full h-full object-cover"
          style={{
            pointerEvents: "none",
          }}
          loading="lazy"
        />
      </div>

      {/* TEXTS */}
      {certificate.texts?.map((text, index) => {
        // console.log(Math.round(text.fontSize * xPercent), text.fontSize)
        if (text.content) return (
          <div
            className={`${!text.content.trim() ? "hidden" : ""} absolute select-none`}
            key={index}
            style={{
              top: Math.round(text.position[1] * yPercent),
              left: `${text.position[0] * xPercent}px`,
              width: `${text.size[0] * xPercent}px`,
              height: `${Math.round(text.size[1] * yPercent)}px`,
            }}
          >
            <div
              className="w-full h-full flex items-center justify-center handle"
              style={{
                backgroundColor: "transparent",
                overflow: "hidden",
              }}
            >
              <span
                className="w-full h-full break-words"
                style={{
                  pointerEvents: "none",
                  opacity: text.opacity ?? 1,
                  // fontSize: Math.round(text.fontSize ) || 40,
                  fontSize: Math.round(text.fontSize * xPercent),
                  textAlign: text.align ?? 'center',
                  fontWeight: fontWeightMap[text.weight ?? "Regular"],
                  fontFamily: text.family ?? "Roboto, sans-serif",
                  color: text.color || "#000000",
                  fontStyle: 'normal',
                  whiteSpace: "pre-wrap",
                  display: 'block'
                }}
              >
                {singleRecipient[`text${index + 1}` as keyof Recipient] || text.content.trim()}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
