/**
 * AgentsStep — Shows discovered agents after gateway connection.
 */
import { Bot, Users, WifiOff } from "lucide-react";

export type AgentsStepProps = {
  agentCount: number;
  connected: boolean;
};

export const AgentsStep = ({ agentCount, connected }: AgentsStepProps) => {
  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-8">
        <WifiOff className="h-8 w-8 text-white/30" />
        <p className="text-sm text-white/60">
          يرجى الاتصال ببوابتك أولاً لاكتشاف الوكلاء.
        </p>
      </div>
    );
  }

  if (agentCount === 0) {
    return (
      <div className="space-y-4">
        <div className="flex flex-col items-center justify-center gap-3 py-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
            <Bot className="h-6 w-6 text-white/40" />
          </div>
          <p className="text-sm font-medium text-white">لم يتم العثور على وكلاء</p>
          <p className="max-w-xs text-center text-xs text-white/55">
            بوابتك متصلة، ولكن لم يتم تكوين أي وكلاء بعد. يمكنك إنشاء وكلاء من
            شريط أسطول Claw3D بعد إكمال هذا المعالج.
          </p>
        </div>

        <div className="rounded-lg border border-white/8 bg-white/[0.02] px-4 py-3">
          <p className="text-xs font-medium text-white/80">البدء السريع:</p>
          <ol className="mt-2 space-y-1.5 text-[11px] text-white/55">
            <li>1. انقر على زر + في شريط الأسطول الجانبي</li>
            <li>2. اختر اسمًا ونموذجًا للوكيلك</li>
            <li>3. Configure المهارات والشخصية</li>
            <li>4. شاهد وكيلنا يظهر على مكتبه!</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-lg border border-amber-500/20 bg-amber-500/10 px-4 py-3">
        <Users className="h-5 w-5 text-amber-300" />
        <div>
          <p className="text-sm font-semibold text-white">
            {agentCount} وكيل{agentCount !== 1 ? "ون" : ""} تم اكتشافهم
          </p>
          <p className="text-[11px] text-white/55">
            فريقك الذكي جاهز وينتظرك في المكتب.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium text-white/70">
          ما يمكنك فعله مع الوكلاء:
        </p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: "الدردشة", desc: "إرسال الرسائل والحصول على ردود" },
            { label: "الموافقة", desc: "مراجعة واعتماد أوامر التنفيذ" },
            { label: "التكوين", desc: "تعديل ملفات الدماغ والإعدادات" },
            { label: "المراقبة", desc: "مراقبة نشاط وقت التشغيل في الوقت الفعلي" },
          ].map(({ label, desc }) => (
            <div
              key={label}
              className="rounded-md border border-white/5 bg-white/[0.02] px-3 py-2"
            >
              <p className="text-[11px] font-semibold text-white">{label}</p>
              <p className="text-[10px] text-white/45">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
