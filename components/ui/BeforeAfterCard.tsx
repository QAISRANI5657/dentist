"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { fadeInUp } from "@/lib/animations";
import { getBasePath } from "@/lib/utils";

interface BeforeAfterCardProps {
  title: string;
  category: string;
  before: string;
  after: string;
}

function GalleryImage({ src, alt }: { src: string; alt: string }) {
  const [error, setError] = useState(false);
  const imageSrc = getBasePath(src);

  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-50 to-slate-100 p-4 text-center text-xs text-slate-500">
        {alt}
      </div>
    );
  }

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      className="object-cover transition-transform duration-500 group-hover:scale-105"
      sizes="(max-width: 768px) 50vw, 200px"
      unoptimized
      onError={() => setError(true)}
    />
  );
}

export function BeforeAfterCard({
  title,
  category,
  before,
  after,
}: BeforeAfterCardProps) {
  return (
    <motion.article
      variants={fadeInUp}
      className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-card transition-shadow hover:shadow-card-hover"
    >
      <div className="relative grid grid-cols-2">
        <div className="relative aspect-square overflow-hidden">
          <GalleryImage src={before} alt={`${title} before treatment`} />
          <span className="absolute left-2 top-2 rounded-full bg-slate-900/70 px-2 py-1 text-xs font-semibold text-white">
            Before
          </span>
        </div>
        <div className="relative aspect-square overflow-hidden">
          <GalleryImage src={after} alt={`${title} after treatment`} />
          <span className="absolute left-2 top-2 rounded-full bg-sky-500 px-2 py-1 text-xs font-semibold text-white">
            After
          </span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">
          {category}
        </p>
        <h3 className="mt-1 font-bold text-slate-900">{title}</h3>
      </div>
    </motion.article>
  );
}
