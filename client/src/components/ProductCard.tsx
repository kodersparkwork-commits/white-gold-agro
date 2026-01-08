import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { ShoppingBag } from "lucide-react";
import type { ProductResponse } from "@shared/routes";

interface ProductCardProps {
  product: ProductResponse;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const phoneNumber = "919876543210"; // Placeholder
  const message = `Hello White Gold Agro Farm, I would like to order ${product.name}. Quantity: ___`;

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-card rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 transition-colors duration-300 flex flex-col h-full"
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
        <img
          src={product.imageUrl}
          alt={product.name}
          width="400"
          height="300"
          loading="lazy"
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute bottom-4 left-4 z-20">
          <span className="inline-block px-3 py-1 bg-primary/90 text-white text-xs font-semibold tracking-wider uppercase rounded-full backdrop-blur-sm">
            Fresh Harvest
          </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-serif font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
          <div className="text-lg font-serif text-primary-foreground">
            {product.price || "Contact for Price"}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg transition-all duration-300 font-medium text-sm"
          >
            <FaWhatsapp size={18} />
            <span>Order Now</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

