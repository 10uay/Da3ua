import { Breadcrumbs } from "@/utils/imports";
import ContactDetails from "./components/ContactDetails";
import ParallaxText from "@/components/base/ParallaxText";
import CommentsSection from "./components/CommentsSection";

export default function Contact() {
  return (
    <div className='container flex flex-col md:gap-24 gap-14 overflow-hidden sm:px-2'>
      <Breadcrumbs title={["contact", "us"]} path={["home", "contact_us"]} />

      <ContactDetails />

      <ParallaxText text1="contact with Dawoh * " text2="Alresime Company " />
      
      <CommentsSection />
    </div>
  )
}
