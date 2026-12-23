import{an as e,cn as t,g as n,h as r,m as i,v as a,y as o}from"./index-B81azBzR.js";import{o as s,t as c}from"./useQuery-gND5fu1a.js";import{t as l}from"./useWindowDimensions-BncvsBRR.js";import{f as u}from"./schema-types-DqLBzt85.js";import{n as d,t as f}from"./creatureFilterOptions-BQ42ZzcH.js";import{t as p}from"./ErrorMessage-CUZZCirp.js";import{t as m}from"./QueryPagination-BeNLGtU0.js";import{a as h,i as g,o as _,r as v}from"./WarhammerFormControls-CiM9IAWp.js";import{c as y,i as b,r as x}from"./utils-BlX5oDq_.js";var S=t(e(),1),C=i(),w=s`
  query GetCreatures(
    $first: Int
    $last: Int
    $before: String
    $after: String
    $where: CreatureFilterInput
  ) {
    creatures(
      first: $first
      last: $last
      before: $before
      after: $after
      where: $where
    ) {
      nodes {
        id
        name
        realm
        title
        spawns {
          zone {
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
  }
`,T=s`
  query GetCreaturesInLocation(
    $first: Int
    $last: Int
    $before: String
    $after: String
    $where: CreatureFilterInput!
    $locationId: ID!
  ) {
    creatures(
      first: $first
      last: $last
      before: $before
      after: $after
      where: { and: [$where, { zones: { some: { eq: $locationId } } }] }
    ) {
      nodes {
        id
        name
        realm
        title
        spawns {
          zone {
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
  }
`,E=e=>{let t=e.get(`name`);return t?{name:{contains:t}}:{}},D=new Set(d),O=f.filter(e=>y(e.name)),k=e=>e!=null&&D.has(e),A=e=>e!=null&&O.some(t=>t.id===e),j=e=>{let t=e.get(`location`);return A(t)?t:void 0},M=e=>{let t=e.get(`realm`),n=e.get(`role`);return{...E(e),...Object.values(u).includes(t)?{realm:{eq:t}}:{},...k(n)?{title:{eq:n}}:{}}},N=new Set(O.filter((e,t,n)=>n.findIndex(t=>t.name===e.name)!==t).map(e=>e.name)),P=()=>{let[e,t]=(0,S.useState)(50),[i,s]=o(),[f,E]=(0,S.useState)(i.get(`name`)??``),{t:D}=n([`common`,`pages`,`enums`]),k=j(i),{loading:A,error:P,data:F,refetch:I}=c(k?T:w,{variables:{first:e,where:M(i),...k?{locationId:k}:{}}}),{width:L}=l(),R=L<=768;(0,S.useEffect)(()=>{E(i.get(`name`)??``)},[i]);let z=(0,S.useCallback)((t,n)=>{let r=new URLSearchParams(i);n===`all`||n===``?r.delete(t):r.set(t,n);let a=j(r);s(r),!!k==!!a&&I({after:void 0,before:void 0,first:e,last:void 0,where:M(r),...a?{locationId:a}:{}})},[k,e,I,i,s]),B=!!i.get(`name`)||!!i.get(`realm`)||!!i.get(`role`)||!!i.get(`location`)||e!==50,V=()=>{let e=new URLSearchParams(i);[`name`,`realm`,`role`,`location`,`after`,`before`].forEach(t=>e.delete(t)),E(``),t(50),s(e),k||I({after:void 0,before:void 0,first:50,last:void 0,where:{}})};(0,S.useEffect)(()=>{let e=f.trim();if(e===(i.get(`name`)??``))return;let t=window.setTimeout(()=>z(`name`,e),300);return()=>window.clearTimeout(t)},[f,i,z]);let H=F?.creatures?.nodes??[],U=F?.creatures?.pageInfo,W=[{value:`all`,label:D(`pages:creatures.allRealms`)},{value:u.Order,label:D(`common:realmOrder`)},{value:u.Destruction,label:D(`common:realmDestruction`)},{value:u.Neutral,label:D(`common:realmNeutral`)}],G=[{value:`all`,label:D(`pages:creatures.allRoles`)},...d.map(e=>({value:e,label:b(e)}))],K=[{value:`all`,label:D(`pages:creatures.allLocations`)},...O.map(e=>({value:e.id,label:N.has(e.name)?`${e.name} (#${e.id})`:e.name}))];return(0,C.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,C.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,C.jsxs)(`ul`,{children:[(0,C.jsx)(`li`,{children:(0,C.jsx)(a,{to:`/`,children:D(`common:home`)})}),(0,C.jsx)(`li`,{className:`is-active`,children:(0,C.jsx)(a,{to:`/creatures`,children:D(`pages:creatures.title`)})})]})}),(0,C.jsx)(v,{className:`creature-filter-shell`,children:(0,C.jsxs)(`div`,{className:`creature-filter-grid`,children:[(0,C.jsx)(`form`,{className:`creature-name-filter`,onSubmit:e=>{e.preventDefault(),z(`name`,f)},children:(0,C.jsx)(_,{id:`creature-name`,label:D(`pages:creatures.search`),value:f,onChange:E,placeholder:D(`pages:creatures.search`),type:`search`})}),(0,C.jsx)(h,{id:`creature-realm`,label:D(`pages:creatures.realm`),value:i.get(`realm`)??`all`,options:W,onChange:e=>z(`realm`,e)}),(0,C.jsx)(h,{id:`creature-role`,label:D(`pages:creatures.role`),value:i.get(`role`)??`all`,options:G,onChange:e=>z(`role`,e)}),(0,C.jsx)(h,{id:`creature-location`,label:D(`pages:creatures.location`),value:i.get(`location`)??`all`,options:K,onChange:e=>z(`location`,e)}),(0,C.jsx)(`div`,{className:`warhammer-filter-actions`,children:(0,C.jsx)(g,{disabled:!B,onClick:V})})]})}),A&&(0,C.jsx)(`progress`,{className:`progress`,"aria-label":D(`pages:creatures.loading`)}),P&&!F&&(0,C.jsx)(p,{name:P.name,message:P.message}),!A&&!P&&F?.creatures?.nodes==null&&(0,C.jsx)(p,{customText:D(`common:notFound`)}),!A&&F?.creatures?.nodes!=null&&(0,C.jsx)(`div`,{className:`table-container`,children:(0,C.jsxs)(`table`,{className:r(`table`,`is-striped`,`is-hoverable`,R?`is-narrow`:`is-fullwidth`),children:[(0,C.jsx)(`thead`,{children:(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`th`,{children:D(`pages:creatures.id`)}),(0,C.jsx)(`th`,{children:D(`pages:creatures.name`)}),(0,C.jsx)(`th`,{children:D(`pages:creatures.realm`)}),(0,C.jsx)(`th`,{children:D(`pages:creatures.role`)}),(0,C.jsx)(`th`,{children:D(`pages:creatures.location`)})]})}),(0,C.jsxs)(`tbody`,{children:[H.length===0&&(0,C.jsx)(`tr`,{children:(0,C.jsx)(`td`,{colSpan:5,className:`has-text-centered py-4`,children:D(`common:noResults`)})}),H.map(e=>{let t=[...new Set(e.spawns.map(e=>e.zone?.name).filter(e=>!!e&&y(e)))],n=x(e.title),r=b(e.title);return(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`td`,{children:e.id}),(0,C.jsx)(`td`,{children:(0,C.jsx)(a,{to:`/creature/${e.id}`,children:e.name})}),(0,C.jsxs)(`td`,{children:[e.realm===u.Order&&(0,C.jsxs)(`span`,{className:`icon-text`,children:[(0,C.jsx)(`figure`,{className:`image is-24x24 m-0 mr-1`,children:(0,C.jsx)(`img`,{src:`/images/icons/scenario/order.png`,width:24,height:24,alt:D(`common:realmOrder`)})}),D(`common:realmOrder`)]}),e.realm===u.Destruction&&(0,C.jsxs)(`span`,{className:`icon-text`,children:[(0,C.jsx)(`figure`,{className:`image is-24x24 m-0 mr-1`,children:(0,C.jsx)(`img`,{src:`/images/icons/scenario/destruction.png`,width:24,height:24,alt:D(`common:realmDestruction`)})}),D(`common:realmDestruction`)]}),e.realm==null&&D(`common:realmNeutral`)]}),(0,C.jsx)(`td`,{children:r&&(0,C.jsxs)(`span`,{className:`icon-text`,children:[n&&(0,C.jsx)(`figure`,{className:`image is-24x24 m-0 mr-1`,children:(0,C.jsx)(`img`,{src:n,width:24,height:24,alt:``})}),r]})}),(0,C.jsx)(`td`,{children:t.length>0&&(0,C.jsxs)(`span`,{children:[t[0],t.length>1&&` (+${t.length-1})`]})})]},e.id)})]})]})}),!A&&U&&(0,C.jsx)(m,{layout:`footer`,pageInfo:U,perPage:e,onPerPageChange:t,refetch:I})]})};export{P as Creatures};