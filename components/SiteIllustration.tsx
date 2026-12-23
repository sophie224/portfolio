// Stand-in for the Adjarabet screenshots until real ones are available:
// an abstract browser window with a sports-betting layout. The card says it is
// an illustration. Swap for <Image> once screenshots exist.
// AdjarabetMocks animates it: a cell with two values rolls from one to the other.

const MATCHES: (string | [string, string])[][] = [
  ["1.85", "3.40", ["4.10", "3.95"]],
  ["2.20", ["3.10", "3.25"], "3.05"],
  [["1.42", "1.48"], "4.50", "6.80"],
];

type Props = { className: string; domain: string; country: string };

export default function SiteIllustration({ className, domain, country }: Props) {
  return (
    <div className={`br ${className}`} role="img" aria-label={`Illustration of the ${domain} layout`}>
      <div className="br-bar">{domain}<span>{country}</span></div>
      <div className="ban" />
      {MATCHES.map((odds, row) => (
        <div className="od" key={row}>
          <i />
          {odds.map((o, col) =>
            typeof o === "string" ? (
              <b key={col}>{o}</b>
            ) : (
              <b key={col} className={`roll roll-${row}`}>
                <span className="old">{o[0]}</span>
                <span className="new">{o[1]}</span>
              </b>
            ),
          )}
        </div>
      ))}
      <div className="dep">
        <div className="fill" />
        <span className="lb">Deposit</span>
        <span className="ok">
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path pathLength={1} strokeDasharray={1} d="M4 10.5l4 4 8-9" />
          </svg>
          Deposited
        </span>
      </div>
    </div>
  );
}
