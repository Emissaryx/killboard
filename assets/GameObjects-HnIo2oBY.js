import{o as e,t}from"./useQuery-gND5fu1a.js";import{an as n,cn as r,g as i,h as a,m as o,v as s,y as c}from"./index-B81azBzR.js";import{p as l}from"./schema-types-DqLBzt85.js";import{t as u}from"./ErrorMessage-CUZZCirp.js";import{t as d}from"./QueryPagination-BeNLGtU0.js";import{i as f}from"./WarhammerFormControls-CiM9IAWp.js";import{t as p}from"./useWindowDimensions-BncvsBRR.js";import{c as m}from"./utils-BlX5oDq_.js";var h=r(n(),1),g=o(),_=e`
  query GetGameObjects(
    $first: Int
    $last: Int
    $before: String
    $after: String
    $where: GameObjectProtoFilterInput
    $order: [GameObjectProtoSortInput!]
  ) {
    gameObjects(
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
        modelName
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
`,v=e=>{let t=e.get(`query`)?.trim();return t?{name:{contains:t}}:{}},y=e=>[{name:e.get(`direction`)===`desc`?l.Desc:l.Asc},{id:l.Asc}],b=()=>{let[e,n]=(0,h.useState)(25),[r,o]=c(),[b,x]=(0,h.useState)(()=>new URLSearchParams(r)),{t:S}=i([`common`,`pages`,`components`]),{loading:C,error:w,data:T,refetch:E}=t(_,{variables:{first:e,where:v(r),order:y(r)}}),{width:D}=p(),O=D<=768;if((0,h.useEffect)(()=>{x(new URLSearchParams(r))},[r]),C)return(0,g.jsx)(`progress`,{className:`progress`});if(w)return(0,g.jsx)(u,{name:w.name,message:w.message});if(T?.gameObjects?.nodes==null)return(0,g.jsx)(u,{customText:S(`common:notFound`)});let{nodes:k,pageInfo:A}=T.gameObjects,j=r.get(`direction`)===`desc`?`desc`:`asc`,M=!!r.get(`query`)?.trim()||r.get(`direction`)===`desc`||r.has(`after`)||r.has(`before`)||!!b.get(`query`)?.trim();return(0,g.jsxs)(`div`,{className:`container is-max-desktop mt-2`,children:[(0,g.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,g.jsxs)(`ul`,{children:[(0,g.jsx)(`li`,{children:(0,g.jsx)(s,{to:`/`,children:S(`common:home`)})}),(0,g.jsx)(`li`,{className:`is-active`,children:(0,g.jsx)(s,{to:`/gameobjects`,children:S(`pages:gameObjects.title`)})})]})}),(0,g.jsx)(`form`,{className:`card mb-5`,onSubmit:e=>{e.preventDefault();let t=new URLSearchParams(b);t.delete(`after`),t.delete(`before`),o(t)},children:(0,g.jsxs)(`div`,{className:`card-content`,children:[(0,g.jsxs)(`div`,{className:`field mb-0`,children:[(0,g.jsx)(`label`,{className:`label`,htmlFor:`game-object-search`,children:S(`pages:gameObjects.search`)}),(0,g.jsxs)(`p`,{className:`control has-icons-left`,children:[(0,g.jsx)(`input`,{id:`game-object-search`,className:`input`,type:`search`,placeholder:S(`components:searchBox.placeholder`),value:b.get(`query`)??``,onChange:e=>{let t=new URLSearchParams(b);e.currentTarget.value?t.set(`query`,e.currentTarget.value):t.delete(`query`),x(t)}}),(0,g.jsx)(`span`,{className:`icon is-small is-left`,"aria-hidden":`true`,children:(0,g.jsx)(`i`,{className:`fas fa-search`})})]})]}),(0,g.jsxs)(`div`,{className:`is-flex is-justify-content-flex-end is-align-items-center is-flex-wrap-wrap gap-2 mt-4`,children:[(0,g.jsx)(f,{disabled:!M,onClick:()=>{let t=new URLSearchParams(r);[`query`,`direction`,`after`,`before`].forEach(e=>t.delete(e)),x(new URLSearchParams(t)),o(t),E({after:void 0,before:void 0,first:e,last:void 0,where:{},order:[{name:l.Asc},{id:l.Asc}]})}}),(0,g.jsx)(`button`,{className:`button is-primary`,type:`submit`,children:S(`pages:gameObjects.applyFilters`)})]})]})}),(0,g.jsx)(`div`,{className:`table-container`,children:(0,g.jsxs)(`table`,{className:a(`table`,`is-striped`,`is-hoverable`,O?`is-narrow`:`is-fullwidth`),children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`th`,{children:S(`pages:gameObjects.id`)}),(0,g.jsx)(`th`,{children:(0,g.jsxs)(`button`,{className:`button is-ghost is-small p-0 has-text-weight-bold`,type:`button`,onClick:()=>{let e=new URLSearchParams(r);e.delete(`after`),e.delete(`before`),e.set(`direction`,j===`asc`?`desc`:`asc`),o(e)},"aria-label":`${S(`pages:gameObjects.name`)}, ${j}`,children:[S(`pages:gameObjects.name`),(0,g.jsx)(`span`,{className:`ml-1`,"aria-hidden":`true`,children:j===`asc`?`↑`:`↓`})]})}),(0,g.jsx)(`th`,{className:`is-hidden-mobile`,children:S(`pages:gameObjects.model`)}),(0,g.jsx)(`th`,{children:S(`pages:gameObjects.locations`)})]})}),(0,g.jsx)(`tbody`,{children:k.map(e=>{let t=[...new Map(e.spawns.map(e=>e.zone).filter(e=>m(e.name)).map(e=>[e.id,e])).values()];return(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{className:`has-text-grey-light`,children:e.id}),(0,g.jsx)(`td`,{children:(0,g.jsx)(s,{to:`/gameobject/${e.id}`,children:e.name})}),(0,g.jsx)(`td`,{className:`is-hidden-mobile`,children:e.modelName||`—`}),(0,g.jsx)(`td`,{children:t.length?t.map(e=>e.name).join(`, `):`—`})]},e.id)})})]})}),(0,g.jsx)(d,{layout:`footer`,pageInfo:A,perPage:e,onPerPageChange:n,refetch:E})]})};export{b as GameObjects};