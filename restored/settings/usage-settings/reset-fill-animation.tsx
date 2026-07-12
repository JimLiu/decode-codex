// Restored from ref/webview/assets/app-initial~app-main~hotkey-window-thread-page~keyboard-shortcuts-settings~thread-app-shell~cf704xib-Do6EGhkP.js
// Animated rate-limit fill reset used by the Usage settings limit cards.

import {
  animate,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";

const RESET_ANIMATION_DURATION_SECONDS = 1.961;

export type RateLimitResetFillAnimation = {
  bloomOpacity: MotionValue<number>;
  bloomScale: MotionValue<number>;
  fillColor: MotionValue<string>;
  progress: MotionValue<number>;
  reset: () => void;
  shimmerOpacity: MotionValue<number>;
  shimmerX: MotionValue<string>;
  start: (onComplete: () => void) => void;
};

export function useRateLimitResetFillAnimation(
  skipAnimation: boolean,
): RateLimitResetFillAnimation {
  const progress = useMotionValue(0);
  const reset = () => {
    progress.stop();
    progress.set(0);
  };
  const normalizedProgress = useTransform(progress, (value) =>
    clamp01((value * 1961 - 80) / 1220),
  );
  const shimmerProgress = useTransform(progress, (value) =>
    clamp01((value * 1961 - 1340) / 520),
  );
  const fillColor = useTransform(normalizedProgress, (value) =>
    value <= 0
      ? "currentColor"
      : value >= 1
        ? "#5865F2"
        : `color-mix(in srgb, currentColor ${((1 - value) * 100).toFixed(3)}%, #5865F2 ${(value * 100).toFixed(3)}%)`,
  );
  const bloomOpacity = useTransform(normalizedProgress, (value) =>
    value <= 0 || value >= 1
      ? 0
      : value <= 0.18
        ? 0.68 * smoothStep(value / 0.18)
        : value <= 0.76
          ? 0.68
          : 0.68 * (1 - smoothStep((value - 0.76) / 0.24)),
  );
  const bloomScale = useTransform(
    normalizedProgress,
    (value) => 0.93 + 0.07 * smoothStep(value),
  );
  const shimmerOpacity = useTransform(shimmerProgress, (value) =>
    value <= 0 || value >= 1
      ? 0
      : value <= 0.18
        ? 0.68 * smoothStep(value / 0.18)
        : value <= 0.76
          ? 0.68
          : 0.68 * (1 - smoothStep((value - 0.76) / 0.24)),
  );
  const shimmerX = useTransform(
    shimmerProgress,
    (value) => `${-110 + 340 * smoothStep(value)}%`,
  );

  const start = (onComplete: () => void) => {
    reset();
    if (skipAnimation) {
      progress.set(1);
      onComplete();
      return;
    }
    void animate(progress, 1, {
      duration: RESET_ANIMATION_DURATION_SECONDS,
      ease: "linear",
    }).then(onComplete, onComplete);
  };

  return {
    bloomOpacity,
    bloomScale,
    fillColor,
    progress,
    reset,
    shimmerOpacity,
    shimmerX,
    start,
  };
}

export type RateLimitUsageProgressBarProps = {
  accessibleLabel: string;
  animatedPercent: MotionValue<number>;
  isResetFillActive: boolean;
  remainingPercent: number;
  resetFillAnimation: RateLimitResetFillAnimation;
};

export function RateLimitUsageProgressBar({
  accessibleLabel,
  animatedPercent,
  isResetFillActive,
  remainingPercent,
  resetFillAnimation,
}: RateLimitUsageProgressBarProps): JSX.Element {
  const animatedClipPath = useTransform(animatedPercent, percentageClipPath);
  const staticClipPath = percentageClipPath(remainingPercent);
  const clipPath = isResetFillActive ? animatedClipPath : staticClipPath;

  return (
    <div
      role="progressbar"
      aria-label={accessibleLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={remainingPercent}
      className="relative h-2 overflow-hidden rounded-full bg-token-foreground/10"
    >
      <motion.div
        aria-hidden={true}
        className="absolute inset-0 overflow-hidden rounded-full [will-change:background-color,clip-path]"
        style={{
          backgroundColor: resetFillAnimation.fillColor,
          clipPath,
        }}
      >
        <motion.div
          className="absolute inset-0 origin-right rounded-full [will-change:opacity,transform]"
          style={{
            opacity: resetFillAnimation.bloomOpacity,
            scaleX: resetFillAnimation.bloomScale,
          }}
        />
        <motion.div
          className="absolute inset-y-0 left-0 w-[68%] mix-blend-screen [will-change:opacity,transform]"
          style={{
            opacity: resetFillAnimation.shimmerOpacity,
            x: resetFillAnimation.shimmerX,
          }}
        />
      </motion.div>
    </div>
  );
}

function percentageClipPath(value: number): string {
  const clampedValue = Math.min(Math.max(value, 0), 100);
  return `inset(0 ${100 - clampedValue}% 0 0 round 999px)`;
}

function clamp01(value: number): number {
  return Math.min(Math.max(value, 0), 1);
}

function smoothStep(value: number): number {
  const clampedValue = clamp01(value);
  return clampedValue * clampedValue * (3 - 2 * clampedValue);
}

export function initRateLimitResetFillAnimationRuntime(): void {}

export function initRateLimitUsageProgressBarChunk(): void {}
