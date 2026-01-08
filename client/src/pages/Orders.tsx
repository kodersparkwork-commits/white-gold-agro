import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/use-products";
import { Loader2 } from "lucide-react";

export default function Orders() {
  const { data: products, isLoading, isError } = useProducts();


  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <WhatsAppFloat />

      <div className="pt-32 pb-12 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Our Harvest</h1>
          <p className="text-muted-foreground text-lg">
            Freshly harvested, premium organic mushrooms ready for your kitchen.
            Order directly via WhatsApp for the freshest supply.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
          </div>
        ) : isError ? (
          <div className="text-center text-red-400 py-20">
            Failed to load products. Please try again later.
          </div>
        ) : products?.length === 0 ? (
          <div className="text-center text-muted-foreground py-20">
            No products found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products?.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
