import{an as e,cn as t,g as n,h as r,m as i,v as a,y as o}from"./index-B81azBzR.js";import{o as s,t as c}from"./useQuery-gND5fu1a.js";import{t as l}from"./useWindowDimensions-BncvsBRR.js";import{f as u,p as d,u as f}from"./schema-types-DqLBzt85.js";import{t as p}from"./ErrorMessage-CUZZCirp.js";import{t as m}from"./GoldPrice-Bv5Gaifa.js";import{t as h}from"./ItemPopupTrigger-Do3IkO4E.js";import{u as g}from"./utils-BlX5oDq_.js";import{t as _}from"./QueryPagination-BeNLGtU0.js";import{a as v,i as y,o as b,r as x}from"./WarhammerFormControls-CiM9IAWp.js";var S=t(e(),1),C=i(),w=[`name`,`minLevel`,`maxLevel`,`type`,`repeatability`,`realm`],T=e=>w.some(t=>!!e.get(t))||!!e.get(`after`)||!!e.get(`before`),E=new Intl.NumberFormat(`en-US`),D=s`
  query GetQuests(
    $first: Int
    $last: Int
    $before: String
    $after: String
    $where: QuestFilterInput
    $order: [QuestSortInput!]
  ) {
    quests(
      first: $first
      last: $last
      before: $before
      after: $after
      where: $where
      order: $order
    ) {
      nodes {
        id
        name
        minLevel
        type {
          isGroup
          isTravel
          isTome
          isRvR
          isPlayerKill
          isEpic
        }
        repeatableType
        xp
        gold
        choiceCount
        rewardsChoice {
          count
          item {
            id
            iconUrl
            name
          }
        }
        rewardsGiven {
          count
          item {
            id
            iconUrl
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
`,O=e=>{let t=e.get(`name`);return t?{name:{contains:t}}:{}},k=e=>{let t=e.get(`minLevel`),n=e.get(`maxLevel`),r=t===null||t===``?void 0:Number(t),i=n===null||n===``?void 0:Number(n),a=r!==void 0&&Number.isInteger(r)&&r>=0&&r<=40,o=i!==void 0&&Number.isInteger(i)&&i>=0&&i<=40;return!a&&!o?{}:{minLevel:{...a?{gte:r}:{},...o?{lte:i}:{}}}},A={epic:`isEpic`,group:`isGroup`,playerKill:`isPlayerKill`,rvr:`isRvR`,tome:`isTome`,travel:`isTravel`},j=e=>{let t=e.get(`type`);return!t||!(t in A)?{}:{type:{eq:{[A[t]]:!0}}}},M=e=>{let t=e.get(`repeatability`);return Object.values(f).includes(t)?{repeatableType:{eq:t}}:{}},N=e=>{let t=e.get(`realm`);return Object.values(u).includes(t)?{realm:{eq:t}}:{}},P=e=>{let t=e.get(`sort`);if(t!==`minLevel`&&t!==`xp`&&t!==`gold`)return[];let n=e.get(`direction`)===`DESC`?d.Desc:d.Asc;return[{[t]:n}]},F=(e,t)=>e.get(`sort`)===t?e.get(`direction`)===`DESC`?`descending`:`ascending`:`none`,I=e=>({...O(e),...k(e),...j(e),...M(e),...N(e)}),L=()=>{let[e,t]=o(),[i,s]=(0,S.useState)(25),[d,O]=(0,S.useState)(()=>new URLSearchParams(e)),{t:k}=n([`common`,`components`,`pages`,`enums`]);(0,S.useEffect)(()=>{O(new URLSearchParams(e))},[e]);let{loading:A,error:j,data:M,refetch:N}=c(D,{variables:{first:i,where:I(e),order:P(e)}}),{width:L}=l(),R=L<=768,z=e=>{let t=new URLSearchParams(d);for(let[n,r]of Object.entries(e))r===``||r===`all`?t.delete(n):t.set(n,r);O(t)},B=n=>{n.preventDefault();let r=new URLSearchParams(d),a=w.some(t=>(r.get(t)??``)!==(e.get(t)??``));a&&(r.delete(`after`),r.delete(`before`)),t(r),a&&N({first:i,last:void 0,after:void 0,before:void 0,where:I(r),order:P(r)})},V=()=>{let n=new URLSearchParams(e);[...w,`after`,`before`].forEach(e=>n.delete(e)),O(new URLSearchParams(n)),t(n),N({first:i,last:void 0,after:void 0,before:void 0,where:I(n),order:P(n)})},H=n=>{let r=e.get(`sort`)===n,i=`ASC`;r&&e.get(`direction`)!==`ASC`?i=`ASC`:r&&(i=`DESC`);let a=new URLSearchParams(e);a.set(`sort`,n),a.set(`direction`,i),t(a)},U=(t,n)=>{let r=e.get(`sort`)===t,i=r?e.get(`direction`)??`ASC`:void 0;return(0,C.jsxs)(`button`,{className:`button is-ghost p-0 has-text-weight-bold`,type:`button`,"aria-label":`${n}${i?`, ${i===`ASC`?`ascending`:`descending`}`:``}`,onClick:()=>H(t),children:[n,r&&(0,C.jsx)(`span`,{className:`ml-1`,children:i===`ASC`?`▲`:`▼`})]})};if(A)return(0,C.jsx)(`progress`,{className:`progress`});if(j)return(0,C.jsx)(p,{name:j.name,message:j.message});if(M?.quests?.nodes==null)return(0,C.jsx)(p,{customText:k(`common:notFound`)});let W=M.quests.nodes,{pageInfo:G}=M.quests;return(0,C.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,C.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,C.jsxs)(`ul`,{children:[(0,C.jsx)(`li`,{children:(0,C.jsx)(a,{to:`/`,children:k(`common:home`)})}),(0,C.jsx)(`li`,{className:`is-active`,children:(0,C.jsx)(`div`,{className:`ml-2`,children:k(`pages:quests.title`)})})]})}),(0,C.jsx)(`form`,{onSubmit:B,children:(0,C.jsxs)(x,{className:`quest-filter-panel`,children:[(0,C.jsxs)(`div`,{className:`quest-filter-grid`,children:[(0,C.jsx)(b,{id:`quest-search`,label:k(`pages:quests.search`),type:`search`,inputMode:`search`,placeholder:k(`components:searchBox.placeholder`),value:d.get(`name`)??``,onChange:e=>z({name:e})}),(0,C.jsx)(b,{id:`quest-min-level`,label:k(`pages:quests.minLevel`),inputMode:`numeric`,value:d.get(`minLevel`)??``,onChange:e=>{let t=Number(e);(e===``||Number.isInteger(t)&&t>=0&&t<=40)&&z({minLevel:e})}}),(0,C.jsx)(b,{id:`quest-max-level`,label:k(`pages:quests.maxLevel`),inputMode:`numeric`,value:d.get(`maxLevel`)??``,onChange:e=>{let t=Number(e);(e===``||Number.isInteger(t)&&t>=0&&t<=40)&&z({maxLevel:e})}}),(0,C.jsx)(v,{id:`quest-type`,label:k(`pages:quests.type`),value:d.get(`type`)??`all`,options:[{value:`all`,label:k(`pages:quests.allTypes`)},...[`group`,`travel`,`tome`,`rvr`,`playerKill`,`epic`].map(e=>({value:e,label:k(`pages:quests.typeOptions.${e}`)}))],onChange:e=>z({type:e})}),(0,C.jsx)(v,{id:`quest-repeatability`,label:k(`pages:quests.repeatability`),value:d.get(`repeatability`)??`all`,options:[{value:`all`,label:k(`pages:quests.allRepeatability`)},{value:f.None,label:k(`pages:quests.repeatabilityOptions.none`)},{value:f.Done,label:k(`pages:quests.repeatabilityOptions.done`)},{value:f.Weekly,label:k(`pages:quests.repeatabilityOptions.weekly`)}],onChange:e=>z({repeatability:e})}),(0,C.jsx)(v,{id:`quest-realm`,label:k(`pages:quests.realm`),value:d.get(`realm`)??`all`,options:[{value:`all`,label:k(`pages:quests.allRealms`)},{value:u.Order,label:k(`common:realmOrder`)},{value:u.Destruction,label:k(`common:realmDestruction`)},{value:u.Neutral,label:k(`common:realmNeutral`)}],onChange:e=>z({realm:e})})]}),(0,C.jsx)(`p`,{className:`quest-realm-note`,children:k(`pages:quests.realmNote`)}),(0,C.jsxs)(`div`,{className:`quest-filter-actions`,children:[(0,C.jsx)(y,{disabled:!T(e)&&!T(d),onClick:V}),(0,C.jsx)(`button`,{className:`button is-small`,type:`submit`,children:k(`pages:items.applyFilters`)})]})]})}),(0,C.jsx)(`div`,{className:`table-container`,children:(0,C.jsxs)(`table`,{className:r(`table`,`is-striped`,`is-hoverable`,R?`is-narrow`:`is-fullwidth`,`quest-results-table`),children:[(0,C.jsx)(`thead`,{children:(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`th`,{children:k(`pages:quests.name`)}),(0,C.jsx)(`th`,{"aria-sort":F(e,`minLevel`),children:U(`minLevel`,k(`pages:quests.minLevel`))}),(0,C.jsx)(`th`,{align:`right`,"aria-sort":F(e,`xp`),children:U(`xp`,k(`pages:quests.xp`))}),(0,C.jsx)(`th`,{align:`right`,id:`table_gold`,"aria-sort":F(e,`gold`),children:U(`gold`,k(`pages:quests.gold`))}),(0,C.jsx)(`th`,{children:k(`pages:quests.given`)}),(0,C.jsx)(`th`,{children:k(`pages:quests.choice`)})]})}),(0,C.jsx)(`tbody`,{children:W.map(e=>(0,C.jsxs)(`tr`,{children:[(0,C.jsx)(`td`,{children:(0,C.jsx)(a,{to:`/quest/${e.id}`,children:(0,C.jsxs)(`div`,{className:`icon-text`,children:[(0,C.jsx)(`span`,{className:`icon has-text-info`,children:(0,C.jsx)(`img`,{src:`/images/icons/${g(e.type,e.repeatableType)}`,alt:`Quest Type`})}),(0,C.jsx)(`span`,{children:e.name})]})})}),(0,C.jsx)(`td`,{children:E.format(e.minLevel)}),(0,C.jsx)(`td`,{align:`right`,children:E.format(e.xp)}),(0,C.jsx)(`td`,{align:`right`,"aria-labelledby":`table_gold`,children:(0,C.jsx)(m,{price:e.gold})}),(0,C.jsxs)(`td`,{children:[(0,C.jsx)(`div`,{className:`mb-2 is-flex`,children:e.rewardsGiven.slice(0,5).map(t=>(0,C.jsx)(`div`,{children:(0,C.jsx)(h,{itemId:t.item.id,placement:`top-start`,children:(0,C.jsx)(`div`,{children:(0,C.jsx)(a,{to:`/item/${t.item.id}`,children:(0,C.jsx)(`figure`,{className:`image is-32x32`,children:(0,C.jsxs)(`div`,{style:{position:`relative`},children:[(0,C.jsx)(`img`,{style:{left:0,position:`absolute`,top:0},src:t.item.iconUrl,alt:t.item.name}),t.count>1&&(0,C.jsx)(`div`,{className:`has-text-white`,style:{position:`absolute`,right:4,top:0},children:t.count})]})})})})})},`${e.id}-${t.item.id}`))}),e.rewardsGiven.length>5&&(0,C.jsxs)(`div`,{children:[e.rewardsGiven.length-5,` other items`]})]}),(0,C.jsxs)(`td`,{children:[e.choiceCount>0&&e.rewardsChoice.length>0&&(0,C.jsxs)(`div`,{children:[`Choose `,e.choiceCount]}),(0,C.jsx)(`div`,{className:`mb-2 is-flex`,children:e.rewardsChoice.slice(0,5).map(t=>(0,C.jsx)(`div`,{children:(0,C.jsx)(h,{itemId:t.item.id,placement:`top-start`,children:(0,C.jsx)(`div`,{children:(0,C.jsx)(a,{to:`/item/${t.item.id}`,children:(0,C.jsx)(`figure`,{className:`image is-32x32`,children:(0,C.jsxs)(`div`,{style:{position:`relative`},children:[(0,C.jsx)(`img`,{style:{left:0,position:`absolute`,top:0},src:t.item.iconUrl,alt:t.item.name}),t.count>1&&(0,C.jsx)(`div`,{className:`has-text-white`,style:{position:`absolute`,right:4,top:0},children:t.count})]})})})})})},`${e.id}-${t.item.id}`))}),e.rewardsChoice.length>5&&(0,C.jsxs)(`div`,{children:[e.rewardsChoice.length-5,` other items`]})]})]},e.id))})]})}),(0,C.jsx)(_,{layout:`footer`,pageInfo:G,perPage:i,onPerPageChange:s,refetch:N})]})};export{L as Quests};