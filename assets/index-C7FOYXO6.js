const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index.esm-DVcXc3jS.js","./index.esm-C3_w8Uu9.js","./index.esm-eQ0In2Ff.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var tt=new Promise((e,t)=>{let n=indexedDB.open(`valedger`,2);n.onupgradeneeded=e=>{let t=n.result;e.oldVersion<1&&(t.createObjectStore(`users`,{keyPath:`username`}),t.createObjectStore(`tx`,{keyPath:`id`}).createIndex(`user`,`user`)),e.oldVersion<2&&t.createObjectStore(`accounts`,{keyPath:`id`}).createIndex(`user`,`user`)},n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)});async function L(e,t,n){let r=(await tt).transaction(e,t);return new Promise((t,i)=>{let a=n(...e.map(e=>r.objectStore(e)));r.oncomplete=()=>t(a?.result),r.onerror=r.onabort=()=>i(r.error)})}var ni=e=>L([`users`],`readonly`,t=>t.get(e)),si=e=>L([`users`],`readonly`,e=>e.getAll()).then(t=>t.find(t=>t.google===e)),i=()=>L([`users`],`readonly`,e=>e.count()),a=e=>L([`users`],`readwrite`,t=>t.add(e)),o=e=>L([`users`],`readwrite`,t=>t.put(e)),s=e=>L([`tx`],`readonly`,t=>t.index(`user`).getAll(e)),c=e=>L([`accounts`],`readonly`,t=>t.index(`user`).getAll(e)),l=({accounts:e=[],txs:t=[]})=>L([`accounts`,`tx`],`readwrite`,(n,r)=>{e.forEach(e=>n.put(e)),t.forEach(e=>r.put(e))}),u=({accounts:e=[],txs:t=[]})=>L([`accounts`,`tx`],`readwrite`,(n,r)=>{e.forEach(e=>n.delete(e)),t.forEach(e=>r.delete(e))}),d=new TextEncoder,f=e=>btoa(String.fromCharCode(...e)),p=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0));async function m(e,t){let n=await crypto.subtle.importKey(`raw`,d.encode(e),`PBKDF2`,!1,[`deriveBits`]);return new Uint8Array(await crypto.subtle.deriveBits({name:`PBKDF2`,hash:`SHA-256`,salt:t,iterations:31e4},n,256))}async function h(e){let t=crypto.getRandomValues(new Uint8Array(16));return{salt:f(t),hash:f(await m(e,t))}}async function g(e,t){let n=await m(e,p(t.salt)),r=p(t.hash);return n.reduce((e,t,n)=>e|t^r[n],0)===0}var _=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`,v=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(e=>_[e%32]).join(``).replace(/(.{4})(?=.)/g,`$1-`),y=e=>e.toUpperCase().replace(/[^A-Z2-9]/g,``),b={out:{makan:[`Makan`,`utensils`],belanja:[`Belanja`,`shopping-bag`],transport:[`Transport`,`bus`],tagihan:[`Tagihan`,`receipt-text`],kesehatan:[`Kesehatan`,`heart-pulse`],hiburan:[`Hiburan`,`ticket`],lain:[`Lainnya`,`circle-ellipsis`]},in:{gaji:[`Gaji`,`briefcase-business`],usaha:[`Usaha`,`store`],hadiah:[`Hadiah`,`gift`],masuk:[`Lainnya`,`circle-ellipsis`]}},ee={bank:[`Bank`,`landmark`],ewallet:[`E-wallet`,`smartphone`],tabungan:[`Tabungan`,`piggy-bank`],tunai:[`Tunai`,`wallet`]},x=e=>(e<0?`−`:``)+`Rp`+Math.abs(e).toLocaleString(`id-ID`),te=e=>e.reduce((e,t)=>e+(t.qty??1),0),ne=e=>(e.qty>1?`${e.qty}× `:``)+e.name,re=e=>{let t=Math.abs(e),n=(e,n)=>(t/e).toLocaleString(`id-ID`,{maximumFractionDigits:1})+n;return(e<0?`−`:``)+(t>=1e9?n(1e9,` M`):t>=1e6?n(1e6,` jt`):t>=1e3?n(1e3,` rb`):t)},S=e=>String(e).padStart(2,`0`),C=e=>`${e.getFullYear()}-${S(e.getMonth()+1)}-${S(e.getDate())}`,w=()=>C(new Date),T=(e,t)=>{let[n,r]=e.split(`-`).map(Number);return C(new Date(n,r-1+t,1)).slice(0,7)},E=e=>new Date(e+`-01T00:00`).toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`}),D=e=>{let[t,n]=e.split(`-`).map(Number);return new Date(t,n,0).getDate()},O=e=>{if(e===w())return`Hari ini`;let t=new Date(e+`T00:00`),n=new Date;return n.setDate(n.getDate()-1),e===C(n)?`Kemarin`:t.toLocaleDateString(`id-ID`,{weekday:`long`,day:`numeric`,month:`long`,year:e.slice(0,4)===w().slice(0,4)?void 0:`numeric`})},k=e=>e.type===`in`?e.amount:e.type===`out`?-e.amount:0,ie=(e,t)=>t.reduce((t,n)=>t+((e,t)=>e.type===`move`?((e.to===t)-(e.acc===t))*e.amount:e.acc===t?k(e):0)(n,e),0),ae=e=>e.reduce((e,t)=>e+t.amount,0);function oe(e,t,n=w(),r=0){let i=t=>e.filter(e=>e.type===`out`&&e.date.startsWith(t)),a=i(t),o=T(t,-1),s=n.startsWith(t)?Number(n.slice(8)):D(t),c=(e,t)=>{let n=Array(t+1).fill(0);for(let t of e)n[Number(t.date.slice(8))]+=t.amount;for(let e=1;e<=t;e++)n[e]+=n[e-1];return n},l=Object.keys(b.out).map(e=>({cat:e,total:ae(a.filter(t=>t.cat===e))})).filter(e=>e.total).sort((e,t)=>t.total-e.total);return{balance:e.filter(e=>e.date.slice(0,7)<=t).reduce((e,t)=>e+k(t),r),income:ae(e.filter(e=>e.type===`in`&&e.date.startsWith(t))),spent:ae(a),last:s,cats:l,pace:c(a,s),paceBefore:c(i(o),D(o))}}function se(e,t,n,r=1,i=0){let a=new Date(t+`T00:00`),o=e=>C(new Date(a.getFullYear(),a.getMonth(),a.getDate()-e)),s=Array.from({length:n},(e,t)=>({date:o((n-1-t)*r),change:0})),c=o(n*r),l=i;for(let t of e)if(t.date<=c)l+=k(t);else{let e=s.find(e=>t.date<=e.date);e&&(e.change+=k(t))}return s.map(e=>({...e,balance:l+=e.change}))}var ce=e=>{let t=10**Math.floor(Math.log10(e/2));return[1,2,2.5,5,10].map(e=>e*t).find(t=>e/t<=3)},le=Object.assign({"/node_modules/lucide-static/icons/arrow-down-left.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-down-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M17 7 7 17" />
  <path d="M17 17H7V7" />
</svg>
`,"/node_modules/lucide-static/icons/arrow-left-right.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-left-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3 4 7l4 4" />
  <path d="M4 7h16" />
  <path d="m16 21 4-4-4-4" />
  <path d="M20 17H4" />
</svg>
`,"/node_modules/lucide-static/icons/arrow-left.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>
`,"/node_modules/lucide-static/icons/arrow-up-right.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-up-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 7h10v10" />
  <path d="M7 17 17 7" />
</svg>
`,"/node_modules/lucide-static/icons/banknote.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-banknote"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="12" x="2" y="6" rx="2" />
  <circle cx="12" cy="12" r="2" />
  <path d="M6 12h.01M18 12h.01" />
</svg>
`,"/node_modules/lucide-static/icons/bell.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-bell"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.268 21a2 2 0 0 0 3.464 0" />
  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
</svg>
`,"/node_modules/lucide-static/icons/briefcase-business.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-briefcase-business"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 12h.01" />
  <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
  <path d="M22 13a18.15 18.15 0 0 1-20 0" />
  <rect width="20" height="14" x="2" y="6" rx="2" />
</svg>
`,"/node_modules/lucide-static/icons/bus.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-bus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 6v6" />
  <path d="M15 6v6" />
  <path d="M2 12h19.6" />
  <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
  <circle cx="7" cy="18" r="2" />
  <path d="M9 18h5" />
  <circle cx="16" cy="18" r="2" />
</svg>
`,"/node_modules/lucide-static/icons/calendar-days.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-calendar-days"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 2v3" />
  <path d="M16 2v3" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18" />
  <path d="M8 13h.01" />
  <path d="M12 13h.01" />
  <path d="M16 13h.01" />
  <path d="M8 17h.01" />
  <path d="M12 17h.01" />
  <path d="M16 17h.01" />
</svg>
`,"/node_modules/lucide-static/icons/camera.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-camera"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" />
  <circle cx="12" cy="13" r="3" />
</svg>
`,"/node_modules/lucide-static/icons/chart-pie.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chart-pie"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
  <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
</svg>
`,"/node_modules/lucide-static/icons/check.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`,"/node_modules/lucide-static/icons/chevron-down.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`,"/node_modules/lucide-static/icons/chevron-left.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`,"/node_modules/lucide-static/icons/chevron-right.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`,"/node_modules/lucide-static/icons/circle-ellipsis.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-circle-ellipsis"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M17 12h.01" />
  <path d="M12 12h.01" />
  <path d="M7 12h.01" />
</svg>
`,"/node_modules/lucide-static/icons/copy.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`,"/node_modules/lucide-static/icons/delete.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-delete"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
  <path d="m12 9 6 6" />
  <path d="m18 9-6 6" />
</svg>
`,"/node_modules/lucide-static/icons/download.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-download"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 15V3" />
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
  <path d="m7 10 5 5 5-5" />
</svg>
`,"/node_modules/lucide-static/icons/eye-off.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-eye-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>
`,"/node_modules/lucide-static/icons/eye.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-eye"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`,"/node_modules/lucide-static/icons/fingerprint-pattern.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-fingerprint-pattern"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
  <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
  <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02" />
  <path d="M2 12a10 10 0 0 1 18-6" />
  <path d="M2 16h.01" />
  <path d="M21.8 16c.2-2 .131-5.354 0-6" />
  <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
  <path d="M8.65 22c.21-.66.45-1.32.57-2" />
  <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
</svg>
`,"/node_modules/lucide-static/icons/gift.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-gift"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 7v14" />
  <path d="M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
  <path d="M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5" />
  <rect x="3" y="7" width="18" height="4" rx="1" />
</svg>
`,"/node_modules/lucide-static/icons/heart-pulse.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-heart-pulse"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
  <path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
</svg>
`,"/node_modules/lucide-static/icons/house.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`,"/node_modules/lucide-static/icons/image-plus.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-image-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 5h6" />
  <path d="M19 2v6" />
  <path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  <circle cx="9" cy="9" r="2" />
</svg>
`,"/node_modules/lucide-static/icons/image.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-image"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
  <circle cx="9" cy="9" r="2" />
  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
</svg>
`,"/node_modules/lucide-static/icons/info.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-info"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="M12 16v-4" />
  <path d="M12 8h.01" />
</svg>
`,"/node_modules/lucide-static/icons/key-round.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-key-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`,"/node_modules/lucide-static/icons/landmark.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-landmark"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 18v-7" />
  <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
  <path d="M14 18v-7" />
  <path d="M18 18v-7" />
  <path d="M3 22h18" />
  <path d="M6 18v-7" />
</svg>
`,"/node_modules/lucide-static/icons/lock.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-lock"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
</svg>
`,"/node_modules/lucide-static/icons/log-out.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-log-out"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 17 5-5-5-5" />
  <path d="M21 12H9" />
  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
</svg>
`,"/node_modules/lucide-static/icons/message-circle.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-message-circle"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
</svg>
`,"/node_modules/lucide-static/icons/nfc.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-nfc"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 8.32a7.43 7.43 0 0 1 0 7.36" />
  <path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58" />
  <path d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
  <path d="M16.37 2a20.16 20.16 0 0 1 0 20" />
</svg>
`,"/node_modules/lucide-static/icons/pencil.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-pencil"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
  <path d="m15 5 4 4" />
</svg>
`,"/node_modules/lucide-static/icons/piggy-bank.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-piggy-bank"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z" />
  <path d="M16 10h.01" />
  <path d="M2 8v1a2 2 0 0 0 2 2h1" />
</svg>
`,"/node_modules/lucide-static/icons/plus.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`,"/node_modules/lucide-static/icons/receipt-text.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-receipt-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M13 16H8" />
  <path d="M14 8H8" />
  <path d="M16 12H8" />
  <path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z" />
</svg>
`,"/node_modules/lucide-static/icons/scan-line.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-scan-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M7 12h10" />
</svg>
`,"/node_modules/lucide-static/icons/scan-text.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-scan-text"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
  <path d="M7 8h8" />
  <path d="M7 12h10" />
  <path d="M7 16h6" />
</svg>
`,"/node_modules/lucide-static/icons/search.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`,"/node_modules/lucide-static/icons/share.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-share"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v13" />
  <path d="m16 6-4-4-4 4" />
  <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
</svg>
`,"/node_modules/lucide-static/icons/shield-check.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-shield-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
  <path d="m9 12 2 2 4-4" />
</svg>
`,"/node_modules/lucide-static/icons/shopping-bag.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-shopping-bag"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 10a4 4 0 0 1-8 0" />
  <path d="M3.103 6.034h17.794" />
  <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />
</svg>
`,"/node_modules/lucide-static/icons/smartphone.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-smartphone"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
  <path d="M12 18h.01" />
</svg>
`,"/node_modules/lucide-static/icons/square-plus.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-square-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="18" height="18" x="3" y="3" rx="2" />
  <path d="M8 12h8" />
  <path d="M12 8v8" />
</svg>
`,"/node_modules/lucide-static/icons/store.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-store"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />
  <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />
  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />
</svg>
`,"/node_modules/lucide-static/icons/sun-moon.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-sun-moon"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v2" />
  <path d="M14.837 16.385a6 6 0 1 1-7.223-7.222c.624-.147.97.66.715 1.248a4 4 0 0 0 5.26 5.259c.589-.255 1.396.09 1.248.715" />
  <path d="M16 12a4 4 0 0 0-4-4" />
  <path d="m19 5-1.256 1.256" />
  <path d="M20 12h2" />
</svg>
`,"/node_modules/lucide-static/icons/target.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-target"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <circle cx="12" cy="12" r="6" />
  <circle cx="12" cy="12" r="2" />
</svg>
`,"/node_modules/lucide-static/icons/ticket.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-ticket"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
  <path d="M13 5v2" />
  <path d="M13 17v2" />
  <path d="M13 11v2" />
</svg>
`,"/node_modules/lucide-static/icons/timer.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-timer"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="10" x2="14" y1="2" y2="2" />
  <line x1="12" x2="15" y1="14" y2="11" />
  <circle cx="12" cy="14" r="8" />
</svg>
`,"/node_modules/lucide-static/icons/trash-2.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`,"/node_modules/lucide-static/icons/trending-up.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-trending-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 7h6v6" />
  <path d="m22 7-8.5 8.5-5-5L2 17" />
</svg>
`,"/node_modules/lucide-static/icons/triangle-alert.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-triangle-alert"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
  <path d="M12 9v4" />
  <path d="M12 17h.01" />
</svg>
`,"/node_modules/lucide-static/icons/user-round.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-user-round"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="8" r="5" />
  <path d="M20 21a8 8 0 0 0-16 0" />
</svg>
`,"/node_modules/lucide-static/icons/utensils.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-utensils"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
  <path d="M7 2v20" />
  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />
</svg>
`,"/node_modules/lucide-static/icons/wallet-cards.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-wallet-cards"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21" />
  <path d="M3 7h18" />
  <rect x="3" y="3" width="18" height="18" rx="2" />
</svg>
`,"/node_modules/lucide-static/icons/wallet.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-wallet"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
</svg>
`,"/node_modules/lucide-static/icons/x.svg":`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`}),A=class{constructor(e){this.s=e}toString(){return this.s}},ue=e=>e instanceof A?e.s:Array.isArray(e)?e.map(ue).join(``):e==null||e===!1?``:(e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`))(e),j=(e,...t)=>new A(e.reduce((e,n,r)=>e+ue(t[r-1])+n)),M=e=>new A(le[`/node_modules/lucide-static/icons/${e}.svg`].replace(/<!--.*?-->/s,``).replace(`<svg`,`<svg aria-hidden="true"`).replace(`stroke-width="2"`,`stroke-width="1.75"`)),de=Object.assign({"/node_modules/simple-icons/icons/americanexpress.svg":`<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>American Express</title><path d="M16.015 14.378c0-.32-.135-.496-.344-.622-.21-.12-.464-.135-.81-.135h-1.543v2.82h.675v-1.027h.72c.24 0 .39.024.478.125.12.13.104.38.104.55v.35h.66v-.555c-.002-.25-.017-.376-.108-.516-.06-.08-.18-.18-.33-.234l.02-.008c.18-.072.48-.297.48-.747zm-.87.407l-.028-.002c-.09.053-.195.058-.33.058h-.81v-.63h.824c.12 0 .24 0 .33.05.098.048.156.147.15.255 0 .12-.045.215-.134.27zM20.297 15.837H19v.6h1.304c.676 0 1.05-.278 1.05-.884 0-.28-.066-.448-.187-.582-.153-.133-.392-.193-.73-.207l-.376-.015c-.104 0-.18 0-.255-.03-.09-.03-.15-.105-.15-.21 0-.09.017-.166.09-.21.083-.046.177-.066.272-.06h1.23v-.602h-1.35c-.704 0-.958.437-.958.84 0 .9.776.855 1.407.87.104 0 .18.015.225.06.046.03.082.106.082.18 0 .077-.035.15-.08.18-.06.053-.15.07-.277.07zM0 0v10.096L.81 8.22h1.75l.225.464V8.22h2.043l.45 1.02.437-1.013h6.502c.295 0 .56.057.756.236v-.23h1.787v.23c.307-.17.686-.23 1.12-.23h2.606l.24.466v-.466h1.918l.254.465v-.466h1.858v3.948H20.87l-.36-.6v.585h-2.353l-.256-.63h-.583l-.27.614h-1.213c-.48 0-.84-.104-1.08-.24v.24h-2.89v-.884c0-.12-.03-.12-.105-.135h-.105v1.036H6.067v-.48l-.21.48H4.69l-.202-.48v.465H2.235l-.256-.624H1.4l-.256.624H0V24h23.786v-7.108c-.27.135-.613.18-.973.18H21.09v-.255c-.21.165-.57.255-.914.255H14.71v-.9c0-.12-.018-.12-.12-.12h-.075v1.022h-1.8v-1.066c-.298.136-.643.15-.928.136h-.214v.915h-2.18l-.54-.617-.57.6H4.742v-3.93h3.61l.518.602.554-.6h2.412c.28 0 .74.03.942.225v-.24h2.177c.202 0 .644.045.903.225v-.24h3.265v.24c.163-.164.508-.24.803-.24h1.89v.24c.194-.15.464-.24.84-.24h1.176V0H0zM21.156 14.955c.004.005.006.012.01.016.01.01.024.01.032.02l-.042-.035zM23.828 13.082h.065v.555h-.065zM23.865 15.03v-.005c-.03-.025-.046-.048-.075-.07-.15-.153-.39-.215-.764-.225l-.36-.012c-.12 0-.194-.007-.27-.03-.09-.03-.15-.105-.15-.21 0-.09.03-.16.09-.204.076-.045.15-.05.27-.05h1.223v-.588h-1.283c-.69 0-.96.437-.96.84 0 .9.78.855 1.41.87.104 0 .18.015.224.06.046.03.076.106.076.18 0 .07-.034.138-.09.18-.045.056-.136.07-.27.07h-1.288v.605h1.287c.42 0 .734-.118.9-.36h.03c.09-.134.135-.3.135-.523 0-.24-.045-.39-.135-.526zM18.597 14.208v-.583h-2.235V16.458h2.235v-.585h-1.57v-.57h1.533v-.584h-1.532v-.51M13.51 8.787h.685V11.6h-.684zM13.126 9.543l-.007.006c0-.314-.13-.5-.34-.624-.217-.125-.47-.135-.81-.135H10.43v2.82h.674v-1.034h.72c.24 0 .39.03.487.12.122.136.107.378.107.548v.354h.677v-.553c0-.25-.016-.375-.11-.516-.09-.107-.202-.19-.33-.237.172-.07.472-.3.472-.75zm-.855.396h-.015c-.09.054-.195.056-.33.056H11.1v-.623h.825c.12 0 .24.004.33.05.09.04.15.128.15.25s-.047.22-.134.266zM15.92 9.373h.632v-.6h-.644c-.464 0-.804.105-1.02.33-.286.3-.362.69-.362 1.11 0 .512.123.833.36 1.074.232.238.645.31.97.31h.78l.255-.627h1.39l.262.627h1.36v-2.11l1.272 2.11h.95l.002.002V8.786h-.684v1.963l-1.18-1.96h-1.02V11.4L18.11 8.744h-1.004l-.943 2.22h-.3c-.177 0-.362-.03-.468-.134-.125-.15-.186-.36-.186-.662 0-.285.08-.51.194-.63.133-.135.272-.165.516-.165zm1.668-.108l.464 1.118v.002h-.93l.466-1.12zM2.38 10.97l.254.628H4V9.393l.972 2.205h.584l.973-2.202.015 2.202h.69v-2.81H6.118l-.807 1.904-.876-1.905H3.343v2.663L2.205 8.787h-.997L.01 11.597h.72l.26-.626h1.39zm-.688-1.705l.46 1.118-.003.002h-.915l.457-1.12zM11.856 13.62H9.714l-.85.923-.825-.922H5.346v2.82H8l.855-.932.824.93h1.302v-.94h.838c.6 0 1.17-.164 1.17-.945l-.006-.003c0-.78-.598-.93-1.128-.93zM7.67 15.853l-.014-.002H6.02v-.557h1.47v-.574H6.02v-.51H7.7l.733.82-.764.824zm2.642.33l-1.03-1.147 1.03-1.108v2.253zm1.553-1.258h-.885v-.717h.885c.24 0 .42.098.42.344 0 .243-.15.372-.42.372zM9.967 9.373v-.586H7.73V11.6h2.237v-.58H8.4v-.564h1.527V9.88H8.4v-.507"/></svg>`,"/node_modules/simple-icons/icons/jcb.svg":`<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>JCB</title><path d="M13.05 9.8643c.9723.0736 1.7257.3671 2.3545.6843v-1.31s-1.2577-.3162-2.4408-.368c-4.1256-.1849-5.295 1.4344-5.295 3.1292 0 1.6947 1.1694 3.3145 5.295 3.1296 1.1831-.0536 2.4408-.3694 2.4408-.3694v-1.3086c-.6193.3081-1.3826.6107-2.3545.683-1.6793.1272-2.6898-.6907-2.6898-2.1342 0-1.4448 1.0105-2.2613 2.6898-2.1354m7.685 4.1223c-.0513.0105-.1581.02-.215.02h-1.8005V12.376H20.52c.0568 0 .1636.01.2149.02a.8056.8056 0 01.6325.7951c0 .4162-.2872.721-.6325.796zm-2.0155-4.0374h1.6325c.059 0 .1454.0077.1772.0137.3376.0572.6256.3307.6256.7392 0 .409-.288.6815-.626.7392a1.571 1.571 0 01-.1773.0137h-1.6311V9.9506zm3.4994 1.9856v-.0364c.9133-.1331 1.4149-.726 1.4149-1.4199 0-.8828-.7343-1.3916-1.7293-1.4416-.0772-.0032-.203-.011-.3044-.011h-5.3323v5.9467h5.7548c1.13 0 1.9774-.6043 1.9774-1.5466 0-.8701-.7724-1.4222-1.781-1.4917zm-17.8644.6788c0 .8787-.5906 1.5311-1.6656 1.5311-.917 0-1.8174-.2726-2.6889-.6938V14.76s1.4021.383 3.191.383c2.9714 0 3.8374-1.125 3.8374-2.529V9.0266H4.3541v3.5876Z"/></svg>`,"/node_modules/simple-icons/icons/visa.svg":`<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Visa</title><path d="M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z"/></svg>`}),et={visa:`0 8 24 8`,jcb:`0 2 24 20`,americanexpress:`0 0 24 24`},e=e=>new A(de[`/node_modules/simple-icons/icons/${e}.svg`].replace(/<title>.*?<\/title>/,``).replace(`role="img"`,`aria-hidden="true" fill="currentColor"`).replace(`0 0 24 24`,et[e])),N=(e,t=document)=>t.querySelector(e),P=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,nt;function F(e,t,n){let r=N(`#toast`);clearTimeout(nt),r.innerHTML=j`<span>${e}</span>${t&&j`<button type="button">${t}</button>`}`,t&&(N(`button`,r).onclick=()=>{r.classList.remove(`show`),n()}),r.popover=`manual`,r.matches(`:popover-open`)&&r.hidePopover(),r.showPopover(),requestAnimationFrame(()=>r.classList.add(`show`)),nt=setTimeout(()=>r.classList.remove(`show`),t?6e3:3200)}function rt(e,t,n=()=>!0){let r=null,i=!1,a=0,o=0,s=0,c=``;e.addEventListener(`touchstart`,t=>{i||(r=t.touches.length===1&&e.scrollTop<=0&&n()?t.touches[0]:null)},{passive:!0}),e.addEventListener(`touchmove`,t=>{if(!r)return;let n=t.touches[0],l=n.clientY-r.clientY;if(!i){if(l<=0||Math.abs(n.clientX-r.clientX)>l||!t.cancelable)return void(r=null);i=!0,r=n,a=o=0,c=e.style.transform,e.style.transition=`none`}t.preventDefault();let u=Math.max(0,n.clientY-r.clientY);o=(u-a)/Math.max(1,t.timeStamp-s),a=u,s=t.timeStamp,e.style.transform=`translateY(${a}px)`},{passive:!1});let l=n=>{if(!i)return;i=!1,r=null,e.style.transition=``,e.style.transform=c;let l=o>.5&&a>24&&n.timeStamp-s<80;n.type===`touchend`&&(l||a>e.offsetHeight*.3)&&t()};e.addEventListener(`touchend`,l),e.addEventListener(`touchcancel`,l)}function it(e){let t=null,n=``;new ResizeObserver(()=>{let r=e.offsetHeight?e.offsetTop:null,i=document.documentElement.style.getPropertyValue(`--kb`);t!==null&&r!==null&&r!==t&&i===n&&!P()&&e.animate([{transform:`translateY(${t-r}px)`},{transform:`none`}],{duration:380,easing:`cubic-bezier(.22,1,.36,1)`,composite:`add`}),t=r,n=i}).observe(e,{box:`border-box`})}var at=e=>{e.oninput=()=>{let t=e.value.replace(/\D/g,``).slice(0,12);e.value=t?Number(t).toLocaleString(`id-ID`):``}},ot=e=>Number(e.replace(/\D/g,``)),I=[`Biru malam`,`Merah bata`,`Pasir`,`Laut`,`Baja`,`Arang`],st={gpn:[`GPN`,j`<b>GPN</b>`],visa:[`Visa`,e(`visa`)],mastercard:[`Mastercard`,j`<svg viewBox="0 0 38 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#eb001b"/><circle cx="26" cy="12" r="12" fill="#f79e1b"/><path d="M19 2.250a12 12 0 0 1 0 19.500a12 12 0 0 1 0-19.500z" fill="#ff5f00"/></svg>`],jcb:[`JCB`,e(`jcb`)],amex:[`American Express`,e(`americanexpress`)]},ct=e=>e===`bank`||e===`tabungan`,lt=j`<svg class="vale" viewBox="9 15 46 39" aria-hidden="true"><path d="M10 16h13l9 19.500V53a7.200 7.200 0 0 1-6.500-4z"/><path d="M54 16H41l-9 19.500V53a7.200 7.200 0 0 0 6.500-4z"/></svg>`,ut=j`<svg class="chip" viewBox="0 0 44 34" aria-hidden="true"><rect x=".5" y=".5" width="43" height="33" rx="6"/><path d="M0 11h14M0 23h14M30 11h14M30 23h14M14 0v34M30 0v34M14 17h16"/></svg>`,dt=(e,t)=>j`
  <span class="who"><b>${e.name}</b><small>${ee[e.kind][0]}${e.tail&&` •• ${e.tail}`}</small></span>
  ${e.net?j`<em class="slot ${e.net}" role="img" aria-label="${st[e.net][0]}">${st[e.net][1]}</em>`:j`<em class="slot">${M(ee[e.kind][1])}</em>`}
  <i class="part">${ct(e.kind)?ut:M(e.kind===`ewallet`?`nfc`:`banknote`)}</i>
  ${t&&j`<strong style="--len:${t.length}">${t}</strong>`}`,en=e=>`bank f${e.color} ${e.kind}`,tn=(e,t,n)=>j`<div class="${en(e)}">${dt(e,n?`Rp••••••`:x(t))}</div>`,nn=(e,t,n)=>j`<button class="${en(e)}" data-act="card" data-id="${e.id}">${dt(e,t===void 0?``:n?`Rp••••••`:x(t))}
  ${t!==void 0&&!n&&j`<span class="ask">Lihat saldo</span>`}</button>`,rn=j`<div class="fan" aria-hidden="true">${[[`Dompet`,`tunai`,1],[`E-wallet`,`ewallet`,3],[`Tabungan`,`tabungan`,2,`mastercard`],[`Rekening utama`,`bank`,0,`gpn`]].map(([e,t,n,r])=>tn({name:e,kind:t,color:n,net:r},0))}</div>`,an=j`<div class="warm" aria-hidden="true"><div class="hero f0"><span class="glass"></span></div>${I.map((e,t)=>tn({name:`V`,kind:[`bank`,`tunai`,`ewallet`][t%3],color:t,net:t%3?``:`visa`},0))}${[`house`,`receipt-text`,`chart-pie`,`user-round`,`plus`,`wallet-cards`,`bell`,`eye`,`arrow-up-right`,`arrow-down-left`,`scan-text`,`utensils`,`shopping-bag`,`bus`,`heart-pulse`,`ticket`,`store`,`briefcase-business`].map(M)}</div>`,on=(e=new Date().getHours())=>e<4?`Selamat malam`:e<11?`Selamat pagi`:e<15?`Selamat siang`:e<19?`Selamat sore`:`Selamat malam`,sn;{let e=sn||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var cn=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},ln=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,un=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?ln(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new cn(`"${e}" plugin is not implemented on ${c}`,sn.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new cn(`"${e}.${t}()" is not implemented on ${c}`,sn.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=cn,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},dn=(e=>e.Capacitor=un(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),t=dn.registerPlugin,er=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new dn.Exception(e,sn.Unimplemented)}unavailable(e=`not available`){return new dn.Exception(e,sn.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},tr=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),nr=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),rr=class extends er{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=nr(n).trim(),r=nr(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=tr(e.key),n=tr(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};t(`CapacitorCookies`,{web:()=>new rr});var ir=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),ar=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},or=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,sr=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=ar(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},cr=class extends er{async request(e){let t=sr(e,e.webFetchExtra),n=or(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await ir(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};t(`CapacitorHttp`,{web:()=>new cr});var lr;{let e=lr||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var ur;{let e=ur||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var dr=class extends er{async setStyle(){this.unavailable(`not available for web`)}async getStyle(){throw this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}},ei=t(`SystemBars`,{web:()=>new dr}),R=t(`ValeNative`),z=dn.isNativePlatform(),ti=e=>crypto.getRandomValues(new Uint8Array(e)),n=e=>R.readText({image:e});function ri(e){let t=localStorage.getItem(`theme`);if(z)return ei.setStyle({style:e?lr.Dark:{light:lr.Light,dark:lr.Dark}[t]??lr.Default}).catch(console.error);document.querySelectorAll(`[name=theme-color]`).forEach((n,r)=>{n.content=e?`#08090c`:(t?t===`dark`:r)?`#0b0c0f`:matchMedia(`(min-width: 760px)`).matches?`#eceef2`:`#ffffff`})}async function ii(){try{return z?(await R.bioReady()).ok:!!await window.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable()}catch{return!1}}async function ai(e){try{if(z)return(await R.bioAsk({title:`Aktifkan biometrik`})).ok||null;let t=await navigator.credentials.create({publicKey:{challenge:ti(32),rp:{name:`Valedger`},user:{id:ti(16),name:e,displayName:e},pubKeyCredParams:[{type:`public-key`,alg:-7},{type:`public-key`,alg:-257}],authenticatorSelection:{authenticatorAttachment:`platform`,userVerification:`required`}}});return new Uint8Array(t.rawId)}catch(e){return console.warn(e),null}}async function oi(e){try{if(z)return(await R.bioAsk({title:`Masuk ke Valedger`})).ok;let t=await navigator.credentials.get({publicKey:{challenge:ti(32),allowCredentials:[{type:`public-key`,id:e}],userVerification:`required`}});return(new Uint8Array(t.response.authenticatorData)[32]&4)>0}catch(e){return console.warn(e),!1}}var r=/iPhone|iPad/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1,ci=!z&&r&&!navigator.standalone,li=j`<ol class="steps">
    <li><i class="cat">${M(`share`)}</i><p>Ketuk tombol Bagikan di Safari.</p></li>
    <li><i class="cat">${M(`square-plus`)}</i><p>Pilih <b>Tambah ke Layar Utama</b>, lalu ketuk Tambah.</p></li>
    <li><i class="cat"><img src="./icon.svg" alt=""></i><p>Buka Valedger dari layar utama dan buat akun di sana.</p></li>
  </ol>
  <p class="muted">Safari bisa menghapus catatan di tab ini kalau tidak dibuka selama 7 hari. Aplikasi di layar utama punya penyimpanan sendiri, jadi akun dan catatan di tab ini tidak ikut pindah.</p>`,ui=null,di=()=>ui;async function ea(){let e=await navigator.serviceWorker?.getRegistration();if(!e)throw Error(`No service worker`);await e.update();let t=e.installing;return t&&await new Promise(e=>t.addEventListener(`statechange`,()=>{t.state!==`installing`&&e()})),!!ui}var ta={apiKey:`AIzaSyC_51VTevaHe343LaOm83MN5Mtf1h7lH7E`,authDomain:`valedger-app.firebaseapp.com`,projectId:`valedger-app`,appId:`1:1006789373942:web:6d73ffdcefa12bd18d61d7`},na=`1006789373942-dp64ts59jecn6ogkte1u6ufj1e5h9vgq.apps.googleusercontent.com`,ra=`modulepreload`,ia={},aa={},oa=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},sa=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return oa(ia,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?aa[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ra,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete aa[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(aa[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ca=null,la=()=>ca??=Promise.all([sa(()=>import(`./index.esm-DVcXc3jS.js`),__vite__mapDeps([0,1]),import.meta.url),sa(()=>import(`./index.esm-eQ0In2Ff.js`),__vite__mapDeps([2,1]),import.meta.url)]).then(([e,t])=>{let n=t.initializeAuth(e.initializeApp(ta),{persistence:t.inMemoryPersistence});return n.languageCode=`id`,{sdk:t,auth:n}}).catch(e=>{throw ca=null,e});async function ua(){try{let{sdk:e,auth:t}=await la(),n=new e.GoogleAuthProvider().setCustomParameters({prompt:`select_account`}),{user:r}=z?await e.signInWithCredential(t,e.GoogleAuthProvider.credential((await R.googleAsk({client:na})).token)):await e.signInWithPopup(t,n,e.browserPopupRedirectResolver);return{uid:r.uid,email:r.email,name:r.displayName}}catch(e){if([`auth/popup-closed-by-user`,`auth/cancelled-popup-request`,`CANCELED`].includes(e.code))return null;throw console.error(e),Error(e.code===`auth/popup-blocked`?`Jendela Google diblokir browser. Izinkan pop-up untuk situs ini, lalu coba lagi.`:e.code===`NO_ACCOUNT`?`Belum ada akun Google di HP ini. Tambahkan lewat Setelan Android.`:!navigator.onLine||e.code===`auth/network-request-failed`?`Masuk lewat Google butuh internet.`:`Google belum bisa dihubungi. Coba lagi.`)}}var da=/^[a-z0-9._]{3,20}$/,eo=e=>e.trim().toLowerCase(),to=e=>new Promise(t=>setTimeout(t,P()?0:e)),no=5,B,ro,io=()=>{},ao=j`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-2 3.3-4.8 3.3-8.2z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.6l-3.6-2.8c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.2V17A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.2a11 11 0 0 0 0 9.9z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3 .6 4.2 1.6l3.1-3.1A11 11 0 0 0 2.2 7l3.6 2.9C6.7 7.3 9.1 5.4 12 5.4z"/></svg>`;async function oo(e,t,n=so){ro=t,ri(!0),e.innerHTML=j`<main class="auth"><section class="art">${lt}<b>Valedger</b>${rn}</section><section class="panel"></section>${an}</main>`,B=N(`.panel`,e),await n()}async function so(){let e=localStorage.getItem(`last`),t=e&&await ni(e);t?.pin&&!(t.pinFails>=no)?us(t):ns(e??``)}function co(e){io(),B.innerHTML=e,B.firstElementChild.classList.add(`swap`);for(let e of B.querySelectorAll(`.peek`))e.onclick=()=>{let t=e.previousElementSibling,n=t.type===`password`;t.type=n?`text`:`password`,e.innerHTML=M(n?`eye-off`:`eye`),e.setAttribute(`aria-label`,n?`Sembunyikan password`:`Tampilkan password`)}}var lo=e=>j`
  <label class="field"><span>Username</span>
    <input name="username" value="${e}" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required maxlength="20"></label>`,uo=(e,t)=>j`
  <div class="field"><label for="pw">${e}</label>
    <span class="with-peek"><input id="pw" name="password" type="password" autocomplete="${t}" required maxlength="128"
      ><button type="button" class="peek" aria-label="Tampilkan password">${M(`eye`)}</button></span></div>`,es=j`<p class="error" role="alert"></p>`;function ts(e){let t=N(`form`,B),n=N(`.primary`,t),r=N(`.error`,t);t.onsubmit=async i=>{if(i.preventDefault(),n.disabled)return;n.disabled=!0,n.classList.add(`busy`),r.textContent=``;let a;try{a=await e(Object.fromEntries(new FormData(t)))}catch(e){console.error(e),a=`Data tidak bisa dibuka di perangkat ini. Coba lagi.`}n.disabled=!1,n.classList.remove(`busy`),a&&(r.textContent=a,navigator.vibrate?.(60))}}async function V(e){io(),e.pinFails&&await o(e={...e,pinFails:0}),localStorage.setItem(`last`,e.username),await ro(e,async()=>(navigator.vibrate?.(20),B.classList.add(`leaving`),await to(240),N(`.art .vale`).getBoundingClientRect()))}function ns(e=``){co(j`<form>
    <h1>Masuk ke catatan kamu</h1>
    ${ci&&j`<button type="button" class="quiet" data-act="install">${M(`square-plus`)}Pasang dulu di layar utama</button>`}
    ${lo(e)}
    ${uo(`Password`,`current-password`)}
    ${es}
    <button class="primary">Masuk</button>
    <button type="button" class="text" data-go="forgot">Lupa password</button>
    <button type="button" class="google">${ao}<span>Lanjut dengan Google</span></button>
    <p class="switch">Belum punya akun? <button type="button" class="text" data-go="register">Daftar</button></p>
  </form>`),N(`[data-go=forgot]`,B).onclick=()=>function(e){co(j`<form>
    <h1>Buat password baru</h1>
    <p>Pakai kode pemulihan yang kamu simpan saat daftar.</p>
    ${lo(e)}
    <label class="field"><span>Kode pemulihan</span>
      <input name="code" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" required maxlength="20"></label>
    ${uo(`Password baru, minimal 8 karakter`,`new-password`)}
    ${es}
    <button class="primary">Simpan password</button>
    <button type="button" class="text" data-go="login">Kembali</button>
  </form>`),N(`[data-go=login]`,B).onclick=()=>ns(eo(N(`[name=username]`,B).value)),ts(async e=>{if(ss(e.password))return ss(e.password);let t=await ni(eo(e.username));if(t&&!t.recovery)return`Akun ini masuk lewat Google, jadi tidak punya password.`;if(!t||!await g(y(e.code),t.recovery))return`Username atau kode pemulihan salah.`;let n=v(),r={...t,password:await h(e.password),recovery:await h(y(n)),pin:void 0,bio:void 0,pinFails:0};await o(r),cs(n,()=>ec(r,V))})}(eo(N(`[name=username]`,B).value)),N(`[data-go=register]`,B).onclick=()=>(co(j`<form>
    <h1>Buat akun</h1>
    ${lo(``)}
    ${uo(`Password, minimal 8 karakter`,`new-password`)}
    ${es}
    <button class="primary">Daftar</button>
    <button type="button" class="google">${ao}<span>Daftar dengan Google</span></button>
    <p class="switch">Sudah punya akun? <button type="button" class="text" data-go="login">Masuk</button></p>
  </form>`),N(`[data-go=login]`,B).onclick=()=>ns(),is(),ts(async e=>{let t=eo(e.username);if(!da.test(t))return`Username 3 sampai 20 karakter: huruf kecil, angka, titik, atau garis bawah.`;if(ss(e.password))return ss(e.password);if(await ni(t))return`Username ini sudah dipakai di perangkat ini.`;let n=v(),r={username:t,password:await h(e.password),recovery:await h(y(n)),pinFails:0};await a(r),cs(n,()=>ec(r,V))}),void 0),is(),ts(async e=>{let t=await ni(eo(e.username));if(t&&!t.password)return`Akun ini masuk lewat Google.`;if(!t||!await g(e.password,t.password))return`Username atau password salah.`;if(!t.pin)return void ec(t,V);await V(t)})}var rs=e=>e.pin?V(e):ec(e,V);function is(){let e=N(`.google`,B),t=N(`.error`,B);la().catch(console.warn),e.onclick=async()=>{if(!e.disabled){e.disabled=!0,t.textContent=``;try{let e=await ua(),t=e&&await si(e.uid);t?await rs(t):e&&await(await i()?os(e):as(e))}catch(e){t.textContent=e.message}e.disabled=!1}}}async function as({uid:e,email:t,name:n}){let r=(t??``).split(`@`)[0].toLowerCase().replace(/[^a-z0-9._]/g,``).slice(0,16).padEnd(3,`0`),i=r;for(let e=2;await ni(i);e++)i=r+e;let o={username:i,google:e,name:n?.trim().slice(0,30)||void 0,pinFails:0};await a(o),ec(o,V)}function os(e){co(j`<form>
    <h1>Hubungkan akun Google</h1>
    <p>${e.email} belum terhubung di perangkat ini. Kalau kamu sudah punya catatan di sini, masukkan password akunnya supaya catatannya tetap terpakai.</p>
    ${lo(localStorage.getItem(`last`)??``)}
    ${uo(`Password`,`current-password`)}
    ${es}
    <button class="primary">Hubungkan</button>
    <button type="button" class="quiet" id="fresh">Buat akun baru</button>
    <button type="button" class="text" data-go="login">Kembali</button>
  </form>`),N(`[data-go=login]`,B).onclick=()=>ns(),N(`#fresh`,B).onclick=t=>{t.target.disabled=!0,as(e).catch(e=>{console.error(e),t.target.disabled=!1,N(`.error`,B).textContent=`Akun belum bisa dibuat. Coba lagi.`})},ts(async t=>{let n=await ni(eo(t.username));if(!n?.password||!await g(t.password,n.password))return`Username atau password salah.`;if(n.google)return`Akun ini sudah terhubung ke akun Google lain.`;let r={...n,google:e.uid};await o(r),await rs(r)})}var ss=e=>e.length<8&&`Password minimal 8 karakter.`;function cs(e,t){co(j`<div>
    <h1>Simpan kode pemulihan</h1>
    <p>Kode ini satu-satunya cara masuk lagi kalau kamu lupa password. Valedger tidak menyimpan salinannya.</p>
    <output class="code">${e}</output>
    <button class="quiet" id="copy">${M(`copy`)}Salin kode</button>
    <button class="primary" id="next">Sudah saya simpan</button>
  </div>`),N(`#copy`,B).onclick=async()=>{try{await navigator.clipboard.writeText(e),F(`Kode disalin`)}catch{F(`Tidak bisa menyalin. Catat kodenya secara manual.`)}},N(`#next`,B).onclick=t}function ls({title:e,sub:t,len:n,alt:r,extra:i,bio:a,onFull:o}){let s=``,c=!1;co(j`<div class="pin">
    <h1>${e}</h1>
    <p class="sub" role="status">${t}</p>
    ${i}
    <div class="dots" role="img" aria-label="0 dari ${n} angka">${Array.from({length:n},()=>j`<i></i>`)}</div>
    <div class="keys">
      ${[1,2,3,4,5,6,7,8,9].map(e=>j`<button data-k="${e}">${e}</button>`)}
      ${a?j`<button data-k="bio" aria-label="Masuk dengan biometrik">${M(`fingerprint-pattern`)}</button>`:j`<span></span>`}
      <button data-k="0">0</button><button data-k="del" aria-label="Hapus satu angka">${M(`delete`)}</button>
    </div>
    ${r&&j`<button class="text" id="alt">${r[0]}</button>`}
  </div>`);let l=N(`.dots`,B),u=()=>{[...l.children].forEach((e,t)=>e.classList.toggle(`on`,t<s.length)),l.ariaLabel=`${s.length} dari ${n} angka`},d=async e=>{if(c)return;if(e===`bio`)return a();if(e===`del`)return s=s.slice(0,-1),u();if(s+=e,u(),s.length<n)return;c=!0;let t;try{t=await o(s)}catch(e){console.error(e),t=`PIN tidak bisa diperiksa. Coba lagi.`}if(!l.isConnected||!t)return;s=``,u();let r=N(`.sub`,B);r.textContent=t,r.classList.add(`bad`),navigator.vibrate?.(60),c=!1};N(`.keys`,B).onclick=e=>{let t=e.target.closest(`[data-k]`);t&&d(t.dataset.k)};let f=e=>{e.ctrlKey||e.metaKey||e.altKey||(/^\d$/.test(e.key)?d(e.key):e.key===`Backspace`&&d(`del`))};return document.addEventListener(`keydown`,f),io=()=>document.removeEventListener(`keydown`,f),r&&(N(`#alt`,B).onclick=r[1]),()=>l.isConnected&&!c}async function us(e){let t=e.bio&&await ii(),n=!1,r=ls({title:`Hai, ${e.name??e.username}`,sub:t?`Masukkan PIN atau ketuk sidik jari`:`Masukkan PIN kamu`,len:e.pinLen??6,alt:[`Pakai password`,()=>ns(e.username)],bio:t&&(async()=>{if(n)return;n=!0;let t=await oi(e.bio);if(n=!1,t&&r())try{await V(e)}catch(e){console.error(e),F(`Data tidak bisa dibuka. Coba lagi.`)}}),onFull:async t=>{if(await g(t,e.pin))return void await V(e);e={...e,pinFails:(e.pinFails??0)+1},await o(e);let n=no-e.pinFails;if(n>0)return`PIN salah. Sisa ${n} percobaan.`;ns(e.username),F(`PIN salah 5 kali. Masuk dengan password.`)}})}var ds=e=>/^(\d)\1+$/.test(e)||`01234567890`.includes(e)||`09876543210`.includes(e);function ec(e,t,n=e.pinLen??6){ls({title:`Buat PIN`,sub:`Untuk masuk lebih cepat`,len:n,extra:j`<div class="segment" role="radiogroup" aria-label="Panjang PIN">${[4,6].map(e=>j`<label><input type="radio" name="len" value="${e}" ${e===n&&`checked`}><span>${e} angka</span></label>`)}</div>`,onFull:r=>{if(ds(r))return`PIN itu mudah ditebak. Pilih angka lain.`;ls({title:`Ulangi PIN`,sub:`Ketik PIN yang sama`,len:n,alt:[`Ganti PIN`,()=>ec(e,t,n)],onFull:async i=>{if(i!==r)return`PIN tidak sama. Coba lagi.`;let a={...e,pin:await h(r),pinLen:n,pinFails:0};await o(a),!a.bio&&await ii()?function(e,t){co(j`<div class="offer">
    <i>${M(`fingerprint-pattern`)}</i>
    <h1>Masuk dengan sidik jari atau wajah</h1>
    <p>PIN tetap bisa dipakai kapan saja. Valedger tidak pernah melihat data biometrik kamu.</p>
    <button class="primary" id="yes">Aktifkan</button>
    <button class="text" id="no">Nanti saja</button>
  </div>`);let n=async e=>{try{await t(e)}catch(e){console.error(e),F(`Data tidak bisa dibuka. Coba lagi.`)}};N(`#no`,B).onclick=()=>n(e),N(`#yes`,B).onclick=async t=>{t.target.disabled=!0;let r=await ai(e.username);if(t.target.disabled=!1,!r)return F(`Biometrik belum aktif. Coba lagi atau pilih Nanti saja.`);let i={...e,bio:r};await o(i),n(i)}}(a,t):await t(a)}})}}),N(`.segment`,B).onchange=n=>ec(e,t,Number(n.target.value))}var tc=/(?<!\d|\d[:/.,-])(?:\d{1,3}(?:[.,]\d{3})+|\d+)(?:[.,]\d{2})?(?!\d|[:/.,-]\d)/g,nc=e=>e.replace(/(?<=\d[.,])\s+(?=[\doOeg]{3}\b)/g,``).replace(/(?<=\d[.,])(?!\d\dg)[\doOeg]{3}\b/g,e=>e.replace(/\D/g,`0`)).replace(/(?<=\d[\doOe.,]*)[oOe](?=[\d.,oOe]|\b)/g,`0`).replace(/(?<=[\d.,])[lI|](?=[\d.,]|\b)/g,`1`);function rc(e){return[...nc(e).matchAll(tc)].map(([e])=>Number(e.replace(/[.,]\d{2}$/,``).replace(/\D/g,``))).filter(e=>e>0&&e<1e12)}var ic=e=>e.toUpperCase().replace(/0/g,`O`).replace(/[1|!]/g,`I`).replace(/TOTAI|TOTA\b/g,`TOTAL`),H={notTotal:/SUB\s*-?TOTAL|TOTAL\s*(DIS[CK]|DISKON|HEMAT|PPN|PAJAK|TAX|POIN|QTY|ITEM)|HEMAT|HARGA JUAL/,bestTotal:/GRAND\s*TOT|TOTAL\s*(BAYAR|BELANJA|TAGIHAN|PEMBAYARAN|PEMBELIAN|TRANSAKSI|AKHIR|HARGA)|JUMLAH\s*(BAYAR|TOTAL)/,total:/\bTOTAL\b|\bJUMLAH\b|\bNOMINAL\b/,subtotal:/SUB\s*-?TOTAL|HARGA JUAL|\bNOMINAL\b/,change:/KEMBALI|\bCHANGE\b/,paid:/TUNAI|\bCASH\b|\bBAYAR\b|DEBIT|DEBET|[QO]RIS|KREDIT|\bKARTU\b|GOPAY|\bOVO\b|\bDANA\b|SHOPEEPAY/,extra:/PPN|PAJAK|\bTAX\b|\bPB[1I]|SERVICE|LAYANAN|DISKON|DISC|HEMAT|VOUCHER|POIN|\bQTY\b|NPWP|TELP|\bTLP\b/},ac=[[/IND[O0]MARET/,`Indomaret`,`belanja`],[/ALFAMA(RT|R)/,`Alfamart`,`belanja`],[/ALFAMIDI/,`Alfamidi`,`belanja`],[/SUPERINDO|SUPER INDO/,`Superindo`,`belanja`],[/HYPERMART/,`Hypermart`,`belanja`],[/TRANSMART/,`Transmart`,`belanja`],[/PERTAMINA|SPBU/,`SPBU Pertamina`,`transport`],[/\bSHELL\b/,`Shell`,`transport`],[/KIMIA FARMA/,`Kimia Farma`,`kesehatan`],[/GUARDIAN/,`Guardian`,`kesehatan`],[/WATSONS/,`Watsons`,`kesehatan`],[/APOTE[KC]/,null,`kesehatan`],[/MCDONALD/,`McDonald's`,`makan`],[/\bKFC\b/,`KFC`,`makan`],[/STARBUCKS/,`Starbucks`,`makan`],[/MIXUE/,`Mixue`,`makan`],[/KOPI KENANGAN/,`Kopi Kenangan`,`makan`],[/\bPLN\b|TOKEN LISTRIK/,`PLN`,`tagihan`],[/\bPDAM\b/,`PDAM`,`tagihan`],[/\bXXI\b|\bCGV\b|CINEPOLIS/,`Bioskop`,`hiburan`]],oc=[[/PERTALITE|PERTAMAX|SOLAR|PARKIR|\bTOL\b|TIKET (BUS|KERETA)/,`transport`],[/RESTO|WARUNG|\bRM\b|RUMAH MAKAN|CAFE|KAFE|KOPI|COFFEE|BAKSO|NASI|AYAM|DONAT|DONUT|ROTI|BAKERY|DINE|TAKE ?AWAY|\bPAX\b|MEJA/,`makan`],[/OBAT|KLINIK|RUMAH SAKIT|PARACETAMOL/,`kesehatan`],[/MART|SWALAYAN|TOKO|MINIMARKET|SUPERMARKET/,`belanja`]],sc=[`JAN`,`FEB`,`MAR`,`APR`,`ME`,`JUN`,`JUL`,`AG`,`SEP`,`OKT`,`NOV`,`DES`],cc={MAY:`ME`,AUG:`AG`,OCT:`OKT`,DEC:`DES`};function lc(e,t){let n=(e,n,r)=>{e=Number(e)<100?2e3+Number(e):Number(e);let i=new Date(Date.UTC(e,n-1,r)),a=i.getUTCMonth()===n-1&&i.getUTCDate()===Number(r)?i.toISOString().slice(0,10):null;return a&&a<=t&&e>=2015?a:null};for(let t of e.matchAll(/\b(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})\b/g)){let e=n(t[1],t[2],t[3]);if(e)return e}for(let t of e.matchAll(/\b(\d{1,2})\s?[-/.]\s?(\d{1,2})\s?[-/.]\s?(20\d{2}|\d{2})(?!\d)/g)){let e=n(t[3],t[2],t[1]);if(e)return e}for(let t of e.toUpperCase().matchAll(/\b(\d{1,2})[\s-]([A-Z]{3})[A-Z]*[\s-](20\d{2}|\d{2})\b/g)){let e=cc[t[2]]??t[2],r=sc.findIndex(t=>e.startsWith(t)),i=r>=0&&n(t[3],r+1,t[1]);if(i)return i}return null}var uc=e=>{let t=/\bJL\b|JALAN|NPWP|TELP|\bTLP\b|WWW|\.COM|KASIR|STRUK|NOTA|RECEIPT|SELAMAT|WELCOME|TANGGAL/;return e.slice(0,6).findIndex(e=>/[a-z]{4}/i.test(e)&&!t.test(ic(e)))};function dc(e=``){return e.replace(/[^\p{L}\d&'. -]/gu,` `).replace(/\s+/g,` `).trim().replace(/^(?:\S )+|(?: \S)+$/g,``).slice(0,40).toLowerCase().replace(/(^|\s)\p{L}/gu,e=>e.toUpperCase())}function el(e){let t=e.filter(e=>e.text.trim()).map(e=>{let[t,n,r,i,,,a,o]=e.box;return{line:e,x0:t,y0:n,x3:a,y3:o,w:Math.hypot(r-t,i-n),h:Math.hypot(a-t,o-n),a:Math.atan2(i-n,r-t)}});if(!t.length)return[];let n=t.toSorted((e,t)=>t.w-e.w)[Math.floor(Math.min(t.length,9)/2)].a,r=Math.cos(n),i=Math.sin(n);for(let e of t){let t=(e.x0+e.x3)/2,a=(e.y0+e.y3)/2;Object.assign(e,{x:t*r+a*i,y:a*r-t*i,slope:Math.tan(e.a-n)})}let a=[];for(let e of t.sort((e,t)=>e.x-t.x)){let t,n=.6;for(let r of a){let i=r.at(-1),a=e.x-i.x;if(a<i.w*.9)continue;let o=(i.slope*i.w+e.slope*e.w)/(i.w+e.w),s=Math.abs(e.y-i.y-a*o)/Math.min(i.h,e.h);s<n&&(t=r,n=s)}t?t.push(e):a.push([e])}return a.sort((e,t)=>e[0].y-t[0].y).map(e=>e.map(e=>e.line))}var tl=N(`#pick`);function nl(e,t){return tl.innerHTML=j`<header><h2 id="pick-title">${e}</h2>
    <button type="button" class="round" data-x aria-label="Tutup">${M(`x`)}</button></header>${t}`,tl.returnValue=``,tl.showModal(),new Promise(e=>{tl.onclose=()=>e(tl.returnValue||void 0)})}tl.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t?.value?tl.close(t.value):t&&`x`in t.dataset&&tl.close()});var rl=(e,t,n)=>nl(e,j`<div class="choices">${t.map(([e,t,r])=>j`
  <button type="button" value="${e}" aria-pressed="${String(e===n)}">${r}<span>${t}</span>${e===n&&M(`check`)}</button>`)}</div>`),il=e=>{let t=O(e);return t===`Hari ini`||t===`Kemarin`?t:new Date(e+`T00:00`).toLocaleDateString(`id-ID`,{day:`numeric`,month:`short`,year:`numeric`})},al=e=>new Date(e+`T00:00`).toLocaleDateString(`id-ID`,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`});function ol(e){let t=w(),n=new Date;n.setDate(n.getDate()-1);let r=e.slice(0,7),i=!1,a=nl(`Pilih tanggal`,j`<div class="cal"></div>
    <div class="pair">${[C(n),t].map(e=>j`<button type="button" class="quiet" value="${e}">${O(e)}</button>`)}</div>`),o=N(`.cal`,tl),s=(n=0)=>{let a=r.slice(0,4),s=(new Date(r+`-01T00:00`).getDay()+6)%7,c=Array.from({length:12},(e,t)=>`${a}-${String(t+1).padStart(2,`0`)}`);o.innerHTML=j`<div class="cal-head">
        <button type="button" class="round" data-by="-1" aria-label="${i?`Tahun`:`Bulan`} sebelumnya">${M(`chevron-left`)}</button>
        <button type="button" class="text" data-year aria-expanded="${String(i)}"><span aria-live="polite">${i?a:E(r)}</span>${M(`chevron-down`)}</button>
        <button type="button" class="round" data-by="1" aria-label="${i?`Tahun`:`Bulan`} berikutnya" ${(i?a>=t.slice(0,4):r>=t.slice(0,7))&&`disabled`}>${M(`chevron-right`)}</button></div>
      <div class="${i?`months`:`dates`}" style="--way:${n}">${i?c.map(n=>j`<button type="button" data-month="${n}" aria-pressed="${String(n===e.slice(0,7))}" ${n>t.slice(0,7)&&`disabled`}>${E(n).split(` `)[0].slice(0,3)}</button>`):j`${[`Sen`,`Sel`,`Rab`,`Kam`,`Jum`,`Sab`,`Min`].map(e=>j`<small aria-hidden="true">${e}</small>`)}${Array.from({length:D(r)},(n,i)=>{let a=`${r}-${String(i+1).padStart(2,`0`)}`;return j`<button type="button" value="${a}" ${i===0&&j`style="grid-column:${s+1}"`} class="${a===t&&`now`}" aria-label="${al(a)}" aria-pressed="${String(a===e)}" ${a>t&&`disabled`}>${i+1}</button>`})}`}</div>`},c=e=>{let n=T(r,e*(i?12:1)),a=t.slice(0,7);(i?n.slice(0,4)>a.slice(0,4):n>a)||(r=n>a?a:n,s(e))};s(),o.onclick=e=>{let t=e.target.closest(`button`);t&&!t.value&&(t.dataset.by?c(Number(t.dataset.by)):(t.dataset.month&&(r=t.dataset.month),i=!t.dataset.month&&!i,s()),(t.dataset.by&&N(`[data-by="${t.dataset.by}"]:enabled`,o)||N(`[data-year]`,o)).focus({preventScroll:!0}))};let l;return o.ontouchstart=e=>{l=e.touches[0]},o.ontouchend=e=>{let t=e.changedTouches[0],n=t.clientX-l.clientX;Math.abs(n)>44&&Math.abs(n)>Math.abs(t.clientY-l.clientY)*1.5&&c(n<0?1:-1)},a}var sl=e=>j`<div class="field"><span aria-hidden="true">Tanggal</span><button type="button" class="date" data-act="date" aria-label="Tanggal, ${il(e)}">
  <input type="hidden" name="date" value="${e}"><span>${il(e)}</span>${M(`calendar-days`)}</button></div>`,U=N(`#scan`),cl=[[`merchant`,`Toko`,`Mencari nama toko`],[`date`,`Tanggal`,`Membaca tanggal`],[`items`,`Barang`,`Menghitung barang`],[`cat`,`Kategori`,`Menentukan kategori`],[`acc`,`Rekening`,`Mencocokkan cara bayar`],[`total`,`Total`,`Mencocokkan total`]],ll=0,ul=!1,dl=e=>new Promise(t=>{let n=performance.now()+(P()?0:e),r=()=>ul||performance.now()>=n?t():setTimeout(r,30);r()}),eu=(e,t)=>{N(`.status`,U).innerHTML=j`${M(e)}<span>${t}</span>`};function tu(e,t){let n=++ll,r;ul=!1,U.className=`f${e.hue}`,U.innerHTML=j`
    <header><button class="glass" data-close aria-label="Kembali">${M(`arrow-left`)}</button><h1 id="scan-title">Scan struk</h1></header>
    <p class="status" role="status"></p>
    <div class="lens"><i></i><i></i><i></i><i></i>${M(t?`triangle-alert`:`receipt-text`)}
      <h2>${t?`Struk belum terbaca`:`Foto satu struk`}</h2>
      <p>${t??`Toko, tanggal, barang, dan total terisi sendiri. Kamu tinggal cek lalu simpan.`}</p></div>
    <div class="actions">
      <label class="wide">${M(`image-plus`)}Pilih foto struk<input type="file" accept="image/*"></label>
      <label>${M(`camera`)}Ambil foto<input type="file" accept="image/*" capture="environment"></label>
      ${t?j`<button data-manual>${M(`pencil`)}Catat manual</button>`:j`<button data-try>${M(`receipt-text`)}Coba contoh</button>`}
    </div>`,eu(`shield-check`,`Dibaca di perangkat ini saja`),U.onclose=()=>{n===ll&&(ll++,e.closed(r))},U.onclick=t=>{t.target.closest(`[data-close]`)&&U.close(),t.target.closest(`[data-manual]`)&&(U.close(),e.manual()),t.target.closest(`[data-try]`)&&function(){let e=Object.assign(document.createElement(`canvas`),{width:720,height:1010}),t=e.getContext(`2d`),n=new Date;t.fillStyle=`#fbf9f5`,t.beginPath(),t.moveTo(0,14);for(let e=0;e<720;e+=24)t.lineTo(e+12,0),t.lineTo(e+24,14);for(let e=720;e>0;e-=24)t.lineTo(e,996),t.lineTo(e-12,1010);t.lineTo(0,996),t.fill();let r=92,i=(e,n,i=`400 30px`,a=50,o=`#191a1d`)=>{t.fillStyle=o,t.font=`${i} "Archivo Variable", sans-serif`,t.textAlign=n?`left`:`center`,t.fillText(e,n?60:360,r),n&&(t.textAlign=`right`,t.fillText(n,660,r)),r+=a},a=()=>{t.fillStyle=`#c9c5bc`;for(let e=60;e<660;e+=16)t.fillRect(e,r-22,9,2);r+=32};i(`KEDAI KOPI SENJA`,``,`700 44px`,50),i(`Jl. Melati No 8, Bandung`,``,`400 26px`,44,`#55575e`),i(`${n.toLocaleDateString(`id-ID`,{day:`numeric`,month:`short`,year:`numeric`})}  ${String(n.getHours()).padStart(2,`0`)}:${String(n.getMinutes()).padStart(2,`0`)}`,``,`400 28px`,58),a(),i(`Kopi Susu Gula Aren`,`24.000`),i(`Croissant Mentega`,`28.000`),i(`Es Teh Lemon`,`18.000`,void 0,58),a(),i(`Subtotal`,`70.000`,`400 28px`,46,`#55575e`),i(`PB1 10%`,`7.000`,`400 28px`,58,`#55575e`),i(`TOTAL`,`Rp 77.000`,`700 38px`,64),a(),i(`QRIS`,`77.000`,`400 28px`,40),t.fillStyle=`#191a1d`;for(let e=170,n=0;e<550;n++){let i=2+n*7%5;t.fillRect(e,r,i,90),e+=i+3+n*5%4}return r+=132,i(`Terima kasih`,``,`400 26px`),new Promise(t=>e.toBlob(t))}().then(e=>i(e,!0))},U.onpointerdown=e=>{e.target.closest(`header`)||(ul=!0)};for(let e of U.querySelectorAll(`[type=file]`))e.onchange=()=>e.files[0]&&i(e.files[0]);U.open||U.showModal(),ri(!0);let i=async(t,i)=>{try{r=await nu(e,t,i,()=>n===ll)}catch(t){console.error(t),n===ll&&tu(e,`Foto ini tidak bisa dibuka. Pakai foto JPG atau PNG.`);return}r&&n===ll&&U.close()}}async function nu(e,t,n,r){let i=await createImageBitmap(t),a=Math.min(1,1600/Math.max(i.width,i.height)),o=Math.round(i.width*a),s=Math.round(i.height*a),c=Object.assign(document.createElement(`canvas`),{width:o,height:s});if(c.getContext(`2d`).drawImage(i,0,0,o,s),i.close(),!r())return;let l=N(`.status`,U).getBoundingClientRect().bottom+44,u=(e,t,n,r,i=U.clientWidth-88)=>{let a=Math.min(i/e,(r-n)/t);return{x:(U.clientWidth-e*a)/2,y:n+(r-n-t*a)/2,z:a}},d=document.createElement(`div`);d.className=`paper`,d.style.cssText=`width:${o}px;height:${s}px`,d.innerHTML=j`<div class="photo"></div><div class="marks"></div>`,N(`.photo`,d).append(c);let f,p=e=>{f=e,d.style.transform=`translate(${e.x}px,${e.y}px) scale(${e.z})`,d.style.setProperty(`--z`,e.z)};p(u(o,s,l,U.clientHeight-90)),N(`.lens`,U).remove(),N(`.actions`,U).remove(),N(`.status`,U).after(d),eu(`scan-line`,`Mencari tepi struk`),ul=!1;let{readReceipt:m}=await sa(async()=>{let{readReceipt:e}=await import(`./ocr-NcNAGUbD.js`);return{readReceipt:e}},[],import.meta.url),[h]=await Promise.all([m(t),dl(700)]);if(!r())return;let g=function(e,t){let n=e.map(({text:e,sure:n,rows:r},i)=>{let a=function(e,t){let n=e.split(`
`).map(e=>e.trim()).filter(Boolean),r=n.map(e=>({key:ic(e),nums:rc(e),priced:/\d[.,]\d{3}/.test(nc(e))})),i=e=>e?.nums.findLast(e=>e>=100),a=e=>i(r[e])??(/[a-z]{3}/i.test(n[e+1]??``)?void 0:i(r[e+1])),o=e=>r.map((t,n)=>e(t.key)?a(n):void 0).filter(e=>e>=100),s=o(e=>H.bestTotal.test(e)&&!H.notTotal.test(e)),c=o(e=>H.total.test(e)&&!H.notTotal.test(e)),l=r.filter(e=>/TOTAL\s*ITEM/.test(e.key)&&e.nums.length>1).map(i).filter(Boolean),u=o(e=>H.paid.test(e)&&!H.bestTotal.test(e)&&!H.change.test(e)),d=r.map((e,t)=>H.change.test(e.key)?a(t)??0:void 0).filter(e=>e!==void 0),f=[H.total,H.paid].map(e=>r.findIndex(t=>e.test(t.key)||H.subtotal.test(t.key))).find(e=>e>0)??0,p=r.slice(0,f).filter((e,t)=>/[a-z]{3}/i.test(n[t])&&!H.extra.test(e.key)&&e.nums.length>1).map(i).filter(Boolean),m=p.reduce((e,t)=>e+t,0),h=o(e=>H.subtotal.test(e)),g=e=>o(t=>e.test(t)).reduce((e,t)=>e+t,0),_=g(/PPN|PAJAK|\bTAX\b|\bPB[1I]|SERVICE|LAYANAN|BIAYA|ADMIN/),v=g(/DISKON|DISC|VOUCHER/),y=v?0:Math.max(0,...r.slice(0,f).filter((e,t)=>e.priced&&!H.extra.test(e.key)).map(e=>i(e)??0)),b=[...new Set([...s,...c,...l])].filter(e=>e>=y),ee=e=>_+v>0&&h.some(t=>t+_-v===e)||u.some(t=>d.length?d.some(n=>t-n===e):t===e)||p.length>0&&m===e,x=r.filter(e=>(H.total.test(e.key)||H.bestTotal.test(e.key))&&!H.notTotal.test(e.key)).flatMap(e=>e.nums.filter(e=>e<1e3).map(e=>e*1e3)).find(e=>e===m||h.includes(e)),te=u.flatMap(e=>d.map(t=>e-t)).find(e=>e>0&&(e===m||h.some(t=>t+_-v===e))),ne=b.find(ee)??te??x,re=ne!==void 0,S=o(e=>/TUNAI|\bCASH\b/.test(e)),C=u.filter(e=>!S.includes(e)),w=r.flatMap((e,t)=>e.priced&&!H.change.test(e.key)?e.nums:[]).filter(e=>e>=500&&e<1e9).sort((e,t)=>t-e);if(!re){let e=u[0]-d[0];ne=b[0]??(e>0?e:void 0)??C.find(e=>e>=y)??h.at(-1)??(p.length>1?m:w.find(e=>!S.includes(e))??null)}let T=ic(e),E=ac.find(([e])=>e.test(T)),D=uc(n),O=r.slice(0,f).flatMap((e,t)=>/[a-z]{3}/i.test(n[t])&&e.priced&&!H.extra.test(e.key)&&i(e)?[{row:t,name:dc(nc(n[t]).replace(/(\s*(?:x|@|rp\.?|-?\d[\d.,]*)(?=\s|x|\d|$))+\s*$/i,``).replace(/^\d{1,2}\s*x?\s+(?=.*[a-z]{3})/i,``)),amount:i(e),qty:function(e,t){let n=e.match(/^(\d{1,2})\s*x?\s+(?=.*[a-z]{3})/i),r=e.match(/(?:^|\s)(\d{1,2})\s*[x@]\s*(?:rp\.?\s*)?\d/i),i=e.match(/[a-z)]\s+(\d{1,2})\s+(?:x\s*)?(?:rp\.?\s*)?(\d[\d.,]*)/i),a=Number((n??r??i)?.[1])||void 0,o=!n&&!r&&i&&rc(i[2])[0];return o&&o!==t&&o*a!==t?void 0:a}(nc(n[t]),i(e))}]:[]),k=O.length>2&&O.every((e,t)=>RegExp(`^${t+1}\\s`).test(n[e.row]));return{amount:ne,verified:re,options:[...new Set([ne,...b,...w])].filter(Boolean).slice(0,5),cash:r.some(e=>/TUNAI|\bCASH\b/.test(e.key)&&i(e)),date:lc(e,t),time:function(e){let t=e.match(/(?<![\d:])([01]?\d|2[0-3]):([0-5]\d)(?!\d)/);return t?`${t[1].padStart(2,`0`)}:${t[2]}`:null}(e),merchant:E?.[1]??dc(n[D]),items:O.map(({name:e,amount:t,qty:n})=>({name:e,amount:t,...n&&!k&&{qty:n}})),rows:{merchant:[E?n.findIndex(e=>E[0].test(ic(e))):D],date:[n.findIndex(e=>lc(e,t))],items:O.map(e=>e.row),total:[r.findLastIndex(e=>H.total.test(e.key)&&!H.notTotal.test(e.key))]},cat:E?.[2]??oc.find(([e])=>e.test(T))?.[1]??`belanja`}}(e,t);return{i,sure:n,...a,clear:r?.[a.rows.merchant[0]]?.sure??0,sharp:a.rows.items.map(e=>r?.[e]?.sure??0)}}),r=n.filter(e=>e.verified),i=(r.length?r:n.some(e=>e.amount)?n.filter(e=>e.amount):n).toSorted((e,t)=>t.sure-e.sure)[0],a=e=>i[e]??n.find(t=>t[e])?.[e]??null,o=n.filter(e=>e.merchant).toSorted((e,t)=>t.clear-e.clear)[0],s=i.items.map((e,t)=>{let r=n.filter(n=>n.items.length===i.items.length&&n.items[t].amount===e.amount).toSorted((e,n)=>n.sharp[t]-e.sharp[t]),a=r.flatMap(e=>e.items[t].qty??[]),o=e=>a.filter(t=>t===e).length,s=a.toSorted((e,t)=>o(t)-o(e))[0];return{name:r[0].items[t].name,amount:e.amount,...s&&{qty:s}}});return{...i,items:s,merchant:o?.merchant??``,date:a(`date`),time:a(`time`),verified:i.verified&&r.every(e=>e.amount===i.amount),options:[...new Set([...i.options,...n.flatMap(e=>e.amount??[])])].slice(0,5)}}(h,C(new Date)),_=h[g.i];if(_.rows.length<2)return void tu(e,`Tidak ada tulisan yang jelas di foto ini. Foto lebih dekat dengan cahaya merata.`);let v=_.rows.flatMap(e=>e.boxes).flatMap(e=>[0,2,4,6].map(t=>[e[t]*o,e[t+1]*s])),y=v.map(e=>e[0]),ee=v.map(e=>e[1]),re=(Math.max(...y)-Math.min(...y))*.07,S=Math.max(0,Math.min(...y)-re),w=Math.min(o,Math.max(...y)+re),T=Math.max(0,Math.min(...ee)-re),E=Math.min(s,Math.max(...ee)+re),D=w-S,k=E-T,ie=(e,t,n)=>{let r=u(D,k,e,t,n);return{x:r.x-S*r.z,y:r.y-T*r.z,z:r.z}};if(d.classList.add(`found`),N(`.photo`,d).style.clipPath=`inset(${T}px ${o-w}px ${s-E}px ${S}px)`,Object.assign(N(`.marks`,d).style,{left:`${S}px`,top:`${T}px`,width:`${D}px`,height:`${k}px`}),N(`.marks`,d).innerHTML=j`<i></i><i></i><i></i><i></i><b class="tag">Struk <span>${Math.round(_.sure*100)}%</span></b><small class="count"></small>`,p(ie(l,U.clientHeight-90)),await dl(420),!r())return;eu(`scan-text`,`Membaca struk`);let ae=P()?1:1500;N(`.photo`,d).insertAdjacentHTML(`beforeend`,j`
    <svg viewBox="0 0 ${o} ${s}" aria-hidden="true">${_.rows.map((e,t)=>e.boxes.map(e=>j`<polygon data-row="${t}" style="animation-delay:${Math.round((e[1]*s-T)/k*ae)}ms" points="${e.map((e,t)=>e*(t%2?s:o)).join(` `)}"/>`))}</svg>
    <i class="shade"></i><i class="beam" style="left:${S}px;width:${D}px"></i>`);let oe=[N(`.shade`,d).animate([{clipPath:`inset(${T}px 0 0 0)`},{clipPath:`inset(${E}px 0 0 0)`}],{duration:ae,fill:`both`}),N(`.beam`,d).animate([{transform:`translateY(${T}px)`},{transform:`translateY(${E}px)`}],{duration:ae,fill:`both`})],se=_.rows.map(e=>(e.boxes[0][1]*s-T)/k*ae),ce=performance.now(),le=()=>{let e=ul?1/0:performance.now()-ce,t=se.filter(t=>t<=e).length;N(`.count`,d).textContent=`${t} dari ${se.length} baris, ${_.rows.reduce((t,n,r)=>t+(se[r]<=e?n.words:0),0)} kata`,t<se.length&&r()&&setTimeout(le,60)};if(le(),await dl(ae+250),!r())return;oe.forEach(e=>e.finish()),d.classList.add(`read`);let A={merchant:g.merchant,date:g.date??C(new Date),cat:g.cat,acc:e.accountFor(g.cash).id,total:g.amount},ue=e.twin({note:A.merchant,date:A.date,amount:A.total}),de=e=>O(e)+(g.time&&e===g.date?`, ${g.time.replace(`:`,`.`)}`:``),et=M(`pencil`),tt=(e,t)=>j`<input type="hidden" name="${e}" value="${t}"><button type="button" class="over" data-pick="${e}"></button>`,nt={date:e=>ol(e),cat:e=>rl(`Kategori`,Object.entries(b.out).map(([e,[t,n]])=>[e,t,j`<i class="cat">${M(n)}</i>`]),e),acc:t=>rl(`Rekening`,e.accounts.map(e=>[e.id,e.name,j`<i class="mini f${e.color}"></i>`]),t)},F={merchant:j`<input name="merchant" maxlength="60" value="${A.merchant}" placeholder="Nama toko" aria-label="Toko" autocomplete="off">${et}`,date:j`<span class="shown"></span>${tt(`date`,A.date)}${et}`,items:g.items.length?j`<button type="button" class="shown" data-items aria-expanded="false">${te(g.items)} barang</button>${M(`chevron-down`)}`:j`<span class="shown soft">Tidak terbaca</span>`,cat:j`<span class="shown chip"></span>${tt(`cat`,A.cat)}${et}`,acc:j`<span class="shown"></span>${tt(`acc`,A.acc)}${et}`,total:j`<label class="sum">Rp<input name="total" size="9" inputmode="numeric" autocomplete="off" placeholder="0" aria-label="Total" value="${A.total?.toLocaleString(`id-ID`)??``}"></label>${et}`};U.insertAdjacentHTML(`beforeend`,j`<form class="found-sheet" novalidate>
    <div class="speaker"><i class="logo">${lt}</i><p><b>Valedger</b><span role="status"></span></p><em class="sure ${g.verified?`ok`:`check`}">${M(g.verified?`check`:`triangle-alert`)}${g.verified?`Total cocok`:`Perlu dicek`}</em></div>
    <div class="answers">${cl.map(([e,t])=>j`<div class="answer" data-key="${e}"><span>${t}</span><i class="bone"></i><div class="value">${F[e]}</div></div>
      ${e===`items`&&g.items.length>0&&j`<ul class="bought" hidden>${g.items.map(e=>j`<li><span>${ne(e)}</span><b>${x(e.amount)}</b></li>`)}</ul>`}`)}
      ${!g.verified&&g.options.length>1&&j`<div class="guesses" role="group" aria-label="Angka lain di struk">${g.options.map(e=>j`<button type="button" data-n="${e}">${x(e)}</button>`)}</div>`}</div>
    <footer><p class="error" role="alert"></p><button class="primary">Simpan pengeluaran</button><button type="button" class="text" data-again>Scan struk lain</button></footer></form>`);let I=N(`form`,U),st=e=>{N(`.speaker span`,I).textContent=e},ct=()=>{let[t,n]=b.out[I.cat.value];N(`[data-key=date] .shown`,I).textContent=de(I.date.value),N(`[data-key=cat] .shown`,I).innerHTML=j`${M(n)}${t}`,N(`[data-key=acc] .shown`,I).textContent=e.accounts.find(e=>e.id===I.acc.value).name;for(let e of I.querySelectorAll(`[data-pick]`))e.ariaLabel=`${cl.find(([t])=>t===e.dataset.pick)[1]}, ${e.parentElement.innerText}`};ct(),at(I.total),rt(I,()=>{I.style.transform=`translateY(100%)`,U.close()},()=>I.classList.contains(`ready`)),it(I),I.onclick=async t=>{let n=t.target.closest(`[data-pick]`)?.dataset.pick,r=n&&await nt[n](I[n].value);r&&(I[n].value=r,ct());let i=t.target.closest(`[data-n]`)?.dataset.n,a=t.target.closest(`[data-items]`);if(i&&(I.total.value=Number(i).toLocaleString(`id-ID`)),a){let e=N(`.bought`,I);e.hidden=!e.hidden,a.setAttribute(`aria-expanded`,String(!e.hidden))}t.target.closest(`[data-again]`)&&tu(e)};let ut=N(`footer`,I).offsetHeight;I.style.transform=`translateY(${ut}px)`,st(`Melihat isi struk`),N(`.status`,U).classList.add(`gone`),p(ie(l-60,U.clientHeight-I.offsetHeight+ut-26,U.clientWidth-150)),await dl(620);for(let[e,,t]of cl){if(!r())return;st(t);let n=(g.rows[e]??[]).flatMap(e=>[...d.querySelectorAll(`[data-row="${e}"]`)]),i=N(`[data-key=${e}]`,I);if(n.forEach(e=>e.classList.add(`hot`)),await dl(190),n.length&&!ul&&!P()&&await ru(N(`.value`,i),n[0],e===`total`?x(A.total??0):e===`items`?`${te(g.items)} barang`:e===`date`?de(A.date):A[e]),!r())return;i.classList.add(`filled`),await dl(130),n.forEach(e=>e.classList.remove(`hot`))}st(A.total?ue?`Struk ini sepertinya sudah pernah dicatat.`:g.verified?g.date?`Ketuk baris yang mau dibetulkan.`:`Tanggal tidak terbaca, diisi hari ini.`:`Cocokkan total dengan foto.`:`Total tidak ketemu. Isi dari foto.`),I.classList.add(`ready`),I.style.transform=`none`,d.classList.add(`small`);let dt=U.clientHeight-I.offsetHeight-26;d.classList.toggle(`covered`,dt-l+60<90),dt-l+60>=90&&p(ie(l-60,dt,U.clientWidth-220));let en=await new Promise(t=>{let r=!1;I.onsubmit=async i=>{i.preventDefault();let a=ot(I.total.value),o=I.date.value;if(N(`.error`,I).textContent=a?!o||o>C(new Date)?`Pilih tanggal hari ini atau sebelumnya.`:``:`Isi totalnya dulu.`,N(`.error`,I).textContent||r)return;r=!0;let s=await e.save({type:`out`,amount:a,date:o,cat:I.cat.value,acc:I.acc.value,note:I.merchant.value.trim(),...g.time&&o===g.date&&{time:g.time},...g.items.length&&{items:g.items},...n&&{sample:n}});r=!1,s&&t(s)}});return r()&&await iu(e,en,I,d,p,ie,{x0:S,y0:T,w:D,h:k,place:()=>f},r),en}function ru(e,t,n){let r=t.getBoundingClientRect(),i=e.getBoundingClientRect(),a=document.createElement(`b`);a.className=`fly`,a.textContent=n,U.append(a);let o=a.getBoundingClientRect(),s=(e,t,n)=>`translate(${e}px,${t}px) scale(${n})`;return a.animate([{transform:s(r.left+r.width/2-o.width/2,r.top+r.height/2-o.height/2,.8),opacity:0},{transform:s(r.left+r.width/2-o.width/2,r.top+r.height/2-o.height/2,1),opacity:1,offset:.25,easing:`cubic-bezier(.6,0,.2,1)`},{transform:s(i.right-o.width,i.top+i.height/2-o.height/2,1),opacity:1,offset:.9},{transform:s(i.right-o.width,i.top+i.height/2-o.height/2,1),opacity:0}],{duration:430}).finished.finally(()=>a.remove())}async function iu(e,t,n,r,i,a,o,s){ul=!1;let{spent:c,budget:l}=e.spending(),u=c-t.amount,d=e=>l?Math.min(e/l,1):0;if(n.style.transform=`translateY(100%)`,n.inert=!0,N(`header`,U).classList.add(`gone`),r.classList.remove(`covered`),i(a(U.clientHeight*.2,U.clientHeight*.72)),U.insertAdjacentHTML(`beforeend`,j`<div class="added" role="status"><p>${M(`check`)}Masuk ke pengeluaran</p>
    <div class="slip"><i class="cat">${M(b.out[t.cat][1])}</i><span><b>${t.note||b.out[t.cat][0]}</b><small>${O(t.date)}</small></span><strong>−${x(t.amount)}</strong></div>
    <div class="slip month"><span>Terpakai bulan ini</span><strong>${x(c)}${l&&` dari ${x(l)}`}</strong>${l&&j`<em class="bar" style="--w:${d(c)};--from:${d(u)}"></em>`}</div></div>`),await dl(480),!s())return;let f=N(`.added .slip`,U).getBoundingClientRect();o.place(),P()?r.remove():r.animate([{transform:r.style.transform,opacity:1},{opacity:1,offset:.55},{transform:`translate(${f.left-o.x0*f.width/o.w}px,${f.top-o.y0*f.height/o.h}px) scale(${f.width/o.w},${f.height/o.h})`,opacity:0}],{duration:460,easing:`cubic-bezier(.6,0,.2,1)`,fill:`both`}),N(`.added`,U).classList.add(`on`),navigator.vibrate?.(20),ul=!1,await dl(2300)}var au=[[`makan`,`Nasi padang`,28e3],[`transport`,`Bensin Pertalite`,4e4],[`makan`,`Kopi susu`,22e3],[`belanja`,`Indomaret`,67500],[`makan`,`Ayam geprek`,18e3],[`transport`,`Parkir`,5e3],[`belanja`,`Pasar pagi`,94e3]],ou=[[1,`in`,`gaji`,`Gaji bulanan`,65e5],[3,`out`,`tagihan`,`Token listrik`,25e4],[5,`out`,`tagihan`,`Internet rumah`,315e3],[9,`out`,`hiburan`,`Tiket bioskop`,9e4],[12,`in`,`usaha`,`Jualan online`,85e4],[14,`out`,`belanja`,`Superindo`,412300],[18,`out`,`kesehatan`,`Apotek`,78500],[21,`out`,`lain`,`Kado teman`,15e4],[23,`in`,`usaha`,`Jualan online`,62e4]],su=(e,t)=>{e.style.transform=`translateX(${t}px)`},cu=matchMedia(`(min-width: 760px)`),lu={30:{label:`30 hari`,count:30,step:1,bar:9},90:{label:`90 hari`,count:90,step:1,bar:3},365:{label:`1 tahun`,count:52,step:7,bar:5}},uu=(e,t)=>new Date(e+`T00:00`).toLocaleDateString(`id-ID`,t),du=(e,t,n)=>se(e,w(),lu[t].count,lu[t].step,n);function ed(e){let t=Math.max(1e3,...e.map(e=>e.balance)),n=Math.min(0,...e.map(e=>e.balance));return{hi:t,lo:n,y:e=>26+(t-e)/(t-n)*74,x:t=>(t+.5)/e.length*100}}function td(e,t){let[n,r]=[e,t].map(e=>e.split(`.`).map(Number)),i=n.findIndex((e,t)=>e!==(r[t]??0));return i>=0&&n[i]>(r[i]??0)}var nd=`0.8.1`,rd=`https://valeriext.github.io/valedger/`,id=`https://github.com/ValerieXT/valedger/releases/latest/download/Valedger.apk`,W={step:`idle`},G=null,ad=e=>{W=e;let t=N(`#sheet .update`);t&&(t.innerHTML=ld())},od=e=>`${(e/1048576).toLocaleString(`id-ID`,{maximumFractionDigits:1})} MB`,sd=(e,t,n)=>j`<p role="status"><b class="${n}">${e}</b><span>${t}</span></p>`,cd=(e,t,n)=>j`<button class="${n?`primary`:`quiet`}" data-act="${e}">${t}</button>`;function ld(){let{step:e}=W;return e===`checking`?sd(`Memeriksa update`,`Menghubungi server, tunggu sebentar.`):e===`latest`?j`${sd(`Sudah versi terbaru`,`Terpasang v${nd}${G?`, terbaru di server v${G.version}`:``}.`,`good`)}${cd(`checkUpdate`,`Cek lagi`)}`:e===`available`?j`${sd(G?`Update tersedia: v${G.version}`:`Update tersedia`,`Terpasang v${nd}.${G?` Ukuran unduhan ${od(G.size)}.`:``} Catatan kamu tetap ada.`)}
    ${G?.notes&&j`<div class="notes"><b>Yang baru</b><p>${G.notes}</p></div>`}${cd(`getUpdate`,z?`Unduh dan pasang`:`Perbarui sekarang`,!0)}`:e===`downloading`?j`${sd(`Mengunduh update, ${Math.round(W.got/G.size*100)}%`,`${od(W.got)} dari ${od(G.size)}. Jangan tutup aplikasi.`)}<em class="bar" style="--w:${W.got/G.size}"></em>`:e===`installing`?j`${sd(`Update siap dipasang`,`Tekan Perbarui di konfirmasi Android. Aplikasi tertutup sendiri setelah selesai, lalu buka lagi.`)}${cd(`installUpdate`,`Pasang sekarang`,!0)}`:e===`permission`?j`${sd(`Izinkan pemasangan update`,`Sekali saja untuk HP ini. Aktifkan "Izinkan dari sumber ini", lalu kembali ke Valedger.`)}${cd(`allowUpdate`,`Buka pengaturan izin`,!0)}`:e===`error`?j`${sd(`Update gagal`,W.text,`danger`)}${cd(W.again,`Coba lagi`)}`:j`${sd(`Pembaruan aplikasi`,`Terpasang v${nd}. Periksa apakah ada versi baru.`)}${cd(`checkUpdate`,`Cek update`,!0)}`}var ud=()=>z&&localStorage.getItem(`autoUpdate`)!==`0`,dd=()=>(!z&&di()&&(W={step:`available`}),j`<div class="about">
    <div class="app-name"><img src="./icon.svg" alt=""><p><b>Valedger</b><span>Versi ${nd}</span></p></div>
    <section><h3>Pembaruan</h3><div class="card"><div class="update">${ld()}</div>
      ${z&&j`<div class="menu"><button data-act="autoUpdate" role="switch" aria-checked="${String(ud())}"><span>Cek update otomatis<small>Tawarkan update saat aplikasi dibuka</small></span><i class="switch-knob"></i></button></div>`}
      ${!z&&!ci&&j`<div class="menu"><a href="${id}">${M(`download`)}<span>Unduh aplikasi Android</span></a></div>`}</div></section>
    <section><h3>Pengembang</h3><div class="card"><p class="maker"><b>© ${new Date().getFullYear()} Valerie Xaviera</b><span>Catatan pemasukan dan pengeluaran dengan scan struk</span></p>
      <div class="menu"><a href="https://wa.me/6281818737349" target="_blank" rel="noopener">${M(`message-circle`)}<span>WhatsApp</span><b>+62 818 1873 7349</b></a></div></div></section>
  </div>`);async function ef(){if([`checking`,`downloading`].includes(W.step))return!1;ad({step:`checking`});try{if(z){let e=await fetch(`${rd}latest.json?t=${Date.now()}`,{cache:`no-store`,signal:AbortSignal.timeout(15e3)});if(!e.ok)throw Error(`HTTP ${e.status}`);G=await e.json(),ad({step:td(G.version,`0.8.1`)?`available`:`latest`})}else ad({step:await ea()?`available`:`latest`})}catch(e){console.warn(e),ad({step:`error`,again:`checkUpdate`,text:`Server belum bisa dihubungi. Periksa internet kamu.`})}return W.step===`available`}async function tf(){try{ad({step:(await R.installUpdate()).ok?`installing`:`permission`})}catch(e){console.warn(e),ad({step:`error`,again:`getUpdate`,text:`File update tidak bisa dibuka. Unduh sekali lagi.`})}}var nf=()=>R.allowUpdate();document.addEventListener(`visibilitychange`,()=>{!document.hidden&&W.step===`permission`&&tf()});var rf=N(`#app`),K=N(`#sheet`),af=N(`#scan`),of=N(`#pick`),q={user:null,open:!1,saved:!0,draft:null,bio:!1,accounts:[],txs:[],month:w().slice(0,7),shown:0,peek:null,loading:!1,q:``,type:``,range:90,offered:!1,hidden:localStorage.getItem(`hidden`)===`1`},sf=[[`beranda`,`Beranda`,`house`],[`transaksi`,`Transaksi`,`receipt-text`],[`wawasan`,`Wawasan`,`chart-pie`],[`akun`,`Akun`,`user-round`]],cf={beranda:function(e){let t=oe(q.txs,w().slice(0,7),w(),im()),n=t.balance-t.income+t.spent,r=n>0?(t.balance-n)/n:null,i=Math.abs(r)<10?`${(Math.abs(r)*100).toLocaleString(`id-ID`,{maximumFractionDigits:1})}%`:q.hidden?`Rp••••••`:x(Math.abs(t.balance-n)),a=j`<button data-act="hide" aria-pressed="${String(q.hidden)}" aria-label="Total saldo, sembunyikan nominal">Total saldo${M(q.hidden?`eye-off`:`eye`)}</button>`,o=j`<strong class="balance" style="--len:${q.hidden?8:x(t.balance).length}">${q.hidden?`Rp••••••`:cm(t.balance)}</strong>
      ${r!==null&&j`<a class="pill" href="#/wawasan">${M(r<0?`arrow-down-left`:`arrow-up-right`)}<b>${i}</b>${r<0?`turun`:`naik`} bulan ini</a>`}`,s=j`<div class="deck" aria-label="Rekening">${q.accounts.map(e=>nn(e,uf(e),q.hidden))}</div>`,c=e=>j`<header><h2>Transaksi terakhir</h2><a href="#/transaksi">Lihat semua</a></header>
        <ul class="list">${q.txs.slice(0,e).map(e=>rm(e,!0))}</ul>`,l=j`<h2>Belum ada catatan</h2>
        <p>Foto struk belanja terakhir kamu, atau ketik satu transaksi. Saldo dan wawasan langsung ikut terisi.</p>
        <button class="quiet" data-act="sample">Lihat dengan data contoh</button>`;if(e.innerHTML=cu.matches?j`
    <header class="hello"><div><p>${new Date().toLocaleDateString(`id-ID`,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`})}</p><h1>${on()}, ${Y(q.user)}</h1></div>
      <button class="primary" data-act="scan">${M(`scan-text`)}Scan struk</button></header>
    <section class="hero">
      <div class="pane">
        <header><h2>${a}</h2><div class="segment" role="radiogroup" aria-label="Rentang grafik">${Object.entries(lu).map(([e,{label:t}])=>j`<label><input type="radio" name="range" value="${e}" ${Number(e)===q.range&&`checked`}><span>${t}</span></label>`)}</div></header>
        ${o}<div class="fill"></div></div>
      <div class="pane">
        <header><h2>Rekening</h2><button class="pill" data-act="wallet">Semua kartu</button></header>
        <div class="flow-buttons"><button data-act="masuk">${M(`arrow-down-left`)}Pemasukan</button>
          <button data-act="shift" aria-label="Pindah uang">${M(`arrow-left-right`)}</button>
          <button data-act="keluar">${M(`arrow-up-right`)}Pengeluaran</button></div>
        ${s}</div>
    </section>
    ${q.txs.length?j`<section class="card recent">${c(5)}</section>${function(e){let t=T(w().slice(0,7),-1),n=t+w().slice(7),r=oe(q.txs.filter(e=>e.date<=n),t).cats,i=(e,t)=>e.find(e=>e.cat===t)?.total??0;return j`<section class="tops" aria-label="Pengeluaran terbesar bulan ini">${Object.keys(b.out).map(t=>({cat:t,now:i(e.cats,t),was:i(r,t)})).sort((e,t)=>t.now-e.now).slice(0,4).map(({cat:e,now:t,was:n})=>{let[r,i]=b.out[e],a=n?Math.round((t-n)/n*100):0,o=t?n?a?`${a>0?`Naik`:`Turun`} ${Math.min(Math.abs(a),999)}% dari bulan lalu`:`Sama dengan bulan lalu`:`Baru bulan ini`:`Belum ada bulan ini`;return j`<button class="card top" data-act="find" data-q="${r}"><span>${r}${M(i)}</span><b>${q.hidden?`Rp••••••`:x(t)}</b><small class="${t&&n&&a&&(a>0?`more`:`less`)}">${o}</small></button>`})}</section>`}(t)}`:j`<section class="card empty">${l}</section>`}`:j`
    <section class="hero">
      <header><a class="avatar" href="#/akun" aria-label="Akun ${Y(q.user)}">${tp(Y(q.user),q.user.photo)}</a>
        <button class="glass" data-act="wallet" aria-label="Semua rekening">${M(`wallet-cards`)}</button>
        <button class="glass" data-act="bell" aria-label="Pemberitahuan">${M(`bell`)}${om()&&j`<i class="dot"></i>`}</button></header>
      <h1>${a}</h1>
      ${o}${s}
    </section>
    <section class="quick">
      <button data-act="masuk">${M(`arrow-down-left`)}Pemasukan</button>
      <button data-act="scan" aria-label="Scan struk">${M(`scan-text`)}</button>
      <button data-act="keluar">${M(`arrow-up-right`)}Pengeluaran</button>
    </section>
    <section class="${q.txs.length?`recent`:`empty`}">${q.txs.length?c(8):l}</section>`,cu.matches){let t=()=>{N(`.fill`,e).innerHTML=function(e,t,n,r){if(!e.length)return j`<p class="none">Grafik saldo muncul setelah transaksi pertama.</p>`;let i=du(e,t,n),{hi:a,lo:o,x:s,y:c}=ed(i),l=ce(a-o),u=[],d=i.length;for(let e=Math.ceil(o/l)*l;e<=a;e+=l)u.push(e);let f=i.map((e,t)=>[e,t]).filter(([e,n])=>t===30?n%7==1:n>d*.04&&n<d*.97&&e.date.slice(0,7)!==i[n-1].date.slice(0,7));return j`<div class="bars">
    ${u.map(e=>j`<span class="tick" style="top:${c(e)}%"><small>${r?``:re(e)}</small></span>`)}
    <div class="plot">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style="--bar:${lu[t].bar}px"><path d="${i.map((e,t)=>`M${s(t)} ${c(0)}V${c(e.balance)}`).join(``)}"/><path class="on"/></svg>
      <i class="cursor"><b></b></i><p class="tip"><b></b><span></span></p>
      <input type="range" min="0" max="${d-1}" value="${d-1}" aria-label="Pilih tanggal di grafik saldo">
    </div>
    <div class="when">${f.map(([e,n])=>j`<small style="left:${s(n)}%">${uu(e.date,t===30?{day:`numeric`,month:`short`}:{month:`short`})}</small>`)}</div>
  </div>`}(q.txs,q.range,im(),q.hidden),function(e,t,n,r,i){let a=N(`input`,e);if(!a)return;let o=du(t,n,r),{x:s,y:c}=ed(o),l=o.length-1,u=lu[n].step>1,d=()=>{let t=Number(a.value),n=o[t],r=N(`.cursor`,e);N(`.on`,e).setAttribute(`d`,`M${s(t)} ${c(0)}V${c(n.balance)}`),r.style.left=`${s(t)}%`,r.firstElementChild.style.top=`${c(n.balance)}%`,N(`.tip`,e).style.setProperty(`--x`,`${s(t)}%`),N(`.tip b`,e).textContent=i?`Rp••••••`:x(n.balance),N(`.tip span`,e).textContent=`${u?`Sampai `:``}${uu(n.date,{day:`numeric`,month:`long`})}${!i&&n.change?`, ${n.change>0?`+`:``}${x(n.change)}`:``}`,a.setAttribute(`aria-valuetext`,`${N(`.tip span`,e).textContent}, ${N(`.tip b`,e).textContent}`)},f=e=>{let t=a.getBoundingClientRect();a.value=Math.min(l,Math.max(0,Math.floor((e.clientX-t.left)/t.width*o.length))),d()};a.oninput=d,a.onpointerdown=a.onpointermove=f,a.onpointerleave=e=>{e.pointerType===`mouse`&&(a.value=l,d())},d()}(N(`.fill`,e),q.txs,q.range,im(),q.hidden)};N(`.segment`,e).onchange=e=>{q.range=Number(e.target.value),t()},t()}q.fresh=void 0,dp.observe(N(`.hero`,e)),function(e){let t=[...e.children],n=t.length,r=r=>{t.forEach((e,t)=>e.style.setProperty(`--i`,(t-r+n)%n)),t.forEach((e,t)=>{let i=(t-r+n)%n;e.tabIndex=i<4?0:-1,e.classList.toggle(`back`,i>0),e.classList.toggle(`open`,q.accounts[t].id===q.peek)}),e.closest(`.hero`).className=`hero f${q.accounts[r].color}`,localStorage.setItem(`front`,q.accounts[r].id),localStorage.setItem(`tint`,q.accounts[r].color)};e.style.setProperty(`--k`,Math.min(n-1,3)),r(lm());let i=null,a=!1;e.onpointerdown=e=>{i=e.clientX,a=!1},e.onpointerup=e.onpointercancel=e=>{let t=i===null?0:e.clientX-i;i=null,Math.abs(t)>36&&n>1&&(a=!0,q.peek=null,r((lm()+(t<0?1:n-1))%n))},e.onclick=e=>{e.stopPropagation();let t=e.target.closest(`.bank`)?.dataset.id;if(!t||a)return;let n=q.accounts.findIndex(e=>e.id===t);if(n===lm()&&(q.hidden||q.peek===t))return dh(q.accounts[n]);q.peek=t,r(n)}}(N(`.deck`,e)),q.hidden||(function(e,t,n,r){if(t===n||P())return void(e.innerHTML=r(n));let i=performance.now(),a=o=>{let s=Math.min((o-i)/600,1);e.innerHTML=r(Math.round(t+(n-t)*(1-(1-s)**4))),s<1&&e.isConnected&&requestAnimationFrame(a)};requestAnimationFrame(a)}(N(`.balance`,e),q.shown,t.balance,cm),q.shown=t.balance)},transaksi:function(e){e.innerHTML=j`
    <h1>Transaksi</h1>
    <div class="filters">
      <label class="search">${M(`search`)}<input type="search" placeholder="Cari" aria-label="Cari transaksi" value="${q.q}" enterkeyhint="search"></label>
      <div class="segment" role="radiogroup" aria-label="Jenis transaksi">
        ${[[``,`Semua`],[`in`,`Masuk`],[`out`,`Keluar`],[`move`,`Pindah`]].map(([e,t])=>j`<label><input type="radio" name="type" value="${e}" ${q.type===e&&`checked`}><span>${t}</span></label>`)}
      </div>
    </div>
    <div class="days-list"></div>`;let t=N(`.days-list`,e),n=()=>{let e=q.q.trim().toLowerCase(),n=q.txs.filter(t=>(!q.type||t.type===q.type)&&(!e||`${t.note} ${df(t)[0]} ${J(t.acc)?.name} ${J(t.to)?.name??``} ${t.amount}`.toLowerCase().includes(e))),r=Map.groupBy?Map.groupBy(n,e=>e.date):n.reduce((e,t)=>e.set(t.date,[...e.get(t.date)??[],t]),new Map);t.innerHTML=n.length?j`${[...r].map(([e,t])=>j`
      <section class="day" style="--n:${t.length}"><h2>${O(e)}</h2><ul class="list">${t.map(rm)}</ul></section>`)}`:j`<section class="empty"><h2>${q.txs.length?`Tidak ada yang cocok`:`Belum ada transaksi`}</h2>
        <p>${q.txs.length?`Ubah kata pencarian atau pilih jenis lain.`:`Transaksi yang kamu catat muncul di sini, urut dari yang terbaru.`}</p></section>`};N(`[type=search]`,e).oninput=e=>{q.q=e.target.value,n()},N(`.segment`,e).onchange=e=>{q.type=e.target.value,n()},n()},wawasan:function(e){let t=oe(q.txs,q.month,w(),im()),n=q.month===w().slice(0,7),r=e=>q.hidden?`Rp••••••`:x(e),i=t.cats[0]?.total,{budget:a}=q.user,o=a-t.spent;e.innerHTML=j`
    <header class="month">
      <button class="round" data-act="month" data-by="-1" aria-label="Bulan sebelumnya">${M(`chevron-left`)}</button>
      <h1 aria-live="polite">${E(q.month)}</h1>
      <button class="round" data-act="month" data-by="1" aria-label="Bulan berikutnya" ${n&&`disabled`}>${M(`chevron-right`)}</button>
    </header>
    <section class="card flow">
      <h2>Laju pengeluaran</h2>
      <p class="read" aria-live="polite"><b></b><span></span></p>
      ${q.hidden?j`<p class="muted">Nominal sedang disembunyikan.</p>`:t.spent||t.paceBefore.at(-1)?function(e){let t=D(q.month),{step:n,hi:r,y:i}=th(e),a=nh(e.pace.map((e,t)=>[t,i(e)])),o=nh(e.paceBefore.slice(0,t+1).map((e,t)=>[t,i(e)])),s=[];for(let e=n;e<=r;e+=n)s.push(e);return j`<div class="chart">
    <div class="plot">
      ${s.map(e=>j`<span class="tick" style="top:${i(e)}%"><small>${re(e)}</small></span>`)}
      <svg viewBox="0 0 ${t} 100" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop class="ink" offset="0" stop-opacity="0.26"/><stop class="ink" offset="1" stop-opacity="0"/></linearGradient></defs>
        ${e.paceBefore.at(-1)>0&&j`<path class="before" d="${o}"/>`}
        <path fill="url(#fade)" d="${a}V100H0Z"/><path class="line" d="${a}"/></svg>
      <i class="cursor"><b></b></i>
      <input type="range" min="1" max="${e.last}" value="${e.last}" style="width:${e.last/t*100}%" aria-label="Pilih tanggal">
    </div>
    <div class="days">${[1,8,15,22,t].map(e=>j`<small style="left:${e/t*100}%">${e}</small>`)}</div>
    <p class="legend"><span><i></i>${eh(q.month)}</span>${e.paceBefore.at(-1)>0&&j`<span><i class="old"></i>${eh(T(q.month,-1))}</span>`}</p>
  </div>`}(t):j`<p class="muted">Belum ada pengeluaran untuk digambar.</p>`}
    </section>
    <section class="card facts"><dl><div><dt>Masuk</dt><dd>${r(t.income)}</dd></div><div><dt>Keluar</dt><dd>${r(t.spent)}</dd></div>
      <div><dt>Rata-rata per hari</dt><dd>${r(Math.round(t.spent/t.last))}</dd></div><div><dt>Saldo ${n?`sekarang`:`akhir bulan`}</dt><dd>${r(t.balance)}</dd></div></dl></section>
    <section class="card budget"><header><h2>Anggaran</h2><button class="text" data-act="budget">${a?`Ubah`:`Atur`}</button></header>
      ${a?j`<p><b>${r(Math.abs(o))}</b> ${o<0?`lewat dari`:`tersisa dari`} ${r(a)}</p><em class="bar ${o<0&&`over`}" style="--w:${Math.min(t.spent/a,1)}"></em>`:j`<p class="muted">Tentukan batas sebulan, lalu pantau sisanya di sini dan setiap kali scan struk.</p>`}</section>
    <section class="card spend">
      <h2>Pengeluaran per kategori</h2>
      ${t.cats.length?j`<ul>${t.cats.map(e=>j`<li class="cat-row"><i class="cat">${M(b.out[e.cat][1])}</i>
          <span>${b.out[e.cat][0]}</span><b>${r(e.total)}</b><em class="bar" style="--w:${e.total/i}"></em></li>`)}</ul>`:j`<p class="muted">Belum ada pengeluaran bulan ini.</p>`}
    </section>`,N(`.chart`,e)&&function(e,t){let n=N(`input`,e),r=N(`.cursor`,e),i=D(q.month),{y:a}=th(t),o=T(q.month,-1),s=()=>{let s=Number(n.value),c=t.pace[s],l=c-(t.paceBefore[s]??t.paceBefore.at(-1));r.style.left=`${s/i*100}%`,r.firstElementChild.style.top=`${a(c)}%`,N(`.read b`,e).textContent=x(c),N(`.read span`,e).textContent=`Sampai ${s} ${eh(q.month)}`+(t.paceBefore.at(-1)?l===0?`, sama dengan ${eh(o)}`:`, ${x(Math.abs(l))} ${l>0?`lebih boros`:`lebih hemat`} dari ${eh(o)}`:``),n.setAttribute(`aria-valuetext`,`${s} ${E(q.month)}, ${x(c)}`)};n.oninput=s;let c=e=>{let r=n.getBoundingClientRect();n.value=Math.round((e.clientX-r.left)/r.width*t.last),s()};n.onpointerdown=n.onpointermove=c,s()}(N(`.flow`,e),t)},akun:function(e){let t=q.accounts.some(e=>e.sample)||q.txs.some(e=>e.sample);e.innerHTML=j`
    <button class="me" data-act="profile" aria-label="Ubah profil"><i class="avatar">${tp(Y(q.user),q.user.photo)}</i><span><b>${Y(q.user)}</b><small>@${q.user.username}</small></span>${M(`pencil`)}</button>
    <p class="muted">${q.accounts.length} rekening dan ${q.txs.length} transaksi, tersimpan di perangkat ini saja.</p>
    <ul class="card menu">
      <li><button data-act="wallet">${M(`wallet-cards`)}<span>Rekening</span><b>${q.accounts.length}</b></button></li>
      <li><button data-act="budget">${M(`target`)}<span>Anggaran bulanan</span><b>${q.user.budget?q.hidden?`Rp••••••`:x(q.user.budget):`Belum diatur`}</b></button></li>
    </ul>
    <ul class="card menu">
      <li class="theme">${M(`sun-moon`)}<span>Tema</span><div class="segment" role="radiogroup" aria-label="Tema">${[[``,`Otomatis`],[`light`,`Terang`],[`dark`,`Gelap`]].map(([e,t])=>j`<label><input type="radio" name="theme" value="${e}" ${e===(localStorage.getItem(`theme`)??``)&&`checked`}><span>${t}</span></label>`)}</div></li>
      ${q.bio&&j`<li><button data-act="bio" role="switch" aria-checked="${String(!!q.user.bio)}">${M(`fingerprint-pattern`)}<span>Masuk dengan biometrik</span><i class="switch-knob"></i></button></li>`}
      <li><button data-act="pin">${M(`key-round`)}<span>Ganti PIN</span><b>${q.user.pinLen??6} angka</b></button></li>
      <li><button data-act="autolock">${M(`timer`)}<span>Kunci otomatis</span><b>${cp()} menit</b></button></li>
      <li><button data-act="lock">${M(`lock`)}Kunci sekarang</button></li>
    </ul>
    <ul class="card menu">
      ${ci&&j`<li><button data-act="install">${M(`square-plus`)}Pasang di layar utama</button></li>`}
      <li><button data-act="about">${M(`info`)}<span>Tentang aplikasi</span><b>${W.step===`available`||di()?`Ada update`:`v${nd}`}</b></button></li>
      ${t&&j`<li>${ah(`unsample`,`Tahan untuk hapus data contoh`)}</li>`}
      <li><button data-act="logout">${M(`log-out`)}Keluar</button></li>
    </ul>`,N(`.theme`,e).onchange=e=>{localStorage.setItem(`theme`,e.target.value),rh(),ri(!1)}}},lf=()=>{let e=location.hash.slice(2);return cf[e]?e:`beranda`},J=e=>q.accounts.find(t=>t.id===e),uf=e=>e.opening+ie(e.id,q.txs),df=e=>e.type===`move`?[`Pindah uang`,`arrow-left-right`]:b[e.type][e.cat]??b[e.type][e.type===`in`?`masuk`:`lain`],ep=(e,t)=>t.date.localeCompare(e.date)||t.created-e.created,Y=e=>e.name??e.username,tp=(e,t)=>t?j`<img src="${t}" alt="">`:e[0].toUpperCase();async function np(){let{username:e}=q.user;if(q.accounts=(await c(e)).sort((e,t)=>e.created-t.created),q.txs=(await s(e)).sort(ep),q.accounts.length)return;let t={id:crypto.randomUUID(),user:e,name:`Dompet`,kind:`tunai`,color:1,opening:0,created:Date.now()};return await l({accounts:[t],txs:q.txs.map(e=>({...e,acc:t.id}))}),np()}async function rp(e,t){q.user=e,q.peek=null;let n=np();try{q.loading=await Promise.race([n.then(()=>!1),new Promise(e=>setTimeout(e,300,!0))])}catch(e){throw q.user=null,e}q.open=!0,q.bio=await ii(),q.shown=0,navigator.storage?.persist?.(),history.replaceState(null,``,`#/beranda`);let r=rf.firstElementChild,i=scrollY;r.classList.add(`above`),r.scrollTop=i,rf.insertAdjacentHTML(`beforeend`,j`
    <main id="view"></main>
    <nav class="tabs" aria-label="Menu utama">
      <a class="brand" href="#/beranda" aria-label="Valedger, ke beranda">${lt}</a>
      <label class="search find">${M(`search`)}<input type="search" placeholder="Cari transaksi" aria-label="Cari transaksi" enterkeyhint="search"></label>
      <div><i class="mark"></i>
      ${sf.map(([e,t,n])=>j`<a href="#/${e}" data-tab="${e}">${M(n)}<span>${t}</span></a>`)}</div>
      <button data-act="catat" aria-label="Catat transaksi">${M(`plus`)}</button>
      <span class="corner"></span>
    </nav>`),N(`.find input`).oninput=e=>{if(q.q=e.target.value,lf()!==`transaksi`)return void(location.hash=`#/transaksi`);let t=N(`#view [type=search]`);t.value=q.q,t.dispatchEvent(new Event(`input`))},scrollTo(0,0),q.loading?ip(n):X(),await ap();let a=await t();q.user===e&&(r.remove(),function(e,t){let n=document.querySelector(`.hero`);if(P()||!t)return;let r=document.createElement(`div`);r.className=`stage ${n.className.replace(`hero`,``)}`,r.innerHTML=j`<i></i>${lt}<p><small>${on()},</small><b>${e}</b></p>`,document.body.append(r);let i=N(`.vale`,r),a=i.getBoundingClientRect(),o=`cubic-bezier(.22,1,.36,1)`,s=`translate(${t.x+t.width/2-a.x-a.width/2}px,${t.y+t.height/2-a.y-a.height/2}px) scale(${t.width/a.width})`,c={opacity:0,transform:`translateY(-28px) scale(.96)`},l=[N(`i`,r).animate([{opacity:0},{opacity:1}],{duration:520,easing:`ease-out`,fill:`both`}),i.animate([{transform:s},{transform:`none`}],{duration:520,easing:o,fill:`both`}),N(`p`,r).animate([{opacity:0,transform:`translateY(16px)`},{opacity:1,transform:`none`}],{duration:420,delay:180,easing:o,fill:`both`}),...[i,N(`p`,r)].map(e=>e.animate([{opacity:1,transform:`none`},c],{duration:240,delay:820,easing:`ease-in`,fill:`forwards`})),r.animate([{transform:`none`},{transform:`translateY(${n.getBoundingClientRect().bottom-r.offsetHeight}px)`}],{duration:560,delay:860,easing:`cubic-bezier(.65,0,.15,1)`,fill:`both`}),r.animate([{opacity:1},{opacity:0}],{duration:300,delay:1160,easing:`ease-out`,fill:`both`})];r.onpointerdown=()=>{l.forEach(e=>e.finish())},Promise.allSettled(l.map(e=>e.finished)).then(()=>r.remove())}(Y(e),a),q.draft===e.username&&(q.saved=!1,K.showModal()),q.draft=null,dm())}function ip(e){q.loading=!0,X(),e.then(()=>{q.loading=!1},e=>{console.error(e),q.loading=`failed`}).then(X)}var ap=()=>new Promise(e=>{let t=performance.now()+3e3,n=performance.now(),r=0,i=a=>{r=a-n<40?r+1:0,n=a,r>5||a>t?e():requestAnimationFrame(i)};requestAnimationFrame(i)});function op(e){e&&localStorage.removeItem(`last`),q.saved=!0;for(let e of[of,K,af])e.style.transition=`none`,e.close(),setTimeout(()=>{e.style.transition=``},100);Object.assign(q,{user:null,open:!1,accounts:[],txs:[],q:``,type:``,month:w().slice(0,7)}),history.replaceState(null,``,`#/beranda`),oo(rf,rp)}function sp(){let e=K.open&&ih()?q.user?.username:null;op(!1),q.draft=e}var cp=()=>Number(localStorage.getItem(`lockAfter`)??1),lp=null,up;document.addEventListener(`visibilitychange`,()=>{clearTimeout(up);let e=(af.open?Math.max(5,cp()):cp())*6e4,t=()=>{q.open&&lp!==null&&Date.now()-lp>=e&&(lp=null,sp())};document.hidden?(lp=Date.now(),up=setTimeout(t,e)):(t(),lp=null)});var dp=new IntersectionObserver(([e])=>af.open||ri(e.isIntersecting&&!cu.matches),{rootMargin:`-40px 0px 0px`});function X(e){if(!q.user)return;let t=N(`#view`),n=lf();t.className=`view ${n}${e===!0?` enter`:``}`,dp.disconnect(),n!==`beranda`&&ri(!1),N(`.tabs`).inert=!!q.loading,q.loading?function(e){let t=q.loading===`failed`;if(cu.matches&&!t)return void(e.innerHTML=j`<header class="hello"><h1>${on()}, ${Y(q.user)}</h1></header>
    <section class="hero f${localStorage.getItem(`tint`)??0}"><div class="pane">${Q(110,14,0)}${Q(230,44,1)}<div class="fill"></div></div><div class="pane">${Q(110,14,2)}${Q(180,44,3)}</div></section>
    <section class="card recent"><p class="label" role="status">Memuat data kamu</p><ul class="list">${[150,110,170,130].map((e,t)=>j`<li class="tx">${Q(44,44,t+4)}<span class="what">${Q(e,14,t+4)}</span>${Q(76,14,t+4)}</li>`)}</ul></section>
    <section class="tops">${[0,1,2,3].map(e=>j`<div class="card top">${Q(70,12,e+4)}${Q(110,22,e+5)}</div>`)}</section>`);e.innerHTML=j`
    <section class="hero f${localStorage.getItem(`tint`)??0}">
      <header><span class="avatar">${tp(Y(q.user),q.user.photo)}</span></header>
      <h1 class="label">Total saldo</h1>${Q(230,50,0)}${Q(170,36,1)}
      <div class="deck" style="--k:${t?0:2}">${(t?[0]:[2,1,0]).map(e=>j`<div class="bank blank" style="--i:${e}">${Q(110,14,4-e)}</div>`)}</div>
    </section>
    ${t?j`<section class="empty" role="alert"><h2>Data belum bisa dibuka</h2><p>Periksa koneksi kamu, lalu coba lagi.</p><button class="quiet" data-act="retry">Coba lagi</button></section>`:j`<section class="recent"><p class="label" role="status">Memuat data kamu</p><ul class="list">${[150,110,170,130,100].map((e,t)=>j`<li class="tx">${Q(44,44,t+5)}<span class="what">${Q(e,14,t+5)}${Q(e*.6,11,t+5)}</span>${Q(76,14,t+5)}</li>`)}</ul></section>`}`,e.firstElementChild.classList.toggle(`still`,t),dp.observe(e.firstElementChild)}(t):cf[n](t),em(n)}function em(e){N(`.find input`).value=q.q,N(`.corner`).innerHTML=j`<button class="round" data-act="bell" aria-label="Pemberitahuan">${M(`bell`)}${!q.loading&&om()&&j`<i class="dot"></i>`}</button>
    <a class="avatar" href="#/akun" aria-label="Akun ${Y(q.user)}">${tp(Y(q.user),q.user.photo)}</a>`,N(`.mark`).style.transform=`translateX(${sf.findIndex(t=>t[0]===e)*100}%)`;for(let t of rf.querySelectorAll(`[data-tab]`))t.setAttribute(`aria-current`,t.dataset.tab===e?`page`:`false`)}async function tm(e){try{return await e(),await np(),!0}catch(e){console.error(e),F(`Gagal menyimpan. Coba lagi.`)}}async function Z(e,t){await tm(e)&&(q.saved=!0,K.close(),X(),t?.())}var nm=e=>{if(e.time)return e.time.replace(`:`,`.`);let t=new Date(e.created);return C(t)===e.date?t.toLocaleTimeString(`id-ID`,{hour:`2-digit`,minute:`2-digit`}):``},rm=(e,t)=>{let[n,r]=df(e),i=J(e.acc)?.name,a=e.type===`move`?`${i} ke ${J(e.to)?.name}`:i;return j`<li class="${e.id===q.fresh&&`fresh`}"><button class="tx" data-act="edit" data-id="${e.id}">
    <i class="cat">${M(r)}</i>
    <span class="what"><b>${e.note||n}</b><small>${[t===!0?O(e.date):!cu.matches&&a,nm(e)].filter(Boolean).join(`, `)}</small></span>
    ${cu.matches&&j`<span class="via"><i class="mini f${J(e.acc)?.color}"></i>${a}</span><span class="kind">${n}</span>`}
    <span class="amount ${e.type}">${{in:`+`,out:`−`,move:``}[e.type]}${x(e.amount)}</span></button></li>`},im=()=>q.accounts.reduce((e,t)=>e+t.opening,0),am=e=>function(e,t,n,r){let i=[],a=(t,n,r,a)=>i.push({id:`${e}:${t}`,icon:n,title:r,text:a}),o=t.paceBefore[t.last]??t.paceBefore.at(-1);n&&t.spent>=n?a(`over`,`triangle-alert`,`Anggaran terlewati`,`Lewat ${x(t.spent-n)} dari ${x(n)}.`):n&&t.spent>=n*.8&&a(`near`,`target`,`Anggaran hampir habis`,`Sisa ${x(n-t.spent)} sampai akhir bulan.`),o&&t.spent>o*1.2&&a(`pace`,`trending-up`,`Lebih boros dari bulan lalu`,`Selisih ${x(t.spent-o)} di tanggal yang sama.`);for(let e of r)a(`low:${e.id}`,`wallet`,`Saldo ${e.name} di bawah nol`,`Cek saldo awal atau catat pemasukan yang terlewat.`);return i}(w().slice(0,7),e,q.user.budget,q.accounts.filter(e=>uf(e)<0)),om=()=>am(oe(q.txs,w().slice(0,7),w(),im())).some(e=>!sm().includes(e.id)),sm=()=>(localStorage.getItem(`seen`)??``).split(` `),cm=e=>{let t=x(e),n=Math.abs(e)>=1e6?t.length-4:t.length;return j`${t.slice(0,n)}<span>${t.slice(n)}</span>`},lm=()=>Math.max(0,q.accounts.findIndex(e=>e.id===localStorage.getItem(`front`))),Q=(e,t,n)=>j`<i class="ghost" style="width:${e}px;height:${t}px;--step:${n}"></i>`;function um(){$(`Tentang aplikasi`,dd())}async function dm(){!q.offered&&ud()&&(q.offered=!0,await ef()&&q.open&&!K.open&&F(`Versi baru tersedia`,`Lihat`,um))}var eh=e=>E(e).split(` `)[0];function th(e){let t=Math.max(e.spent,...e.paceBefore,1e3);return{step:ce(t),hi:t,y:e=>100-e/(t*1.06)*100}}function nh(e){let t=e.slice(1).map((t,n)=>t[1]-e[n][1]),n=e.map((e,n)=>{let r=t[n-1]??t[n]??0,i=t[n]??r;return r*i<=0?0:2*r*i/(r+i)});return e.reduce((t,[r,i],a)=>t+(a===0?`M${r} ${i}`:`C${r-2/3} ${e[a-1][1]+n[a-1]/3} ${r-1/3} ${i-n[a]/3} ${r} ${i}`),``)}function rh(){let e=localStorage.getItem(`theme`);document.documentElement.style.colorScheme=e||`light dark`}var ih=()=>!q.saved&&[...K.querySelectorAll(`form input:not([type])`)].some(e=>e.value!==e.defaultValue);function $(e,t){q.saved=!1,K.innerHTML=j`<header><h2 id="sheet-title">${e}</h2>
    <button type="button" class="round" data-act="close" aria-label="Tutup">${M(`x`)}</button></header>${t}`,K.open||K.showModal()}var ah=(e,t,n)=>j`<button type="button" class="hold danger" data-hold="${e}" data-id="${n}">${M(`trash-2`)}<span>${t}</span></button>`;function oh(e,t,n,r){$(e,j`<p class="ask-text">${t}</p><div class="pair"><button class="quiet" data-act="close">Batal</button><button class="primary bad">${n}</button></div>`),N(`.bad`,K).onclick=r}var sh=(e,t,n,r=q.accounts)=>j`<fieldset><legend>${t}</legend><div class="picks">${r.map(t=>j`
  <label><input type="radio" name="${e}" value="${t.id}" ${t.id===n&&`checked`}><span><i class="mini f${t.color}"></i>${t.name}</span></label>`)}</div></fieldset>`,ch=(e,t)=>{let n=q.accounts.filter(t=>t.id!==e);return e&&sh(`to`,`Ke`,n.length===1?n[0].id:t,n)},lh=(e,t)=>e===`move`?q.accounts.length>1?j`${sh(`acc`,`Dari`,t.acc)}<div class="to">${ch(t.acc,t.to)}</div>`:j`<p>Pindah uang butuh minimal dua rekening.</p><button type="button" class="quiet" data-act="newAccount">${M(`plus`)}Tambah rekening</button>`:j`<fieldset><legend>Kategori</legend><div class="tiles">${((e,t)=>j`${Object.entries(b[e]).map(([n,[r,i]])=>j`
  <label><input type="radio" name="cat" value="${n}" ${n===t&&`checked`} required>
  <i class="cat ${e===`in`?`masuk`:n}">${M(i)}</i><span>${r}</span></label>`)}`)(e,t.cat)}</div></fieldset>${sh(`acc`,e===`in`?`Masuk ke`:`Dibayar dari`,t.acc)}`;function uh(e={}){let t=e.type??`out`;e={...e,acc:e.acc??J(localStorage.getItem(`acc`))?.id??q.accounts[0].id},$(e.id?`Ubah transaksi`:`Catat transaksi`,j`<form>
    <div class="segment" role="radiogroup" aria-label="Jenis transaksi">
      <label><input type="radio" name="type" value="out" ${t===`out`&&`checked`}><span>Pengeluaran</span></label>
      <label><input type="radio" name="type" value="in" ${t===`in`&&`checked`}><span>Pemasukan</span></label>
      <label><input type="radio" name="type" value="move" ${t===`move`&&`checked`}><span>Pindah</span></label></div>
    <label class="money"><span>Rp</span><input name="amount" inputmode="numeric" autocomplete="off" placeholder="0" aria-label="Nominal"
      value="${e.amount?e.amount.toLocaleString(`id-ID`):``}" required></label>
    <div class="by-type">${lh(t,e)}</div>
    <div class="pair">
      <label class="field"><span>Catatan</span><input name="note" maxlength="60" value="${e.note??``}" placeholder="Opsional" enterkeyhint="done"></label>
      ${sl(e.date??w())}</div>
    ${e.items&&j`<details class="items"><summary>${te(e.items)} barang di struk${M(`chevron-down`)}</summary><ul class="bought">${e.items.map(e=>j`<li><span>${ne(e)}</span><b>${x(e.amount)}</b></li>`)}</ul></details>`}
    <p class="error" role="alert"></p>
    <button class="primary">Simpan</button>
    ${e.id&&j`${ah(`delete`,`Tahan untuk hapus transaksi`,e.id)}`}
  </form>`);let n=N(`form`,K);at(n.amount);for(let r of n.querySelectorAll(`[name=type]`))r.onchange=()=>{let i=N(`.by-type`,n),a=r.value===`move`?t===`move`&&e.acc:new FormData(n).get(`acc`)??e.acc;i.innerHTML=lh(r.value,{...e,acc:a}),i.classList.add(`swap`)};n.addEventListener(`change`,e=>{N(`.error`,n).textContent=``;let t=e.target.name===`acc`&&N(`.to`,n);t&&(t.innerHTML=ch(e.target.value,new FormData(n).get(`to`))||``)});let r=N(`.items`,n);r&&(N(`summary`,r).onclick=e=>{e.preventDefault(),r.open=!r.open}),n.noValidate=!0,n.onsubmit=t=>{t.preventDefault();let r=Object.fromEntries(new FormData(n)),i=ot(r.amount),a=r.type===`move`,o=i?a&&!r.acc?`Pilih rekening asal.`:a&&!r.to?`Pilih rekening tujuan.`:!a&&!r.cat?`Pilih satu kategori.`:!r.date||r.date>w()?`Pilih tanggal hari ini atau sebelumnya.`:``:`Isi nominalnya dulu.`;if(N(`.error`,n).textContent=o,o)return;N(`.primary`,n).disabled=!0;let s={id:e.id??crypto.randomUUID(),user:q.user.username,created:e.created??Date.now(),type:r.type,amount:i,acc:r.acc,...a?{to:r.to}:{cat:r.cat},date:r.date,note:r.note.trim(),...e.time&&e.date===r.date&&{time:e.time},...e.items&&{items:e.items},...e.sample&&{sample:!0}};localStorage.setItem(`acc`,r.acc),Z(()=>l({txs:[s]}),()=>F(e.id?`Perubahan disimpan`:`Transaksi dicatat`)).finally(()=>{N(`.primary`,n).disabled=!1})}}function dh(e){let t=q.txs.filter(t=>t.acc===e.id||t.to===e.id);$(e.name,j`<div class="acc-view">${tn(e,uf(e),q.hidden)}
    <div class="pair"><button class="quiet" data-act="editAccount" data-id="${e.id}">${M(`pencil`)}Ubah</button>
      <button class="quiet" data-act="move" data-id="${e.id}">${M(`arrow-left-right`)}Pindah uang</button></div>
    ${t.length?j`<ul class="list">${t.slice(0,20).map(e=>rm(e,!0))}</ul>${t.length>20&&j`<p class="muted">Menampilkan 20 dari ${t.length} transaksi.</p>`}`:j`<p class="muted">Belum ada transaksi di sini.</p>`}</div>`)}function eg(e){let t=e??{name:``,kind:`bank`,color:Math.max(0,I.findIndex((e,t)=>!q.accounts.some(e=>e.color===t))),tail:``},n=e?uf(e):0;$(e?`Ubah rekening`:`Tambah rekening`,j`<form>
    <div class="preview"></div>
    <label class="field"><span>Nama</span><input name="name" maxlength="24" value="${t.name}" placeholder="Misalnya Rekening A" autocomplete="off"></label>
    <div class="segment" role="radiogroup" aria-label="Jenis rekening">${Object.entries(ee).map(([e,[n]])=>j`
      <label><input type="radio" name="kind" value="${e}" ${e===t.kind&&`checked`}><span>${n}</span></label>`)}</div>
    <div class="pair">
      <label class="field"><span>Saldo sekarang</span><input name="balance" inputmode="numeric" autocomplete="off" placeholder="0" value="${n?n.toLocaleString(`id-ID`):``}"></label>
      <label class="field"><span>4 angka terakhir</span><input name="tail" inputmode="numeric" maxlength="4" autocomplete="off" value="${t.tail??``}" placeholder="Opsional"></label></div>
    <fieldset class="nets"><legend>Logo kartu</legend><div class="picks">${[[``,[`Tanpa`]],...Object.entries(st)].map(([e,[n,r]])=>j`
      <label><input type="radio" name="net" value="${e}" ${e===(t.net??``)&&`checked`} aria-label="${n}"><span>${r?j`<em class="slot ${e}">${r}</em>`:n}</span></label>`)}</div></fieldset>
    <fieldset><legend>Warna kartu</legend><div class="finishes">${I.map((e,n)=>j`
      <label><input type="radio" name="color" value="${n}" ${n===t.color&&`checked`} aria-label="${e}"><i class="mini f${n}"></i></label>`)}</div></fieldset>
    <p class="error" role="alert"></p>
    <button class="primary">Simpan</button>
    ${e&&q.accounts.length>1&&j`${ah(`removeAccount`,`Tahan untuk hapus rekening`,e.id)}`}
  </form>`);let r=N(`form`,K);at(r.elements.balance);let i=()=>{let e=Object.fromEntries(new FormData(r)),t=r.elements.balance;return{name:e.name.trim(),kind:e.kind,color:Number(e.color),tail:e.tail.replace(/\D/g,``),net:ct(e.kind)?e.net:``,balance:t.value===t.defaultValue?n:ot(e.balance)}},a=()=>{let e=i();N(`.preview`,r).innerHTML=tn({...e,name:e.name||`Nama rekening`},e.balance)};r.addEventListener(`input`,a),a(),r.onsubmit=t=>{t.preventDefault();let{balance:n,...a}=i();if(!a.name)return void(N(`.error`,r).textContent=`Beri nama rekeningnya dulu.`);let o=e?.id??crypto.randomUUID(),s={created:Date.now(),...e,...a,id:o,user:q.user.username,opening:n-ie(o,q.txs)};Z(()=>l({accounts:[s]}),()=>F(e?`Rekening diperbarui`:`Rekening ditambahkan`))}}var tg={catat:()=>uh(),masuk:()=>uh({type:`in`}),keluar:()=>uh(),scan:function(){let e=J(localStorage.getItem(`acc`)),t=e=>e.kind===`tunai`;tu({hue:q.accounts[lm()].color,accounts:q.accounts,manual:()=>uh(),accountFor:n=>(n?q.accounts.find(t):e&&!t(e)?e:q.accounts.find(e=>!t(e)))??q.accounts[0],twin:e=>q.txs.some(t=>t.type===`out`&&t.amount===e.amount&&t.date===e.date&&t.note===e.note),save:async e=>{let t={...e,id:crypto.randomUUID(),user:q.user.username,created:Date.now()};return await tm(()=>l({txs:[t]}))&&t},spending:()=>({spent:oe(q.txs,w().slice(0,7)).spent,budget:q.user.budget}),closed:e=>{e&&(q.fresh=e.id,localStorage.setItem(`front`,e.acc),scrollTo(0,0)),e&&lf()!==`beranda`?location.hash=`#/beranda`:X()}})},wallet:function(){$(`Rekening`,j`<div class="wallet">${q.accounts.map(e=>nn(e))}</div>
    <p class="muted">Ketuk kartu untuk melihat saldo dan isinya atau mengubahnya.</p>
    <button class="quiet" data-act="newAccount">${M(`plus`)}Tambah rekening</button>`)},bell:function(){let e=am(oe(q.txs,w().slice(0,7),w(),im()));localStorage.setItem(`seen`,e.map(e=>e.id).join(` `)),X(),$(`Pemberitahuan`,j`${e.length?j`<ul class="news">${e.map(e=>j`<li><i class="cat">${M(e.icon)}</i><p><b>${e.title}</b><span>${q.hidden?`Nominal sedang disembunyikan.`:e.text}</span></p></li>`)}</ul>`:j`<p class="muted">Belum ada yang perlu kamu perhatikan.${!q.user.budget&&` Atur anggaran bulanan supaya diingatkan sebelum habis.`}</p>`}
    <button class="quiet" data-act="budget">${M(`target`)}${q.user.budget?`Ubah`:`Atur`} anggaran bulanan</button>`)},budget:function(){$(`Anggaran bulanan`,j`<form>
    <label class="money"><span>Rp</span><input name="budget" inputmode="numeric" autocomplete="off" placeholder="0" aria-label="Anggaran bulanan" value="${q.user.budget?.toLocaleString(`id-ID`)??``}"></label>
    <p class="muted">Batas pengeluaran untuk satu bulan. Kosongkan untuk mematikan.</p>
    <button class="primary">Simpan</button></form>`);let e=N(`form`,K);at(e.budget),e.onsubmit=t=>{t.preventDefault();let n={...q.user,budget:ot(e.budget.value)||void 0};Z(()=>o(n).then(()=>{q.user=n}),()=>F(n.budget?`Anggaran disimpan`:`Anggaran dimatikan`))}},profile:function(){let e=q.user.photo;$(`Profil`,j`<form>
    <div class="face"><i class="avatar"></i>
      <label class="quiet">${M(`camera`)}Pilih foto<input type="file" accept="image/*"></label>
      <button type="button" class="text danger">Hapus foto</button></div>
    <label class="field"><span>Nama</span><input name="name" maxlength="30" value="${Y(q.user)}" autocomplete="off" enterkeyhint="done"></label>
    <p class="muted">${q.user.password?`Untuk masuk, kamu tetap memakai username ${q.user.username}.`:`Kamu masuk dengan akun Google.`}</p>
    <button class="primary">Simpan</button></form>`);let t=N(`form`,K),n=()=>{N(`.avatar`,t).innerHTML=tp(t.elements.name.value.trim()||q.user.username,e),N(`.danger`,t).hidden=!e};n(),t.elements.name.oninput=n,N(`.danger`,t).onclick=()=>{e=void 0,n()},N(`[type=file]`,t).onchange=async t=>{let[r]=t.target.files;if(t.target.value=``,r)try{let t=await createImageBitmap(r),i=Math.min(t.width,t.height),a=Object.assign(document.createElement(`canvas`),{width:320,height:320});a.getContext(`2d`).drawImage(t,(t.width-i)/2,(t.height-i)/2,i,i,0,0,320,320),e=a.toDataURL(`image/jpeg`,.86),n()}catch(e){console.error(e),F(`Foto ini tidak bisa dibuka. Pakai foto JPG atau PNG.`)}},t.onsubmit=n=>{n.preventDefault();let r={...q.user,photo:e,name:t.elements.name.value.trim()||void 0};Z(()=>o(r).then(()=>{q.user=r}),()=>F(`Profil disimpan`))}},close:()=>K.close(),edit:e=>uh(q.txs.find(t=>t.id===e.dataset.id)),delete:e=>function(e){let t=q.txs.find(t=>t.id===e);Z(()=>u({txs:[e]}),()=>F(`Transaksi dihapus`,`Urungkan`,()=>Z(()=>l({txs:[t]}))))}(e.dataset.id),month:e=>{q.month=T(q.month,Number(e.dataset.by)),X()},hide:()=>{q.hidden=!q.hidden,localStorage.setItem(`hidden`,q.hidden?`1`:`0`),q.shown=0,X()},sample:()=>{let e=function(e){let t=new Date,n=[],[r,i,a]=[[`Bank Utama`,`bank`,0,42e5,`4821`,`gpn`],[`Tabungan Liburan`,`tabungan`,2,75e5,`9037`,`mastercard`],[`E-wallet`,`ewallet`,3,65e4,``]].map(([t,n,r,i,a,o],s)=>({id:crypto.randomUUID(),user:e,name:t,kind:n,color:r,opening:i,tail:a,net:o,created:Date.now()+s,sample:!0})),o={makan:a,transport:a},s=(i,a,s,c,l)=>{i<=t&&n.push({id:crypto.randomUUID(),user:e,type:a,cat:s,note:c,amount:l,acc:(o[s]??r).id,date:C(i),created:(e=>Math.min(+e+(8+n.length*5%13)*36e5+n.length*17%60*6e4,+t))(i),sample:!0})};for(let e of[1,0]){let n=n=>new Date(t.getFullYear(),t.getMonth()-e,n);for(let[t,r,i,a,o]of ou)e&&r===`out`?s(n(t+4),r,i,a,Math.round(o*1.4)):s(n(t),r,i,a,o);let r=new Date(t.getFullYear(),t.getMonth()-e+1,0).getDate();for(let t=1;t<=r;t++){let[r,i,a]=au[(t+e*3)%au.length];s(n(t),`out`,r,i,a+t%4*1500)}}for(let o of[1,0])for(let[s,c,l]of[[2,a,1e6],[6,i,75e4]]){let i=new Date(t.getFullYear(),t.getMonth()-o,s);i<=t&&n.push({id:crypto.randomUUID(),user:e,type:`move`,note:``,amount:l,acc:r.id,to:c.id,date:C(i),created:+i,sample:!0})}return{accounts:[r,i,a],txs:n}}(q.user.username);localStorage.setItem(`front`,e.accounts[0].id),Z(()=>l(e))},unsample:function(){let e=q.txs.filter(e=>e.sample).map(e=>e.id),t=q.accounts.filter(e=>e.sample&&!q.txs.some(t=>!t.sample&&(t.acc===e.id||t.to===e.id))).map(e=>e.id);Z(()=>u({accounts:t,txs:e}),()=>F(`Data contoh dihapus`))},bio:async function(){let e=q.user.bio?void 0:await ai(q.user.username);if(e===null)return F(`Biometrik belum aktif. Coba lagi.`);let t={...q.user,bio:e};await Z(()=>o(t),()=>F(e?`Biometrik aktif`:`Biometrik dimatikan`)),q.user=t,X()},card:e=>dh(J(e.dataset.id)),newAccount:()=>eg(),editAccount:e=>eg(J(e.dataset.id)),removeAccount:e=>function(e){let t=q.txs.filter(t=>t.acc===e.id||t.to===e.id).length;if(t)return F(`Masih ada ${t} transaksi di ${e.name}. Pindahkan atau hapus dulu.`);Z(()=>u({accounts:[e.id]}),()=>F(`Rekening dihapus`,`Urungkan`,()=>Z(()=>l({accounts:[e]}))))}(J(e.dataset.id)),move:e=>uh({type:`move`,acc:e.dataset.id}),pin:()=>{let e=q.user;q.user=null,((e,t,n)=>oo(e,n,()=>ec(t,V)))(rf,e,rp)},retry:()=>ip(np()),lock:sp,logout:()=>oh(`Keluar dari akun ini?`,`Semua catatan tetap tersimpan di perangkat ini. Untuk masuk lagi, kamu perlu ${q.user.password?`username dan password`:`akun Google yang sama`}.`,`Keluar`,()=>op(!0)),date:async function(e){let t=N(`input`,e),n=await ol(t.value);n&&(t.value=n,N(`span`,e).textContent=il(n),e.ariaLabel=`Tanggal, ${il(n)}`,t.dispatchEvent(new Event(`change`,{bubbles:!0})))},shift:()=>uh({type:`move`,acc:``}),find:e=>{q.q=e.dataset.q,q.type=`out`,location.hash=`#/transaksi`},install:()=>$(`Pasang di layar utama`,li),about:um,checkUpdate:ef,getUpdate:async function(){if(!z)return di()();ad({step:`downloading`,got:0});let e=await R.addListener(`download`,({got:e})=>{W.step===`downloading`&&ad({step:`downloading`,got:e})});try{await R.downloadUpdate({url:G.url,sha256:G.sha256})}catch(e){return console.warn(e),ad({step:`error`,again:`getUpdate`,text:e.code===`CHECKSUM`?`File yang diunduh tidak utuh. Unduh sekali lagi.`:`Unduhan terputus. Periksa internet dan ruang penyimpanan HP kamu.`})}finally{e.remove()}await tf()},installUpdate:tf,allowUpdate:nf,autoUpdate:e=>{localStorage.setItem(`autoUpdate`,ud()?`0`:`1`),e.ariaChecked=String(ud())},autolock:async()=>{let e=await rl(`Kunci otomatis`,[1,5,15].map(e=>[String(e),`Setelah ${e} menit`]),String(cp()));e&&(localStorage.setItem(`lockAfter`,e),X())}},ng=1e3,rg=null,ig=!1,ag=()=>{rg?.b.classList.remove(`holding`),clearTimeout(rg?.timer),rg=null};document.addEventListener(`pointerdown`,e=>{ig=!1;let t=e.target.closest(`.hold`);t&&!e.button&&(ag(),t.classList.add(`holding`),rg={b:t,x:e.clientX,y:e.clientY,timer:setTimeout(()=>{ag(),ig=!0,navigator.vibrate?.(30),tg[t.dataset.hold](t)},ng)})}),document.addEventListener(`pointermove`,e=>{rg&&Math.hypot(e.clientX-rg.x,e.clientY-rg.y)>12&&ag()});for(let e of[`pointerup`,`pointercancel`])document.addEventListener(e,ag);document.addEventListener(`contextmenu`,e=>{e.target.closest(`.hold`)&&e.preventDefault()}),document.addEventListener(`click`,e=>{ig&&(ig=!1,e.preventDefault(),e.stopPropagation())},!0),document.addEventListener(`click`,e=>{let t=e.target.closest(`.hold`);if(t&&e.detail)return F(`Tahan tombolnya sampai penuh untuk menghapus.`);if(t)return oh(`${N(`span`,t).textContent.replace(`Tahan untuk hapus`,`Hapus`)}?`,`Yang dihapus tidak lagi dihitung di saldo dan wawasan.`,`Hapus`,()=>tg[t.dataset.hold](t));if(e.target===K||e.target===of){let t=e.target.getBoundingClientRect();(e.clientY<t.top||e.clientY>t.bottom||e.clientX<t.left||e.clientX>t.right)&&e.target.close();return}let n=e.target.closest(`[data-act]`);n&&tg[n.dataset.act](n)}),window.goBack=()=>of.open?(of.close(),!0):af.open?(af.close(),!0):K.open?(K.close(),!0):q.user&&lf()!==`beranda`?(location.hash=`#/beranda`,!0):!1,window.keyboard=(e,t)=>{let n=af.open?N(`form`,af):K.open?K:N(`.panel`),r=document.activeElement,i=n?.getBoundingClientRect().top;document.documentElement.style.setProperty(`--kb`,`${e}px`),n&&(n.animate([{transform:`translateY(${i-n.getBoundingClientRect().top}px)`},{transform:`none`}],{duration:P()?0:t,easing:`cubic-bezier(.2,0,0,1)`,composite:`add`}),e&&n.contains(r)&&r.getBoundingClientRect().bottom>innerHeight-e-12&&r.scrollIntoView({block:`center`,behavior:P()?`auto`:`smooth`}))};for(let e of[K,of])rt(e,()=>e.close()),it(e);if(K.addEventListener(`close`,()=>{let e=N(`form`,K);ih()&&F(`Isian belum disimpan`,`Buka lagi`,()=>{e.isConnected&&!K.open&&K.showModal()})}),!z)for(let e of[`resize`,`scroll`])visualViewport.addEventListener(e,()=>{let{height:e,offsetTop:t,scale:n}=visualViewport,r=n>1.01?0:Math.max(0,Math.round(innerHeight-e-t));document.documentElement.style.setProperty(`--kb`,`${r>60?r:0}px`)});cu.addEventListener(`change`,()=>{q.open&&X()}),function(e,{tabs:t,at:n,ready:r,draw:i,show:a}){let o=null,s=null,c=null,l=e=>{if(!e||e===s.dir)return;s.next?.remove(),s.next=null,s.dir=e;let n=t[s.i+e];if(!n)return;let r=s.next=document.createElement(`main`);r.className=`view next ${n}`,r.inert=!0,su(r,e*s.width),s.view.after(r),i(n,r)},u=()=>{let{view:e,next:t,mark:n,i:r,dir:i,dx:a,width:o}=s;if(t)su(e,a),su(t,a+i*o),n.style.transform=`translateX(${(r-a/o)*100}%)`;else{let t=.2*a*o/(o+.55*Math.abs(a));su(e,t),n.style.transformOrigin=r?`100% 50%`:`0 50%`,n.style.transform=`translateX(${r*100}%) scaleX(${1-Math.min(Math.abs(t)/160,.3)})`}};e.addEventListener(`touchstart`,e=>{c?.();let t=z?0:24,n=e.touches[0].clientX;o=!s&&e.touches.length===1&&n>=t&&n<=innerWidth-t&&r()&&e.target.closest(`#view`)&&!e.target.closest(`.deck:has(.back), .plot`)?e.touches[0]:null},{passive:!0}),e.addEventListener(`touchmove`,t=>{if(!o)return;let r=t.touches[0];if(!s){let i=Math.abs(r.clientX-o.clientX),a=Math.abs(r.clientY-o.clientY);if(Math.max(i,a)<10)return;if(i<a*1.2)return void(o=null);s={view:N(`#view`),mark:N(`.mark`),i:n(),width:e.clientWidth,start:r.clientX,dx:0,dir:0,speed:0,last:t.timeStamp},s.mark.style.transition=`none`}let i=r.clientX-s.start;s.speed=(i-s.dx)/Math.max(1,t.timeStamp-s.last),s.last=t.timeStamp,s.dx=i,l(-Math.sign(i)),u()},{passive:!0});let d=e=>{if(o=null,!s)return;let{view:r,next:i,mark:l,i:u,dir:d,dx:f,width:p}=s,m=e.timeStamp-s.last<80?s.speed:0;s=null;let h=!!i&&e.type===`touchend`&&-d*(f+m*200)>p*.4,g=h?p-Math.abs(f):Math.abs(f),_=u+(h?d:0),v={duration:P()?0:Math.min(360,Math.max(200,g/Math.max(Math.abs(m),.1))),easing:`cubic-bezier(.22,1,.36,1)`,fill:`forwards`},y=(e,t)=>e.animate([{transform:e.style.transform||`none`},{transform:`translateX(${t}px)`}],v),b=[y(r,h?-d*p:0),...i?[y(i,h?0:d*p)]:[]];l.style.transition=i?``:`transform 460ms cubic-bezier(.34,1.5,.64,1)`,l.style.transform=`translateX(${_*100}%)`,h&&a(t[_]);let ee=c=()=>{if(c===ee){if(c=null,b.forEach(e=>e.cancel()),r.style.transform=``,!h||n()!==_||!r.isConnected)return void i?.remove();r.remove(),i.id=`view`,i.classList.remove(`next`),i.style.transform=``,i.inert=!1,scrollTo(0,0)}};Promise.allSettled(b.map(e=>e.finished)).then(ee)};e.addEventListener(`touchend`,d),e.addEventListener(`touchcancel`,d)}(rf,{tabs:sf.map(e=>e[0]),at:()=>sf.findIndex(e=>e[0]===lf()),ready:()=>q.user&&!q.loading,draw:(e,t)=>cf[e](t),show:e=>{history.pushState(null,``,`#/${e}`),q.peek=null,e!==`beranda`&&(dp.disconnect(),ri(!1)),em(e)}}),addEventListener(`hashchange`,()=>{cu.matches&&lf()!==`transaksi`&&(q.q=q.type=``),q.peek=null,of.close(),K.close(),scrollTo(0,0),X(!0)}),rh(),z||async function(e){if(`serviceWorker`in navigator)try{let t=await navigator.serviceWorker.register(`./sw.js`),n=t=>e(ui=()=>{navigator.serviceWorker.addEventListener(`controllerchange`,()=>location.reload(),{once:!0}),t.postMessage(`install`)});t.waiting&&navigator.serviceWorker.controller&&n(t.waiting),t.addEventListener(`updatefound`,()=>{let e=t.installing;e.addEventListener(`statechange`,()=>{e.state===`installed`&&navigator.serviceWorker.controller&&n(e)})})}catch(e){console.warn(e)}}(e=>{F(`Versi baru tersedia`,`Perbarui`,e),q.open&&lf()===`akun`&&X()}),oo(rf,rp).catch(e=>{console.error(e),rf.textContent=`Penyimpanan perangkat tidak bisa dibuka. Matikan mode penyamaran, lalu buka lagi.`});export{n as i,sa as n,z as r,el as t};