/**
 * WelcomeStep — First onboarding screen introducing Claw3D.
 */
import { Building2, Eye, MessageSquare, Users } from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "مراقبة الوكلاء",
    description: "شاهد وكلاء الذكاء الاصطناعي في الوقت الفعلي داخل مكتب ثلاثي الأبعاد مشترك",
  },
  {
    icon: Users,
    title: "إدارة أسطول الوكلاء",
    description: "أنشئ وConfigure وراقب الوكلاء من مكان واحد",
  },
  {
    icon: MessageSquare,
    title: "الدردشة والموافقة",
    description: "تحدث مع الوكلاء، واعتمد أوامر التنفيذ، وراجع أعمالهم",
  },
  {
    icon: Building2,
    title: "بناء مكتبك",
    description: "خصص الغرف والمكاتب وتخطيط المكتب بأكمله",
  },
] as const;

export const WelcomeStep = () => (
  <div className="space-y-5">
    <div className="space-y-2">
      <p className="text-sm leading-relaxed text-white/80">
        يحول Claw3D أتمتة الذكاء الاصطناعي الخاصة بك إلى{" "}
        <span className="font-medium text-white">مكان عمل مرئي</span> — مكتب
        يتعاون فيه وكلاء الذكاء الاصطناعي، ويبرمجون، ويختبرون، وينفذون
        المهام في بيئة ثلاثية الأبعاد مشتركة.
      </p>
      <p className="text-sm text-white/60">
        سيساعدك هذا المعالج على ربط بوابة وقت التشغيل الخاصة بك والبدء في
        حوالي دقيقتين.
      </p>
    </div>

    <div className="grid grid-cols-2 gap-3">
      {features.map(({ icon: Icon, title, description }) => (
        <div
          key={title}
          className="rounded-lg border border-white/8 bg-white/[0.03] px-3.5 py-3"
        >
          <div className="flex items-center gap-2">
            <Icon className="h-4 w-4 shrink-0 text-amber-300" />
            <span className="text-xs font-semibold text-white">{title}</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-snug text-white/55">
            {description}
          </p>
        </div>
      ))}
    </div>
  </div>
);
