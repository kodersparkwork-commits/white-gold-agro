import { motion } from "framer-motion";
import { ArrowRight, Leaf, Award, Sun } from "lucide-react";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/use-products";

export default function Home() {
  const { data: products, isLoading } = useProducts();

  // Featured products (take first 3)
  const featuredProducts = products?.slice(0, 3) || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <WhatsAppFloat />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* mushroom forest dark cinematic */}
          <img
            src="https://pixabay.com/get/g27bb395ee4ad41027942128a448ccf15dfc89787583c3bf5e25c2327a8625bd43f78d8911d5b6abc0b06a1b66112df53ae7bd0fbd8e1e8e64ee772008b92b9e9_1280.jpg"
            alt="Mushroom Forest"
            width="1280"
            height="853"
            className="w-full h-full object-cover opacity-40"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 border border-primary/30 rounded-full text-primary-foreground/80 text-sm tracking-widest uppercase bg-primary/10 backdrop-blur-sm">
              Premium Organic Cultivation
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-8 tracking-tight leading-tight">
              Nature's <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C5B358] to-[#F9E58A]">White Gold</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light">
              We cultivate the finest organic mushrooms using sustainable practices, bringing the earthy richness of nature directly to your table.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/orders" aria-label="Shop Now" className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 group">
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/about" aria-label="Read Our Story" className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 text-white rounded-lg font-medium transition-all duration-300">
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-card/30 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: <Leaf className="w-8 h-8" aria-hidden="true" />,
                title: "100% Organic",
                desc: "Grown without synthetic pesticides or fertilizers, ensuring pure natural goodness."
              },
              {
                icon: <Sun className="w-8 h-8" aria-hidden="true" />,
                title: "Sustainable",
                desc: "Environmentally conscious farming practices that respect nature's cycles."
              },
              {
                icon: <Award className="w-8 h-8" aria-hidden="true" />,
                title: "Premium Quality",
                desc: "Hand-picked at peak maturity for exceptional flavor and texture."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="text-center p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/30 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-serif text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-2 block">Our Harvest</span>
            <h2 className="text-4xl font-serif text-foreground">Featured Products</h2>
          </div>
          <Link href="/orders" className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[500px] bg-card/50 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}

        <div className="mt-12 text-center md:hidden">
          <Link href="/orders" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium">
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Story Teaser */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Cultivating Excellence Since 2024</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                What started as a small passion project has grown into a leading sustainable mushroom farm. We believe in the power of fungi to nourish both people and the planet.
              </p>
              <Link href="/about" className="px-8 py-3 border border-primary text-primary hover:bg-primary hover:text-white rounded-lg transition-all duration-300 inline-block">
                Read Our Story
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden">
                {/* farmer holding mushrooms */}
                <img
                  src="https://pixabay.com/get/g9f882299f4bb6848ee1cad5aa992757d822935fffae6c4273c5d66d12634a8b2f364b57c9b14180235641df5fbbf5716ec4288100fed9adb3a79576bf13d7bc9_1280.jpg"
                  alt="Our Farm"
                  className="w-full h-full object-cover"
                  width="1280"
                  height="853"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>

      </section>

      <Footer />
    </div>
  );
}
