import FooterPricingSection from "./FooterPricingSection";
import PricingCard from "./PricingCard";



export default function PricingSection() {
  const cards = [
    {
      price: 49,
      arrayBuffer: ["1 Certificate Design", "100 people per Certificate", "Send by Email Only", "Simple Control Panel", "Manual Sending"],
      planLevel: "Basic Plan",
      buttonText: "Let's Started"
    },
    {
      price: 299,
      arrayBuffer: ["10 Certificates Design", "1000 people per Certificate", "Send by Email Only", "Full Control Panel", "Bulk Automated Sending", "support 7/24"],
      planLevel: "Premium  Plan",
      buttonText: "Let's Started",
      popular: true
    },
    {
      price: 129,
      arrayBuffer: ["3 Certificates Design", "1000 people per Certificate", "Send by Email and Wahtsapp", "Full Control Panel", "Bulk Automated Sending"],
      planLevel: "Advanced  Plan",
      buttonText: "Let's Started",
    },
  ]


  return (
    <div className="flex flex-col gap-10 justify-center items-center w-full">
      <div className="flex flex-wrap gap-7 justify-center items-center relative w-full">
        {cards.map((item, index) => (
          <PricingCard price={item.price} arrayBuffer={item.arrayBuffer} planLevel={item.planLevel}
            buttonText={item.buttonText} popular={item.popular} key={index} />
        ))}
      </div>

      <FooterPricingSection />
    </div>
  )
}
