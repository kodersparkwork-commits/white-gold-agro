import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <WhatsAppFloat />

      {/* Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          {/* moody greenhouse interior */}
          <img 
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2000&auto=format&fit=crop"
            alt="Greenhouse"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Rooted in passion, growing with purpose.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-24">
          
          {/* The Beginning */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-serif text-foreground mb-6">The Beginning</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  White Gold Agro Farm was established in 2024 with a singular vision: to produce high-quality, organic mushrooms accessible to everyone. 
                </p>
                <p>
                  Located in the serene landscapes of India, our farm benefits from the perfect climate conditions essential for premium fungal growth. We started with a small batch of Oyster mushrooms and have since expanded to a diverse variety of gourmet fungi.
                </p>
              </div>
            </motion.div>
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-card border border-white/5">
              {/* hands holding soil */}
              <img 
                src="https://images.unsplash.com/photo-1492496913980-501348b61469?q=80&w=1000&auto=format&fit=crop"
                alt="Our Roots"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Our Process */}
          <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-card border border-white/5 md:order-last">
              {/* mycelium texture close up */}
              <img 
                src="https://pixabay.com/get/g9f212f5b21b9171bfcbb38623f456257e880acab5542ece2bb83439a3a760564b6dc31915794f5af0e8f557c827e6f8417164a33e5955923d72d709aa720d428_1280.jpg"
                alt="Cultivation Process"
                className="w-full h-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-serif text-foreground mb-6">Our Process</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We believe that great mushrooms start with great substrate. We prepare our own organic substrate mixtures, ensuring complete control over the nutrients available to our fungi.
                </p>
                <p>
                  Our climate-controlled growing rooms mimic the natural forest floor environment, maintaining precise humidity and temperature levels. This attention to detail results in mushrooms with superior texture, aroma, and nutritional value.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Commitment */}
          <div className="text-center bg-card/30 p-12 rounded-3xl border border-white/5">
            <h2 className="text-3xl font-serif text-foreground mb-6">Our Commitment</h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              We are committed to sustainable agriculture. Our spent mushroom substrate is composted and returned to the earth as rich fertilizer for local farmers, closing the loop and minimizing waste. When you choose White Gold, you choose a greener future.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
