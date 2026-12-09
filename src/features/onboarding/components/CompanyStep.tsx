import { Building2, Sparkles, Users, Wand2 } from "lucide-react";

export type CompanyStepProps = {
  connected: boolean;
  agentCount: number;
  onOpenCompanyBuilder: () => void;
};

export const CompanyStep = ({
  connected,
  agentCount,
  onOpenCompanyBuilder,
}: CompanyStepProps) => {
  const canOpenBuilder = connected && agentCount > 0;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-4 py-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/15">
            <Building2 className="h-5 w-5 text-amber-300" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-white">
              ابدأ شركتك بالذكاء الاصطناعي
            </p>
            <p className="text-xs leading-5 text-white/60">
              صف ما تفعله شركتك ويمكن لـ Claw3D تحويل ذلك إلى هيكل تنظيمي كامل
              مع وكلاء متخصصين، وملفات عمل، وتعليمات الأدوار.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3">
        {[
          {
            icon: Sparkles,
            title: "تحسين المذكرة",
            description: "استخدم وقت التشغيل المتصل لديك لتحسين موجه الشركة.",
          },
          {
            icon: Users,
            title: "إنشاء الفريق",
            description: "احصل على مخطط تنظيمي عملي مع الأدوار والمسؤوليات والتسليمات.",
          },
          {
            icon: Wand2,
            title: "إنشاء كل شيء",
            description: "اكتب ملفات الوكلاء وأنشئ الفريق مباشرة في وقت التشغيل المتصل.",
          },
        ].map(({ icon: Icon, title, description }) => (
          <div key={title} className="rounded-md border border-white/8 bg-white/[0.02] px-3 py-3">
            <Icon className="h-4 w-4 text-white/70" />
            <p className="mt-2 text-[11px] font-semibold text-white">{title}</p>
            <p className="mt-1 text-[10px] leading-4 text-white/45">{description}</p>
          </div>
        ))}
      </div>

      <div className="pt-4">
        {canOpenBuilder ? (
          <div className="flex justify-center">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-xs font-semibold text-[#1a1206] transition-colors hover:bg-amber-400"
              onClick={onOpenCompanyBuilder}
            >
              <Sparkles className="h-3.5 w-3.5" />
              افتح منشئ الشركة
            </button>
          </div>
        ) : (
          <div className="rounded-md border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-xs text-amber-100/80">
            يرجى الاتصال بوقت التشغيل وتوفير وكيل تخطيط واحد على الأقل لإنشاء الشركة
            باستخدام الذكاء الاصطناعي.
          </div>
        )}
      </div>
    </div>
  );
};
