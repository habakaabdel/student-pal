import Icon from "../components/Icon.jsx";
import { SectionHead } from "../components/Bits.jsx";
import { walkRoute } from "../data/semester.js";

/*
  A mock map panel. It draws a route between two buildings and nothing else.
  The hard bound: room numbers on this surface are printed from the course
  info the student entered, and are labelled as such. The map never claims to
  know anything inside a building.
*/

function MapCanvas() {
  return (
    <div className="mapstage">
      <svg
        viewBox="0 0 1000 400"
        className="mapsvg"
        role="img"
        aria-label="A route from the Ashgrove Science Centre to Thistlewood Engineering, eight minutes on foot"
      >
        <rect width="1000" height="400" className="m-ground" />

        {/* green space */}
        <rect x="380" y="15" width="240" height="130" rx="10" className="m-park" />
        <rect x="380" y="175" width="240" height="90" rx="10" className="m-park" />

        {/* city blocks */}
        <rect x="30" y="15" width="290" height="130" rx="8" className="m-block" />
        <rect x="30" y="175" width="290" height="90" rx="8" className="m-block" />
        <rect x="30" y="295" width="290" height="90" rx="8" className="m-block" />
        <rect x="380" y="295" width="240" height="90" rx="8" className="m-block" />
        <rect x="680" y="15" width="290" height="130" rx="8" className="m-block" />
        <rect x="680" y="175" width="290" height="90" rx="8" className="m-block" />
        <rect x="680" y="295" width="290" height="90" rx="8" className="m-block" />

        {/* roads */}
        <g className="m-roads">
          <path d="M0 160h1000M0 280h1000M350 0v400M650 0v400" className="m-road" />
          <path d="M0 160h1000M0 280h1000M350 0v400M650 0v400" className="m-road-line" />
        </g>

        {/* the two buildings the route joins */}
        <rect x="80" y="45" width="170" height="70" rx="8" className="m-here" />
        <rect x="740" y="305" width="180" height="70" rx="8" className="m-here" />

        {/* the walking route */}
        <path d="M165 115 V160 H350 V220 H520 V280 H825 V300" className="m-route" />

        <g className="m-pin-a">
          <circle cx="165" cy="115" r="12" />
          <circle cx="165" cy="115" r="4.5" className="m-pin-core" />
        </g>
        <g className="m-pin-b">
          <path d="M825 300s-20-22-20-32a20 20 0 1 1 40 0c0 10-20 32-20 32z" />
          <circle cx="825" cy="266" r="7" className="m-pin-core" />
        </g>

        <text x="92" y="88" className="m-label">Ashgrove</text>
        <text x="752" y="348" className="m-label">Thistlewood</text>
        <text x="402" y="88" className="m-label m-label-quiet">The green</text>
        <text x="666" y="196" className="m-label m-label-quiet" transform="rotate(90 666 196)">
          Foundry Walk
        </text>

        <g className="m-scale">
          <path d="M40 390h80" />
          <path d="M40 384v11M120 384v11" />
          <text x="132" y="395">200 m</text>
        </g>
      </svg>
      <p className="map-credit">Powered by the Google Maps API</p>
    </div>
  );
}

export default function Navigate() {
  const { from, to, walk, transit, steps, otherRoutes, bounds } = walkRoute;

  return (
    <div className="view view-map">
      <header className="page-head tight">
        <p className="eyebrow">Getting there</p>
        <h1>
          {from.building} to {to.building}, {walk.minutes} minutes on foot.
        </h1>
        <p className="lede">
          {from.code} ends {from.ends}. {to.code} starts {to.starts}. Leave by {walk.leaveBy} and you walk in on
          time.
        </p>
      </header>

      <MapCanvas />

      <div className="two-up">
        <section className="card route-card" aria-labelledby="h-walk">
          <SectionHead id="h-walk" title="On foot" aside="Your usual" />
          <p className="route-headline">
            <Icon name="walk" size={22} />
            <b>{walk.minutes} min</b>
            <span>{walk.distance}</span>
          </p>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={i}>
                <span className="stepn">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <p className="leaveby">
            <Icon name="clock" size={16} />
            Leave {from.building} by <b>{walk.leaveBy}</b>
          </p>
        </section>

        <section className="card route-card" aria-labelledby="h-transit">
          <SectionHead id="h-transit" title="By transit" aside="The alternative" />
          <p className="route-headline quiet">
            <Icon name="transit" size={22} />
            <b>{transit.minutes} min</b>
            <span>{transit.line}</span>
          </p>
          <p className="under">{transit.detail}</p>

          <h3 className="mini-head">Other pairs you walk most weeks</h3>
          <ul className="pairs">
            {otherRoutes.map((r, i) => (
              <li key={i}>
                <span className="pair-line">
                  {r.from} <Icon name="next" size={14} /> {r.to}
                </span>
                <span className="pair-time">
                  {r.minutes} min<small>{r.distance}</small>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card card-rooms" aria-labelledby="h-rooms">
        <SectionHead id="h-rooms" title="Rooms" aside="From your course info" />
        <ul className="rooms">
          <li>
            <b>{from.code}</b>
            <span>{from.room}</span>
            <small>Entered by you at the start of term</small>
          </li>
          <li>
            <b>{to.code}</b>
            <span>{to.room}</span>
            <small>Entered by you, updated when the room changed on 8 March</small>
          </li>
        </ul>
        <p className="bounds">
          <Icon name="flag" size={16} />
          {bounds}
        </p>
      </section>
    </div>
  );
}
