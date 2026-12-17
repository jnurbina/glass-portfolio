"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import QUOTES from '@/content/laughing-man-quotes.json';

/**
 * The Laughing Man (Ghost in the Shell: SAC) mark: a face inside a ring of text
 * that rotates around it.
 *
 * Ring sizing: the sentence must always read in full, exactly once around the
 * ring. We measure the rendered sentence (plus a separator) at a fixed type size
 * and solve for the ring radius: r = length / (2π · fill). The face scales with
 * the ring (the head fits inside the inner band) so the logo keeps its proportions, and the viewBox is fitted to the
 * result, so the mark always fills its box. Very short sentences hit a minimum
 * radius and get larger type (then extra tracking); very long ones hit a
 * maximum and the type shrinks. `textLength` pins the final run to the circumference, so the text can
 * never overlap or clip, even before fonts finish loading.
 */

const CX = 512;
const CY = 512;
// Face artwork: the head reads as a ~180-unit circle, and
// the ear/brim reach ~212 units out (measured with getBBox).
const HEAD_R = 180;
// The ear (left) and brim (right) make the artwork's bounding box lopsided, so its
// head isn't at (512, 512). Least-squares circle fit of the head outline puts the
// true head centre at (518.4, 513.9); we centre *that* on the ring.
const HEAD_CX = 518.4;
const HEAD_CY = 513.9;
const FACE_REACH = 212;
const FONT = 46; // ring type size, SVG units
const TRACK_EM = 0.08;
const FILL = 0.995; // share of the circumference the sentence occupies
const MIN_R = 190;
const MAX_R = 360;
const SEPARATOR = '  \u2022  ';
const RING_FONT = "var(--font-shoulders), 'Arial Narrow', Impact, sans-serif";

export function solveRing(runLength: number) {
  const needed = runLength / (2 * Math.PI * FILL);
  const r = Math.min(MAX_R, Math.max(MIN_R, needed));
  // Too long for the largest ring: shrink the type. Too short for the smallest:
  // grow the type (up to 1.4x) before letting tracking open up.
  const fontSize = FONT * Math.min(1.4, r / needed);
  return { r, fontSize, textLength: 2 * Math.PI * r * FILL };
}

// Pre-measurement guess for SSR: condensed caps average ~0.5em, plus tracking.
const estimateRun = (s: string) => s.length * FONT * (0.5 + TRACK_EM);

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export interface LaughingManMarkProps {
  /** Fixed sentence. Omit to pick a random one from laughing-man-quotes.json. */
  quote?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Unique per page when more than one mark renders. */
  pathId?: string;
  /** Play the draw-in sequence on mount. */
  intro?: boolean;
  /** Counter-rotate the face (the original loader motion). */
  faceSpin?: boolean;
  /** Purely decorative (background use): hidden from assistive tech. */
  decorative?: boolean;
}

export default function LaughingManMark({
  quote,
  className,
  style,
  pathId = 'lmRingPath',
  intro = false,
  faceSpin = true,
  decorative = false,
}: LaughingManMarkProps) {
  const [sentence, setSentence] = useState(quote ?? QUOTES[0]);
  useEffect(() => {
    if (!quote) setSentence(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, [quote]);

  const run = sentence + SEPARATOR;
  const [measured, setMeasured] = useState<number | null>(null);
  const measureRef = useRef<SVGTextElement>(null);

  useIsoLayoutEffect(() => {
    let cancelled = false;
    const measure = () => {
      const el = measureRef.current;
      if (!el || cancelled) return;
      const len = el.getComputedTextLength();
      if (len > 0) setMeasured(len);
    };
    measure();
    // Re-measure once the display face has loaded.
    document.fonts?.ready.then(measure);
    return () => { cancelled = true; };
  }, [run]);

  const { r, fontSize, textLength } = useMemo(
    () => solveRing(measured ?? estimateRun(run)),
    [measured, run],
  );

  const band = fontSize * 0.72;
  const rOuter = r + band + 10;
  const rInner = r - band;
  // The head sits just inside the inner ring; the ear/brim break over it, as in the original emblem.
  const scale = (rInner - 6) / HEAD_R;
  const half = Math.max(rOuter + 12, FACE_REACH * scale + 12);
  const viewBox = `${CX - half} ${CY - half} ${half * 2} ${half * 2}`;
  const ringPath = `M ${CX - r}, ${CY} a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 ${-r * 2},0`;

  return (
    <svg
      viewBox={viewBox}
      className={['lm-mark', intro ? 'lm-intro' : '', className].filter(Boolean).join(' ')}
      style={style}
      {...(decorative
        ? { 'aria-hidden': true, focusable: false }
        : { role: 'img', 'aria-label': `Emblem. The ring reads: ${sentence}` })}
    >
      <defs>
        <path id={pathId} d={ringPath} fill="none" />
      </defs>

      {/* Hidden measuring run: same face, size and tracking as the ring text. */}
      <text
        ref={measureRef}
        x={-9999}
        y={-9999}
        fontSize={FONT}
        letterSpacing={FONT * TRACK_EM}
        style={{ fontFamily: RING_FONT, fontWeight: 700, textTransform: 'uppercase' }}
        aria-hidden="true"
        visibility="hidden"
      >
        {run}
      </text>

      <circle className="lm-ring-outer" cx={CX} cy={CY} r={rOuter} pathLength={1} fill="none" stroke="#00defe" strokeWidth={9} />

      <g className="lm-text" style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <text
          fill="#00defe"
          fontSize={fontSize}
          style={{ fontFamily: RING_FONT, fontWeight: 700, textTransform: 'uppercase' }}
          aria-hidden="true"
        >
          <textPath
            href={`#${pathId}`}
            startOffset="0"
            dominantBaseline="central"
            textLength={textLength}
            lengthAdjust="spacing"
          >
            {run}
          </textPath>
        </text>
      </g>

      <g className={faceSpin ? 'lm-face lm-face-spin' : 'lm-face'} style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <g transform={`translate(${CX} ${CY}) scale(${scale}) translate(${-HEAD_CX} ${-HEAD_CY})`}>
          <g>
            <path transform="translate(301.5 326.8) scale(0.8)" fill="#00defe" fillRule="evenodd" />
            <path transform="translate(301.5 326.8) scale(0.8)" fill="#00defe" fillRule="evenodd"
              d="M129.24188 212.237h328.785c4.73947 17.09447 1.68332 35.66474.42514 53.20777-4.23938 35.37921-18.87696 69.47809-42.70314 96.07923-9.32381 10.14506-19.92311 19.24211-30.79325 27.69558-31.1972 21.90747-69.46918 33.01043-107.55608 31.22811-16.92917 1.13842-33.63406-1.52451-49.96767-5.74369-13.6697-5.14206-29.46051-9.68717-42.94533-17.81151-13.65954-7.55005-25.15433-17.61793-35.9699-28.89034-28.31383-28.40201-44.5785-67.56895-46.80053-107.42537-.8584-15.43795-.26755-30.907-.28824-46.35878 1.40645-3.22521 27.814-1.981 27.814-1.981z"
              clipRule="evenodd"
            />
            <path transform="translate(301.5 326.8) scale(0.8)" fill="rgb(5, 10, 25)" fillRule="evenodd"
              d="M205.75888 240.956c-13.94976-2.10442-31.24567 7.88604-26.7985 23.94548 2.9178 5.39913 5.75583 9.65761 9.9125 11.54673 2.87688 1.98735 5.82845 3.90001 11.46389 3.12879 5.13995.4085 7.13602-2.32686 11.38211-2.81221 3.16766-2.41632 7.26307-4.45086 9.57532-9.22353 6.5296-13.81312-6.78559-24.3187-15.53532-26.58526z"
              clipRule="evenodd"
            />
            <path transform="translate(301.5 326.8) scale(0.8)" fill="rgb(5, 10, 25)" fillRule="evenodd"
              d="M381.57588 240.956c-14.95224-3.609-32.25732 8.34241-27.813 24.758 2.55783 7.97822 7.57814 11.10578 14.54142 13.4327 7.09548.23067 7.04524.20037 13.27158-1.5497 5.94735-1.81196 7.12019-2.12327 10.60342-3.961 6.99375-6.85156 8.3947-24.40647-4.24722-29.87049-2.00949-1.16303-4.1555-2.07731-6.3562-2.80951z"
              clipRule="evenodd"
            />
            <path transform="translate(301.5 326.8) scale(0.8)" fill="rgb(5, 10, 25)" fillRule="evenodd"
              d="m 153.963,102.991 c -33.3296,-1.30136 -69.18901,10.06062 -89.96355,37.36016 c -6.57976,7.87325 -3.27495,23.51727 5.04818,24.03784 c 5.59166,0.85279 7.68797,-1.86147 10.25558,-3.961 c 3.51782,-2.80602 3.54715,-2.93294 6.79121,-5.941 c 2.58485,-2.63814 2.976,-2.7367 6.28358,-5.943 c 2.28957,-2.16912 11.58356,-9.46986 14.899,-11.883 c 5.41399,-2.7937 5.71911,-2.80747 10.76521,-3.961 c 6.6723,-2.04848 7.36322,-1.9027 11.98959,-2.62645 c 6.01345,-0.68116 9.12665,-0.96363 13.72914,-1.33455 h 27.08806 c 5.84106,1.81101 5.83339,2.08398 10.60442,3.961 c 5.67135,1.95396 5.32145,2.11207 10.09379,3.961 c 5.01804,2.0067 5.07982,2.22834 10.08505,4.24786 c 4.82158,2.93649 4.86549,3.12045 7.79395,5.65514 c 3.85854,2.87814 3.98107,3.03785 6.954,5.941 c 4.1747,4.94066 4.21062,5.14028 10.09379,9.904 c 4.69339,4.48688 8.48576,2.24253 11.17815,0.57373 c 3.79657,-3.19828 7.26784,-15.7492 2.10691,-22.54848 c -15.08596,-23.13135 -43.74611,-32.11331 -69.69843,-36.2459 c -9.17372,-1.68208 -9.75483,-1.34325 -16.09763,-1.19735"
              clipRule="evenodd"
            />
            <path transform="translate(301.5 326.8) scale(0.8)" fill="#00defe"
              d="M258.12488 0h39.603c21.45986 4.11687 45.46927 6.08013 66.58222 15.61542 22.32589 7.57575 43.17644 21.63522 61.59521 35.33952 17.25348 15.508 33.97926 32.03233 46.45365 51.87489 12.72487 18.56104 19.86414 40.02858 25.53122 61.54555 16.36754 11.82116 41.90121 34.84625 19.59131 54.99752-24.0347 16.32774-8.64045 45.86272-17.65353 69.02847-17.6138 85.3762-89.57167 158.53556-176.96027 170.723-89.39372 17.22114-191.46069-22.18341-235.39181-104.29715-3.70979-26.15019-33.51035-28.70853-51.61488-40.50591-36.23397-23.86703-48.7865-79.37619-19.93072-113.77643 11.29992-21.67919 41.61156-24.24137 50.0966-46.79429 6.71983-26.96931 21.74329-51.47138 39.15023-72.73371 13.94226-17.17139 31.45651-31.34866 49.57956-44.15248 21.43737-12.25855 43.98229-25.59185 68.79267-28.93259C234.60198 1.62929 248.6644 4.65657 258.12488 0Zm-87.127 45.6079C125.67063 72.82277 88.655 115.97879 76.45924 168.21663c-15.39472 16.55996-46.6793 26.67204-57.63245 52.01878-15.68355 34.1865 3.56957 79.90783 40.84443 89.23867 27.37995-.30454 34.96039 21.68395 44.58184 42.73008 14.05368 19.28021 28.60165 38.63361 47.60903 52.20874 20.65848 15.34639 43.46003 26.49107 67.72557 33.78104 25.82023 8.45465 52.95356 8.4169 79.8502 7.97106 22.2039-2.29368 45.41111-7.33057 65.83145-16.24569 22.54723-9.28424 41.76898-23.82889 60.17857-39.27731 14.30997-15.73106 27.3467-32.4319 38.26622-50.84498 21.58129-37.89474 28.30781-82.54135 26.08878-125.63802 27.4257 1.88326 23.4113-28.28648 1.09377-32.6128-13.97674-13.80831-9.94512-37.80832-21.30987-54.36557-9.75764-21.88531-27.78423-38.08964-44.1503-54.82042-33.26141-31.46425-76.71833-51.87712-122.55319-55.50793-45.51168-4.21666-92.30607 5.8386-131.88541 28.75562Z"
            />
            <path transform="translate(301.5 326.8) scale(0.8)" fill="#00dffe"
              d="M264.98588 60h29.732c11.55445 1.1407 14.83489 1.77787 23.08145 3.8187 10.04503 2.44093 20.16425 5.48566 29.26531 9.05676 10.25371 4.95037 20.69125 10.17708 30.57592 15.78197C383.817 95.84 391.6062 99.68568 397.9349 106.36625c6.05804 5.23011 11.8767 11.56383 17.18386 18.80455 6.74748 8.13379 13.21044 16.64182 18.3188 25.85812 3.37251 12.68969-16.26802 4.34327-23.56819 6.74105-92.82082.0851-185.64165.15494-278.46249.22003-10.83967-6.316 7.59452-17.8252 9.71957-25.74405 8.12787-9.05289 13.88274-20.6389 23.9685-27.63889 6.80339-6.76464 14.01466-11.91203 22.63621-17.48892 12.09642-8.01756 15.99342-10.5314 28.34624-15.38844 11.73512-4.12446 13.84878-5.16225 26.64402-8.00079 8.04108-2.49042 8.44553-2.28743 16.04136-2.85207z"
            />
            <path transform="translate(301.5 326.8) scale(0.8)" fill="#00defe"
              d="m61.53248 223.2616 3.6428-2.07167c1.7309-.98437 3.22922-.17011 3.2514 1.82078.0746 6.69461-.38954 16.20311-.21297 21.99331-.12424 11.28706.4704 22.63256-.7576 33.87217-.17728 1.62251-1.67957 3.16587-3.30978 3.12929-3.67405-.0824-7.13453-1.40344-10.81626-3.67189-5.9387-3.77712-8.56799-8.14381-11.07574-12.60786-.65678-1.91728-.61043-4.11997-.91649-6.16987-.66135-8.26776 1.29438-16.58842 5.01272-23.96096 1.50552-2.43564 4.44932-4.51768 6.15828-5.6089 2.85262-2.48303 6.01886-4.38459 9.02364-6.7244z"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}
