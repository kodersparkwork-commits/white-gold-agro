import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact() {
  const { register, handleSubmit, reset } = useForm<ContactForm>();
  const { toast } = useToast();

  const onSubmit = (data: ContactForm) => {
    console.log(data); // In a real app, send to backend
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. We'll get back to you shortly.",
      duration: 5000,
    });
    reset();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <WhatsAppFloat />

      <div className="pt-32 pb-24 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Get in Touch</h1>
          <p className="text-muted-foreground text-lg">
            Have questions about bulk orders, farm visits, or our process? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-foreground mb-2">Visit Our Farm</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    123 Green Valley Road<br />
                    Agro Park District<br />
                    India
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-foreground mb-2">Call Us</h3>
                  <p className="text-muted-foreground">
                    <a href="tel:+919876543210" className="hover:text-primary transition-colors">+91 98765 43210</a>
                  </p>
                  <p className="text-sm text-muted-foreground/60 mt-1">Mon-Sat, 9am - 6pm</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-foreground mb-2">Email Us</h3>
                  <p className="text-muted-foreground">
                    <a href="mailto:contact@whitegoldagro.com" className="hover:text-primary transition-colors">contact@whitegoldagro.com</a>
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-card/50 rounded-2xl border border-white/5 overflow-hidden relative group">
              {/* Google Maps Embed could go here */}
              <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/50 bg-black/20">
                <span className="flex items-center gap-2">
                  <MapPin size={20} /> View on Map
                </span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                alt="Map Location" 
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card/30 p-8 md:p-10 rounded-3xl border border-white/5"
          >
            <h3 className="text-2xl font-serif text-foreground mb-8">Send a Message</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Name</label>
                  <input
                    {...register("name", { required: true })}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">Email</label>
                  <input
                    {...register("email", { required: true })}
                    type="email"
                    className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Subject</label>
                <input
                  {...register("subject", { required: true })}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all"
                  placeholder="Order Inquiry"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">Message</label>
                <textarea
                  {...register("message", { required: true })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 focus:outline-none transition-all resize-none"
                  placeholder="How can we help you?"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-primary/20"
              >
                Send Message
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
