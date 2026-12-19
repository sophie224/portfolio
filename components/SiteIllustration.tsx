// Stand-in for the Adjarabet screenshots until real ones are available:
// an abstract browser window with a sports-betting layout. The card says it is
// an illustration. Swap for <Image> once screenshots exist.

const MATCHES = [
  ["1.85", "3.40", "4.10"],
  ["2.20", "3.10", "3.05"],
  ["1.42", "4.50", "6.80"],
];

type Props = { className: string; domain: string; country: string };

export default function SiteIllustration({ className, domain, country }: Props) {
  return (
    <div className={`br ${className}`} role="img" aria-label={`Illustration of the ${domain} layout`}>
      <div className="br-bar">{domain}<span>{country}</span></div>
      <div className="ban" />
      {MATCHES.map((odds) => (
        <div className="od" key={odds[0]}>
          <i />
          {odds.map((o) => <b key={o}>{o}</b>)}
        </div>
      ))}
    </div>
  );
}
