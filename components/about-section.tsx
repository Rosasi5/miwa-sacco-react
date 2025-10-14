import { Building2, Users2, TrendingUp, Award } from "lucide-react"

export function AboutSection() {
  const stats = [
    { icon: Users2, value: "10+", label: "Active Members" },
    { icon: TrendingUp, value: "$1M+", label: "Assets Under Management" },
    { icon: Building2, value: "5+", label: "Years of Service" },
    { icon: Award, value: "98%", label: "Member Satisfaction" },
  ]

  return (
    <section id="about" className="py-20 bg-[#eaffec]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#359927] mb-4">About Us</h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto leading-relaxed">
            MIWA Farmers Savings and Credit Co-operative Society Ltd.
            (MIWA SACCO) is a registered financial co-operative
            dedicated to improving the welfare and economic wellbeing of sugarcane farmers in Chemelil/Chemase Ward,
            Tinderet Sub-County, Nandi County.
            Founded to promote a culture of saving and to provide
            affordable credit facilities, MIWA SACCO empowers its
            members to take control of their finances and improve
            their livelihoods through collective action and financial
            inclusion.
          </p>

    

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          
        </div>
      </div>
    </section>
  )
}
