import{c as l,s as u,j as d}from"./appMount-C99ycx-o.js";import{r as i,j as o}from"./vendor-react-cTsSo_gI.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=l("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=l("CalendarCheck",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=l("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=l("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=l("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=l("DollarSign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]),c=new Set;async function v(e,a){if(c.has(e))throw new Error("עדכון החבר כבר מתבצע");c.add(e);try{const{data:t,error:r}=await u.rpc("admin_set_consistency_group_for_round",{p_profile_id:e,p_status:a.status??null,p_locked:a.locked??null,p_confirm_override:a.confirmOverride??!1,p_expected_round_id:a.expectedRoundId??null});if(r)throw r;const s=t;if((s==null?void 0:s.id)!==e||typeof s.locked!="boolean"||typeof s.recalculated!="boolean")throw new Error("לא התקבלה תוצאת עדכון תקינה; יש לרענן את רשימת החברים");return s}finally{c.delete(e)}}function D(e){const a=e&&typeof e=="object"&&"message"in e?String(e.message):String(e);return a.includes("CONSISTENCY_OVERRIDE_REQUIRED")?"החבר חסום לפי שני הסבבים הקודמים. העלאה למתמיד דורשת אישור חריגה מפורש במסך הסבבים.":a.includes("CONSISTENCY_HISTORY_MISSING")?"חסרים נתוני סיום סבב; יש להשלים את הבדיקה לפני העלאה למתמיד.":a.includes("CONSISTENCY_ROUND_CHANGED")?"הסבב השתנה מאז פתיחת האישור; רענן ובדוק מחדש לפני אישור חריגה.":a}function I(e){return e.recalculated?`הנעילה הוסרה; הקבוצה כעת: ${e.status==="regular"?"מתמיד":e.status==="occasional"?"מזדמן":"אורח"}${e.blocked?" — כלל שני הסבבים ממשיך לחול":""}`:"הנעילה הוסרה; אין סבב פתוח ולכן הקבוצה לא חושבה מחדש."}async function M(e,a){const t=[...new Set(e)];if(t.some(r=>c.has(r)))throw new Error("עדכון חברים כבר מתבצע; המתן לסיומו");t.forEach(r=>c.add(r));try{const{data:r,error:s}=await u.rpc("admin_bulk_set_consistency_group",{p_profile_ids:t,p_status:a});if(s)throw s;const n=r;if(!n||!Number.isInteger(n.updated)||!Number.isInteger(n.skipped)||n.updated<0||n.skipped<0)throw new Error("לא התקבלה תוצאת עדכון קבוצתי תקינה");return n}finally{t.forEach(r=>c.delete(r))}}const y=i.forwardRef(({className:e,...a},t)=>o.jsx("div",{className:"relative w-full overflow-auto",children:o.jsx("table",{ref:t,className:d("w-full caption-bottom text-sm",e),...a})}));y.displayName="Table";const m=i.forwardRef(({className:e,...a},t)=>o.jsx("thead",{ref:t,className:d("[&_tr]:border-b",e),...a}));m.displayName="TableHeader";const p=i.forwardRef(({className:e,...a},t)=>o.jsx("tbody",{ref:t,className:d("[&_tr:last-child]:border-0",e),...a}));p.displayName="TableBody";const h=i.forwardRef(({className:e,...a},t)=>o.jsx("tfoot",{ref:t,className:d("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",e),...a}));h.displayName="TableFooter";const f=i.forwardRef(({className:e,...a},t)=>o.jsx("tr",{ref:t,className:d("border-b transition-colors data-[state=selected]:bg-muted hover:bg-muted/50",e),...a}));f.displayName="TableRow";const b=i.forwardRef(({className:e,...a},t)=>o.jsx("th",{ref:t,className:d("h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",e),...a}));b.displayName="TableHead";const x=i.forwardRef(({className:e,...a},t)=>o.jsx("td",{ref:t,className:d("p-4 align-middle [&:has([role=checkbox])]:pr-0",e),...a}));x.displayName="TableCell";const g=i.forwardRef(({className:e,...a},t)=>o.jsx("caption",{ref:t,className:d("mt-4 text-sm text-muted-foreground",e),...a}));g.displayName="TableCaption";function k(e){const a=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jerusalem",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(e),t=r=>{var s;return((s=a.find(n=>n.type===r))==null?void 0:s.value)??""};return`${t("year")}-${t("month")}-${t("day")} ${t("hour")}:${t("minute")}`}function w(e){return k(e).slice(0,10)}function H(e=new Date){return w(e)}export{N as A,j as C,S as D,y as T,m as a,f as b,b as c,p as d,x as e,D as f,I as g,T as h,M as i,E as j,R as k,v as s,H as t};
