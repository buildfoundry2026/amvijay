"use client";

import {
  type ElementType,
  type HTMLAttributes,
  type RefObject,
  useEffect,
  useMemo,
  useRef,
} from "react";
import { useAnimationFrame } from "motion/react";

import { cn } from "@/lib/utils";

type FontVariationFalloff = "linear" | "exponential" | "gaussian";

interface ParsedFontVariationAxis {
  axis: string;
  fromValue: number;
  toValue: number;
}

interface VariableFontCursorProximityProps
  extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Text to animate. Split into individual letters under the hood. */
  children: string;
  /** HTML element rendered as the outer container. Defaults to "span". */
  as?: ElementType;
  /** Font variation settings applied at rest, e.g. "'wght' 100". Required. */
  fromFontVariationSettings: string;
  /** Font variation settings applied at full proximity, e.g. "'wght' 900". Required. */
  toFontVariationSettings: string;
  /** Ref of the element used as the mouse coordinate space. Required. */
  containerRef: RefObject<HTMLElement | null>;
  /** Pixel radius within which the effect is active. Defaults to 50. */
  radius?: number;
  /** How the effect attenuates with distance. Defaults to "linear". */
  falloff?: FontVariationFalloff;
  className?: string;
}

function parseAxisTokens(settings: string): { axis: string; value: number }[] {
  return settings
    .split(",")
    .map((token) => token.trim())
    .filter(Boolean)
    .map((token) => {
      const match = token.match(/'(\w{4})'\s+(-?\d+(?:\.\d+)?)/);
      if (!match) return null;
      return { axis: match[1], value: Number(match[2]) };
    })
    .filter((value): value is { axis: string; value: number } => value !== null);
}

function mergeFontVariationAxes(
  from: string,
  to: string,
): ParsedFontVariationAxis[] {
  const fromAxes = parseAxisTokens(from);
  const toAxes = parseAxisTokens(to);

  return fromAxes.map(({ axis, value }) => ({
    axis,
    fromValue: value,
    toValue: toAxes.find((toAxis) => toAxis.axis === axis)?.value ?? value,
  }));
}

function calculateFalloff(
  distance: number,
  radius: number,
  falloff: FontVariationFalloff,
): number {
  if (distance >= radius) return 0;
  const normalized = 1 - distance / radius;

  switch (falloff) {
    case "exponential":
      return normalized ** 2;
    case "gaussian":
      return Math.exp(-((distance / (radius / 2)) ** 2) / 2);
    default:
      return normalized;
  }
}

/**
 * Splits `children` into letters that individually interpolate their
 * `font-variation-settings` based on distance from the cursor within
 * `containerRef`. Requires a variable font that supports the axes named
 * in `fromFontVariationSettings` / `toFontVariationSettings` (e.g. "wght").
 */
export function VariableFontCursorProximity({
  children,
  as: Component = "span",
  fromFontVariationSettings,
  toFontVariationSettings,
  containerRef,
  radius = 50,
  falloff = "linear",
  className,
  ...props
}: VariableFontCursorProximityProps) {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const mousePositionRef = useRef({ x: -Infinity, y: -Infinity });

  const parsedAxes = useMemo(
    () => mergeFontVariationAxes(fromFontVariationSettings, toFontVariationSettings),
    [fromFontVariationSettings, toFontVariationSettings],
  );

  // Group letters by word, joined by real space *text* nodes (not spans),
  // so the browser can still wrap at word boundaries — a flat per-letter
  // split (all inline-block, no whitespace between) glues every line into
  // one unbreakable run, which breaks wrapping in narrow containers.
  const words = useMemo(() => children.split(" "), [children]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mousePositionRef.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mousePositionRef.current = { x: -Infinity, y: -Infinity };
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [containerRef]);

  useAnimationFrame(() => {
    const container = containerRef.current;
    if (!container || parsedAxes.length === 0) return;

    const containerRect = container.getBoundingClientRect();
    const { x: mouseX, y: mouseY } = mousePositionRef.current;

    for (const letterEl of letterRefs.current) {
      if (!letterEl) continue;

      const letterRect = letterEl.getBoundingClientRect();
      const letterCenterX = letterRect.left + letterRect.width / 2 - containerRect.left;
      const letterCenterY = letterRect.top + letterRect.height / 2 - containerRect.top;

      const distance = Math.hypot(mouseX - letterCenterX, mouseY - letterCenterY);
      const strength = calculateFalloff(distance, radius, falloff);

      letterEl.style.fontVariationSettings = parsedAxes
        .map(({ axis, fromValue, toValue }) => `'${axis}' ${fromValue + (toValue - fromValue) * strength}`)
        .join(", ");
    }
  });

  let letterIndex = 0;

  return (
    <Component className={cn("inline-block", className)} aria-label={children} {...props}>
      {words.map((word, wordIndex) => (
        <span key={`word-${wordIndex}`}>
          <span className="inline-block" aria-hidden="true">
            {word.split("").map((letter) => {
              const currentIndex = letterIndex++;
              return (
                <span
                  key={currentIndex}
                  ref={(el) => {
                    letterRefs.current[currentIndex] = el;
                  }}
                  className="inline-block"
                  style={{ fontVariationSettings: fromFontVariationSettings }}
                >
                  {letter}
                </span>
              );
            })}
          </span>
          {/* Real space text node — not part of any inline-block word
              span — so the line can still break here. */}
          {wordIndex < words.length - 1 ? " " : null}
        </span>
      ))}
    </Component>
  );
}
