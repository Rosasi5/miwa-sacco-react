import { Building2, Users2, TrendingUp, Award } from "lucide-react"

export function AboutSection() {
  const stats = [
    { icon: Users2, value: "10+", label: "Active Members" },
    { icon: TrendingUp, value: "$1M+", label: "Assets Under Management" },
    { icon: Building2, value: "5+", label: "Years of Service" },
    { icon: Award, value: "98%", label: "Member Satisfaction" },
  ]

  return (
    <section
      id="about"
      className="relative min-h-screen bg-[#d8ede0] flex flex-col items-center justify-start pt-20 overflow-hidden"
      style={{
        backgroundImage: "url('/images/tractor1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* 🔹 Blur overlay (behind text) */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-0"></div>

      {/* 🔹 Main content (above overlay) */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center">
        <div className="max-w-6xl mx-auto text-center pt-10">
          <h2 className="text-4xl md:text-5xl font-bold text-[#35cb1f] mb-4">About Us</h2>
          <p className="text-lg text-white mb-12 max-w-3xl mx-auto leading-relaxed pt-10">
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
        </div>
      </div>
    </section>
  )
}
