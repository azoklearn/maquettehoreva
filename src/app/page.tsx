"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { WatchCard } from "@/components/ui/WatchCard";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import {
  BOUTIQUE_ADDRESS_SHORT,
  BOUTIQUE_GOOGLE_MAPS_URL,
} from "@/lib/site";

// Les 4 montres en vedette (parmi le catalogue actuel)
const featuredWatches = [
  {
    id: "rolex-gmt-master-ii-16710",
    brand: "ROLEX",
    model: "GMT Master II",
    reference: "16710",
    price: 11490,
    originalPrice: 11890,
    image: "/montre1.jpeg",
    condition: "Excellent",
    year: 1980,
    details: "Boîte • 2 lunettes (Coke + Black) • Garantie 12 mois • Mouvement automatique",
    featured: true,
    sold: true,
  },
  {
    id: "piaget-altiplano-gold",
    brand: "PIAGET",
    model: "Altiplano OR 750/1000",
    reference: "Millésime 60's",
    price: 5390,
    image: "/piaget.jpeg",
    condition: "Excellent",
    year: 1960,
    details: "Or 18k • Garantie 12 mois • Mouvement automatique micro-rotor 12P",
    featured: true,
  },
  {
    id: "omega-seamaster-120-baby-proplof",
    brand: "OMEGA",
    model: "Seamaster 120 Baby Proplof",
    reference: "Millésime 70's",
    price: 4090,
    image: "/montre6.jpeg",
    condition: "Très bon",
    year: 1970,
    details: "Garantie 12 mois • Mouvement automatique",
    featured: true,
  },
];

// Données des témoignages
const testimonials = [
  {
    name: "Laurent M.",
    location: "Limoges",
    rating: 5,
    text: "Service impeccable ! J'ai vendu ma Rolex Datejust en toute confiance. L'estimation était juste et le paiement immédiat. Je recommande vivement HOREVA.",
    date: "Décembre 2025",
  },
  {
    name: "Sophie D.",
    location: "Brive-la-Gaillarde",
    rating: 5,
    text: "J'ai trouvé l'Omega de mes rêves chez HOREVA. L'équipe est passionnée et de bon conseil. La montre était dans un état irréprochable.",
    date: "Novembre 2025",
  },
  {
    name: "Pierre B.",
    location: "Angoulême",
    rating: 5,
    text: "Ma montre de famille réparée avec un soin exceptionnel. HOREVA respecte vraiment l'horlogerie et ses clients. Merci pour votre expertise !",
    date: "Octobre 2025",
  },
];

// Services
const services = [
  {
    title: "Achat",
    description: "Nous rachetons vos montres de luxe au meilleur prix. Estimation gratuite et paiement immédiat.",
    href: "/services#achat",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Vente",
    description: "Découvrez notre sélection de montres de prestige, toutes authentifiées et garanties.",
    href: "/services#vente",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Estimation",
    description: "Obtenez une estimation précise et gratuite de votre montre par nos experts certifiés.",
    href: "/services#estimation",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Réparation",
    description: "Nos horlogers qualifiés prennent soin de vos pièces avec le plus grand savoir-faire.",
    href: "/services#reparation",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

function useCountdown(target: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) { setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return timeLeft;
}

const CHRISTMAS = new Date("2026-12-25T12:00:00");

export default function HomePage() {
  const countdown = useCountdown(CHRISTMAS);
  return (
    <>
      {/* Countdown Banner — Annonce Instagram Noël */}
      <div className="bg-navy-900 border-b border-gold-400/30 py-4 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <svg className="w-5 h-5 text-gold-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span className="text-gold-400 font-display text-sm tracking-widest uppercase">Une grosse annonce arrive sur Instagram</span>
          </div>
          <div className="flex items-center justify-center gap-4 sm:gap-8">
            {[
              { value: countdown.days, label: "Jours" },
              { value: countdown.hours, label: "Heures" },
              { value: countdown.minutes, label: "Minutes" },
              { value: countdown.seconds, label: "Secondes" },
            ].map(({ value, label }, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="font-display text-3xl sm:text-4xl font-semibold text-gold-400 tabular-nums">
                  {String(value).padStart(2, "0")}
                </span>
                <span className="text-cream/50 text-xs tracking-wider uppercase mt-1">{label}</span>
              </div>
            ))}
          </div>
          <a
            href="https://www.instagram.com/horeva_montres"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-cream/60 text-xs tracking-wider hover:text-gold-400 transition-colors"
          >
            @horeva_montres
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/hero.png"
            alt="HOREVA - Montres de luxe"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/85 via-navy-900/82 to-navy-900/88" />
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="absolute top-1/4 -left-20 w-96 h-96 border border-gold-400 rounded-full"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.05 }}
            transition={{ delay: 2.7, duration: 1 }}
            className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] border border-gold-400 rounded-full"
          />
        </div>

        {/* Content */}
        <div className="relative container-luxury text-center text-cream z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
          >
            <span className="inline-block text-gold-400 text-base md:text-lg tracking-[0.2em] font-medium mb-4 [text-shadow:0_2px_8px_rgba(0,0,0,0.5)]">
              BOUTIQUE À LIMOGES • LIVRAISON EN FRANCE
            </span>
            <a
              href={BOUTIQUE_GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-cream/90 hover:text-gold-400 text-sm md:text-base mb-6 underline-offset-4 hover:underline transition-colors [text-shadow:0_2px_8px_rgba(0,0,0,0.5)]"
              aria-label="Ouvrir l'adresse de la boutique dans Google Maps"
            >
              {BOUTIQUE_ADDRESS_SHORT}
            </a>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.8 }}
            className="font-display text-display-md md:text-display-lg lg:text-display-xl font-semibold mb-6 text-gold-400 [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]"
          >
            L&apos;Excellence
            <br />
            <span className="[text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">Horlogère</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.8 }}
            className="max-w-2xl mx-auto text-xl md:text-2xl text-cream leading-relaxed mb-10 [text-shadow:0_2px_8px_rgba(0,0,0,0.5)]"
          >
            Spécialiste de l&apos;achat, la vente, l&apos;estimation et la réparation
            de montres de luxe de seconde main. Une expertise au service de votre passion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.8, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="https://calendly.com/contact-montrehoreva"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Prendre rendez-vous
            </Link>
            <Link href="/montres" className="btn-outline-light">
              Découvrir nos montres
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-cream/30 rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1 h-2 bg-gold-400 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-cream">
        <div className="container-luxury">
          <SectionTitle
            subtitle="NOS SERVICES"
            title="Une expertise complète"
            description="Que vous souhaitiez acheter, vendre ou faire réparer votre montre de luxe, HOREVA vous accompagne avec professionnalisme et passion."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Watches Section */}
      <section className="section-padding bg-navy-900">
        <div className="container-luxury">
          <SectionTitle
            subtitle="COLLECTION"
            title="Montres en vedette"
            description="Découvrez notre sélection de pièces d'exception, soigneusement authentifiées et préparées."
            light
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mt-16">
            {featuredWatches.map((watch) => (
              <WatchCard key={watch.id} {...watch} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/montres" className="btn-secondary">
              Voir toutes nos montres
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-cream relative overflow-hidden">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&auto=format&fit=crop"
                  alt="Expert horloger HOREVA"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="absolute -bottom-8 -right-8 bg-navy-900 text-cream p-8 rounded-sm shadow-luxury"
              >
                <p className="font-display text-4xl font-semibold text-gold-400">5+</p>
                <p className="text-sm text-cream/70 mt-1">années d&apos;expertise</p>
              </motion.div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-gold-400 text-sm tracking-[0.2em] font-body">
                POURQUOI NOUS CHOISIR
              </span>
              <h2 className="font-display text-display-sm md:text-display-md font-semibold text-navy-900 mt-4 mb-6">
                La confiance au cœur de notre métier
              </h2>
              <p className="text-charcoal/70 leading-relaxed mb-8">
                Chez HOREVA, chaque montre raconte une histoire. Notre mission est de
                vous accompagner dans l&apos;acquisition ou la transmission de ces pièces
                d&apos;exception avec transparence et expertise.
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: "Expertise certifiée",
                    description: "Nos horlogers sont formés auprès des plus grandes maisons suisses.",
                  },
                  {
                    title: "Authenticité garantie",
                    description: "Chaque montre est rigoureusement vérifiée et certifiée authentique.",
                  },
                  {
                    title: "Prix transparents",
                    description: "Nos estimations sont justes et alignées sur le marché.",
                  },
                  {
                    title: "Service personnalisé",
                    description: "Un accompagnement sur-mesure pour chaque client.",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gold-400/20 flex items-center justify-center mt-1">
                      <svg
                        className="w-4 h-4 text-gold-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-navy-900">
                        {item.title}
                      </h3>
                      <p className="text-charcoal/70 text-sm mt-1">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-luxury">
          <SectionTitle
            subtitle="TÉMOIGNAGES"
            title="Ils nous font confiance"
            description="Découvrez les retours de nos clients satisfaits à travers toute la région."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.name} {...testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Zone Géographique Section */}
      <section className="section-padding bg-navy-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A24D' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container-luxury relative">
          <div className="max-w-4xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-gold-400 text-sm tracking-[0.2em] font-body mb-4"
            >
              ZONE D&apos;INTERVENTION
            </motion.span>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-display-sm md:text-display-md font-semibold text-cream mb-6"
            >
              Partout en France
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-cream/70 text-lg mb-8"
            >
              Nous intervenons partout en France : estimation, achat et vente.
              Rendez-vous possible à Limoges, livraison sécurisée ou déplacement selon vos besoins.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-4"
            >
              {["Paris", "Lyon", "Bordeaux", "Limoges", "Toulouse", "Nantes", "Marseille"].map(
                (city) => (
                  <span
                    key={city}
                    className="px-4 py-2 border border-gold-400/30 text-cream/80 text-sm rounded-sm"
                  >
                    {city}
                  </span>
                )
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12"
            >
              <Link
                href="https://calendly.com/contact-montrehoreva"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Planifier un déplacement
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1619134778706-7015533a6150?w=1920&auto=format&fit=crop"
            alt="Montre de luxe"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy-900/85" />
        </div>

        <div className="container-luxury relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-display-sm md:text-display-md font-semibold text-cream mb-6"
            >
              Prêt à faire estimer votre montre ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-cream/70 text-lg mb-8"
            >
              Contactez-nous pour une estimation gratuite et sans engagement.
              Notre équipe d&apos;experts est à votre disposition.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href="https://calendly.com/contact-montrehoreva"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Prendre rendez-vous
              </Link>
              <Link href="/contact" className="btn-outline-light">
                Nous contacter
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
