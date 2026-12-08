import type { ReactElement } from 'react';

/**
 * The game's initials past A to Z, by the code it gives them: their code in
 * the DOS code page (CP437), or their lowercase letter's where it has no
 * capital (see scripts/tome_initials.py).
 */
const OTHER_INITIALS: Record<string, number> = {
  Ç: 128,
  È: 138,
  Ä: 142,
  É: 144,
  Ö: 153,
  Ü: 154,
  Á: 160,
  Í: 161,
  Ó: 162,
  Ú: 163,
  Ñ: 165,
  '¿': 168,
  '¡': 173,
};

/** The game's woodcut initial for a letter, if it has one. */
export const initialSrc = (letter: string): string | null => {
  const upper = letter.toUpperCase();
  const code = /^[A-Z]$/.test(upper)
    ? upper.charCodeAt(0)
    : OTHER_INITIALS[upper];
  return code == null ? null : `/images/tome/initials/${20_000 + code}.png`;
};

/**
 * A paragraph opening on the game's woodcut initial, as the tome opens its
 * prose. Starting with anything the game has no initial for, it starts
 * plainly.
 */
export const InitialParagraph = ({
  children: text,
}: {
  children: string;
}): ReactElement => {
  // Every letter with an initial is a single UTF-16 unit.
  const first = text.charAt(0);
  const src = initialSrc(first);
  if (src == null) return <p>{text}</p>;
  return (
    <p>
      <img className="tome-initial" src={src} alt="" />
      {/* The letter is drawn; this reads it out. */}
      <span className="is-sr-only">{first}</span>
      {text.slice(1)}
    </p>
  );
};
