"use client";

import Image from "next/image";
import { useTranslation } from "@/lib/use-translation";
import {
  Shield,
  Eye,
  Cog,
  Target,
  Users,
  Award,
  Factory,
  Microscope,
  Warehouse,
} from "lucide-react";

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
    { icon: Factory, title: t("about.factory"), desc: t("about.factoryDesc") },
    { icon: Microscope, title: t("about.testing"), desc: t("about.testingDesc") },
    { icon: Warehouse, title: t("about.warehouse"), desc: t("about.warehouseDesc") },
  ];

  const equipmentList = [
    t("about.equipCnc"),
    t("about.equipTest"),
    t("about.equipMeasure"),
    t("about.equipCleanRoom"),
    t("about.equipSurface"),
  ];

  const stats = [
    { value: "5+", label: t("about.statYears") },
    { value: "47+", label: t("about.statProducts") },
    { value: "30+", label: t("about.statCountries") },
    { value: "50+", label: t("about.statClients") },
  ];

  const teams = [
    {
      icon: Cog,
      title: t("about.engineeringTeam"),
      desc: t("about.engineeringTeamDesc"),
    },
    {
      icon: Shield,
      title: t("about.qualityTeam"),
      desc: t("about.qualityTeamDesc"),
    },
    {
      icon: Users,
      title: t("about.exportTeam"),
      desc: t("about.exportTeamDesc"),
    },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              {t("about.title")}
            </h1>
            <p className="text-lg text-blue-200">{t("about.subtitle")}</p>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-text-light leading-relaxed text-base mb-8">
                {t("about.companyIntro")}
              </p>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-5 h-5 text-accent" />
                    <h3 className="text-lg font-semibold text-text">
                      {t("about.mission")}
                    </h3>
                  </div>
                  <p className="text-text-light text-sm leading-relaxed">
                    {t("about.missionText")}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-5 h-5 text-accent" />
                    <h3 className="text-lg font-semibold text-text">
                      {t("about.vision")}
                    </h3>
                  </div>
                  <p className="text-text-light text-sm leading-relaxed">
                    {t("about.visionText")}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl flex items-center justify-center min-h-[400px] p-8">
              <Image
                src="/logo.png"
                alt="Jiujiang Hualing Company Logo"
                width={400}
                height={200}
                className="max-w-full h-auto object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quality & Facilities */}
      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-text mb-2">
              {t("about.quality")}
            </h2>
            <p className="text-text-light max-w-2xl mx-auto">
              {t("about.qualityText")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilities.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="bg-bg-white rounded-xl border border-border p-6 text-center hover:shadow-md transition-shadow"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-text mb-2">{f.title}</h3>
                  <p className="text-sm text-text-light">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Manufacturing Equipment */}
      <section className="py-16 bg-bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-text mb-4">
                {t("about.equipment")}
              </h2>
              <p className="text-text-light leading-relaxed mb-6">
                {t("about.equipmentText")}
              </p>
              <div className="space-y-3">
                {equipmentList.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full shrink-0" />
                    <span className="text-sm text-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-bg-white rounded-xl p-4 text-center"
                  >
                    <div className="text-2xl font-bold text-primary">
                      {stat.value}
                    </div>
                    <div className="text-xs text-text-light">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-bg">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-text mb-10 text-center">
            {t("about.journey")}
          </h2>
          <div className="max-w-2xl mx-auto">
            {timeline.map((item, index) => (
              <div key={item.year} className="flex gap-4 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {item.year.slice(2)}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <div className="font-semibold text-text">{item.year}</div>
                  <div className="text-sm text-text-light">{item.event}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-text mb-4">
            {t("about.team")}
          </h2>
          <p className="text-text-light max-w-xl mx-auto mb-8">
            {t("about.teamDesc")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {teams.map((team) => {
              const Icon = team.icon;
              return (
                <div key={team.title} className="p-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-text mb-1">
                    {team.title}
                  </h3>
                  <p className="text-sm text-text-light">{team.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
