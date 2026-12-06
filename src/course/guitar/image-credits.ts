// Credits for optional step photos in public/guitar/<stepId>.webp|.jpg.
//
// Only use photos you took yourself, or images from Wikimedia Commons under a licence
// that allows reuse (CC BY, CC BY-SA, CC0 or public domain). Never hotlink: download the
// file into public/guitar/ and record it here. The credit is shown as the photo's caption.

export interface ImageCredit {
  /** Guitar Path step id, e.g. "GP-001". */
  stepId: string
  /** What the photo shows (also used as alt text). */
  alt: string
  /** Author as named on the Commons file page. */
  author: string
  /** Licence short name, e.g. "CC BY-SA 4.0". */
  license: string
  /** The Commons file page, e.g. https://commons.wikimedia.org/wiki/File:… */
  source: string
}

export const IMAGE_CREDITS: ImageCredit[] = []

export const creditFor = (stepId: string) => IMAGE_CREDITS.find((c) => c.stepId === stepId)
