import { Heart, Handshake, Award, Lock, Lightbulb, Scale } from "lucide-react"

export function ValuesSection() {
  const values = [
    {
      icon: Heart,
      title: "Integrity",
      description: "We uphold the highest standards of honesty and ethical conduct in all our dealings.",
    },
    {
      icon: Handshake,
      title: "Equity",
      description: "We strive for fairness and inclusive access to our services and support.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in service delivery and continuous improvement.",
    },
    {
      icon: Lock,
      title: "Mutual Responsibility",
      description: "We take accountability for our actions and decisions, ensuring transparency.",
    },
    {
      icon: Lightbulb,
      title: "Self-help",
      description: "We embrace change and leverage technology to enhance member experience.",
    },
  
  ]

  return (
    <section id="values" 
      className="relative min-h-screen flex flex-col items-center justify-start pt-20 overflow-hidden"
      style={{
        backgroundImage: "url('/images/tractor1.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* 🔹 Blur overlay (behind text) */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-0"></div>  

      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#359927] mb-4">Our Core Values</h2>
          <p className="text-lg text-white text-center mb-12 max-w-2xl mx-auto">
            The principles that define who we are and guide everything we do
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-[#359927]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-white leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
