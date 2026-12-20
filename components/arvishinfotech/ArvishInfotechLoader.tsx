import { LOGO_BOTTOM, LOGO_TOP, LOGO_VIEWBOX } from './ArvishInfotechLogo';

// Brand loader: the two halves of the logo slide in along the diagonal, lock together with a brass flash, then the
// name appears. Server-rendered so that it also hides itself (CSS only) when JavaScript is off. The tiny script marks
// sessions that have already seen it, so returning visitors never get a flash of it.
export function ArvishInfotechLoader() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{if(sessionStorage.getItem('bv-seen'))document.documentElement.classList.add('bv-seen');else sessionStorage.setItem('bv-seen','1')}catch(e){}",
        }}
      />
      <div id="bv-load" aria-hidden="true">
        <div className="bv-logo">
          <svg viewBox={LOGO_VIEWBOX} focusable="false">
            <path className="a" d={LOGO_TOP} />
            <path className="b" d={LOGO_BOTTOM} />
          </svg>
          <b>Arvish Infotech</b>
        </div>
      </div>
    </>
  );
}
