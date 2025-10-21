import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function ContactSection() {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+254 716 356 899"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["adamsndege67@gmail.com",],
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["Kisumu, Kenya"],
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Saturday: 8:00 AM - 5:00 PM"],
    },
  ]

  return (
    <section id="contact" 
      className="relative min-h-screen bg-[#d8ede0] flex flex-col items-center justify-start pt-20 overflow-hidden"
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
          <h2 className="text-4xl md:text-5xl font-bold text-center text-[#359927] mb-4">Get In Touch</h2>
          <p className="text-lg text-white text-center mb-12 max-w-2xl mx-auto">
            We're here to help. Reach out to us through any of the following channels
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <Card key={index} className="border-border bg-primary">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="h-6 w-6 text-[#359927]" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-sm text-[#d2d9dc] mb-1">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-primary rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Start Your Financial Journey?</h3>
            <p className="text-[#d2d9dc] mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied members who trust Miwa Sacco for their financial needs. Visit our office today
              or contact us to learn more about membership benefits.
            </p>
          </div>

          <footer className="mt-12 pt-8 border-t border-border text-center">
            <p className="text-white">© {new Date().getFullYear()} Miwa Sacco. All rights reserved.</p>
          </footer>
        </div>
      </div>
    </section>
  )
}
