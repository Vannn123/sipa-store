// Original pixel artwork, drawn as editable vectors.
export function PixelLock({ blue = false, ...props }) {
  const c = blue
    ? ["#81b9ff", "#3971c8", "#c7e7ff", "#214777"]
    : ["#a5eee9", "#51b6bc", "#e3ffff", "#30656d"];
  return (
    <svg
      viewBox="0 0 160 180"
      fill="none"
      aria-hidden="true"
      {...props}
      shapeRendering="crispEdges"
    >
      <path d="M44 70V32H56V20H104V32H116V70H100V40H60V70Z" fill={c[1]} />
      <path d="M44 64V26H56V14H104V26H110V64H96V34H62V64Z" fill={c[2]} />
      <path d="M30 64H130V76H142V154H130V166H30V154H18V76H30Z" fill={c[3]} />
      <path d="M24 66H124V78H136V148H124V160H24V148H12V78H24Z" fill={c[1]} />
      <path d="M24 66H124V78H130V142H118V154H30V142H18V78H24Z" fill={c[0]} />
      <path d="M30 78H118V84H124V136H112V142H36V136H24V84H30Z" fill={c[2]} />
      <path d="M38 86H110V134H38Z" fill={c[0]} />
      {blue ? (
        <>
          <path d="M56 92H94L106 108L76 138L46 108Z" fill={c[1]} />
          <path d="M56 92H94L76 110L46 108Z" fill={c[2]} />
          <path d="M76 110L94 92L106 108L76 138Z" fill={c[3]} />
        </>
      ) : (
        <>
          <path d="M64 90H86V96H92V114H84V134H66V114H58V96H64Z" fill={c[1]} />
          <path d="M68 96H80V108H68Z" fill={c[2]} />
        </>
      )}
      <path d="M24 78H34V88H24Z" fill="white" />
    </svg>
  );
}
export default function LockArtwork() {
  return (
    <div
      className="lock-stage"
      aria-label="Ilustrasi pixel Diamond Lock dan Blue Gem Lock khusus Sipa Store"
      role="img"
    >
      <div className="stage-word" aria-hidden="true">
        SIPA
      </div>
      <div className="stage-caption">Growtopia, meet Sipa.</div>
      <div className="pixel-orbit" aria-hidden="true" />
      <PixelLock className="hero-lock lock-back" blue />
      <PixelLock className="hero-lock lock-front" />
      <span className="pixel-spark spark-one" aria-hidden="true">
        +
      </span>
      <span className="pixel-spark spark-two" aria-hidden="true">
        +
      </span>
      <div className="stage-sign">
        <span>LESS HASSLE.</span>
        <strong>MORE PLAY.</strong>
        <svg viewBox="0 0 28 28" aria-hidden="true">
          <path
            d="M5 23L23 5M5 5H23V23"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      </div>
      <div className="stage-bottom">
        <span>DL / BGL</span>
        <span>Made for your next level ↗</span>
      </div>
    </div>
  );
}
