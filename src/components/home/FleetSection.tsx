"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

// 📸 Liste des photos du carousel.
// Pour ajouter une photo : uploade le fichier dans public/images/
// puis ajoute son chemin "/images/mon-fichier.jpg" dans ce tableau.
// Si un fichier n'existe pas encore, son slide est automatiquement masqué.
const FLEET_PHOTOS = [
  "/images/ambulance-1.webp",
  "/images/ambulance-2.webp",
  "/images/ambulance-3.webp",
  "/images/ambulance-4.jpg",
];

export default function FleetSection() {
  const t = useTranslations("fleet");

  // On retire automatiquement les photos qui ne se chargent pas (pas encore uploadées)
  const [photos, setPhotos] = useState<string[]>(FLEET_PHOTOS);
  const [current, setCurrent] = useState(0);

  const total = photos.length;

  const next = useCallback(() => {
    setCurrent((c) => (total === 0 ? 0 : (c + 1) % total));
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((c) => (total === 0 ? 0 : (c - 1 + total) % total));
  }, [total]);

  const handleImageError = useCallback((src: string) => {
    setPhotos((prev) => prev.filter((p) => p !== src));
  }, []);

  // Garde l'index valide si la liste de photos change
  useEffect(() => {
    setCurrent((c) => (total === 0 ? 0 : Math.min(c, total - 1)));
  }, [total]);

  // Défilement automatique (toutes les 5 secondes)
  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, total]);

  return (
    <section className="section-padding bg-white border-b border-gray-100" id="fleet">
      <div className="container-page">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[40px] font-extrabold text-dark tracking-[-0.02em] mb-4">
            {t("title")}
          </h2>
          <p className="text-[18px] text-[#6a6a6a] max-w-2xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Fleet Carousel Container */}
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-[32px] overflow-hidden card-shadow group">
            {/* Slides */}
            <div className="relative h-[400px] md:h-[600px]">
              {photos.map((src, index) => (
                <Image
                  key={src}
                  src={src}
                  alt={`${t("imageAlt")} ${index + 1}`}
                  width={1200}
                  height={600}
                  onError={() => handleImageError(src)}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 1200px"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                    index === current ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                />
              ))}
            </div>

            {/* Overlay with info badges */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D3557]/80 via-transparent to-transparent opacity-90 pointer-events-none"></div>
            <div className="absolute bottom-0 inset-x-0 p-8 md:p-12 pointer-events-none">
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <div className="bg-white/20 backdrop-blur-md rounded-full px-5 py-2.5 text-white text-[14px] font-semibold">
                  {t("badge1")}
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-full px-5 py-2.5 text-white text-[14px] font-semibold">
                  {t("badge2")}
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-full px-5 py-2.5 text-white text-[14px] font-semibold">
                  {t("badge3")}
                </div>
              </div>
            </div>

            {/* Navigation arrows (affichées seulement s'il y a plusieurs photos) */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Photo précédente"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/30 hover:bg-white/50 backdrop-blur-md flex items-center justify-center text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Photo suivante"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/30 hover:bg-white/50 backdrop-blur-md flex items-center justify-center text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}

            {/* Dots */}
            {total > 1 && (
              <div className="absolute bottom-5 inset-x-0 flex justify-center gap-2.5 z-10">
                {photos.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setCurrent(index)}
                    aria-label={`Aller à la photo ${index + 1}`}
                    className={`h-2.5 rounded-full transition-all ${
                      index === current ? "w-7 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Fleet Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-10">
            <div className="bg-[#f8f8f8] rounded-[20px] p-8 card-shadow-hover transition-shadow text-center">
              <div className="w-14 h-14 bg-urgent/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-6 h-6 text-urgent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-bold text-[18px] text-[#222222] mb-2">{t("feature1Title")}</h3>
              <p className="text-[#6a6a6a] text-[15px] leading-relaxed">{t("feature1Text")}</p>
            </div>
            <div className="bg-[#f8f8f8] rounded-[20px] p-8 card-shadow-hover transition-shadow text-center">
              <div className="w-14 h-14 bg-medical/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-6 h-6 text-medical" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-[18px] text-[#222222] mb-2">{t("feature2Title")}</h3>
              <p className="text-[#6a6a6a] text-[15px] leading-relaxed">{t("feature2Text")}</p>
            </div>
            <div className="bg-[#f8f8f8] rounded-[20px] p-8 card-shadow-hover transition-shadow text-center">
              <div className="w-14 h-14 bg-urgent/10 rounded-full flex items-center justify-center mx-auto mb-5">
                <svg className="w-6 h-6 text-urgent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-bold text-[18px] text-[#222222] mb-2">{t("feature3Title")}</h3>
              <p className="text-[#6a6a6a] text-[15px] leading-relaxed">{t("feature3Text")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
