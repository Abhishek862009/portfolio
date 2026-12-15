// Brand loader: two rings slide out behind the name, turn in 3D and settle back. Server-rendered so that
// it also hides itself (CSS only) when JavaScript is off. The tiny script marks sessions that have already
// seen it, so returning visitors never get a flash of it.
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
        <div className="bv-rings">
          <i />
          <i />
          <b>Arvish Infotech</b>
        </div>
      </div>
    </>
  );
}
