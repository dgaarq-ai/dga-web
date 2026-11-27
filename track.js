/* DGA — medición. Completá los dos IDs y listo; si quedan vacíos, no se carga nada. */
var DGA_TRACK = {
  GA4_ID: '',        // ejemplo: 'G-XXXXXXXXXX'
  META_PIXEL_ID: ''  // ejemplo: '123456789012345'
};
(function () {
  var T = DGA_TRACK;
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  if (T.GA4_ID) {
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + T.GA4_ID; document.head.appendChild(s);
    gtag('js', new Date()); gtag('config', T.GA4_ID);
  }
  if (T.META_PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src='https://connect.facebook.net/en_US/fbevents.js';s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script');
    fbq('init', T.META_PIXEL_ID); fbq('track', 'PageView');
  }
  function ev(name, meta) {
    if (T.GA4_ID) gtag('event', name, meta || {});
    if (T.META_PIXEL_ID && window.fbq) {
      var map = { whatsapp_click: 'Contact', generate_lead: 'Lead', software_click: 'ViewContent' };
      fbq('trackCustom', name, meta || {}); if (map[name]) fbq('track', map[name]);
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('wa.me') > -1) ev('whatsapp_click', { page: location.pathname });
    else if (h.indexOf('mpago.la') > -1) ev('begin_checkout', { page: location.pathname });
    else if (/^(ledger|control|precompra)\//.test(h)) ev('software_click', { producto: h.split('/')[0] });
    else if (h.indexOf('mailto:') === 0) ev('email_click', { page: location.pathname });
    else if (h.indexOf('tel:') === 0) ev('phone_click', { page: location.pathname });
  });
  var f = document.getElementById('contact-form');
  if (f) f.addEventListener('submit', function () { ev('generate_lead', { form: 'contacto' }); });
})();
