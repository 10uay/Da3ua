import type { Certificate } from "../types/certificate.type";

type CardProps = {
  certificate: Certificate,
  domain: string
}

const Card2 = ({ certificate, domain }: CardProps) => {
  return (
    <div className="flex items-center justify-center transform transition-all duration-500">
      <div
        className="box-border w-[190px] h-[254px] 
                  bg-[rgba(217,217,217,0.58)] border border-white shadow-[0px_17px_50px_rgba(0,0,0,0.22)]
                  backdrop-blur-[6px] rounded-[17px] text-center pb-5
                  cursor-pointer flex flex-col items-center justify-center select-none font-bold text-black
                  hover:border-main_color hover:scale-105 active:scale-95 active:rotate-[1.7deg] transition duration-500"
      >
        <img
          loading="lazy"
          src={`${domain}/${certificate.background.url}`}
          alt="background of certificate"
          className="h-full"
        />
        {/* <img
          src={`/images/img1.jpg`}
          alt="background of certificate"
          className="h-full mb-2 rounded-lg grow"
        /> */}
        <span className="text-secondary-color dark:text-black shrink">
          &quot;{certificate.name}&quot;<br />{certificate.price} ريال
        </span>
      </div>
    </div>
  );
};

export default Card2;
