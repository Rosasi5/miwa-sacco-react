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
      className="py-20 bg-[#eaffec]"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#359927] mb-4">Our Services</h2>
          <p className="text-lg text-foreground text-center mb-12 max-w-2xl mx-auto">
            Comprehensive financial solutions designed to meet your unique needs
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
