// Small inline line icons (1.5px stroke) so there is no icon library to load.
type P = { className?: string };
const S = (d: React.ReactNode) =>
  function Icon({ className = "ic" }: P) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {d}
      </svg>
    );
  };

export const ISearch = S(<><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>);
export const IHeart = S(<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />);
export const IBag = S(<><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>);
export const IUser = S(<><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></>);
export const IX = S(<path d="M6 6l12 12M18 6 6 18" />);
export const IArrow = S(<path d="M5 12h14m-5-5 5 5-5 5" />);
export const IChev = S(<path d="m9 6 6 6-6 6" />);
export const IChevL = S(<path d="m15 6-6 6 6 6" />);
export const IPlus = S(<path d="M12 5v14M5 12h14" />);
export const IMinus = S(<path d="M5 12h14" />);
export const IStar = S(<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6Z" />);
export const ITruck = S(<><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.5" /><circle cx="17" cy="17.5" r="1.5" /></>);
export const IShield = S(<><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>);
export const IGift = S(<><path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13" /><path d="M12 7S10 3 8 4s0 3 4 3Zm0 0s2-4 4-3 0 3-4 3Z" /></>);
export const IDrop = S(<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" />);
export const IPlay = S(<path d="M8 5v14l11-7L8 5Z" />);
export const IMenu = S(<path d="M4 8h16M4 16h16" />);
export const IPin = S(<><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" /><circle cx="12" cy="9" r="2.5" /></>);
export const ISun = S(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>);
export const IMoon = S(<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />);
export const ICheck = S(<path d="m5 12 5 5 9-10" />);
export const ILock = S(<><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>);
export const IFilter = S(<path d="M4 6h16M7 12h10M10 18h4" />);
