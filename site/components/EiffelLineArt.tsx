/**
 * Eiffel Tower line art of the final call to action.
 * Paths copied from FrenchForGulf-handoff/assets/eiffel-line-art.svg, inlined so that
 * home.css (.cta-art) can draw the strokes on load and mirror them in RTL.
 */
export function EiffelLineArt() {
  return (
    <svg className="cta-art" viewBox="0 0 420 250" aria-hidden="true">
      <path d="M0 226H420" />
      <path d="M258 226C274 183 286 151 292 123C296 101 298 71 300 35" />
      <path d="M342 226C326 183 314 151 308 123C304 101 302 71 300 35" />
      <path d="M300 35V16" />
      <path d="M278 169H322M292 123H308M269 196H331" />
      <path d="M274 226C274 201 326 201 326 226" />
      <path d="M279 169 307 196M321 169 293 196M293 123 315 169M307 123 285 169" />
      <path d="M26 226V206M26 175a16 16 0 1 0 0 32a16 16 0 1 0 0-32" />
      <path d="M70 226V210M70 181a16 16 0 1 0 0 32a16 16 0 1 0 0-32" />
      <path d="M114 226V204M114 173a16 16 0 1 0 0 32a16 16 0 1 0 0-32" />
      <path d="M356 226V176L364 164H404L412 176V226M368 176V226M400 176V226M356 192H412" />
    </svg>
  );
}
