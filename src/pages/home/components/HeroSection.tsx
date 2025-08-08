import CardSwap, { Card } from "@/components/bits/CardSwap/CardSwap";

export default function HeroSection() {
  return (
    <div className="mx-auto w-fit flex lg:flex-row flex-col justify-between items-center lg:gap-14 md:gap-[30rem] sm:gap-[20rem] gap-[20rem]
                      border rounded-3xl overflow-hidden shadow-2xl">
      <div dir="rtl" className="flex-1 text-4xl px-7 py-5 lg:text-end text-center">
        الارتقاء بتجربة الدعوات الإلكترونية، بتقنية وجودة لا مثيل لهما
        ...
        <br />
        <span className="text-2xl text-gray-600">
          نصمم دعوات مبتكرة، ندمج فيها التقنية مع البساطة، لإدارة مناسباتك باحترافية
          ..
        </span>
        <br />
        <span className="text-xl text-gray-600">
          تقديم خدمات رقمية سلسة ومتقدمة لتنظيم وإدارة الدعوات بكفاءة تامة، ونقل المناسبات إلى مستوى جديد من التميز
          .
        </span>
      </div>

      <div dir="ltr" className="flex-1 h-[500px] lg:w-[400px] w-[200px] relative mx-auto" >
        <CardSwap
          cardDistance={60}
          verticalDistance={70}
          delay={5000}
          pauseOnHover={false}
        >
          <Card >
            <h3>Card 1</h3>
            <p>Your content here</p>
          </Card>
          <Card>
            <h3>Card 2</h3>
            <p>Your content here</p>
          </Card>
          <Card>
            <h3>Card 3</h3>
            <p>Your content here</p>
          </Card>
        </CardSwap>
      </div>
    </div>
  )
}
