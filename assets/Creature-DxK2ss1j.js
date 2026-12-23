import{C as e,E as t,an as n,b as r,cn as i,g as a,m as o,v as s,y as c}from"./index-B81azBzR.js";import{a as l,o as u,t as d}from"./useQuery-gND5fu1a.js";import{t as f}from"./ErrorMessage-CUZZCirp.js";import{t as p}from"./MapFallback-Bz93XB00.js";import{c as m,o as h,u as g}from"./utils-BlX5oDq_.js";import{a as _,l as v,t as y}from"./ZoneOverviewMap-CxDs07kO.js";import{n as b}from"./schema-types-DqLBzt85.js";import{t as x}from"./QueryPagination-BeNLGtU0.js";import{t as S}from"./GoldPrice-Bv5Gaifa.js";import{a as C,i as w,o as T}from"./WarhammerFormControls-CiM9IAWp.js";import{t as E}from"./WarhammerScrollPane-B-e7xrAd.js";/* empty css                               */import{t as D}from"./ZoneLink-cMp8EmW9.js";var O=i(n(),1),k=o(),A=u`
  query GetCreatureZoneMap($id: ID!) {
    zone(id: $id) {
      id
      ...ZoneMapPoints
    }
  }
  ${_}
`,j=[`creatureSpawns`,`chapters`,`warcamps`,`publicQuestsOrder`,`publicQuestsDestruction`,`publicQuestsNeutral`,`objectives`,`keeps`,`landmarks`],M=({zoneId:e,mapSetup:t,positions:n})=>{let{data:r}=d(A,{variables:{id:e}}),i=r?.zone,a=(0,O.useMemo)(()=>v(i?.mapPoints??[],i?.id??e),[i,e]);return(0,k.jsx)(y,{zoneId:e,mapSetup:t,points:a,layers:j,spawnPoints:n})},N=u`
  query GetVendorItemsFromCreature(
    $creatureId: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    creature(id: $creatureId) {
      id
      vendorItems(first: $first, last: $last, before: $before, after: $after) {
        totalCount
        edges {
          cursor
        }
        nodes {
          count
          item {
            id
            name
            iconUrl
            careerRestriction
          }
          price
          requiredItems {
            count
            item {
              id
              name
              iconUrl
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
    }
  }
`,P=e=>t.is(e)?[...new Set(e.errors.flatMap(({path:e})=>{if(!e)return[];let t=e.indexOf(`nodes`),n=e[t+1];return t!==-1&&typeof n==`number`?[n]:[]}))].toSorted((e,t)=>e-t):[],F=({creatureId:e})=>{let[t,n]=(0,O.useState)(25),[r,i]=c(),o=r.get(`vendorItemsQuery`)??``,u=r.get(`vendorItemsCareer`)??``,p=Number(r.get(`vendorItemsPage`)??0),m=Number.isSafeInteger(p)&&p>0?p:0,h=Object.values(b).includes(u)?u:``,[g,_]=(0,O.useState)(null),v=(0,O.useRef)(null),y=l(),{t:D}=a([`common`,`components`]),{loading:A,error:j,data:M,refetch:F,variables:I}=d(N,{variables:{creatureId:e,first:t,after:r.get(`vendorItemsAfter`)??void 0,before:r.get(`vendorItemsBefore`)??void 0},errorPolicy:`all`}),L=JSON.stringify([e,I.after,I.before,I.first,I.last]),R=M?.creature?.vendorItems,z=j!=null&&R?.nodes==null&&R?.edges!=null;if((0,O.useEffect)(()=>{if(!z||!R?.edges||v.current===L)return;v.current=L;let t=P(j),n=new Set(t),{edges:r}=R,i=[],a=0;for(let e of t)e<r.length&&(e>a&&i.push({start:a,end:e}),a=Math.max(a,e+1));if(a<r.length&&i.push({start:a,end:r.length}),n.size===0){_({key:L,status:`failed`,items:[],skipped:0});return}_({key:L,status:`loading`,items:[],skipped:n.size});let o=!1;return(async()=>{try{let t=await Promise.all(i.map(({start:t,end:n})=>{let i=n-t,a=I.before?{creatureId:e,first:void 0,last:i,after:void 0,before:n<r.length?r[n]?.cursor:I.before}:{creatureId:e,first:i,last:void 0,before:void 0,after:t>0?r[t-1]?.cursor:I.after};return y.query({query:N,variables:a,fetchPolicy:`no-cache`,errorPolicy:`all`})})),a=[];for(let e of t){let t=e.data?.creature?.vendorItems?.nodes;if(!t||e.error)throw Error(`Could not recover valid vendor item entries.`);a.push(...t.filter(e=>e?.item!=null))}o||_({key:L,status:`done`,items:a,skipped:n.size})}catch{o||_({key:L,status:`failed`,items:[],skipped:n.size})}})(),()=>{o=!0}},[y,L,e,j,z,I.after,I.before,R?.edges]),A&&!M)return(0,k.jsx)(`progress`,{className:`progress`});if(j&&!R)return(0,k.jsx)(f,{name:j.name,message:j.message});if(!R)return(0,k.jsx)(f,{customText:D(`common:notFound`)});let{nodes:B,pageInfo:V,totalCount:H}=R,U=g?.key===L?g:null;if(z&&U?.status!==`done`&&U?.status!==`failed`)return(0,k.jsx)(`progress`,{className:`progress`});let W=U?.status===`done`?U.items:(B??[]).filter(e=>e?.item!=null),G=W.filter(e=>{let t=e.item.name.toLocaleLowerCase().includes(o.trim().toLocaleLowerCase()),n=h===``||e.item.careerRestriction.length===0||e.item.careerRestriction.includes(h);return t&&n}),K=H===0?0:m+1,q=Math.min(m+t,H),J=e=>{let n=new URLSearchParams(r);if(e?.after)n.set(`vendorItemsAfter`,String(e.after)),n.delete(`vendorItemsBefore`),n.set(`vendorItemsPage`,String(m+t));else if(e?.before){n.set(`vendorItemsBefore`,String(e.before)),n.delete(`vendorItemsAfter`);let r=Math.max(0,m-t);r===0?n.delete(`vendorItemsPage`):n.set(`vendorItemsPage`,String(r))}else n.delete(`vendorItemsAfter`),n.delete(`vendorItemsBefore`),n.delete(`vendorItemsPage`);return i(n),F(e)},Y=(e,t)=>{let n=new URLSearchParams(r);t.trim()?n.set(e,t):n.delete(e),i(n,{replace:e===`vendorItemsQuery`})},X=!!o.trim()||u!==``||r.has(`vendorItemsAfter`)||r.has(`vendorItemsBefore`)||r.has(`vendorItemsPage`),Z=()=>{let e=new URLSearchParams(r);[`vendorItemsQuery`,`vendorItemsCareer`,`vendorItemsAfter`,`vendorItemsBefore`,`vendorItemsPage`].forEach(t=>e.delete(t)),i(e),_(null)};return(0,k.jsxs)(k.Fragment,{children:[U?.status===`done`&&U.skipped>0&&(0,k.jsx)(`div`,{className:`notification is-warning is-light py-2 px-3`,children:D(`components:itemVendors.skippedData`,{count:U.skipped})}),j&&U?.status!==`done`&&(0,k.jsx)(`div`,{className:`notification is-warning`,children:D(`components:itemVendors.incompleteData`)}),(0,k.jsxs)(`div`,{className:`vendor-items-filter`,children:[(0,k.jsx)(T,{id:`vendor-item-filter`,label:D(`components:itemVendors.filterItems`),value:o,onChange:e=>Y(`vendorItemsQuery`,e),type:`search`}),(0,k.jsx)(C,{id:`vendor-item-career-filter`,label:D(`components:itemVendors.careerFilter`),value:h,onChange:e=>Y(`vendorItemsCareer`,e),options:[{value:``,label:D(`components:itemVendors.allCareers`)},...Object.values(b).map(e=>({value:e,label:D(`enums:career.${e}`)}))]})]}),(0,k.jsx)(`div`,{className:`is-flex is-justify-content-flex-end mt-2`,children:(0,k.jsx)(w,{disabled:!X,onClick:Z})}),W.length>0&&(0,k.jsx)(E,{className:`vendor-items-scroll`,viewportClassName:`vendor-items-viewport`,ariaLabel:D(`components:itemVendors.item`),scrollUpLabel:D(`pages:characterPage.scrollUp`),scrollDownLabel:D(`pages:characterPage.scrollDown`),style:{height:`60vh`},children:(0,k.jsxs)(`table`,{className:`table is-striped is-fullwidth mb-0`,children:[(0,k.jsx)(`thead`,{children:(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{style:{position:`sticky`,top:0,zIndex:1,backgroundColor:`#15171a`},children:D(`components:itemVendors.item`)}),(0,k.jsx)(`th`,{style:{position:`sticky`,top:0,zIndex:1,backgroundColor:`#15171a`},children:D(`components:itemVendors.price`)})]})}),(0,k.jsx)(`tbody`,{children:G.map(e=>(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`td`,{children:(0,k.jsxs)(`span`,{className:`icon-text`,children:[(0,k.jsx)(`figure`,{className:`image is-24x24 mx-1`,children:(0,k.jsx)(`img`,{src:e.item.iconUrl,alt:`Item Icon`})}),(0,k.jsx)(s,{to:`/item/${e.item.id}`,className:`mr-1`,children:e.item.name}),`x`,e.count]})}),(0,k.jsxs)(`td`,{children:[(0,k.jsx)(S,{price:e.price}),e.requiredItems.map(e=>(0,k.jsxs)(`span`,{className:`icon-text`,children:[(0,k.jsx)(`figure`,{className:`image is-24x24 mx-1`,children:(0,k.jsx)(`img`,{src:e.item.iconUrl,alt:`Item Icon`})}),(0,k.jsx)(s,{to:`/item/${e.item.id}`,className:`mr-1`,children:e.item.name}),`x`,e.count]},e.item.id))]})]},e.item.id))})]})}),W.length>0&&G.length===0&&(0,k.jsx)(`p`,{className:`py-3`,role:`status`,children:D(`common:noResults`)}),(0,k.jsxs)(`div`,{className:`is-flex is-flex-wrap-wrap is-justify-content-space-between is-align-items-center mt-2 pt-2`,style:{borderTop:`1px solid rgba(255, 255, 255, 0.12)`,gap:`0.75rem`},children:[(0,k.jsx)(`p`,{className:`mb-0 is-size-7 has-text-grey`,"aria-live":`polite`,children:D(`components:itemVendors.range`,{start:K,end:q,total:H})}),(0,k.jsx)(x,{layout:`footer`,pageInfo:V,totalCount:H,refetch:J,perPage:t,onPerPageChange:e=>{n(e);let t=new URLSearchParams(r);[`vendorItemsAfter`,`vendorItemsBefore`,`vendorItemsPage`].forEach(e=>t.delete(e)),i(t)}})]})]})},I=u`
  query GetCreature($id: ID!) {
    creature(id: $id) {
      id
      name
      realm
      spawns {
        id
        position {
          x
          y
          zone {
            id
            name
          }
          mapSetup {
            nwCornerX
            nwCornerY
            seCornerX
            seCornerY
          }
        }
      }
      questsStarter {
        id
        name
        minLevel
        xp
        gold
        type {
          isEpic
          isGroup
          isNone
          isPlayerKill
          isRvR
          isTome
          isTravel
        }
        repeatableType
      }
      vendorItems {
        totalCount
      }
    }
  }
`,L=(e,t)=>e?t===`ASC`?`ascending`:`descending`:`none`,R=({tab:t})=>{let{t:n}=a([`common`,`pages`]),{id:i,zoneId:o}=e(),[l,u]=c(),{loading:_,error:v,data:y}=d(I,{variables:{id:i}});if(_)return(0,k.jsx)(`progress`,{className:`progress`});if(v)return(0,k.jsx)(f,{name:v.name,message:v.message});let b=y?.creature;if(b==null)return(0,k.jsx)(f,{customText:n(`common:notFound`)});let x=b.spawns.reduce((e,t)=>{let{zone:n,mapSetup:r}=t.position;if(n!=null&&m(n.name)){let t=e.get(n.id)?.[1];e.set(n.id,[n,h(r)?r:t])}return e},new Map),C=[...x.keys()],w=o&&x.has(o)?o:C[0];if(o!=null&&!x.has(o))return(0,k.jsx)(r,{to:w?`/creature/${i}/zone/${w}`:`/creature/${i}`,replace:!0});let T=w?x.get(w)?.[0]:void 0,E=w?x.get(w)?.[1]:void 0,O=b.questsStarter.length>0,A=(b.vendorItems?.totalCount??0)>0,j=t??(O?`quests`:void 0)??(A?`vendorItems`:void 0),N=l.get(`sort`),P=l.get(`direction`)===`DESC`?`DESC`:`ASC`,R=[...b.questsStarter];(N===`minLevel`||N===`xp`||N===`gold`)&&R.sort((e,t)=>{let n=e[N]-t[N];return P===`ASC`?n:-n});let z=e=>{let t=new URLSearchParams(l),n=N===e&&P===`ASC`?`DESC`:`ASC`;t.set(`sort`,e),t.set(`direction`,n),u(t)},B=(e,t)=>{let n=N===e;return(0,k.jsxs)(`button`,{className:`button is-ghost p-0 has-text-weight-bold`,type:`button`,"aria-label":`${t}${n?`, ${P===`ASC`?`ascending`:`descending`}`:``}`,onClick:()=>z(e),children:[(0,k.jsx)(`span`,{className:`creature-quest-sort-label-full`,children:t}),(0,k.jsx)(`span`,{className:`creature-quest-sort-label-short`,children:e===`minLevel`?`Lvl`:t}),n&&(0,k.jsx)(`span`,{className:`ml-1`,children:P===`ASC`?`▲`:`▼`})]})},V=(0,k.jsx)(`div`,{className:`card mb-5`,children:(0,k.jsxs)(`div`,{className:`card-content`,children:[C.length>1?(0,k.jsx)(`div`,{className:`tabs is-small mb-4`,children:(0,k.jsx)(`ul`,{children:C.map(e=>(0,k.jsx)(`li`,{className:o===e?`is-active`:``,children:(0,k.jsx)(s,{to:`/creature/${i}/zone/${e}`,children:x.get(e)?.[0].name||n(`pages:creature.zoneId`,{zoneId:e})})},e))})}):T!=null&&(0,k.jsx)(`p`,{className:`is-size-5 is-family-secondary has-text-info mb-4`,children:(0,k.jsx)(D,{id:T.id,name:T.name})}),T!=null&&E!=null&&(0,k.jsx)(`div`,{className:j==null?`map-only-viewport-fit`:void 0,style:{width:`100%`,maxWidth:j==null?`min(640px, calc(100vw - 4rem), max(280px, calc(100vh - 26rem)))`:`640px`,margin:`0 auto`},children:(0,k.jsx)(M,{zoneId:T.id,mapSetup:E,positions:b.spawns.filter(e=>e.position.zone?.id===T.id).map(e=>e.position)})}),b.spawns.length===0&&(0,k.jsx)(`div`,{className:`notification is-dark mb-0`,children:n(`pages:creature.noSpawnLocations`)}),b.spawns.length>0&&(T==null||E==null)&&(0,k.jsx)(p,{zoneId:T?.id,zoneName:T?.name,mapUnavailableText:n(`pages:creature.mapUnavailable`),markersUnavailableText:n(`pages:creature.mapMarkersUnavailable`)},T?.id??`unmapped`)]})}),H=(0,k.jsx)(`div`,{className:`card mb-5`,children:(0,k.jsxs)(`div`,{className:`card-content`,children:[(0,k.jsx)(`p`,{className:`is-size-4 is-family-secondary has-text-info`,children:n(`pages:creature.questsStarter`)}),(0,k.jsx)(`div`,{className:`table-container`,children:(0,k.jsxs)(`table`,{className:`table is-fullwidth is-striped is-hoverable is-narrow creature-quests-table`,children:[(0,k.jsx)(`thead`,{children:(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{children:n(`pages:quests.name`)}),(0,k.jsx)(`th`,{"aria-sort":L(N===`minLevel`,P),children:B(`minLevel`,n(`pages:quests.minLevel`))}),(0,k.jsx)(`th`,{"aria-sort":L(N===`xp`,P),children:B(`xp`,n(`pages:quests.xp`))}),(0,k.jsx)(`th`,{"aria-sort":L(N===`gold`,P),children:B(`gold`,n(`pages:quests.gold`))})]})}),(0,k.jsx)(`tbody`,{children:R.map(e=>(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`td`,{className:`creature-quest-name-cell`,children:(0,k.jsxs)(s,{className:`creature-quest-name`,to:`/quest/${e.id}`,title:e.name,children:[(0,k.jsx)(`span`,{className:`icon has-text-info mr-1`,children:(0,k.jsx)(`img`,{src:`/images/icons/${g(e.type,e.repeatableType)}`,alt:`Quest Type`})}),(0,k.jsx)(`span`,{className:`creature-quest-name-text`,children:e.name})]})}),(0,k.jsx)(`td`,{children:e.minLevel}),(0,k.jsx)(`td`,{children:e.xp.toLocaleString()}),(0,k.jsx)(`td`,{children:(0,k.jsx)(`span`,{className:`creature-quest-gold`,children:(0,k.jsx)(S,{price:e.gold})})})]},e.id))})]})})]})}),U=V;return j===`quests`?U=(0,k.jsxs)(`div`,{className:`columns is-multiline is-variable is-4 mx-0`,children:[(0,k.jsx)(`div`,{className:`column is-12-desktop is-5-widescreen`,children:V}),(0,k.jsx)(`div`,{className:`column is-12-desktop is-7-widescreen`,children:H})]}):j===`vendorItems`&&(U=(0,k.jsxs)(`div`,{className:`columns is-multiline is-variable is-4 mx-0`,children:[(0,k.jsx)(`div`,{className:`column is-12-desktop is-5-widescreen`,children:V}),(0,k.jsx)(`div`,{className:`column is-12-desktop is-7-widescreen`,children:(0,k.jsx)(`section`,{className:`warhammer-window-panel creature-vendor-panel mb-5`,"aria-label":n(`pages:creature.vendorItems`),children:(0,k.jsx)(F,{creatureId:i})})})]})),(0,k.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,k.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,k.jsxs)(`ul`,{children:[(0,k.jsx)(`li`,{children:(0,k.jsx)(s,{to:`/`,children:n(`common:home`)})}),(0,k.jsx)(`li`,{children:(0,k.jsx)(s,{to:`/creatures`,children:n(`common:creatures`)})}),(0,k.jsx)(`li`,{className:`is-active`,children:(0,k.jsx)(s,{to:`/creature/${i}`,children:b.name||n(`pages:creature.creatureId`,{creatureId:i})})})]})}),(0,k.jsx)(`div`,{className:`card mb-5`,children:(0,k.jsx)(`div`,{className:`card-content`,children:(0,k.jsx)(`p`,{className:`is-size-4 is-family-secondary has-text-info`,children:b.name})})}),(0,k.jsx)(`div`,{className:`tabs`,children:(0,k.jsxs)(`ul`,{children:[O&&(0,k.jsx)(`li`,{className:j===`quests`?`is-active`:``,children:(0,k.jsxs)(s,{to:`/creature/${i}/quests`,children:[(0,k.jsx)(`img`,{src:`/images/corner_icons/ea_icon_corner_quest.png`,alt:`Quest Icon`,width:24,height:24,className:`px-1`}),n(`pages:creature.questsStarter`),` (`,b.questsStarter.length,`)`]})}),A&&(0,k.jsx)(`li`,{className:j===`vendorItems`?`is-active`:``,children:(0,k.jsxs)(s,{to:`/creature/${i}/vendorItems`,children:[(0,k.jsx)(`img`,{src:`/images/corner_icons/ea_icon_corner_merchant.png`,alt:`Merchant Icon`,width:24,height:24,className:`px-1`}),n(`pages:creature.vendorItems`),` (`,b.vendorItems?.totalCount,`)`]})})]})}),U]})};export{R as Creature};