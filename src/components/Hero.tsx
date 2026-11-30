"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaPhone, FaArrowRight, FaWandMagicSparkles } from "react-icons/fa6";

export default function Hero() {
  return (
    <section className="relative flex min-h-[78svh] items-center overflow-hidden pb-12 pt-28 md:min-h-[85svh]">
      <Image
        src="/images/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(248,246,244,0.97),rgba(248,246,244,0.82),rgba(248,246,244,0.25))]" />

      <div className="container-custom px-5">
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-[var(--seafoam-soft)] px-4 py-2 text-sm font-bold text-[var(--gray-dark)]">
            <FaWandMagicSparkles className="text-[var(--seafoam)]" />
            Serving Hot Springs, Glenwood, Amity, Arkadelphia & nearby areas
          </p>

          <p className="font-script text-4xl text-[var(--pink)] md:text-5xl">Lyn & Lili’s Tidy House</p>
          <h1 className="mt-3 font-heading text-4xl font-bold leading-tight text-[var(--gray-dark)] md:text-6xl">
            Local House Cleaning in Hot Springs & Southwest Arkansas
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-black/70">
            Need a regular house cleaner, a one-time deep clean or help getting a rental ready? Our local team serves Hot Springs, Glenwood, Amity, Arkadelphia, Malvern and nearby communities. We bring our own cleaning supplies.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="#quote" className="btn-primary">
              Request a Quote <FaArrowRight />
            </a>
            <a href="tel:8702604536" className="btn-secondary">
              <FaPhone /> Call (870) 260-4536
            </a>
            <a href="sms:8702604536" className="btn-secondary">Text Us</a>
          </div>

          <p className="mt-5 text-sm font-semibold text-[var(--gray-dark)]">
            Find cleaning services near you:{" "}
            <Link
              href="/house-cleaning-hot-springs-ar"
              className="underline decoration-[var(--pink)] underline-offset-4 hover:text-[var(--pink)]"
            >
              Hot Springs
            </Link>{" · "}
            <Link href="/house-cleaning-glenwood-ar" className="underline underline-offset-4">Glenwood</Link>{" · "}
            <Link href="/house-cleaning-arkadelphia-ar" className="underline underline-offset-4">Arkadelphia</Link>{" · "}
            <Link href="/house-cleaning-amity-ar" className="underline underline-offset-4">Amity</Link>{" · "}
            <Link href="/house-cleaning-malvern-ar" className="underline underline-offset-4">Malvern</Link>
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold text-black/60">
            <span>Locally owned</span>
            <span>•</span>
            <span>Flexible scheduling</span>
            <span>•</span>
            <span>One-time or recurring</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}