import { Link } from "react-router-dom"
import type { Certificate } from "../types/certificate.type"
import Card2 from "./Card2"
import NoResults from "@/components/base/NoResults"


type CertificateListProp = {
  certificates: Certificate[]
  domain: string
}

export default function CertificateList({ certificates, domain }: CertificateListProp) {
  return (
    <div className="flex flex-wrap justify-center items-center gap-5 mb-7">
      {certificates.length === 0 ? (
        <NoResults />
      ) : (
        <>
          {certificates.map((cert, index) => (
            <Link to={`make-one/${cert.id}`} key={index}>
              <Card2 certificate={cert} domain={domain} />
            </Link>
          ))}
        </>
      )}

    </div >

  )
}
