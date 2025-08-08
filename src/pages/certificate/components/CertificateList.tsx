import type { Certificate } from "../types/certificate.type"
import Card from "./Card"


type CertificateListProp = {
  certificates: Certificate[]
}

export default function CertificateList({ certificates }: CertificateListProp) {
  return (
    <div className="flex flex-wrap justify-center items-center gap-5">
      {certificates.map((cert, insex) => (
        <Card cert={cert} key={insex} />
        // id="" name="UNIVERSE OF UI" price={1} state="public"
      ))}
    </div>
  )
}
