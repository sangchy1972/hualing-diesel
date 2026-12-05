"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/lib/use-translation";
import { FileDown, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const { t } = useTranslation();

  const timeline = [
    { year: "2020", event: t("about.timeline2020") },
    { year: "2021", event: t("about.timeline2021") },
    { year: "2022", event: t("about.timeline2022") },
    { year: "2023", event: t("about.timeline2023") },
    { year: "2024", event: t("about.timeline2024") },
  ];

  const facilities = [
    {
      image: "/images/factory/cnc-manufacturing.jpg",
      title: t("about.factory"),
      desc: t("about.factoryDesc"),
    },
    {
      image: "/images/factory/test-bench.jpg",
      title: t("about.testing"),
      desc: t("about.testingDesc"),
    },
    {
      image: "/images/factory/export-warehouse.jpg",
      title: t("about.warehouse"),
      desc: t("about.warehouseDesc"),
    },
  ];

  const equipmentList = [
    t("about.equipCnc"),
    t("about.equipTest"),
    t("about.equipMeasure"),
    t("about.equipCleanRoom"),
    t("about.equipSurface"),
  ];

  const stats = [
    { value: "2020", label: t("hero.stats.years") },
    { value: "47+", label: t("hero.stats.products") },
    { value: "100%", label: t("hero.stats.countries") },
    { value: "12 Mo", label: t("hero.stats.satisfaction") },
  ];

  const teams = [
    { num: "01", title: t("about.engineeringTeam"), desc: t("about.engineeringTeamDesc") },
    { num: "02", title: t("about.qualityTeam"), desc: t("about.qualityTeamDesc") },
    { num: "03", title: t("about.exportTeam"), desc: t("about.exportTeamDesc") },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Industrial Photo Hero */}
      <section className="relative bg-primary-dark text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/factory/cnc-manufacturing.jpg"
            alt="Precision diesel fuel injection manufacturing"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#050E1A]/82" aria-hidden="true" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="max-w-3xl">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400 mb-3">
              JIUJIANG HUALING CO., LTD.
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {t("about.title")}
            </h1>
            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              {t("about.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview + Real Calibration Lab Photo */}
      <section className="py-16 bg-bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-slate-700 leading-relaxed text-base mb-8">
                {t("about.companyIntro")}
              </p>
              <div className="space-y-6 border-t border-border pt-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-1.5">
                    {t("about.mission")}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed">
                    {t("about.missionText")}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-primary mb-1.5">
                    {t("about.vision")}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed">
                    {t("about.visionText")}
                  </p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="/Jiujiang_Hualing_Official_Company_Profile_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-5 py-2.5 rounded-md text-sm font-medium transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Company Profile (PDF)</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-border hover:border-primary text-text px-5 py-2.5 rounded-md text-sm font-medium transition-colors"
                >
                  <span>{t("nav.contact")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-md overflow-hidden border border-border shadow-sm">
              <Image
                src="/images/factory/test-bench.jpg"
                alt="100% OEM-spec diesel injection pump test bench calibration"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Facilities (Real Photography) */}
      <section className="py-16 bg-bg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2">
              {t("about.quality")}
            </h2>
            <p className="text-sm text-text-light leading-relaxed">
              {t("about.qualityText")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilities.map((f) => (
              <div
                key={f.title}
                className="bg-bg-white rounded-md border border-border overflow-hidden"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={f.image}
                    alt={f.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-text mb-1.5">{f.title}</h3>
                  <p className="text-sm text-text-light leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing Equipment & Key Facts */}
      <section className="py-16 bg-bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-4">
                {t("about.equipment")}
              </h2>
              <p className="text-sm text-text-light leading-relaxed mb-6">
                {t("about.equipmentText")}
              </p>
              <div className="space-y-3">
                {equipmentList.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-accent shrink-0" />
                    <span className="text-sm text-text font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-bg border border-border border-t-2 border-t-primary rounded-md p-6"
                >
                  <div className="text-2xl md:text-3xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-light mt-1.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline & Teams */}
      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <h2 className="text-2xl font-bold text-text tracking-tight mb-8">
              {t("about.journey")}
            </h2>
            <div className="space-y-0">
              {timeline.map((item) => (
                <div
                  key={item.year}
                  className="flex gap-6 py-4 border-b border-border items-baseline"
                >
                  <div className="font-mono font-bold text-primary text-sm w-12 shrink-0">
                    {item.year}
                  </div>
                  <div className="text-sm text-slate-700">{item.event}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-text tracking-tight mb-3">
              {t("about.team")}
            </h2>
            <p className="text-sm text-text-light mb-8 leading-relaxed">
              {t("about.teamDesc")}
            </p>
            <div className="space-y-5">
              {teams.map((team) => (
                <div
                  key={team.title}
                  className="bg-bg-white border border-border rounded-md p-5 flex gap-4 items-start"
                >
                  <div className="font-mono text-xs font-bold text-accent pt-0.5">
                    {team.num}
                  </div>
                  <div>
                    <h3 className="font-bold text-text text-sm mb-1">{team.title}</h3>
                    <p className="text-xs text-text-light leading-relaxed">{team.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
