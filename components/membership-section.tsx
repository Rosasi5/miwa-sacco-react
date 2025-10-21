import { CheckCircle2 } from "lucide-react"

export function MembershipSection() {
  const requirements = [
    "Must be a sugarcane farmer (18+ years)",
    "Registration fees of Kshs.500",
    "Have the by-laws book of Kshs.300",
    "Minimum 75 shares @ Kshs.20 each",
  ]

  return (
    <section id="membership" 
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
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#359927] mb-4">Membership Requirements</h2>
          <p className="text-lg text-white text-center mb-12">
                      Membership provides opportunities to access affordable loans, and take part in shaping the
                      future of our cooperative.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-10">
            {requirements.map((requirement, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-[#359927] mt-1" />
                </div>
                <p className="text-white leading-relaxed">{requirement}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}