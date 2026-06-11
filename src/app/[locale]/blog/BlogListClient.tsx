"use client";

import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

const POST_KEYS = ["post1", "post2", "post3"] as const;

export default function BlogListClient() {
  const t = useTranslations("blog");
  const locale = useLocale();
  const prefix = locale === "ar" ? "" : `/${locale}`;

  return (
    <div className="bg-[#f8f8f8] section-padding min-h-screen">
      <div className="container-page">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-[32px] md:text-[48px] font-extrabold text-[#222222] tracking-tight mb-6">
            {t("title")}
          </h1>
          <p className="text-[#6a6a6a] text-[16px] md:text-[18px] leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POST_KEYS.map((key) => {
            const slug = t(`${key}.slug`);
            return (
              <Link
                key={key}
                href={`${prefix}/blog/${slug}`}
                className="bg-white rounded-[20px] p-0 overflow-hidden card-shadow hover:card-shadow-hover transition-shadow duration-300 group flex flex-col"
              >
                <div className="p-8 flex flex-col flex-grow">
                  <h2 className="text-[20px] font-bold text-[#222222] mb-4 group-hover:text-[#E63946] transition-colors line-clamp-2 leading-tight tracking-tight">
                    {t(`${key}.title`)}
                  </h2>
                  <p className="text-[#6a6a6a] text-[15px] leading-relaxed mb-4 line-clamp-3">
                    {t(`${key}.excerpt`)}
                  </p>
                  <div className="mt-auto pt-4 flex items-center text-[#E63946] font-semibold text-[15px] group-hover:gap-2 transition-all">
                    {t("readMore")} <span className="text-[18px] ml-1">&rarr;</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
