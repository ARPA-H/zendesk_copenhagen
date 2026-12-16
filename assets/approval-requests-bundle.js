import{r as e,Y as t,u as s,e as n,j as a,M as r,t as o,c as l,O as i,b as u,v as c,E as p,g as d,w as m,x as h,A as j,y as v,X as f,z as b,B as q,G as x,H as g,J as w,K as y,L as k,N as _,f as C,Q as $,R,U as A,V as S,W as I,Z as L,_ as U,$ as z,a0 as E,i as T,a1 as D,a2 as B,a3 as N,F as P,a4 as F,T as O,n as K,a5 as V,a6 as M,a7 as H,a8 as W,a9 as J,aa as G,ab as X,ac as Y,ad as Z,ae as Q,af as ee,ag as te,ah as se,ai as ne,aj as ae,ak as re,al as oe,am as le}from"shared";const ie="ACTION_FLOW_ORIGINATION",ue="API_ORIGINATION",ce="active",pe="approved",de="rejected",me="withdrawn",he="SLACK_ORIGINATION",je="UI_ORIGINATION",ve=t.div`
  display: flex;
  gap: ${e=>17*e.theme.space.base}px; /* 68px */
  align-items: flex-end;

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    flex-direction: column;
    align-items: normal;
    gap: ${e=>4*e.theme.space.base}px; /* 16px */
  }
`,fe=t(u)`
  flex: 3;
`,be=t(u)`
  flex: 1;
`;var qe=e.memo(function({approvalRequestStatus:t,setApprovalRequestStatus:u,setSearchTerm:c}){const{t:p}=s(),d=e.useCallback(e=>{switch(e){case"any":return p("approval-requests.list.status-dropdown.any","Any");case"active":return p("approval-requests.status.decision-pending","Decision pending");case"approved":return p("approval-requests.status.approved","Approved");case"rejected":return p("approval-requests.status.denied","Denied");case"withdrawn":return p("approval-requests.status.withdrawn","Withdrawn")}},[p]),m=e.useCallback(e=>{e.selectionValue&&(u(e.selectionValue),c(""))},[u,c]),h=e.useMemo(()=>n(e=>c(e),300),[c]),j=e.useCallback(e=>{h(e.target.value)},[h]);return a.jsxs(ve,{children:[a.jsxs(fe,{children:[a.jsx(fe.Label,{hidden:!0,children:p("approval-requests.list.search-placeholder","Search approval requests")}),a.jsx(r,{start:a.jsx(o,{}),placeholder:p("approval-requests.list.search-placeholder","Search approval requests"),onChange:j})]}),a.jsxs(be,{children:[a.jsx(be.Label,{children:p("approval-requests.list.status-dropdown.label_v2","Status")}),a.jsxs(l,{isEditable:!1,onChange:m,selectionValue:t,inputValue:d(t),children:[a.jsx(i,{value:"any",label:p("approval-requests.list.status-dropdown.any","Any")}),a.jsx(i,{value:ce,label:p("approval-requests.status.decision-pending","Decision pending")}),a.jsx(i,{value:pe,label:p("approval-requests.status.approved","Approved")}),a.jsx(i,{value:de,label:p("approval-requests.status.denied","Denied")}),a.jsx(i,{value:me,label:p("approval-requests.status.withdrawn","Withdrawn")})]})]})]})});const xe={hue:"grey",label:"Unknown status"};var ge=e.memo(function({status:e}){const{t:t}=s(),n={[ce]:{hue:"blue",label:t("approval-requests.status.decision-pending","Decision pending")},[pe]:{hue:"green",label:t("approval-requests.status.approved","Approved")},[de]:{hue:"red",label:t("approval-requests.status.denied","Denied")},[me]:{hue:"grey",label:t("approval-requests.status.withdrawn","Withdrawn")}}[e]||xe;return a.jsx(c,{hue:n.hue,children:a.jsx(p,{children:n.label})})});const we=(e,t)=>new Date(e).toLocaleDateString(t,{month:"short",day:"2-digit",year:"numeric"}),ye=(e,t)=>{const s=["B","KB","MB","GB","TB"];let n=0,a=e;for(;a>=1024&&n<s.length-1;)a/=1024,n+=1;return`${new Intl.NumberFormat(t,{maximumFractionDigits:2}).format(a)} ${s[n]}`},ke=(e,t,s="short")=>{const n=new Date(e);return`${n.toLocaleDateString(t,{month:s,day:"numeric",year:"numeric"})} ${n.toLocaleTimeString(t,{hour:"2-digit",minute:"2-digit",hour12:!1})}`},_e=t(m)`
  color: ${({theme:e})=>d({theme:e,hue:"grey",shade:600})};
`;var Ce=e.memo(function(){const{t:e}=s();return a.jsx(_e,{children:e("approval-requests.list.no-requests","No approval requests found.")})});function $e(e,t){return e.origination_type===ie?t("approval-requests.request.approval-request-details.sent-by-action-flow","Action flow"):e.origination_type===ue?t("approval-requests.request.approval-request-details.sent-by-api","API"):"created_by_name"in e?e.created_by_name:e.created_by_user.name}const Re=t(j)`
  &:visited {
    color: ${({theme:e})=>d({theme:e,hue:"blue",shade:600})};
  }
`,Ae={style:{paddingTop:"22px",paddingBottom:"22px"},isTruncated:!0};var Se=e.memo(function({approvalRequests:e,helpCenterPath:t,baseLocale:n,sortDirection:r,onSortChange:o}){const{t:l}=s();return a.jsxs(h,{size:"large",children:[a.jsx(h.Head,{children:a.jsxs(h.HeaderRow,{children:[a.jsx(h.HeaderCell,{width:"40%",isTruncated:!0,children:l("approval-requests.list.table.subject","Subject")}),a.jsx(h.HeaderCell,{isTruncated:!0,children:l("approval-requests.list.table.requester","Requester")}),a.jsx(h.HeaderCell,{isTruncated:!0,children:l("approval-requests.list.table.sent-by","Sent by")}),a.jsx(h.SortableCell,{onClick:()=>{o("asc"===r?"desc":"desc"===r?void 0:"asc")},sort:r,cellProps:Ae,children:l("approval-requests.list.table.sent-on","Sent on")}),a.jsx(h.HeaderCell,{isTruncated:!0,children:l("approval-requests.list.table.approval-status","Approval status")})]})}),a.jsx(h.Body,{children:0===e.length?a.jsx(h.Row,{children:a.jsx(h.Cell,{colSpan:5,children:a.jsx(Ce,{})})}):e.map(e=>a.jsxs(h.Row,{children:[a.jsx(h.Cell,{isTruncated:!0,children:a.jsx(Re,{href:`${t}/approval_requests/${e.id}`,children:e.subject})}),a.jsx(h.Cell,{isTruncated:!0,children:e.requester_name??e.created_by_name}),a.jsx(h.Cell,{isTruncated:!0,children:$e(e,l)}),a.jsx(h.Cell,{isTruncated:!0,children:ke(e.created_at,n)}),a.jsx(h.Cell,{isTruncated:!0,children:a.jsx(ge,{status:e.status})})]},e.id))})]})});const Ie=t.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.lg};
  margin-top: ${e=>e.theme.space.xl}; /* 40px */
`,Le=t.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;var Ue=e.memo(function({baseLocale:t,helpCenterPath:n}){const{t:r}=s(),[o,l]=e.useState(""),[i,u]=e.useState(void 0),{approvalRequests:c,errorFetchingApprovalRequests:p,approvalRequestStatus:d,setApprovalRequestStatus:m,isLoading:h}=function(){const[t,s]=e.useState([]),[n,a]=e.useState(null),[r,o]=e.useState(!1),[l,i]=e.useState("any");return e.useEffect(()=>{(async()=>{o(!0);try{const e=await fetch("/api/v2/users/me.json");if(!e.ok)throw new Error("Error fetching current user data");const t=await e.json(),n="01JJQFNX5ADZ6PRQCFWRDNKZRD",a=await fetch(`/api/v2/approval_workflow_instances/${n}/approval_requests/search${"any"===l?"":`?status=${l}`}`,{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-Token":t.user.authenticity_token}});if(!a.ok)throw new Error("Error fetching approval requests");{const e=await a.json();s(e.approval_requests)}}catch(e){a(e)}finally{o(!1)}})()},[l]),{approvalRequests:t,errorFetchingApprovalRequests:n,approvalRequestStatus:l,setApprovalRequestStatus:i,isLoading:r}}(),j=e.useMemo(()=>{let e=[...c];if(o){const t=o.toLowerCase();e=e.filter(e=>e.subject.toLowerCase().includes(t))}return i&&e.sort((e,t)=>{const s=new Date(e.created_at).getTime(),n=new Date(t.created_at).getTime();return"asc"===i?s-n:n-s}),e},[c,o,i]);if(p)throw p;return h?a.jsx(Le,{children:a.jsx(v,{size:"64"})}):a.jsxs(Ie,{children:[a.jsx(f,{isBold:!0,children:r("approval-requests.list.header","Approval requests")}),a.jsx(qe,{approvalRequestStatus:d,setApprovalRequestStatus:m,setSearchTerm:l}),0===c.length?a.jsx(Ce,{}):a.jsx(Se,{approvalRequests:j,baseLocale:t,helpCenterPath:n,sortDirection:i,onSortChange:u})]})});async function ze(e,t,s,n){const{baseLocale:r,locale:o}=s,l=b(n);q(r),await x(o,r,[C("approval-requests",e=>function(e){switch(e){case"./translations/locales/af.json":return import("approval-requests-translations").then(function(e){return e.a});case"./translations/locales/ar-x-pseudo.json":return import("approval-requests-translations").then(function(e){return e.b});case"./translations/locales/ar.json":return import("approval-requests-translations").then(function(e){return e.c});case"./translations/locales/az.json":return import("approval-requests-translations").then(function(e){return e.d});case"./translations/locales/be.json":return import("approval-requests-translations").then(function(e){return e.e});case"./translations/locales/bg.json":return import("approval-requests-translations").then(function(e){return e.f});case"./translations/locales/bn.json":return import("approval-requests-translations").then(function(e){return e.g});case"./translations/locales/bs.json":return import("approval-requests-translations").then(function(e){return e.h});case"./translations/locales/ca.json":return import("approval-requests-translations").then(function(e){return e.i});case"./translations/locales/cs.json":return import("approval-requests-translations").then(function(e){return e.j});case"./translations/locales/cy.json":return import("approval-requests-translations").then(function(e){return e.k});case"./translations/locales/da.json":return import("approval-requests-translations").then(function(e){return e.l});case"./translations/locales/de-de.json":return import("approval-requests-translations").then(function(e){return e.m});case"./translations/locales/de-x-informal.json":return import("approval-requests-translations").then(function(e){return e.n});case"./translations/locales/de.json":return import("approval-requests-translations").then(function(e){return e.o});case"./translations/locales/el.json":return import("approval-requests-translations").then(function(e){return e.p});case"./translations/locales/en-001.json":return import("approval-requests-translations").then(function(e){return e.q});case"./translations/locales/en-150.json":return import("approval-requests-translations").then(function(e){return e.r});case"./translations/locales/en-au.json":return import("approval-requests-translations").then(function(e){return e.s});case"./translations/locales/en-ca.json":return import("approval-requests-translations").then(function(e){return e.t});case"./translations/locales/en-gb.json":return import("approval-requests-translations").then(function(e){return e.u});case"./translations/locales/en-my.json":return import("approval-requests-translations").then(function(e){return e.v});case"./translations/locales/en-ph.json":return import("approval-requests-translations").then(function(e){return e.w});case"./translations/locales/en-se.json":return import("approval-requests-translations").then(function(e){return e.x});case"./translations/locales/en-us.json":return import("approval-requests-translations").then(function(e){return e.y});case"./translations/locales/en-x-dev.json":return import("approval-requests-translations").then(function(e){return e.z});case"./translations/locales/en-x-keys.json":return import("approval-requests-translations").then(function(e){return e.A});case"./translations/locales/en-x-obsolete.json":return import("approval-requests-translations").then(function(e){return e.B});case"./translations/locales/en-x-pseudo.json":return import("approval-requests-translations").then(function(e){return e.C});case"./translations/locales/en-x-test.json":return import("approval-requests-translations").then(function(e){return e.D});case"./translations/locales/es-419.json":return import("approval-requests-translations").then(function(e){return e.E});case"./translations/locales/es-ar.json":return import("approval-requests-translations").then(function(e){return e.F});case"./translations/locales/es-cl.json":return import("approval-requests-translations").then(function(e){return e.G});case"./translations/locales/es-es.json":return import("approval-requests-translations").then(function(e){return e.H});case"./translations/locales/es-mx.json":return import("approval-requests-translations").then(function(e){return e.I});case"./translations/locales/es-pe.json":return import("approval-requests-translations").then(function(e){return e.J});case"./translations/locales/es.json":return import("approval-requests-translations").then(function(e){return e.K});case"./translations/locales/et.json":return import("approval-requests-translations").then(function(e){return e.L});case"./translations/locales/eu.json":return import("approval-requests-translations").then(function(e){return e.M});case"./translations/locales/fa-af.json":return import("approval-requests-translations").then(function(e){return e.N});case"./translations/locales/fa.json":return import("approval-requests-translations").then(function(e){return e.O});case"./translations/locales/fi.json":return import("approval-requests-translations").then(function(e){return e.P});case"./translations/locales/fil.json":return import("approval-requests-translations").then(function(e){return e.Q});case"./translations/locales/fo.json":return import("approval-requests-translations").then(function(e){return e.R});case"./translations/locales/fr-ca.json":return import("approval-requests-translations").then(function(e){return e.S});case"./translations/locales/fr-dz.json":return import("approval-requests-translations").then(function(e){return e.T});case"./translations/locales/fr-mu.json":return import("approval-requests-translations").then(function(e){return e.U});case"./translations/locales/fr.json":return import("approval-requests-translations").then(function(e){return e.V});case"./translations/locales/ga.json":return import("approval-requests-translations").then(function(e){return e.W});case"./translations/locales/gl.json":return import("approval-requests-translations").then(function(e){return e.X});case"./translations/locales/he.json":return import("approval-requests-translations").then(function(e){return e.Y});case"./translations/locales/hi.json":return import("approval-requests-translations").then(function(e){return e.Z});case"./translations/locales/hr.json":return import("approval-requests-translations").then(function(e){return e._});case"./translations/locales/hu.json":return import("approval-requests-translations").then(function(e){return e.$});case"./translations/locales/hy.json":return import("approval-requests-translations").then(function(e){return e.a0});case"./translations/locales/id.json":return import("approval-requests-translations").then(function(e){return e.a1});case"./translations/locales/is.json":return import("approval-requests-translations").then(function(e){return e.a2});case"./translations/locales/it-ch.json":return import("approval-requests-translations").then(function(e){return e.a3});case"./translations/locales/it.json":return import("approval-requests-translations").then(function(e){return e.a4});case"./translations/locales/ja.json":return import("approval-requests-translations").then(function(e){return e.a5});case"./translations/locales/ka.json":return import("approval-requests-translations").then(function(e){return e.a6});case"./translations/locales/kk.json":return import("approval-requests-translations").then(function(e){return e.a7});case"./translations/locales/kl-dk.json":return import("approval-requests-translations").then(function(e){return e.a8});case"./translations/locales/km.json":return import("approval-requests-translations").then(function(e){return e.a9});case"./translations/locales/ko.json":return import("approval-requests-translations").then(function(e){return e.aa});case"./translations/locales/ku.json":return import("approval-requests-translations").then(function(e){return e.ab});case"./translations/locales/ky.json":return import("approval-requests-translations").then(function(e){return e.ac});case"./translations/locales/lt.json":return import("approval-requests-translations").then(function(e){return e.ad});case"./translations/locales/lv.json":return import("approval-requests-translations").then(function(e){return e.ae});case"./translations/locales/mk.json":return import("approval-requests-translations").then(function(e){return e.af});case"./translations/locales/mn.json":return import("approval-requests-translations").then(function(e){return e.ag});case"./translations/locales/ms.json":return import("approval-requests-translations").then(function(e){return e.ah});case"./translations/locales/mt.json":return import("approval-requests-translations").then(function(e){return e.ai});case"./translations/locales/my.json":return import("approval-requests-translations").then(function(e){return e.aj});case"./translations/locales/ne.json":return import("approval-requests-translations").then(function(e){return e.ak});case"./translations/locales/nl-be.json":return import("approval-requests-translations").then(function(e){return e.al});case"./translations/locales/nl.json":return import("approval-requests-translations").then(function(e){return e.am});case"./translations/locales/no.json":return import("approval-requests-translations").then(function(e){return e.an});case"./translations/locales/oc-es.json":return import("approval-requests-translations").then(function(e){return e.ao});case"./translations/locales/oc.json":return import("approval-requests-translations").then(function(e){return e.ap});case"./translations/locales/pl.json":return import("approval-requests-translations").then(function(e){return e.aq});case"./translations/locales/pt-br.json":return import("approval-requests-translations").then(function(e){return e.ar});case"./translations/locales/pt.json":return import("approval-requests-translations").then(function(e){return e.as});case"./translations/locales/ro-md.json":return import("approval-requests-translations").then(function(e){return e.at});case"./translations/locales/ro.json":return import("approval-requests-translations").then(function(e){return e.au});case"./translations/locales/ru.json":return import("approval-requests-translations").then(function(e){return e.av});case"./translations/locales/si.json":return import("approval-requests-translations").then(function(e){return e.aw});case"./translations/locales/sk.json":return import("approval-requests-translations").then(function(e){return e.ax});case"./translations/locales/sl.json":return import("approval-requests-translations").then(function(e){return e.ay});case"./translations/locales/sq.json":return import("approval-requests-translations").then(function(e){return e.az});case"./translations/locales/sr-me.json":return import("approval-requests-translations").then(function(e){return e.aA});case"./translations/locales/sr.json":return import("approval-requests-translations").then(function(e){return e.aB});case"./translations/locales/sv.json":return import("approval-requests-translations").then(function(e){return e.aC});case"./translations/locales/sw-ke.json":return import("approval-requests-translations").then(function(e){return e.aD});case"./translations/locales/ta.json":return import("approval-requests-translations").then(function(e){return e.aE});case"./translations/locales/th.json":return import("approval-requests-translations").then(function(e){return e.aF});case"./translations/locales/tr.json":return import("approval-requests-translations").then(function(e){return e.aG});case"./translations/locales/uk.json":return import("approval-requests-translations").then(function(e){return e.aH});case"./translations/locales/ur-pk.json":return import("approval-requests-translations").then(function(e){return e.aI});case"./translations/locales/ur.json":return import("approval-requests-translations").then(function(e){return e.aJ});case"./translations/locales/uz.json":return import("approval-requests-translations").then(function(e){return e.aK});case"./translations/locales/vi.json":return import("approval-requests-translations").then(function(e){return e.aL});case"./translations/locales/zh-cn.json":return import("approval-requests-translations").then(function(e){return e.aM});case"./translations/locales/zh-tw.json":return import("approval-requests-translations").then(function(e){return e.aN});default:return new Promise(function(t,s){("function"==typeof queueMicrotask?queueMicrotask:setTimeout)(s.bind(null,new Error("Unknown variable dynamic import: "+e)))})}}(`./translations/locales/${e}.json`)),_]),g.createRoot(e).render(a.jsx(w,{theme:k(),children:a.jsx(y,{helpCenterPath:l,children:a.jsx(Ue,{...s,helpCenterPath:l})})}))}const Ee=t.div`
  border-top: ${({theme:e})=>`1px solid ${d({theme:e,hue:"grey",shade:300})}`};
  display: flex;
  flex-direction: column;
  padding-top: ${e=>4*e.theme.space.base}px; /* 16px */
`,Te=t(m)`
  margin-bottom: ${e=>e.theme.space.xxs}; /* 4px */
`,De=t(m)`
  color: ${({theme:e})=>d({theme:e,hue:"grey",shade:600})};
`;function Be(e){switch(e){case pe:return"Approved";case de:return"Rejected";default:return e}}var Ne=e.memo(function({decision:e,baseLocale:t}){const{t:n}=s();return a.jsxs(Ee,{children:[a.jsx(Te,{children:n("approval-requests.request.approval-request-details.previous-decision","Previous decision")}),a.jsxs(De,{children:[n(`approval-requests.request.approval-request-details.${e.status.toLowerCase()}`,Be(e.status))," ",ke(e.decided_at??"",t)]}),e.decision_notes&&a.jsx(De,{children:`"${e.decision_notes}"`})]})});const Pe=t($)`
  padding: ${e=>6*e.theme.space.base}px; /* 24px */
  margin-left: 0;
  background: ${({theme:e})=>d({theme:e,variable:"background.default"})};
  border-radius: ${e=>e.theme.borderRadii.md}; /* 4px */
  max-width: 296px;

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    max-width: 100%;
  }
`,Fe=t(m)`
  margin-bottom: ${e=>4*e.theme.space.base}px; /* 16px */
`,Oe=t(m)`
  white-space: normal;
  overflow-wrap: break-word;
`,Ke=t(m)`
  color: ${({theme:e})=>d({theme:e,hue:"grey",shade:600})};
`,Ve=t($.Row)`
  margin-bottom: ${e=>e.theme.space.sm}; /* 12px */

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: ${e=>e.theme.breakpoints.sm}) {
    flex-direction: column; /* stack columns vertically */

    > div {
      width: 100% !important; /* full width for each Col */
      max-width: 100% !important;
      flex: none !important;
      margin-bottom: ${e=>e.theme.space.xxs}; /* 4px */
    }

    > div:last-child {
      margin-bottom: 0;
    }
  }
`;var Me=e.memo(function({approvalRequest:e,baseLocale:t}){const{t:n}=s(),r=e.status===me?Boolean(e.withdrawn_reason):e.decisions.length>0,o=e.status===me&&e.decisions.length>0,l=e.decided_at?ke(e.decided_at,t):"",i=e.status!==me?function(e,t,s){return e===he?s("approval-requests.request.approval-request-details.via-slack","{{date}} via Slack",{date:t}):e===je?s("approval-requests.request.approval-request-details.via-zendesk","{{date}} via Zendesk",{date:t}):""}(e.decisions[0]?.origination_type,l,n):"";return a.jsxs(Pe,{children:[a.jsx(Fe,{isBold:!0,children:n("approval-requests.request.approval-request-details.header","Approval request details")}),a.jsxs(Ve,{children:[a.jsx($.Col,{size:4,children:a.jsx(Ke,{children:n("approval-requests.request.approval-request-details.sent-by","Sent by")})}),a.jsx($.Col,{size:8,children:a.jsx(Oe,{children:$e(e,n)})})]}),a.jsxs(Ve,{children:[a.jsx($.Col,{size:4,children:a.jsx(Ke,{children:n("approval-requests.request.approval-request-details.sent-on","Sent on")})}),a.jsx($.Col,{size:8,children:a.jsx(m,{children:ke(e.created_at,t)})})]}),a.jsxs(Ve,{children:[a.jsx($.Col,{size:4,children:a.jsx(Ke,{children:n("approval-requests.request.approval-request-details.approver","Approver")})}),a.jsx($.Col,{size:8,children:a.jsx(Oe,{children:e.assignee_user.name})})]}),a.jsxs(Ve,{children:[a.jsx($.Col,{size:4,children:a.jsx(Ke,{children:n("approval-requests.request.approval-request-details.status","Status")})}),a.jsx($.Col,{size:8,children:a.jsx(m,{children:a.jsx(ge,{status:e.status})})})]}),r&&a.jsxs(Ve,{children:[a.jsx($.Col,{size:4,children:a.jsx(Ke,{children:n("approval-requests.request.approval-request-details.comment_v2","Reason")})}),a.jsx($.Col,{size:8,children:a.jsx(Oe,{children:e.status===me?e.withdrawn_reason:e.decisions[0]?.decision_notes??"-"})})]}),e.decided_at&&a.jsxs(Ve,{children:[a.jsx($.Col,{size:4,children:a.jsx(Ke,{children:n(e.status===me?"approval-requests.request.approval-request-details.withdrawn-on":"approval-requests.request.approval-request-details.decided",e.status===me?"Withdrawn on":"Decided")})}),a.jsx($.Col,{size:8,children:a.jsx(Oe,{children:i||l})})]}),o&&e.decisions[0]&&a.jsx(Ne,{decision:e.decisions[0],baseLocale:t})]})});const He=new Set(["application/pdf","image/png","image/jpeg","image/gif","image/webp","image/bmp","text/plain","video/mp4","video/webm","audio/mpeg","audio/mp4","audio/ogg","audio/wav","audio/webm"]);const We={pdf:E,image:z,spreadsheet:U,presentation:L,zip:I,document:S,generic:A},Je=t.div`
  margin-top: ${e=>e.theme.space.md}; /* 20px */
`,Ge=t(m)`
  margin-bottom: ${e=>e.theme.space.xs}; /* 8px */
`,Xe=t.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${e=>e.theme.space.xs}; /* 8px */

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`,Ye=t.div`
  display: flex;
  align-items: center;
  gap: ${e=>e.theme.space.xs}; /* 8px */
  min-width: 0;
  border: ${e=>e.theme.borders.sm}
    ${({theme:e})=>d({theme:e,hue:"grey",shade:300})};
  border-radius: ${e=>e.theme.borderRadii.md}; /* 4px */
  padding: ${e=>`${e.theme.space.xxs} ${e.theme.space.sm}`};
`,Ze=t.div`
  flex-shrink: 0;
  display: inline-flex;

  svg {
    color: ${({theme:e})=>d({theme:e,hue:"grey",shade:600})};
  }
`,Qe=t(m)`
  flex: 1;
  min-width: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  // Long filenames are often a single unbroken token, so allow mid-word breaks
  overflow-wrap: anywhere;
`,et=R`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: ${e=>e.theme.borderRadii.md}; /* 4px */
  padding: ${e=>e.theme.space.xxs}; /* 4px */

  svg {
    color: ${({theme:e})=>d({theme:e,hue:"grey",shade:600})};
  }

  &:hover svg {
    color: ${({theme:e})=>d({theme:e,hue:"grey",shade:700})};
  }
`,tt=t(N)`
  ${et}
`,st=t(N).attrs({isLink:!0})`
  margin-top: ${e=>e.theme.space.sm}; /* 12px */
`,nt=t(c)`
  flex-shrink: 0;
`;function at({attachments:t,locale:n}){const{t:r}=s(),[o,l]=e.useState(!1),[i,u]=e.useState(()=>new Set),c=t.length>4,p=o||!c?t:t.slice(0,4),d=t.length-4,m=r("approval-requests.request.ticket-details.attachments.preview-file","Preview file"),h=r("approval-requests.request.ticket-details.attachments.download-file","Download file"),j=r("approval-requests.request.ticket-details.attachments.blocked-file","Blocked"),f=async e=>{const t=await fetch(e.content_url,{signal:AbortSignal.timeout?.call(AbortSignal,3e4)});if(!t.ok)throw new Error("Error fetching attachment");const s=await t.blob();return new Blob([s],{type:e.content_type})},b=async(e,t)=>{u(t=>new Set(t).add(e.id));try{await t()}finally{u(t=>{const s=new Set(t);return s.delete(e.id),s})}},q=e=>{setTimeout(()=>URL.revokeObjectURL(e),6e4)},x=(e,t)=>{const s=document.createElement("a");s.href=e,s.download=t,s.rel="noopener noreferrer",document.body.appendChild(s),s.click(),s.remove()},g=async e=>{let t;try{const s=await f(e);t=URL.createObjectURL(s),x(t,e.filename),q(t)}catch{t&&URL.revokeObjectURL(t),x(e.content_url,e.filename)}};return a.jsxs(Je,{children:[a.jsx(Ge,{isBold:!0,children:r("approval-requests.request.ticket-details.attachments.header","Attachments")}),a.jsx(Xe,{children:p.map(e=>{const t="malware_found"===e.malware_scan_status,s=(o=e.content_type,He.has(o?.toLowerCase()??""));var o;const l=i.has(e.id),u=We[function(e){const t=e?.toLowerCase()??"";return"application/pdf"===t?"pdf":t.startsWith("image/")?"image":"text/csv"===t||"application/vnd.ms-excel"===t||"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"===t?"spreadsheet":"application/vnd.ms-powerpoint"===t||"application/vnd.openxmlformats-officedocument.presentationml.presentation"===t?"presentation":"application/zip"===t||"application/x-zip-compressed"===t||"application/x-zip"===t?"zip":t.startsWith("text/")||"application/msword"===t||"application/vnd.openxmlformats-officedocument.wordprocessingml.document"===t?"document":"generic"}(e.content_type)];return a.jsxs(Ye,{children:[a.jsx(Ze,{"aria-hidden":"true",children:a.jsx(u,{})}),a.jsx(T,{content:r("approval-requests.request.ticket-details.attachments.added-by-tooltip","Added by {{addedBy}} on {{addedDate}}. File size {{fileSize}}.",{addedBy:e.created_by,addedDate:we(e.created_at,n),fileSize:ye(e.size,n)}),children:a.jsx(Qe,{children:e.filename})}),t?a.jsx(T,{content:r("approval-requests.request.ticket-details.attachments.blocked-file-tooltip","This file is unavailable because malware was detected"),children:a.jsx(nt,{hue:"red",children:j})}):a.jsxs(a.Fragment,{children:[s&&a.jsx(T,{content:m,children:a.jsx(tt,{isBasic:!0,isPill:!0,focusInset:!0,disabled:l,onClick:()=>b(e,()=>(async e=>{const t=window.open("","_blank");if(!t)return void await g(e);let s;t.opener=null;try{const n=await f(e);s=URL.createObjectURL(n),t.location.href=s,q(s)}catch{s&&URL.revokeObjectURL(s),t.location.href=e.content_url}})(e)),"aria-label":r("approval-requests.request.ticket-details.attachments.preview-file-aria-label","Preview file: {{fileName}}",{fileName:e.filename}),children:l?a.jsx(v,{size:"small"}):a.jsx(D,{"aria-hidden":"true"})})}),a.jsx(T,{content:h,children:a.jsx(tt,{isBasic:!0,isPill:!0,focusInset:!0,disabled:l,onClick:()=>b(e,()=>g(e)),"aria-label":r("approval-requests.request.ticket-details.attachments.download-file-aria-label","Download file: {{fileName}}",{fileName:e.filename}),children:l?a.jsx(v,{size:"small"}):a.jsx(B,{"aria-hidden":"true"})})})]})]},e.id)})}),c&&d>0&&(o?a.jsx(st,{onClick:()=>l(!1),"aria-label":r("approval-requests.request.ticket-details.attachments.show-less-aria-label","Show fewer attachments"),children:r("approval-requests.request.ticket-details.attachments.show-less","Show less")}):a.jsx(st,{onClick:()=>l(!0),"aria-label":r("approval-requests.request.ticket-details.attachments.show-more-aria-label","Show {{count}} more attachments",{count:d}),children:r("approval-requests.request.ticket-details.attachments.show-more","+{{count}} more",{count:d})}))]})}const rt=t($)`
  padding: ${e=>e.theme.space.md}; /* 20px */
  border: ${e=>e.theme.borders.sm}
    ${({theme:e})=>d({theme:e,hue:"grey",shade:300})};
  border-radius: ${e=>e.theme.borderRadii.md}; /* 4px */
`,ot=t(m)`
  margin-bottom: ${e=>e.theme.space.md}; /* 20px */
`,lt=t(m)`
  color: ${({theme:e})=>d({theme:e,hue:"grey",shade:600})};
`,it=t(c)`
  margin-inline-end: ${e=>e.theme.space.xxs}; /* 4px */
`,ut=t.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${e=>e.theme.space.md}; /* 20px */
  margin-top: ${e=>e.theme.space.md}; /* 20px */

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    grid-template-columns: repeat(2, 1fr);
  }
`;function ct({value:e}){const{t:t}=s();return Array.isArray(e)&&e.length>0?a.jsx(m,{children:e.map(e=>a.jsx(it,{hue:"grey",children:e},e))}):"boolean"==typeof e?a.jsx(m,{children:e?t("approval-requests.request.ticket-details.checkbox-value.yes","Yes"):t("approval-requests.request.ticket-details.checkbox-value.no","No")}):!e||Array.isArray(e)&&0===e.length?a.jsx(m,{children:"-"}):a.jsx(m,{children:e})}const pt={Low:"approval-requests.request.ticket-details.priority_low",Normal:"approval-requests.request.ticket-details.priority_normal",High:"approval-requests.request.ticket-details.priority_high",Urgent:"approval-requests.request.ticket-details.priority_urgent"};var dt=e.memo(function({ticket:e,attachments:t,locale:n}){const{t:r}=s(),o=pt[e.priority]?r(pt[e.priority],e.priority):e.priority;return a.jsxs(rt,{children:[a.jsx(ot,{isBold:!0,children:r("approval-requests.request.ticket-details.header","Ticket details")}),a.jsxs(ut,{children:[a.jsxs("div",{children:[a.jsx(lt,{children:r("approval-requests.request.ticket-details.requester","Requester")}),a.jsx(m,{children:e.requester.name})]}),a.jsxs("div",{children:[a.jsx(lt,{children:r("approval-requests.request.ticket-details.id","ID")}),a.jsx(m,{children:e.id})]}),a.jsxs("div",{children:[a.jsx(lt,{children:r("approval-requests.request.ticket-details.priority","Priority")}),a.jsx(m,{children:o})]}),e.custom_fields.map(e=>a.jsxs("div",{children:[a.jsx(lt,{children:e.title_in_portal}),a.jsx(ct,{value:e.value})]},String(e.id)))]}),t&&t.length>0&&a.jsx(at,{attachments:t,locale:n})]})});const mt=/[^A-Za-z0-9_-]/;function ht(e){if(0===e.length||mt.test(e))throw new Error(`Refusing to build an API path from unsafe id: ${e}`);return e}const jt="APPROVED",vt="REJECTED",ft=t.div`
  display: flex;
  flex-direction: row;
  gap: ${e=>e.theme.space.md}; /* 20px */
  margin-inline-start: ${e=>e.hasAvatar?"55px":"0"}; // avatar width + margin + border

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    flex-direction: ${e=>e.isSubmitButton?"row-reverse":"column"};
    gap: ${e=>4*e.theme.space.base}px; /* 16px */
  }
`,bt=t.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.lg}; /* 32px */

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    gap: ${e=>4*e.theme.space.base}px; /* 16px */
  }
`,qt=t.div`
  display: flex;
  gap: ${e=>4*e.theme.space.base}px; /* 16px */
  margin-top: ${e=>6*e.theme.space.base}px; /* 24px */
  align-items: flex-start;
`,xt=t.div`
  display: flex;
  flex-direction: column;
  flex: 1;
`;var gt=e.memo(function({approvalRequestId:t,approvalWorkflowInstanceId:n,setApprovalRequest:r,assigneeUser:o}){const{t:l}=s(),[i,u]=e.useState(""),[c,p]=e.useState(null),[d,m]=e.useState(!1),[h,j]=e.useState(!1),v=c!==vt||""!==i.trim(),f=h&&!v,b=e.useCallback(()=>{p(jt),j(!1)},[]),q=e.useCallback(()=>{p(vt),j(!1)},[]),x=e.useCallback(e=>{u(e.target.value)},[]),g=e.useCallback(()=>{p(null),u(""),j(!1)},[]),w=async()=>{if(j(!0),c&&v){m(!0);try{const e=c===jt?pe:de,s=await async function(e,t,s,n){const a=ht(e),r=ht(t);try{const e=await fetch("/api/v2/users/me.json");if(!e.ok)throw new Error("Error fetching current user data");const t=await e.json();return await fetch(`/api/v2/approval_workflow_instances/${encodeURIComponent(a)}/approval_requests/${encodeURIComponent(r)}/decision`,{method:"PATCH",headers:{"Content-Type":"application/json","X-CSRF-Token":t.user.authenticity_token},body:JSON.stringify({status:s,notes:n})})}catch(e){throw console.error("Error submitting approval decision:",e),e}}(n,t,e,i);if(!s.ok)throw new Error(`Failed to submit ${e} decision`);{const t=await s.json();r(t.approval_request);const n=e===pe?l("approval-requests.request.notification.approval-submitted","Approval submitted"):l("approval-requests.request.notification.denial-submitted","Denial submitted");K({type:"success",title:n,message:""})}}catch{K({type:"error",title:"Error submitting decision",message:"Please try again later"})}finally{m(!1)}}};if(c){const e=c===jt?l("approval-requests.request.approver-actions.additional-note-label","Additional note"):l("approval-requests.request.approver-actions.denial-reason-label","Reason for denial* (Required)"),t=Boolean(o?.photo?.content_url);return a.jsxs(bt,{children:[a.jsxs(P,{children:[a.jsx(P.Label,{children:e}),a.jsxs(qt,{children:[t&&a.jsx(F,{children:a.jsx("img",{alt:"Assignee avatar",src:o.photo.content_url??void 0})}),a.jsxs(xt,{children:[a.jsx(O,{minRows:5,value:i,onChange:x,disabled:d,validation:f?"error":void 0}),f&&a.jsx(P.Message,{validation:"error",children:l("approval-requests.request.approver-actions.denial-reason-validation","Enter a reason for denial")})]})]})]}),a.jsxs(ft,{hasAvatar:t,isSubmitButton:!0,children:[a.jsx(N,{isPrimary:!0,onClick:w,disabled:d,children:c===jt?l("approval-requests.request.approver-actions.submit-approval","Submit approval"):l("approval-requests.request.approver-actions.submit-denial","Submit denial")}),a.jsx(N,{onClick:g,disabled:d,children:l("approval-requests.request.approver-actions.cancel","Cancel")})]})]})}return a.jsxs(ft,{children:[a.jsx(N,{isPrimary:!0,onClick:b,children:l("approval-requests.request.approver-actions.approve-request","Approve request")}),a.jsx(N,{onClick:q,children:l("approval-requests.request.approver-actions.deny-request","Deny request")})]})});const wt=t(V)`
  margin-top: ${e=>e.theme.space.lg}; /* 32px */
`,yt=t(j)`
  &:visited {
    color: ${({theme:e})=>d({theme:e,hue:"blue",shade:600})};
  }
`;var kt=e.memo(function({organizations:e,helpCenterPath:t}){const{t:n}=s(),r=e.length>0?e[0]?.name:null;return r?a.jsxs(wt,{children:[a.jsx(yt,{href:t,children:r}),a.jsx(yt,{href:`${t}/approval_requests`,children:n("approval-requests.list.header","Approval requests")})]}):a.jsx(wt,{children:a.jsx(yt,{href:`${t}/approval_requests`,children:n("approval-requests.list.header","Approval requests")})})});const _t=()=>{const{t:e}=s();return{title:e("txt.approval_requests.clarification.title","Comments"),description:e("txt.approval_requests.clarification.description","Add notes or ask for additional information about this request"),comment_form_aria_label:e("txt.approval_requests.clarification.comment_form_aria_label","Enter a comment to ask for additional information about this approval request"),submit_button:e("txt.approval_requests.clarification.submit_button","Send"),cancel_button:e("txt.approval_requests.clarification.cancel_button","Cancel"),validation_empty_input:e("txt.approval_requests.clarification.validation_empty_comment_error","Enter a comment")}},Ct=500,$t="https://secure.gravatar.com/avatar/6d713fed56e4dd3e48f6b824b8789d7f?default=https%3A%2F%2Fassets.zendesk.com%2Fhc%2Fassets%2Fdefault_avatar.png&r=g",Rt=t($)`
  margin-top: ${({theme:e})=>e.space.xs};
  padding-top: ${({theme:e})=>e.space.md};
`,At=t(H)`
  max-width: 55px;
`,St=t(M)`
  margin-top: 10px;
  margin-left: 55px;
`,It=t(N)`
  margin: 10px;
`;function Lt({baseLocale:t,currentUserAvatarUrl:n,currentUserName:r,markAllCommentsAsRead:o,approvalRequestId:l,onUpdatedComments:i}){const{comment_form_aria_label:u,submit_button:c,cancel_button:p,validation_empty_input:d}=_t(),{submitComment:m,isLoading:h=!1}=(()=>{const[t,s]=e.useState(!1);return{submitComment:async(e,t)=>{s(!0);try{const s=await fetch("/api/v2/users/me.json");if(!s.ok)throw new Error("Error fetching current user data");const n=await s.json(),a=await fetch("/api/v2/approval_clarification_flow_messages",{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-Token":n.user.authenticity_token},body:JSON.stringify({approval_request_id:e,message:t})});if(!a.ok)throw new Error(`Failed to submit comment: ${a.status}`);return{success:!0,data:(await a.json()).clarification_flow_messages}}finally{s(!1)}},isLoading:t}})(),{buttonsContainerRef:j,comment:v,commentValidation:f,charLimitMessage:b,handleBlur:q,handleCancel:x,handleFocus:g,handleKeyDown:w,handleSubmit:y,handleChange:k,isInputFocused:_,textareaRef:C}=(({onSubmit:t,baseLocale:n,markAllCommentsAsRead:a,approvalRequestId:r})=>{const o=e.useRef(null),l=e.useRef(null),[i,u]=e.useState(""),[c,p]=e.useState(),[d,m]=e.useState(!1),[h,j]=e.useState(""),{t:v}=s(),f=()=>{u(""),p(void 0),j(""),m(!1),o.current?.blur()},b=e.useCallback(async()=>{if(!(i.trim().length>0))return p("error"),o.current?.focus(),!1;try{return await t(r,i),a(),f(),!0}catch(e){return console.error(e),!1}},[i,a,t]),q=e.useCallback(async e=>{const t=(e.ctrlKey||e.metaKey)&&"c"===e.key.toLowerCase(),s=(e.ctrlKey||e.metaKey)&&"a"===e.key.toLowerCase(),n=(e.ctrlKey||e.metaKey)&&"x"===e.key.toLowerCase(),a=(e.ctrlKey||e.metaKey)&&"z"===e.key.toLowerCase();!(i.length>=Ct)||["Backspace","Delete","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Tab","Enter","Escape","Home","End"].includes(e.key)||t||s||n||a?"Enter"===e.key&&!1===e.shiftKey?(e.preventDefault(),await b()):"Escape"===e.key&&(e.preventDefault(),f()):e.preventDefault()},[i.length,b]),x=e.useCallback(e=>{let t=e.target.value;t.length>Ct&&(t=t.substring(0,Ct)),u(t),m(!0);const s=Ct-t.length;if(s>=0&&s<=10){const e=new Intl.PluralRules(n).select(s);p("warning"),j(v(`txt.approval_requests.validation.characters_remaining.${e}`,{numCharacters:s,defaultValue:`${s} character${"one"===e?"":"s"} remaining`}))}else"warning"===c&&(p(void 0),j(""));"error"===c&&t.trim().length>0&&p(void 0)},[n,c,v]);return{textareaRef:o,buttonsContainerRef:l,charLimitMessage:h,comment:i,commentValidation:c,isInputFocused:d,setComment:u,handleBlur:e=>{const t=e?.relatedTarget;t&&l.current?.contains(t)||m(!1)},handleCancel:f,handleChange:x,handleFocus:()=>{m(!0)},handleKeyDown:q,handleSubmit:b}})({onSubmit:async(e,t)=>{const s=await m(e,t);s.success&&s.data&&i(s.data)},baseLocale:t,markAllCommentsAsRead:o,approvalRequestId:l});return a.jsxs(Rt,{gutters:!1,children:[a.jsxs(M,{children:[a.jsx(At,{children:a.jsx(F,{size:"small",children:a.jsx("img",{alt:r,src:n||$t})})}),a.jsx(H,{children:a.jsxs(P,{children:[a.jsx(W,{hidden:!0,children:u}),a.jsx(O,{ref:C,validation:f,minRows:_||v.trim().length>0?4:1,maxRows:4,value:v,onChange:k,onKeyDown:w,onBlur:q,onFocus:g}),a.jsx(J,{validation:f,children:"error"===f?d:"warning"===f?b:null})]})})]}),(_||v.trim().length>0)&&a.jsx(St,{ref:j,children:a.jsxs(H,{textAlign:"start",children:[a.jsx(N,{disabled:h,onClick:y,children:c}),a.jsx(It,{disabled:h,onClick:x,isBasic:!0,children:p})]})})]})}const Ut=(e,t)=>`zenGuide:approvalRequest:${e}:comment:${t.id}`;const zt=t.div`
  align-items: center;
  color: ${({theme:e})=>d({theme:e,hue:"red",shade:600})};
  display: flex;
  font-size: ${({theme:e})=>e.fontSizes.md};
  text-align: center;
  padding-top: ${({theme:e})=>e.space.sm};
  padding-bottom: ${({theme:e})=>e.space.xxs};

  &:before,
  &:after {
    content: "";
    flex: 1;
    border-bottom: 1px solid
      ${e=>d({theme:e.theme,hue:"red",shade:600})};
  }

  &:before {
    margin-right: 16px;
  }

  &:after {
    margin-left: 16px;
  }
`;function Et({unreadCount:e}){const{t:t}=s();return a.jsx(zt,{children:1===e?t("txt.approval_requests.clarification.new_comment_indicator","New comment"):t("txt.approval_requests.clarification.new_comments_indicator","New comments")})}const Tt=new Map;let Dt=null;const Bt=(t,s)=>{const n=e.useCallback(()=>{const e=t.current;if(!e)return;const n=Dt||(Dt=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting){const t=Tt.get(e.target);t&&(t(),Dt?.unobserve(e.target),Tt.delete(e.target))}})},{threshold:1}),Dt);Tt.set(e,s),n.observe(e)},[t,s]),a=e.useCallback(()=>{const e=t.current;e&&Dt&&(Dt.unobserve(e),Tt.delete(e))},[t]);e.useEffect(()=>(n(),()=>a()),[n,a])},Nt=t(ee)`
  color: ${({theme:e})=>d({theme:e,hue:"grey",shade:600})};
  align-self: center;
  justify-content: center;
  padding-top: 1px;
`;const Pt=({eventTime:t,locale:n})=>{const{t:r}=s(),o=e.useMemo(()=>function(e){return new Intl.DateTimeFormat(e,{hour:"numeric"}).resolvedOptions().hour12??!0}(n),[n]),l=new Date,i=new Date(t);if(isNaN(i.getTime()))return null;const u=G(l,i),c=X(l,i);if(u<0||u<60)return a.jsx(Nt,{children:(r("approval_request.clarification.timestamp_lessThanAMinuteAgo"),"< 1 minute ago")});if(c<60){const e=new Intl.PluralRules(n).select(c);return a.jsx(Nt,{children:(r("approval_request.clarification.timestamp_minutesAgo",{count:c,plural:e}),`${c} minute${"one"===e?"":"s"} ago`)})}const p=((e,t,s)=>e.toLocaleTimeString(t,{hour:"numeric",minute:"2-digit",hour12:s}))(i,n,o);if(Z(i,l))return a.jsx(Nt,{children:(r("approval_request.clarification.timestamp_todayAt",{time:p}),`Today at ${p}`)});if(((e,t)=>{const s=Q(t,1);return Z(e,s)})(i,l))return a.jsx(Nt,{children:(r("approval_request.clarification.timestamp_yesterdayAt",{time:p}),`Yesterday at ${p}`)});if(Y(i,l)){const e=((e,t)=>e.toLocaleDateString(t,{month:"short",day:"2-digit"}))(i,n);return a.jsx(Nt,{children:(r("approval_request.clarification.timestamp_dateAt",{date:e,time:p}),`${e} at ${p}`)})}const d=((e,t)=>e.toLocaleDateString(t,{month:"short",day:"2-digit",year:"numeric"}))(i,n);return a.jsx(Nt,{children:(r("approval_request.clarification.timestamp_dateAt",{date:d,time:p}),`${d} at ${p}`)})},Ft=t.div`
  position: relative;
  display: inline-block;
`,Ot=t.div`
  position: absolute;
  bottom: -3px;
  right: -3px;
  border-radius: 50%;
  width: 13px;
  height: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({theme:e})=>d({theme:e,hue:"grey",shade:100})};
  border: ${({theme:e})=>e.borders.sm};
`,Kt=t(te)`
  width: 9px;
  height: 9px;
  color: ${({theme:e})=>d({theme:e,hue:"grey",shade:900})};
`,Vt=({name:e,photoUrl:t,size:s})=>a.jsxs(Ft,{children:[a.jsx(F,{size:s,children:a.jsx("img",{alt:e,src:t||$t})}),a.jsx(Ot,{children:a.jsx(Kt,{})})]}),Mt=t.div`
  margin-top: ${({theme:e})=>e.space.sm};
`,Ht=t.div`
  margin-top: ${({theme:e})=>e.space.xs};
`,Wt=t(H)`
  max-width: 55px;
`,Jt=t.span`
  padding: 0px 6px;
`,Gt=t(H)`
  display: flex;
  flex-direction: row;
  align-items: start;
`,Xt=t(se)`
  width: ${({theme:e})=>e.space.xs};
  height: ${({theme:e})=>e.space.xs};
  color: ${({theme:e})=>d({theme:e,hue:"grey",shade:600})};
`;const Yt=e.memo(function({baseLocale:t,children:s,comment:n,commentKey:r,createdByUserId:o,markCommentAsVisible:l}){const i=e.useRef(null),{author:u,created_at:c}=n,{avatar:p,name:d,id:h}=u;Bt(i,()=>l(r));const j=o===h;return a.jsx(Mt,{ref:i,children:a.jsx($,{gutters:!1,children:a.jsxs(M,{children:[a.jsx(Wt,{children:j?a.jsx(Vt,{photoUrl:p,size:"small",name:d}):a.jsx(F,{size:"small",children:a.jsx("img",{alt:d,src:p||$t})})}),a.jsxs(H,{children:[a.jsx(M,{alignItems:"start",justifyContent:"start",children:a.jsxs(Gt,{children:[a.jsx(m,{isBold:!0,children:d}),a.jsx(Jt,{children:a.jsx(Xt,{})}),c&&a.jsx(Pt,{eventTime:c,locale:t})]})}),a.jsx(Ht,{children:s})]})]})})})}),Zt=t(re)`
  margin-top: ${({theme:e})=>e.space.md};
  padding: ${({theme:e})=>e.space.md} ${({theme:e})=>e.space.xl};
`,Qt=({approvalRequestId:t,commentCount:n,currentUserId:r,isTerminalStatus:o})=>{const{t:l}=s(),i=`nearLimitAlertDismissed_${r}_${t}`,[u,c]=e.useState(()=>"true"!==localStorage.getItem(i)),p=n>=40,d=n>=35&&n<40&&u,m=40-n,h=e.useCallback(()=>{localStorage.setItem(i,"true"),c(!1)},[i]);if(!o){if(p)return a.jsxs(Zt,{type:"info",children:[a.jsx(ne,{children:l("txt.approval_requests.clarification.max_comment_alert_title","Comment limit reached")}),l("txt.approval_requests.clarification.max_comment_alert_message","You can't add more comments, approvers can still approve or deny.")]});if(d)return a.jsxs(Zt,{type:"info",children:[a.jsx(ne,{children:l("txt.approval_requests.clarification.near_comment_limit_alert_title","Comment limit nearly reached")}),(l("txt.approval_requests.panel.single_approval_request.clarification.near_comment_limit_alert_message",{current_count:n,remaining_count:m}),`This request has ${n} of 40 comments available. You have ${m} remaining.`),a.jsx(ae,{onClick:h,"aria-label":l("txt.approval_requests.panel.single_approval_request.clarification.close_alert_button_aria_label","Close alert")})]})}return null},es=t.div`
  display: flex;
  flex-direction: column;
  border-top: ${({showCommentHeader:e,theme:t})=>e?`1px solid ${d({theme:t,hue:"grey",shade:200})}`:"none"};
  padding-top: 16px;
`,ts=t.div`
  flex: 1 1 auto;
`,ss=t(m)`
  padding: ${({theme:e})=>e.space.xxs} 0;
  overflow-wrap: break-word;
  white-space: normal;
`,ns=t.div`
  padding-bottom: 16px;
`,as=t(m)`
  padding-top: ${({theme:e})=>e.space.xxs};
  color: ${e=>oe("grey",600,e.theme)};
`;function rs({approvalRequestId:t,baseLocale:s,clarificationFlowMessages:n,createdByUserId:r,currentUserAvatarUrl:o,currentUserId:l,currentUserName:i,hasUserViewedBefore:u,status:c}){const p=_t(),[d,h]=e.useState(n),j=d&&d.length>0,v=!!c&&("withdrawn"===c||"approved"===c||"rejected"===c),f=!v&&d.length<40,b=!v||j,{unreadComments:q,firstUnreadCommentKey:x,markCommentAsVisible:g,markAllCommentsAsRead:w}=function({comments:t,currentUserId:s,approvalRequestId:n}){const a=window.localStorage,r=`readComments:${s}:${n}`,o=e.useCallback(()=>{try{const e=a.getItem(r);return e?JSON.parse(e):{}}catch{return{}}},[r,a]),l=e.useCallback(e=>{try{a.setItem(r,JSON.stringify(e))}catch{}},[r,a]),[i,u]=e.useState(()=>o());e.useEffect(()=>{u(o())},[n,o]);const c=e.useCallback(()=>{u(e=>{const t={...e};return Object.keys(t).forEach(e=>{t[e]?.visible&&(t[e]={...t[e],read:!0})}),l(t),t})},[l]),{unreadComments:p,firstUnreadCommentKey:d}=e.useMemo(()=>{const e=t.filter(e=>String(e.author.id)!==String(s)).filter(e=>{const t=Ut(n,e),s=i[t];return!s?.read});return{unreadComments:e,firstUnreadCommentKey:e[0]?Ut(n,e[0]):null}},[t,i,s,n]);return{firstUnreadCommentKey:d,markCommentAsVisible:e=>{const t={...i};t[e]?.visible||(t[e]={...t[e],visible:!0,read:t[e]?.read??!1},l(t),u(t))},markAllCommentsAsRead:c,unreadComments:p}}({comments:d,currentUserId:l,approvalRequestId:t});e.useEffect(()=>{const e=()=>{w()};return window.addEventListener("beforeunload",e),()=>{window.removeEventListener("beforeunload",e)}},[w]);const y=e.useCallback(e=>{h(e)},[]);return a.jsxs(es,{showCommentHeader:b,children:[b&&a.jsxs(ns,{children:[a.jsx(m,{isBold:!0,children:p.title}),f&&a.jsx(as,{children:p.description})]}),a.jsx(ts,{"data-testid":"comment-list-area",children:j&&d.map(e=>{const n=Ut(t,e),o=n===x,l=q.length;return a.jsxs(le.Fragment,{children:[!v&&l>0&&o&&u&&a.jsx(Et,{unreadCount:l}),a.jsx(ss,{children:a.jsx(Yt,{baseLocale:s,comment:e,commentKey:n,createdByUserId:r,markCommentAsVisible:g,children:e.message})},e.id)]},`${e.id}`)})}),a.jsx(Qt,{approvalRequestId:t,commentCount:d.length,currentUserId:l,isTerminalStatus:v}),f&&a.jsx(Lt,{baseLocale:s,currentUserAvatarUrl:o,currentUserName:i,markAllCommentsAsRead:w,approvalRequestId:t,onUpdatedComments:y})]})}const os=t.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-areas:
    "left right"
    "approverActions right"
    "clarification right";

  grid-gap: ${e=>e.theme.space.lg};
  margin-top: ${e=>e.theme.space.xl}; /* 40px */
  margin-bottom: ${e=>e.theme.space.lg}; /* 32px */

  @media (max-width: ${e=>e.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    grid-template-areas:
      "left"
      "right"
      "approverActions"
      "clarification";
    margin-bottom: ${e=>e.theme.space.xl};
  }
`,ls=t.div`
  display: flex;
  justify-content: center;
  align-items: center;
`,is=t.div`
  grid-area: left;

  & > *:first-child {
    margin-bottom: ${e=>4*e.theme.space.base}px; /* 16px */
  }

  & > *:not(:first-child) {
    margin-bottom: ${e=>e.theme.space.lg}; /* 32px */
  }

  & > *:last-child {
    margin-bottom: 0;
  }
`,us=t.div`
  grid-area: right;
`,cs=t.div`
  grid-area: clarification;
`,ps=t.div`
  grid-area: approverActions;
  margin-top: ${e=>e.theme.space.lg};
`,ds=t(m)`
  white-space: pre-wrap;
`;var ms=e.memo(function({approvalWorkflowInstanceId:t,approvalRequestId:s,baseLocale:n,helpCenterPath:r,organizations:o,userId:l,userAvatarUrl:i,userName:u}){const{approvalRequest:c,setApprovalRequest:p,errorFetchingApprovalRequest:d,isLoading:m}=function({approvalWorkflowInstanceId:t,approvalRequestId:s,enablePolling:n}){const[a,r]=e.useState(),[o,l]=e.useState(null),[i,u]=e.useState(!1),c=e.useRef(!0),p=!(a?.status&&("withdrawn"===a?.status||"approved"===a?.status||"rejected"===a?.status)),d=e.useCallback(async()=>{c.current&&u(!0);try{const e=await fetch(`/api/v2/approval_workflow_instances/${encodeURIComponent(ht(t))}/approval_requests/${encodeURIComponent(ht(s))}`);if(!e.ok)throw new Error("Error fetching approval request");{const t=await e.json();r(t.approval_request)}}catch(e){l(e)}finally{c.current&&(u(!1),c.current=!1)}},[s,t]);return e.useEffect(()=>{d()},[s,t]),e.useEffect(()=>{if(p){const e=setInterval(()=>{d()},1e4);return()=>{clearInterval(e)}}},[d,p]),{approvalRequest:a,errorFetchingApprovalRequest:o,isLoading:i,setApprovalRequest:r}}({approvalWorkflowInstanceId:t,approvalRequestId:s,enablePolling:!0}),{hasUserViewedBefore:h,markUserViewed:j}=function({approvalRequestId:t,currentUserId:s}){const n=void 0!==t,a=window.localStorage,r=`userViewedApproval:${s}:${t}`,o=e.useCallback(()=>{if(!n)return!1;try{return"true"===a.getItem(r)}catch{return!1}},[n,a,r]),[l,i]=e.useState(()=>o()),u=e.useCallback(()=>{if(n)try{a.setItem(r,"true"),i(!0)}catch{}},[n,a,r]);return e.useEffect(()=>{n&&i(o())},[t,s,o,n]),{hasUserViewedBefore:l,markUserViewed:u}}({approvalRequestId:c?.id,currentUserId:l});if(e.useEffect(()=>{const e=()=>{j()};return window.addEventListener("beforeunload",e),()=>{window.removeEventListener("beforeunload",e)}},[j]),d)throw d;if(m||!c)return a.jsx(ls,{children:a.jsx(v,{size:"64"})});const b=l===c.assignee_user.id&&"active"===c.status,q=void 0!==c?.clarification_flow_messages,x=c.message.replace(/\n{3,}/g,"\n\n");return a.jsxs(a.Fragment,{children:[a.jsx(kt,{helpCenterPath:r,organizations:o}),a.jsxs(os,{children:[a.jsxs(is,{children:[a.jsx(f,{isBold:!0,children:c.subject}),a.jsx(ds,{children:x}),c.ticket_details?a.jsx(dt,{ticket:c.ticket_details,attachments:c.attachments,locale:n}):c.attachments&&c.attachments.length>0&&a.jsx(at,{attachments:c.attachments,locale:n})]}),a.jsx(us,{children:c&&a.jsx(Me,{approvalRequest:c,baseLocale:n})}),b&&a.jsx(ps,{children:a.jsx(gt,{approvalWorkflowInstanceId:t,approvalRequestId:s,setApprovalRequest:p,assigneeUser:c.assignee_user})}),q&&a.jsx(cs,{children:a.jsx(rs,{approvalRequestId:c.id,baseLocale:n,clarificationFlowMessages:c.clarification_flow_messages,createdByUserId:c.created_by_user.id,currentUserAvatarUrl:i,currentUserId:l,currentUserName:u,hasUserViewedBefore:h,status:c.status},c?.clarification_flow_messages?.length)})]})]})});async function hs(e,t,s,n){const{baseLocale:r,locale:o}=s,l=b(n);q(r),await x(o,r,[C("approval-requests",e=>function(e){switch(e){case"./translations/locales/af.json":return import("approval-requests-translations").then(function(e){return e.a});case"./translations/locales/ar-x-pseudo.json":return import("approval-requests-translations").then(function(e){return e.b});case"./translations/locales/ar.json":return import("approval-requests-translations").then(function(e){return e.c});case"./translations/locales/az.json":return import("approval-requests-translations").then(function(e){return e.d});case"./translations/locales/be.json":return import("approval-requests-translations").then(function(e){return e.e});case"./translations/locales/bg.json":return import("approval-requests-translations").then(function(e){return e.f});case"./translations/locales/bn.json":return import("approval-requests-translations").then(function(e){return e.g});case"./translations/locales/bs.json":return import("approval-requests-translations").then(function(e){return e.h});case"./translations/locales/ca.json":return import("approval-requests-translations").then(function(e){return e.i});case"./translations/locales/cs.json":return import("approval-requests-translations").then(function(e){return e.j});case"./translations/locales/cy.json":return import("approval-requests-translations").then(function(e){return e.k});case"./translations/locales/da.json":return import("approval-requests-translations").then(function(e){return e.l});case"./translations/locales/de-de.json":return import("approval-requests-translations").then(function(e){return e.m});case"./translations/locales/de-x-informal.json":return import("approval-requests-translations").then(function(e){return e.n});case"./translations/locales/de.json":return import("approval-requests-translations").then(function(e){return e.o});case"./translations/locales/el.json":return import("approval-requests-translations").then(function(e){return e.p});case"./translations/locales/en-001.json":return import("approval-requests-translations").then(function(e){return e.q});case"./translations/locales/en-150.json":return import("approval-requests-translations").then(function(e){return e.r});case"./translations/locales/en-au.json":return import("approval-requests-translations").then(function(e){return e.s});case"./translations/locales/en-ca.json":return import("approval-requests-translations").then(function(e){return e.t});case"./translations/locales/en-gb.json":return import("approval-requests-translations").then(function(e){return e.u});case"./translations/locales/en-my.json":return import("approval-requests-translations").then(function(e){return e.v});case"./translations/locales/en-ph.json":return import("approval-requests-translations").then(function(e){return e.w});case"./translations/locales/en-se.json":return import("approval-requests-translations").then(function(e){return e.x});case"./translations/locales/en-us.json":return import("approval-requests-translations").then(function(e){return e.y});case"./translations/locales/en-x-dev.json":return import("approval-requests-translations").then(function(e){return e.z});case"./translations/locales/en-x-keys.json":return import("approval-requests-translations").then(function(e){return e.A});case"./translations/locales/en-x-obsolete.json":return import("approval-requests-translations").then(function(e){return e.B});case"./translations/locales/en-x-pseudo.json":return import("approval-requests-translations").then(function(e){return e.C});case"./translations/locales/en-x-test.json":return import("approval-requests-translations").then(function(e){return e.D});case"./translations/locales/es-419.json":return import("approval-requests-translations").then(function(e){return e.E});case"./translations/locales/es-ar.json":return import("approval-requests-translations").then(function(e){return e.F});case"./translations/locales/es-cl.json":return import("approval-requests-translations").then(function(e){return e.G});case"./translations/locales/es-es.json":return import("approval-requests-translations").then(function(e){return e.H});case"./translations/locales/es-mx.json":return import("approval-requests-translations").then(function(e){return e.I});case"./translations/locales/es-pe.json":return import("approval-requests-translations").then(function(e){return e.J});case"./translations/locales/es.json":return import("approval-requests-translations").then(function(e){return e.K});case"./translations/locales/et.json":return import("approval-requests-translations").then(function(e){return e.L});case"./translations/locales/eu.json":return import("approval-requests-translations").then(function(e){return e.M});case"./translations/locales/fa-af.json":return import("approval-requests-translations").then(function(e){return e.N});case"./translations/locales/fa.json":return import("approval-requests-translations").then(function(e){return e.O});case"./translations/locales/fi.json":return import("approval-requests-translations").then(function(e){return e.P});case"./translations/locales/fil.json":return import("approval-requests-translations").then(function(e){return e.Q});case"./translations/locales/fo.json":return import("approval-requests-translations").then(function(e){return e.R});case"./translations/locales/fr-ca.json":return import("approval-requests-translations").then(function(e){return e.S});case"./translations/locales/fr-dz.json":return import("approval-requests-translations").then(function(e){return e.T});case"./translations/locales/fr-mu.json":return import("approval-requests-translations").then(function(e){return e.U});case"./translations/locales/fr.json":return import("approval-requests-translations").then(function(e){return e.V});case"./translations/locales/ga.json":return import("approval-requests-translations").then(function(e){return e.W});case"./translations/locales/gl.json":return import("approval-requests-translations").then(function(e){return e.X});case"./translations/locales/he.json":return import("approval-requests-translations").then(function(e){return e.Y});case"./translations/locales/hi.json":return import("approval-requests-translations").then(function(e){return e.Z});case"./translations/locales/hr.json":return import("approval-requests-translations").then(function(e){return e._});case"./translations/locales/hu.json":return import("approval-requests-translations").then(function(e){return e.$});case"./translations/locales/hy.json":return import("approval-requests-translations").then(function(e){return e.a0});case"./translations/locales/id.json":return import("approval-requests-translations").then(function(e){return e.a1});case"./translations/locales/is.json":return import("approval-requests-translations").then(function(e){return e.a2});case"./translations/locales/it-ch.json":return import("approval-requests-translations").then(function(e){return e.a3});case"./translations/locales/it.json":return import("approval-requests-translations").then(function(e){return e.a4});case"./translations/locales/ja.json":return import("approval-requests-translations").then(function(e){return e.a5});case"./translations/locales/ka.json":return import("approval-requests-translations").then(function(e){return e.a6});case"./translations/locales/kk.json":return import("approval-requests-translations").then(function(e){return e.a7});case"./translations/locales/kl-dk.json":return import("approval-requests-translations").then(function(e){return e.a8});case"./translations/locales/km.json":return import("approval-requests-translations").then(function(e){return e.a9});case"./translations/locales/ko.json":return import("approval-requests-translations").then(function(e){return e.aa});case"./translations/locales/ku.json":return import("approval-requests-translations").then(function(e){return e.ab});case"./translations/locales/ky.json":return import("approval-requests-translations").then(function(e){return e.ac});case"./translations/locales/lt.json":return import("approval-requests-translations").then(function(e){return e.ad});case"./translations/locales/lv.json":return import("approval-requests-translations").then(function(e){return e.ae});case"./translations/locales/mk.json":return import("approval-requests-translations").then(function(e){return e.af});case"./translations/locales/mn.json":return import("approval-requests-translations").then(function(e){return e.ag});case"./translations/locales/ms.json":return import("approval-requests-translations").then(function(e){return e.ah});case"./translations/locales/mt.json":return import("approval-requests-translations").then(function(e){return e.ai});case"./translations/locales/my.json":return import("approval-requests-translations").then(function(e){return e.aj});case"./translations/locales/ne.json":return import("approval-requests-translations").then(function(e){return e.ak});case"./translations/locales/nl-be.json":return import("approval-requests-translations").then(function(e){return e.al});case"./translations/locales/nl.json":return import("approval-requests-translations").then(function(e){return e.am});case"./translations/locales/no.json":return import("approval-requests-translations").then(function(e){return e.an});case"./translations/locales/oc-es.json":return import("approval-requests-translations").then(function(e){return e.ao});case"./translations/locales/oc.json":return import("approval-requests-translations").then(function(e){return e.ap});case"./translations/locales/pl.json":return import("approval-requests-translations").then(function(e){return e.aq});case"./translations/locales/pt-br.json":return import("approval-requests-translations").then(function(e){return e.ar});case"./translations/locales/pt.json":return import("approval-requests-translations").then(function(e){return e.as});case"./translations/locales/ro-md.json":return import("approval-requests-translations").then(function(e){return e.at});case"./translations/locales/ro.json":return import("approval-requests-translations").then(function(e){return e.au});case"./translations/locales/ru.json":return import("approval-requests-translations").then(function(e){return e.av});case"./translations/locales/si.json":return import("approval-requests-translations").then(function(e){return e.aw});case"./translations/locales/sk.json":return import("approval-requests-translations").then(function(e){return e.ax});case"./translations/locales/sl.json":return import("approval-requests-translations").then(function(e){return e.ay});case"./translations/locales/sq.json":return import("approval-requests-translations").then(function(e){return e.az});case"./translations/locales/sr-me.json":return import("approval-requests-translations").then(function(e){return e.aA});case"./translations/locales/sr.json":return import("approval-requests-translations").then(function(e){return e.aB});case"./translations/locales/sv.json":return import("approval-requests-translations").then(function(e){return e.aC});case"./translations/locales/sw-ke.json":return import("approval-requests-translations").then(function(e){return e.aD});case"./translations/locales/ta.json":return import("approval-requests-translations").then(function(e){return e.aE});case"./translations/locales/th.json":return import("approval-requests-translations").then(function(e){return e.aF});case"./translations/locales/tr.json":return import("approval-requests-translations").then(function(e){return e.aG});case"./translations/locales/uk.json":return import("approval-requests-translations").then(function(e){return e.aH});case"./translations/locales/ur-pk.json":return import("approval-requests-translations").then(function(e){return e.aI});case"./translations/locales/ur.json":return import("approval-requests-translations").then(function(e){return e.aJ});case"./translations/locales/uz.json":return import("approval-requests-translations").then(function(e){return e.aK});case"./translations/locales/vi.json":return import("approval-requests-translations").then(function(e){return e.aL});case"./translations/locales/zh-cn.json":return import("approval-requests-translations").then(function(e){return e.aM});case"./translations/locales/zh-tw.json":return import("approval-requests-translations").then(function(e){return e.aN});default:return new Promise(function(t,s){("function"==typeof queueMicrotask?queueMicrotask:setTimeout)(s.bind(null,new Error("Unknown variable dynamic import: "+e)))})}}(`./translations/locales/${e}.json`)),_]),g.createRoot(e).render(a.jsx(w,{theme:k(),children:a.jsx(y,{helpCenterPath:l,children:a.jsx(ms,{...s,helpCenterPath:l})})}))}export{hs as renderApprovalRequest,ze as renderApprovalRequestList};
