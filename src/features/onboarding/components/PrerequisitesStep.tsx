/**
 * PrerequisitesStep — Tells users what they need before connecting.
 */
import { CheckCircle2, ExternalLink } from "lucide-react";

const prerequisites = [
  {
    label: "تثبيت OpenClaw",
    detail: "التثبيت عبر npm أو pnpm أو من المصدر",
    link: "https://docs.openclaw.ai",
    linkLabel: "وثائق التثبيت",
  },
  {
    label: "تشغيل البوابة",
    detail: "ابدأ باستخدام: openclaw gateway start",
    command: "openclaw gateway start",
  },
  {
    label: "رمز البوابة وعنوانها",
    detail: "موجود في ~/.openclaw/openclaw.json أو إعداداتك عن بعد",
  },
  {
    label: "Node.js 20+",
    detail: "مطلوب لتشغيل Claw3D محليًا",
    link: "https://nodejs.org",
    linkLabel: "تحميل Node.js",
  },
] as const;

export const PrerequisitesStep = () => (
  <div className="space-y-2.5">
    <p className="text-[13px] leading-5 text-white/70">
      تأكد من توفر هذه العناصر قبل الربط. إذا كان OpenClaw قيد التشغيل بالفعل،
      يمكنك تخطي هذه الخطوة.
    </p>

    <div className="space-y-1.5">
      {prerequisites.map(({ label, detail, ...rest }) => (
        <div
          key={label}
          className="flex gap-2.5 rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2"
        >
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/30" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-white">{label}</p>
            <p className="mt-0.5 text-[10px] leading-4 text-white/55">{detail}</p>
            {"command" in rest ? (
              <code className="mt-1 block rounded bg-black/40 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                {rest.command}
              </code>
            ) : null}
            {"link" in rest && rest.link ? (
              <a
                href={rest.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 text-[10px] leading-4 text-amber-300 hover:text-amber-200"
              >
                {rest.linkLabel ?? "اعرف المزيد"}
                <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
          </div>
        </div>
      ))}
    </div>

    <p className="text-[10px] leading-4 text-white/40">
      تحتاج مساعدة؟ تحقق من{" "}
      <a
        href="https://docs.openclaw.ai"
        target="_blank"
        rel="noopener noreferrer"
        className="text-amber-300/70 hover:text-amber-200"
      >
        docs.openclaw.ai
      </a>{" "}
      أو{" "}
      <a
        href="https://discord.com/invite/clawd"
        target="_blank"
        rel="noopener noreferrer"
        className="text-amber-300/70 hover:text-amber-200"
      >
        انضمام إلى Discord
      </a>
      .
    </p>
  </div>
);
