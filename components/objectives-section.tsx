import { CheckCircle2 } from "lucide-react"

export function ObjectivesSection() {
  const objectives = [
    "Promote a culture of savings and financial discipline among members",
    "Provide affordable and accessible credit facilities to support member needs",
    "Provide affordable loan options",
    "Enhance farmers' welfare and community development",
    "Enhance member financial literacy through education and training programs",
    "Ensure sustainable growth through prudent financial management",
    "Build strong partnerships with stakeholders for mutual benefit",
  ]

  return (
    <section id="objectives" 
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
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#359927] mb-4">Our Objectives</h2>
          <p className="text-lg text-white text-center mb-12">
            Strategic goals that guide our commitment to member success
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {objectives.map((objective, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-[#359927] mt-1" />
                </div>
                <p className="text-white leading-relaxed">{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
