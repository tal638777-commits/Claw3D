/**
 * Onboarding wizard types.
 *
 * The wizard is step-based and extensible: new steps can be added by
 * extending `OnboardingStepId` and registering a component in the
 * step registry.
 */

export type OnboardingStepId =
  | "welcome"
  | "prerequisites"
  | "connect"
  | "agents"
  | "company"
  | "complete";

export type OnboardingStep = {
  id: OnboardingStepId;
  title: string;
  description: string;
  /** Whether the step can be skipped. */
  skippable: boolean;
};

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: "welcome",
    title: "مرحباً بك في Claw3D",
    description: "مكتبك الذكي بأبعاد ثلاثية",
    skippable: false,
  },
  {
    id: "prerequisites",
    title: "قبل البدء",
    description: "ما ستحتاجه",
    skippable: true,
  },
  {
    id: "connect",
    title: "ربط البوابة",
    description: "اربط مثيل وقت التشغيل الخاص بك",
    skippable: false,
  },
  {
    id: "agents",
    title: "وكلاؤك",
    description: "تعرف على فريقك الذكي",
    skippable: true,
  },
  {
    id: "company",
    title: "بناء شركتك",
    description: "أنشئ هيكل تنظيمك",
    skippable: true,
  },
  {
    id: "complete",
    title: "أنت على أتم الاستعداد",
    description: "ابدأ الاستكشاف",
    skippable: false,
  },
];

export const getStepIndex = (stepId: OnboardingStepId): number =>
  ONBOARDING_STEPS.findIndex((s) => s.id === stepId);

export const getNextStep = (
  currentId: OnboardingStepId,
): OnboardingStepId | null => {
  const idx = getStepIndex(currentId);
  if (idx < 0 || idx >= ONBOARDING_STEPS.length - 1) return null;
  return ONBOARDING_STEPS[idx + 1].id;
};

export const getPrevStep = (
  currentId: OnboardingStepId,
): OnboardingStepId | null => {
  const idx = getStepIndex(currentId);
  if (idx <= 0) return null;
  return ONBOARDING_STEPS[idx - 1].id;
};
