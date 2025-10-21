import { Wallet, PiggyBank, CreditCard, TrendingUp, Shield, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function ServicesSection() {
  const services = [
    {
      icon: PiggyBank,
      title: "Savings Services",
      description: "Flexible savings plans with competitive interest rates to help you grow your wealth.",
    },
    {
      icon: CreditCard,
      title: "Credit Facilities",
      description: "Affordable loan products with flexible repayment terms for your personal and business needs.",
    },
    {
      icon: TrendingUp,
      title: "Dividend and Interest Payments",
      description: "Smart investment opportunities to maximize your returns and secure your financial future.",
    },
    {
      icon: Shield,
      title: "Welfare and Comunity Support",
      description: "Comprehensive insurance coverage to protect you and your loved ones.",
    },
    {
      icon: Wallet,
      title: "Mobile Banking",
      description: "Convenient digital banking services accessible anytime, anywhere.",
    },
    {
      icon: Users,
      title: "Financial Education",
      description: "Expert financial guidance to help you make informed decisions about your money.",
    },
  ]

  return (
    <section id="services" 
      className="relative min-h-screen flex flex-col items-center justify-start pt-20 overflow-hidden"
      style={{
        backgroundImage: "url('/images/tractor1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* 🔹 Blur overlay (behind text) */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-0"></div>

      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center">
        <div className="max-w-6xl mx-auto pb-10">

          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#359927] mb-4">Our Services</h2>
          <p className="text-lg text-white text-center mb-12 max-w-2xl mx-auto">
            Comprehensive financial solutions designed to meet your unique needs
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow bg-primary">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-[#359927]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-[#d2d9dc] leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
