import{o as e,t}from"./useQuery-gND5fu1a.js";import{an as n,cn as r,g as i,h as a,m as o,v as s,y as c}from"./index-B81azBzR.js";import{f as l,p as u}from"./schema-types-DqLBzt85.js";import{t as d}from"./GuildHeraldry-C9Zg2Bia.js";import{t as f}from"./ErrorMessage-CUZZCirp.js";import{t as p}from"./QueryPagination-BeNLGtU0.js";import{i as m}from"./WarhammerFormControls-CiM9IAWp.js";import{t as h}from"./WarhammerPanel-Bhv5t_jR.js";import{t as g}from"./useWindowDimensions-BncvsBRR.js";var _=r(n(),1),v=o(),y=e`
  query GuildRegister(
    $first: Int
    $after: String
    $before: String
    $last: Int
    $where: GuildFilterInput
    $order: [GuildInfoSortInput!]
  ) {
    guilds(
      first: $first
      after: $after
      before: $before
      last: $last
      where: $where
      order: $order
    ) {
      nodes {
        id
        name
        realm
        level
        heraldry {
          emblemDetails {
            id
          }
          patternDetails {
            id
          }
          primaryColor {
            id
          }
          secondaryColor {
            id
          }
          shape
        }
        leader {
          id
          name
        }
        members {
          totalCount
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
`,b=25,x=[25,50],S=[`guildAfter`,`guildBefore`,`guildPage`,`guildPerPage`],C=e=>e===l.Order||e===l.Destruction||e===l.Neutral?e:void 0,w=e=>{let t={},n=e.get(`name`)?.trim(),r=C(e.get(`realm`)),i=Number(e.get(`minLevel`)),a=Number(e.get(`maxLevel`));return n&&(t.name={contains:n}),r&&(t.realm={eq:r}),(i>0||a>0)&&(t.level={...i>0?{gte:i}:{},...a>0?{lte:a}:{}}),t},T=e=>{let t={name:u.Asc};switch(e){case`name-desc`:return[{name:u.Desc}];case`level-desc`:return[{level:u.Desc},t];case`level-asc`:return[{level:u.Asc},t];case`members-desc`:return[{memberCount:u.Desc},t];case`members-asc`:return[{memberCount:u.Asc},t];default:return[t]}},E=()=>{let{t:e}=i([`common`,`pages`]),[n,r]=c(),o=n.toString(),[u,C]=(0,_.useState)(()=>new URLSearchParams(n)),E=Number(n.get(`guildPerPage`)),D=x.includes(E)?E:b,O=Number(n.get(`guildPage`)),k=Number.isSafeInteger(O)&&O>0?O:0,{width:A}=g(),j=A<=768;(0,_.useEffect)(()=>{C(new URLSearchParams(o))},[o]),(0,_.useEffect)(()=>{if(!new URLSearchParams(o).has(`guildPerPage`)||x.includes(E))return;let e=new URLSearchParams(o);e.delete(`guildPerPage`),S.slice(0,3).forEach(t=>e.delete(t)),r(e,{replace:!0})},[E,o,r]);let M=(0,_.useMemo)(()=>({where:w(n),order:T(n.get(`sort`)),after:n.get(`guildAfter`)??void 0,before:n.get(`guildBefore`)??void 0}),[o,D]),{loading:N,error:P,data:F,refetch:I}=t(y,{variables:{...M,first:D}}),L=(e,t)=>{C(n=>{let r=new URLSearchParams(n);return t&&(e!==`sort`||t!==`name-asc`)?r.set(e,t):r.delete(e),r})},R=e=>{let t=Number(e.get(`guildPerPage`));return!!e.get(`name`)?.trim()||e.has(`realm`)&&e.get(`realm`)!==``||e.has(`minLevel`)&&e.get(`minLevel`)!==``||e.has(`maxLevel`)&&e.get(`maxLevel`)!==``||(e.get(`sort`)??`name-asc`)!==`name-asc`||S.slice(0,3).some(t=>e.has(t))||e.has(`guildPerPage`)&&t!==b},z=R(n)||R(u),B=()=>{let e=new URLSearchParams(n);[`name`,`realm`,`minLevel`,`maxLevel`,`sort`,...S].forEach(t=>e.delete(t)),C(new URLSearchParams(e)),r(e)},V=e=>{e.preventDefault();let t=new URLSearchParams(u);S.slice(0,3).forEach(e=>t.delete(e)),r(t)},H=e=>{let t=new URLSearchParams(n),i=Number(e?.first);if(x.includes(i)&&i!==D)i===b?t.delete(`guildPerPage`):t.set(`guildPerPage`,String(i)),S.slice(0,3).forEach(e=>t.delete(e));else if(e?.after)t.set(`guildAfter`,String(e.after)),t.delete(`guildBefore`),t.set(`guildPage`,String(k+D));else if(e?.before){t.set(`guildBefore`,String(e.before)),t.delete(`guildAfter`);let n=Math.max(0,k-D);n===0?t.delete(`guildPage`):t.set(`guildPage`,String(n))}else S.slice(0,3).forEach(e=>t.delete(e));return r(t),I(e)};if(P)return(0,v.jsx)(f,{name:P.name,message:P.message});let U=F?.guilds?.nodes??[],W=F?.guilds?.pageInfo;return(0,v.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,v.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,v.jsxs)(`ul`,{children:[(0,v.jsx)(`li`,{children:(0,v.jsx)(s,{to:`/`,children:e(`common:home`)})}),(0,v.jsx)(`li`,{children:(0,v.jsx)(s,{to:`/guilds`,children:e(`pages:guildRegister.guilds`)})}),(0,v.jsx)(`li`,{className:`is-active`,children:(0,v.jsx)(`span`,{children:e(`pages:guildRegister.title`)})})]})}),(0,v.jsxs)(h,{heading:e(`pages:guildRegister.title`),headingLevel:`h1`,className:`guild-register-filters-panel mb-4`,children:[(0,v.jsx)(`p`,{className:`has-text-grey mb-2`,children:e(`pages:guildRegister.description`)}),(0,v.jsx)(`p`,{className:`has-text-grey is-size-7 mb-4`,children:e(`pages:guildRegister.sortNote`)}),(0,v.jsx)(`form`,{onSubmit:V,children:(0,v.jsxs)(`div`,{className:`columns is-multiline is-align-items-flex-end`,children:[(0,v.jsxs)(`div`,{className:`column is-5`,children:[(0,v.jsx)(`label`,{className:`label`,htmlFor:`guild-register-name`,children:e(`pages:guildRegister.name`)}),(0,v.jsx)(`input`,{id:`guild-register-name`,className:`input`,type:`search`,value:u.get(`name`)??``,onChange:e=>L(`name`,e.target.value)})]}),(0,v.jsxs)(`div`,{className:`column is-3`,children:[(0,v.jsx)(`label`,{className:`label`,htmlFor:`guild-register-realm`,children:e(`pages:guildRegister.realm`)}),(0,v.jsx)(`div`,{className:`select is-fullwidth`,children:(0,v.jsxs)(`select`,{id:`guild-register-realm`,value:u.get(`realm`)??``,onChange:e=>L(`realm`,e.target.value),children:[(0,v.jsx)(`option`,{value:``,children:e(`pages:guildRegister.allRealms`)}),(0,v.jsx)(`option`,{value:`ORDER`,children:e(`pages:guildRegister.order`)}),(0,v.jsx)(`option`,{value:`DESTRUCTION`,children:e(`pages:guildRegister.destruction`)}),(0,v.jsx)(`option`,{value:`NEUTRAL`,children:e(`pages:guildRegister.neutral`)})]})})]}),(0,v.jsxs)(`div`,{className:`column is-2`,children:[(0,v.jsx)(`label`,{className:`label`,htmlFor:`guild-register-min-level`,children:e(`pages:guildRegister.minLevel`)}),(0,v.jsx)(`input`,{id:`guild-register-min-level`,className:`input`,type:`number`,min:`1`,max:`40`,value:u.get(`minLevel`)??``,onChange:e=>L(`minLevel`,e.target.value)})]}),(0,v.jsxs)(`div`,{className:`column is-2`,children:[(0,v.jsx)(`label`,{className:`label`,htmlFor:`guild-register-max-level`,children:e(`pages:guildRegister.maxLevel`)}),(0,v.jsx)(`input`,{id:`guild-register-max-level`,className:`input`,type:`number`,min:`1`,max:`40`,value:u.get(`maxLevel`)??``,onChange:e=>L(`maxLevel`,e.target.value)})]}),(0,v.jsxs)(`div`,{className:`column is-3`,children:[(0,v.jsx)(`label`,{className:`label`,htmlFor:`guild-register-sort`,children:e(`pages:guildRegister.sortBy`)}),(0,v.jsx)(`div`,{className:`select is-fullwidth`,children:(0,v.jsxs)(`select`,{id:`guild-register-sort`,value:u.get(`sort`)??`name-asc`,onChange:e=>L(`sort`,e.target.value),children:[(0,v.jsx)(`option`,{value:`name-asc`,children:e(`pages:guildRegister.nameAsc`)}),(0,v.jsx)(`option`,{value:`name-desc`,children:e(`pages:guildRegister.nameDesc`)}),(0,v.jsx)(`option`,{value:`level-desc`,children:e(`pages:guildRegister.levelDesc`)}),(0,v.jsx)(`option`,{value:`level-asc`,children:e(`pages:guildRegister.levelAsc`)}),(0,v.jsx)(`option`,{value:`members-desc`,children:e(`pages:guildRegister.membersDesc`)}),(0,v.jsx)(`option`,{value:`members-asc`,children:e(`pages:guildRegister.membersAsc`)})]})})]}),(0,v.jsx)(`div`,{className:`column is-9`,children:(0,v.jsxs)(`div`,{className:`is-flex is-justify-content-flex-end is-align-items-center is-flex-wrap-wrap gap-2`,children:[(0,v.jsx)(m,{disabled:!z,onClick:B}),(0,v.jsx)(`button`,{className:`button is-primary`,type:`submit`,children:e(`pages:guildRegister.applyFilters`)})]})})]})})]}),(0,v.jsxs)(h,{className:`guild-register-results-panel`,children:[N&&(0,v.jsx)(`progress`,{className:`progress`}),!N&&U.length===0&&(0,v.jsx)(`p`,{className:`notification`,children:e(`pages:guildRegister.noResults`)}),!N&&U.length>0&&(0,v.jsx)(`div`,{className:`table-container`,children:(0,v.jsxs)(`table`,{className:a(`table is-striped is-hoverable`,j?`is-narrow`:`is-fullwidth`),children:[(0,v.jsx)(`thead`,{children:(0,v.jsxs)(`tr`,{children:[(0,v.jsx)(`th`,{children:e(`pages:guildRegister.guild`)}),(0,v.jsx)(`th`,{children:e(`pages:guildRegister.realm`)}),(0,v.jsx)(`th`,{children:e(`pages:guildRegister.level`)}),(0,v.jsx)(`th`,{children:e(`pages:guildRegister.members`)}),(0,v.jsx)(`th`,{children:e(`pages:guildRegister.leader`)})]})}),(0,v.jsx)(`tbody`,{children:U.map(t=>(0,v.jsxs)(`tr`,{children:[(0,v.jsx)(`td`,{children:(0,v.jsxs)(`div`,{className:`is-flex is-align-items-center`,children:[(0,v.jsx)(`span`,{className:`mr-2`,children:(0,v.jsx)(d,{size:`32`,heraldry:t.heraldry,realm:t.realm})}),(0,v.jsx)(s,{to:`/guild/${t.id}`,children:t.name})]})}),(0,v.jsx)(`td`,{children:t.realm===l.Order?e(`pages:guildRegister.order`):t.realm===l.Destruction?e(`pages:guildRegister.destruction`):e(`common:realmNeutral`)}),(0,v.jsx)(`td`,{children:t.level}),(0,v.jsx)(`td`,{children:t.members?.totalCount??`—`}),(0,v.jsx)(`td`,{children:t.leader?(0,v.jsx)(s,{to:`/character/${t.leader.id}`,children:t.leader.name}):`—`})]},t.id))})]})}),W&&(0,v.jsx)(p,{layout:`footer`,pageInfo:W,perPage:D,onPerPageChange:()=>void 0,refetch:H})]})]})};export{E as GuildRegister};