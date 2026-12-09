import { useMemo, useState } from "react";
import { Check, Copy, Eye, EyeOff } from "lucide-react";
import type { GatewayStatus } from "@/lib/gateway/GatewayClient";
import { isLocalGatewayUrl } from "@/lib/gateway/local-gateway";
import type { StudioGatewayAdapterType, StudioGatewaySettings } from "@/lib/studio/settings";
import { RunningAvatarLoader } from "@/features/agents/components/RunningAvatarLoader";

type GatewayConnectScreenProps = {
  gatewayUrl: string;
  token: string;
  selectedAdapterType: StudioGatewayAdapterType;
  activeAdapterType: StudioGatewayAdapterType;
  localGatewayDefaults: StudioGatewaySettings | null;
  status: GatewayStatus;
  error: string | null;
  showApprovalHint: boolean;
  onGatewayUrlChange: (value: string) => void;
  onTokenChange: (value: string) => void;
  onAdapterTypeChange: (value: StudioGatewayAdapterType) => void;
  onUseLocalDefaults: () => void;
  onConnect: () => void;
};

const resolveLocalGatewayPort = (gatewayUrl: string): number => {
  try {
    const parsed = new URL(gatewayUrl);
    const port = Number(parsed.port);
    if (Number.isFinite(port) && port > 0) return port;
  } catch {}
  return 18789;
};

export const GatewayConnectScreen = ({
  gatewayUrl,
  token,
  selectedAdapterType,
  activeAdapterType,
  localGatewayDefaults,
  status,
  error,
  showApprovalHint,
  onGatewayUrlChange,
  onTokenChange,
  onAdapterTypeChange,
  onUseLocalDefaults,
  onConnect,
}: GatewayConnectScreenProps) => {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [showToken, setShowToken] = useState(false);
  const tokenOptional =
    selectedAdapterType === "hermes" ||
    selectedAdapterType === "demo" ||
    selectedAdapterType === "local" ||
    selectedAdapterType === "claw3d" ||
    selectedAdapterType === "custom";
  const isLocal = useMemo(() => isLocalGatewayUrl(gatewayUrl), [gatewayUrl]);
  const localPort = useMemo(() => resolveLocalGatewayPort(gatewayUrl), [localPort]);
  const localGatewayCommand = useMemo(
    () => `npx openclaw gateway run --bind loopback --port ${localPort} --verbose`,
    [localPort]
  );
  const localGatewayCommandPnpm = useMemo(
    () => `pnpm openclaw gateway run --bind loopback --port ${localPort} --verbose`,
    [localPort]
  );
  const localDemoCommand = useMemo(
    () => `npm run demo-gateway`,
    []
  );
  const useDemoPreset = () => {
    onAdapterTypeChange("demo");
  };
  const useHermesPreset = () => {
    onAdapterTypeChange("hermes");
  };
  const useOpenClawPreset = () => {
    onAdapterTypeChange("openclaw");
  };
  const useCustomPreset = () => {
    onAdapterTypeChange("custom");
  };
  const useLocalPreset = () => {
    onAdapterTypeChange("local");
  };
  const useClaw3dPreset = () => {
    onAdapterTypeChange("claw3d");
  };
  const statusCopy = useMemo(() => {
    if (status === "connecting" && isLocal) {
      return `تم اكتشاف بوابة محلية على المنفذ ${localPort}. جاري الاتصال…`;
    }
    if (status === "connecting") {
      return "جاري الاتصال بالبوابة البعيدة…";
    }
    if (isLocal) {
      return "لم يتم العثور على بوابة محلية.";
    }
    return "غير متصل ببوابة.";
  }, [isLocal, localPort, status]);
  const selectedAdapterHint = useMemo(() => {
    switch (selectedAdapterType) {
      case "openclaw":
        return "OpenClaw هو مسار البوابة الغني بالموفرين. استخدم هذا عندما تريد توجيه الموفر/النموذج المنفصل الذي يديره OpenClaw نفسه.";
      case "hermes":
        return "Hermes هو مسار وقت تشغيل الوكيل مع تدفق الحساب/الموفر الخاص به خلف البوابة.";
      case "demo":
        return "يمكن للتجربة العودة إلى وكيل رئيسي محلي، أو الاتصال بالبوابة الوهمية المرفقة للردود المتدفقة.";
      case "local":
        return "يتوقع وقت التشغيل المحلي حدًا مباشرًا HTTP للوقت运行/المنسق، وليس كتالوج موفرين.";
      case "claw3d":
        return "يحافظ وقت تشغيل Claw3D على اتفاقيات نسخ Claw3D فوق التماس المباشر لوقت التشغيل.";
      case "custom":
      default:
        return "Custom هو التماس المباشر العام لوقت التشغيل. استخدمه للمنظمات المتوافقة، وليس لتدفقات المصادقة الخاصة بالموفرين.";
    }
  }, [selectedAdapterType]);
  const connectDisabled = status === "connecting";
  const connectLabel = connectDisabled ? "جاري الاتصال…" : "اتصال";
  const statusDotClass =
    status === "connected"
      ? "ui-dot-status-connected"
      : status === "connecting"
        ? "ui-dot-status-connecting"
        : "ui-dot-status-disconnected";

  const copyLocalCommand = async () => {
    try {
      await navigator.clipboard.writeText(localGatewayCommand);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 1200);
    } catch {
      setCopyStatus("failed");
      window.setTimeout(() => setCopyStatus("idle"), 1800);
    }
  };

  const commandField = (
    <div className="space-y-1.5">
      <div className="ui-command-surface flex items-center gap-2 rounded-md px-3 py-2">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[12px] text-[var(--command-fg)]">
          {localGatewayCommand}
        </code>
        <button
          type="button"
          className="ui-btn-icon ui-command-copy h-7 w-7 shrink-0"
          onClick={copyLocalCommand}
          aria-label="نسخ أمر البوابة المحلية"
          title="نسخ الأمر"
        >
          {copyStatus === "copied" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
      </div>
      {copyStatus === "copied" ? (
        <p className="text-xs text-muted-foreground">تم النسخ</p>
      ) : copyStatus === "failed" ? (
        <p className="ui-text-danger text-xs">تعذر نسخ الأمر.</p>
      ) : (
        <p className="text-xs leading-snug text-muted-foreground">
          في نسخة المصدر، استخدم <span className="font-mono text-foreground">{localGatewayCommandPnpm}</span>.
        </p>
      )}
    </div>
  );

  const remoteForm = (
    <div className="mt-2.5 flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-[11px] font-medium text-foreground/90">
        عنوان المنبع
        <input
          className="ui-input h-10 rounded-md px-4 font-sans text-sm text-foreground outline-none"
          type="text"
          value={gatewayUrl}
          onChange={(event) => onGatewayUrlChange(event.target.value)}
          placeholder="wss://بوابتك.example.com"
          spellCheck={false}
        />
      </label>

      <div className="space-y-0.5 text-xs text-muted-foreground">
        <p className="font-medium text-foreground">تستخدم تيلسكيل؟</p>
        <p>
          العنوان: <span className="font-mono">wss://&lt;مضيف تيلسكيل الخاص بك&gt;</span>
        </p>
      </div>

      <label className="flex flex-col gap-1 text-[11px] font-medium text-foreground/90">
        {tokenOptional ? "رمز المنبع (اختياري)" : "رمز المنبع"}
        <div className="relative">
          <input
            className="ui-input h-10 w-full rounded-md px-4 pr-10 font-sans text-sm text-foreground outline-none"
            type={showToken ? "text" : "password"}
            value={token}
            onChange={(event) => onTokenChange(event.target.value)}
            placeholder={tokenOptional ? "رمز اختياري" : "رمز البوابة"}
            spellCheck={false}
          />
          <button
            type="button"
            className="ui-btn-icon absolute inset-y-0 right-1 my-auto h-8 w-8 border-transparent bg-transparent text-muted-foreground hover:bg-transparent hover:text-foreground"
            aria-label={showToken ? "إخفاء الرمز" : "إظهار الرمز"}
            onClick={() => setShowToken((prev) => !prev)}
          >
            {showToken ? (
              <EyeOff className="h-4 w-4 transition-transform duration-150" />
            ) : (
              <Eye className="h-4 w-4 transition-transform duration-150" />
            )}
          </button>
        </div>
      </label>

      <button
        type="button"
        className="ui-btn-primary mt-1 h-11 w-full px-4 text-xs font-semibold tracking-[0.05em] disabled:cursor-not-allowed disabled:opacity-60"
        onClick={onConnect}
        disabled={connectDisabled || !gatewayUrl.trim()}
      >
        {connectLabel}
      </button>

      {status === "connecting" ? (
        <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <RunningAvatarLoader size={16} trackWidth={32} inline />
          جاري الاتصال…
        </div>
      ) : null}
      {error ? <p className="ui-text-danger text-xs leading-snug">{error}</p> : null}
      {showApprovalHint && selectedAdapterType === "openclaw" ? (
        <div className="rounded-md border border-border bg-muted/40 px-3 py-3 text-xs text-muted-foreground">
          <p className="leading-snug">
            إذا لم تنجح محاولة الاتصال الأولى، انتقل إلى جهاز OpenClaw الخاص بك واعتمد هذا الجهاز:
          </p>
          <code className="mt-2 block overflow-x-auto whitespace-nowrap rounded-md bg-[var(--command-bg)] px-2.5 py-2 font-mono text-[11px] text-[var(--command-fg)]">
            openclaw devices approve --latest
          </code>
        </div>
      ) : null}
    </div>
  );

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-[820px] flex-1 flex-col gap-5">
      <div className="ui-card px-4 py-2">
        <div className="flex items-center gap-2">
          {status === "connecting" ? (
            <RunningAvatarLoader size={18} trackWidth={36} inline />
          ) : (
            <span className={`h-2.5 w-2.5 ${statusDotClass}`} />
          )}
          <p className="text-sm font-semibold text-foreground">{statusCopy}</p>
        </div>
      </div>

      <div className="ui-card px-4 py-5 sm:px-6">
        <div>
          <p className="font-mono text-[10px] font-medium tracking-[0.06em] text-muted-foreground">
            البوابة البعيدة (موصى به)
          </p>
          <p className="mt-2 text-sm text-foreground/90">
            اختر خلفية، ثم اتصل بعنوان بوابتها.
          </p>
          <p className="mt-1 font-mono text-[11px] text-muted-foreground">
            الخلفية المختارة: {selectedAdapterType} | الخلفية النشطة: {activeAdapterType}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            تحتفظ كل خلفية بعنوانها ورمزها المحفوظين.
          </p>
          <p className="mt-2 text-xs leading-snug text-muted-foreground">
            {selectedAdapterHint}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="ui-btn-secondary px-3 py-1.5 text-[11px] font-semibold tracking-[0.05em]"
              onClick={useDemoPreset}
            >
              خلفية تجريبية
            </button>
            <button
              type="button"
              className="ui-btn-secondary px-3 py-1.5 text-[11px] font-semibold tracking-[0.05em]"
              onClick={useHermesPreset}
            >
              خلفية Hermes
            </button>
            <button
              type="button"
              className="ui-btn-secondary px-3 py-1.5 text-[11px] font-semibold tracking-[0.05em]"
              onClick={useLocalPreset}
            >
              وقت تشغيل محلي
            </button>
            <button
              type="button"
              className="ui-btn-secondary px-3 py-1.5 text-[11px] font-semibold tracking-[0.05em]"
              onClick={useClaw3dPreset}
            >
              وقت تشغيل Claw3D
            </button>
            <button
              type="button"
              className="ui-btn-secondary px-3 py-1.5 text-[11px] font-semibold tracking-[0.05em]"
              onClick={useCustomPreset}
            >
              خلفية مخصصة
            </button>
            <button
              type="button"
              className="ui-btn-secondary px-3 py-1.5 text-[11px] font-semibold tracking-[0.05em]"
              onClick={useOpenClawPreset}
            >
              خلفية OpenClaw
            </button>
          </div>
        </div>
        {remoteForm}
      </div>

      <div className="ui-card px-4 py-4 sm:px-6 sm:py-5">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] font-semibold tracking-[0.06em] text-muted-foreground">
            تشغيل محلي (اختياري)
          </p>
          <p className="text-sm text-foreground/90">
            ابدأ عملية بوابة محلية على هذه الآلة، ثم اتصل.
          </p>
        </div>
        <div className="mt-3 space-y-3">
          {commandField}
          <div className="rounded-md border border-border bg-muted/30 px-3 py-3">
            <p className="text-xs font-medium text-foreground">هل تريد فقط رؤية المكتب؟</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">
              شغل <span className="font-mono text-foreground">{localDemoCommand}</span> لبدء بوابة وهمية مرفقة مع وكلاء تجريبيين.
              ثم اختر <span className="font-mono text-foreground">خلفية تجريبية</span> واتصل.
            </p>
          </div>
          <div className="rounded-md border border-border bg-muted/30 px-3 py-3">
            <p className="text-xs font-medium text-foreground">تستخدم Hermes محليًا؟</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">
              شغل <span className="font-mono text-foreground">npm run hermes-adapter</span>، ثم اختر
              <span className="font-mono text-foreground"> خلفية Hermes</span>. عنوان URL المحلي الافتراضي هو
              <span className="font-mono text-foreground"> ws://localhost:18789</span>.
            </p>
          </div>
          <div className="rounded-md border border-border bg-muted/30 px-3 py-3">
            <p className="text-xs font-medium text-foreground">تستخدم وقت تشغيل محلي أو مخصص؟</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">
              اختر <span className="font-mono text-foreground">وقت تشغيل محلي</span>،
              <span className="font-mono text-foreground"> وقت تشغيل Claw3D</span>، أو
              <span className="font-mono text-foreground"> خلفية مخصصة</span> وأشر العنوان إلى
              منظمك أو حد وقت التشغيل الخاص بك. تحتفظ هذه الملفات الشخصية بعناوين ورموز منفصلة محفوظة،
              لكن إعادة تسليم الدردشة الخاصة بالنقل لا تزال تحتاج إلى شريحة متابعة.
            </p>
          </div>
          <div className="rounded-md border border-border bg-muted/30 px-3 py-3">
            <p className="text-xs font-medium text-foreground">تفتح Claw3D من آلة أخرى؟</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">
              ابدأ الاستوديو مع <span className="font-mono text-foreground">HOST=0.0.0.0</span> (أو مضيف LAN/تيلسكيل معين) واضبط
              <span className="font-mono text-foreground"> STUDIO_ACCESS_TOKEN</span> قبل عرضه خارج localhost.
              تُخزن إعدادات البوابة على مضيف الاستوديو، لكن اعتماد جهاز OpenClaw يظل لكل متصفح/جهاز.
            </p>
          </div>
          {localGatewayDefaults ? (
            <div className="ui-input rounded-md px-3 py-3">
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">
                  استخدم الرمز من <span className="font-mono">~/.openclaw/openclaw.json</span>.
                </p>
                <p className="font-mono text-[11px] text-foreground">
                  {localGatewayDefaults.url}
                </p>
                <button
                  type="button"
                  className="ui-btn-secondary h-9 w-full px-3 text-xs font-semibold tracking-[0.05em]"
                  onClick={onUseLocalDefaults}
                >
                  استخدم القيم الافتراضية المحلية
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
