import{o as e,t}from"./useQuery-gND5fu1a.js";import{an as n,cn as r,g as i,m as a,v as o,y as s}from"./index-B81azBzR.js";import{a as c,i as l,r as u,t as d}from"./KillsFilters-BzDd41pX.js";import{t as f}from"./KillsList-CCvUVLH3.js";import{t as p}from"./startOfWeek-B1_mG1QH.js";import{t as m}from"./subDays-DpR6aGP_.js";import{t as h}from"./subMonths-BCMja4rZ.js";import{f as g,n as _}from"./schema-types-DqLBzt85.js";import{t as v}from"./ErrorMessage-CUZZCirp.js";import{a as y}from"./WarhammerFormControls-CiM9IAWp.js";import{t as b}from"./useWindowDimensions-BncvsBRR.js";import{t as x}from"./killTime-CglQ2l4j.js";import{t as S}from"./WarhammerKillTabs-DFUgzDav.js";var C=r(n(),1),w=864e5,T=e=>e>w,E=(e,t,n)=>{if(!t)return[...e];let r=new Map;for(let t of e){let e=n(t);r.set(e,[...r.get(e)??[],t])}return[...r.values()].map(e=>e.reduce((e,t)=>t.total>e.total?t:e))},D=(e,t,n,r,i,a=6)=>{let o=t+a-r,s=n-i-a-r;return s<o?o:Math.min(Math.max(e,o),s)},O=a(),k=e`
  query GetActiveCharactersSeries(
    $from: DateTime!
    $to: DateTime!
    $career: CareerLineOperationFilterInput
    $realm: CareerRealmOperationFilterInput
  ) {
    activeCharactersSeries(
      from: $from
      to: $to
      where: { career: $career, realm: $realm }
    ) {
      hour
      order
      destruction
      total
    }
  }
`,A=e=>{let t=new Date,n=m(t,30),r=t;switch(e){case`last30m`:n=l(t,30);break;case`last1h`:n=l(t,60);break;case`last2h`:n=l(t,120);break;case`last4h`:n=l(t,240);break;case`last24h`:n=m(t,1);break;case`last7d`:n=m(t,7);break;case`last30d`:n=m(t,30);break;case`thisWeek`:n=p(t,{weekStartsOn:1});break;case`lastWeek`:n=p(u(t,1),{weekStartsOn:1}),r=p(t,{weekStartsOn:1});break;case`thisMonth`:n=c(t);break;case`lastMonth`:n=c(h(t,1)),r=c(t)}return{from:n,to:r}},j=({defaultPeriod:e=`all`})=>{let{t:n}=i([`common`,`components`]),{width:r}=b(),[a,o]=s(),c=a.get(`period`)||e,l=a.get(`timeZone`)===`local`?`local`:`altdorf`,u=C.useRef(null),d=C.useRef(null),f=C.useRef(null),p=C.useRef(null),[m,h]=C.useState(null),S=r<=480,w=S?360:720,j=S?76:145,M=S?{top:8,right:8,bottom:22,left:28}:{top:16,right:12,bottom:34,left:42},N=a.get(`activityCareer`),P=Object.values(_).includes(N)?N:void 0,F=a.get(`activityRealm`),I=Object.values(g).includes(F)?F:void 0,L=(e,t)=>{let n=new URLSearchParams(a),r=`activity${e}`;t===`all`||t===``?n.delete(r):n.set(r,t),o(n)},R=C.useMemo(()=>{let{from:e,to:t}=A(c);return{from:e.toISOString(),to:t.toISOString(),...P?{career:{eq:P}}:{},...I?{realm:{eq:I}}:{}}},[P,c,I]),{loading:ee,error:z,data:B}=t(k,{variables:R});C.useLayoutEffect(()=>{if(!m)return;let e=d.current,t=f.current,n=p.current;if(!e||!t||!n)return;let r=e.getBoundingClientRect(),i=t.getBoundingClientRect(),a=D(m.top,r.top,r.bottom,i.top,n.getBoundingClientRect().height);Math.abs(a-m.top)>.5&&h(e=>e&&e.index===m.index?{...e,top:a}:e)},[m,r]);let V=B?.activeCharactersSeries??[],H=T(Date.parse(R.to)-Date.parse(R.from)),U=C.useMemo(()=>E(V,H,e=>x(new Date(e.hour),l,`date`)),[V,H,l]),W=n(`components:killActivity.title`,{range:n(c===`all`?`components:killActivity.allTimeRange`:`components:killsFilters.${c}`)}),G=H?n(`components:killActivity.dailyPeak`):``,K=H?`${G}; `:``,q=(0,O.jsxs)(`div`,{className:`kill-activity-filters`,children:[(0,O.jsx)(y,{id:`kill-activity-career`,label:n(`components:killActivity.careerFilter`),value:P??`all`,options:[{value:`all`,label:n(`components:killActivity.allCareers`)},...Object.values(_).map(e=>({value:e,label:n(`enums:career.${e}`)}))],onChange:e=>L(`Career`,e)}),(0,O.jsx)(y,{id:`kill-activity-realm`,label:n(`components:killActivity.realmFilter`),value:I??`all`,options:[{value:`all`,label:n(`components:killActivity.allRealms`)},{value:g.Order,label:n(`components:killActivity.order`)},{value:g.Destruction,label:n(`components:killActivity.destruction`)},{value:g.Neutral,label:n(`components:killActivity.neutral`)}],onChange:e=>L(`Realm`,e)})]});if(ee)return(0,O.jsxs)(`div`,{className:`warhammer-window-panel kill-activity-panel mb-3`,children:[(0,O.jsxs)(`div`,{className:`kill-activity-heading`,children:[(0,O.jsx)(`h2`,{className:`is-size-5 has-text-weight-semibold mb-1`,children:W}),q]}),(0,O.jsx)(`progress`,{className:`progress`})]});if(z)return(0,O.jsxs)(`div`,{className:`warhammer-window-panel kill-activity-panel mb-3`,children:[(0,O.jsxs)(`div`,{className:`kill-activity-heading`,children:[(0,O.jsx)(`h2`,{className:`is-size-5 has-text-weight-semibold mb-1`,children:W}),q]}),(0,O.jsx)(v,{name:z.name,message:z.message})]});if(U.length===0)return(0,O.jsxs)(`div`,{className:`warhammer-window-panel kill-activity-panel mb-3`,children:[(0,O.jsxs)(`div`,{className:`kill-activity-heading`,children:[(0,O.jsx)(`h2`,{className:`is-size-5 has-text-weight-semibold mb-1`,children:W}),q]}),(0,O.jsx)(`p`,{children:n(`common:noResults`)})]});let J=w-M.left-M.right,Y=j-M.top-M.bottom,X=Math.max(1,...U.flatMap(e=>[e.order,e.destruction])),Z=e=>M.left+e/Math.max(U.length-1,1)*J,Q=e=>M.top+Y-e/X*Y,te=U.map((e,t)=>`${Z(t)},${Q(e.order)}`).join(` `),ne=U.map((e,t)=>`${Z(t)},${Q(e.destruction)}`).join(` `),re=[...new Set([0,Math.floor((U.length-1)/2),U.length-1])],$=(e,t)=>{let n=u.current;if(!n)return;let r=n.getBoundingClientRect(),i=Z(e)/w*r.width,a=Q(t)/j*r.height,o=Math.min(220,r.width-12);h({index:e,left:Math.max(6,Math.min(i-o/2,r.width-o-6)),top:a+12})};return(0,O.jsxs)(`section`,{ref:d,className:`warhammer-window-panel kill-activity-panel mb-3`,"aria-labelledby":`kill-activity-title`,children:[(0,O.jsxs)(`div`,{className:`kill-activity-heading`,children:[(0,O.jsx)(`h2`,{className:`is-size-5 has-text-weight-semibold mb-1`,id:`kill-activity-title`,children:W}),q]}),(0,O.jsx)(`p`,{className:`has-text-grey kill-activity-description`,children:n(`components:killActivity.description`)}),(0,O.jsxs)(`div`,{className:`kill-activity-legend`,"aria-hidden":`true`,children:[(0,O.jsx)(`span`,{className:`kill-activity-legend-order`}),n(`components:killActivity.order`),(0,O.jsx)(`span`,{className:`kill-activity-legend-destruction`}),n(`components:killActivity.destruction`)]}),(0,O.jsxs)(`div`,{ref:f,className:`kill-activity-chart-wrap`,children:[(0,O.jsxs)(`svg`,{ref:u,className:`kill-activity-chart`,viewBox:`0 0 ${w} ${j}`,role:`img`,"aria-label":n(H?`components:killActivity.dailyChartLabel`:`components:killActivity.chartLabel`),children:[[0,.5,1].map(e=>{let t=M.top+Y*(1-e),n=Math.round(X*e);return(0,O.jsxs)(`g`,{children:[(0,O.jsx)(`line`,{x1:M.left,x2:w-M.right,y1:t,y2:t,className:`kill-activity-gridline`}),(0,O.jsx)(`text`,{x:M.left-8,y:t+4,textAnchor:`end`,className:`kill-activity-axis-label`,children:n})]},e)}),(0,O.jsx)(`polyline`,{points:te,className:`kill-activity-line-order`,fill:`none`}),(0,O.jsx)(`polyline`,{points:ne,className:`kill-activity-line-destruction`,fill:`none`}),U.map((e,t)=>(0,O.jsxs)(`g`,{children:[(0,O.jsx)(`circle`,{cx:Z(t),cy:Q(e.order),r:`4`,className:`kill-activity-point-order`,tabIndex:0,"aria-label":`${x(new Date(e.hour),l,H?`chart`:`full`)}; ${K}${n(`components:killActivity.order`)}: ${e.order}; ${n(`components:killActivity.destruction`)}: ${e.destruction}; ${n(`components:killActivity.total`)}: ${e.total}`,onPointerEnter:()=>$(t,e.order),onFocus:()=>$(t,e.order),onPointerLeave:()=>h(null),onBlur:()=>h(null),children:(0,O.jsx)(`title`,{children:`${x(new Date(e.hour),l,H?`chart`:`full`)} — ${K}${n(`components:killActivity.order`)}: ${e.order}; ${K}${n(`components:killActivity.destruction`)}: ${e.destruction}; ${n(`components:killActivity.total`)}: ${e.total}`})}),(0,O.jsx)(`circle`,{cx:Z(t),cy:Q(e.destruction),r:`4`,className:`kill-activity-point-destruction`,tabIndex:0,"aria-label":`${x(new Date(e.hour),l,H?`chart`:`full`)}; ${K}${n(`components:killActivity.order`)}: ${e.order}; ${n(`components:killActivity.destruction`)}: ${e.destruction}; ${n(`components:killActivity.total`)}: ${e.total}`,onPointerEnter:()=>$(t,e.destruction),onFocus:()=>$(t,e.destruction),onPointerLeave:()=>h(null),onBlur:()=>h(null),children:(0,O.jsx)(`title`,{children:`${x(new Date(e.hour),l,H?`chart`:`full`)} — ${K}${n(`components:killActivity.order`)}: ${e.order}; ${K}${n(`components:killActivity.destruction`)}: ${e.destruction}; ${n(`components:killActivity.total`)}: ${e.total}`})})]},e.hour)),re.map(e=>{let t=`middle`;return e===0?t=`start`:e===U.length-1&&(t=`end`),(0,O.jsx)(`text`,{x:Z(e),y:j-5,textAnchor:t,className:`kill-activity-axis-label`,children:x(new Date(U[e].hour),l,H?`day`:`chart`)},e)})]}),m&&U[m.index]&&(0,O.jsxs)(`div`,{ref:p,className:`kill-activity-tooltip`,style:{left:m.left,top:m.top},role:`status`,children:[(0,O.jsx)(`strong`,{children:x(new Date(U[m.index].hour),l,H?`chart`:`full`)}),H&&(0,O.jsx)(`em`,{children:G}),(0,O.jsxs)(`span`,{children:[(0,O.jsx)(`i`,{className:`kill-activity-legend-order`}),n(`components:killActivity.order`),`:`,` `,U[m.index].order]}),(0,O.jsxs)(`span`,{children:[(0,O.jsx)(`i`,{className:`kill-activity-legend-destruction`}),n(`components:killActivity.destruction`),`:`,` `,U[m.index].destruction]}),(0,O.jsxs)(`span`,{children:[n(`components:killActivity.total`),`:`,` `,U[m.index].total]})]})]})]})},M=e`
  fragment KillResultFields on KillsConnection {
    nodes {
      id
      time
      position {
        zoneId
        zone {
          name
        }
      }
      scenario {
        id
        name
      }
      victim {
        level
        renownRank
        character {
          id
          career
          name
        }
        guild {
          id
          name
        }
      }
      attackers {
        level
        renownRank
        damagePercent
        character {
          id
          career
          name
        }
        guild {
          id
          name
        }
      }
    }
    pageInfo {
      hasNextPage
      endCursor
      hasPreviousPage
      startCursor
    }
  }
`,N=e`
  query GetKills(
    $first: Int
    $last: Int
    $before: String
    $after: String
    $time: DateTimeOperationFilterInput
    $zoneId: IdOperationFilterInput
    $damagePercent: UnsignedByteOperationFilterInput
  ) {
    kills(
      where: { time: $time, zoneId: $zoneId, damagePercent: $damagePercent }
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      totalCount
      ...KillResultFields
    }
  }
  ${M}
`,P=e`
  query GetKillsWithoutTotalCount(
    $first: Int
    $last: Int
    $before: String
    $after: String
    $time: DateTimeOperationFilterInput
    $zoneId: IdOperationFilterInput
    $damagePercent: UnsignedByteOperationFilterInput
  ) {
    kills(
      where: { time: $time, zoneId: $zoneId, damagePercent: $damagePercent }
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      ...KillResultFields
    }
  }
  ${M}
`,F=()=>{let{t:e}=i([`common`,`pages`]),[t,n]=s(),r=t.get(`period`)||`last7d`,a=t.get(`timeZone`)===`local`?`local`:`altdorf`;return(0,O.jsxs)(`div`,{className:`container is-max-widescreen mt-2 kills-page`,children:[(0,O.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,O.jsxs)(`ul`,{children:[(0,O.jsx)(`li`,{children:(0,O.jsx)(o,{to:`/`,children:e(`common:home`)})}),(0,O.jsx)(`li`,{className:`is-active`,children:(0,O.jsx)(o,{to:`/kills`,children:e(`pages:killsPage.title`)})})]})}),(0,O.jsx)(S,{active:`kills`}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(d,{defaultPeriod:`last7d`,showTimeZone:!0}),t.get(`zoneId`)&&(0,O.jsxs)(`p`,{className:`mb-4`,children:[e(`pages:killsPage.zoneFilter`,{zoneId:t.get(`zoneId`)}),` `,(0,O.jsx)(`button`,{className:`button is-small is-text`,type:`button`,onClick:()=>{let e=new URLSearchParams(t);e.delete(`zoneId`),n(e)},children:e(`pages:killsPage.clearZoneFilter`)})]}),(0,O.jsx)(j,{defaultPeriod:`last7d`}),(0,O.jsx)(`section`,{className:`warhammer-window-panel kills-results-panel`,children:(0,O.jsx)(f,{query:r===`all`?P:N,perPage:25,mobileCards:!0,defaultPeriod:`last7d`,timeZoneMode:a,title:e(`pages:killsPage.title`),showTotalCount:r!==`all`,description:r===`all`?e(`pages:killsPage.allTimeDescription`):void 0,includeZoneFilter:!0})})]})]})};export{F as Kills};