import{o as e,t}from"./useQuery-gND5fu1a.js";import{an as n,cn as r,g as i,m as a,v as o,y as s}from"./index-B81azBzR.js";import{f as c}from"./schema-types-DqLBzt85.js";import{t as l}from"./ErrorMessage-CUZZCirp.js";import{t as u}from"./WarhammerPanel-Bhv5t_jR.js";import{o as d}from"./WarhammerFormControls-CiM9IAWp.js";var f=r(n(),1),p=a(),m=e`
  query GuildsForFeud($query: String!, $first: Int!) {
    guilds(where: { name: { contains: $query } }, first: $first) {
      totalCount
      nodes {
        id
        name
        realm
      }
    }
  }
`,h=e`
  query GuildFeudPrefill($guildId1: ID!, $guildId2: ID!) {
    guild1: guild(id: $guildId1) {
      id
      name
      realm
    }
    guild2: guild(id: $guildId2) {
      id
      name
      realm
    }
  }
`,g=8,_=({side:e,selectedGuild:n,excludedGuildId:r,onSelect:a,onClear:o})=>{let{t:s}=i(`pages`),[h,_]=(0,f.useState)(``),[v,y]=(0,f.useState)(``),b=h.trim();(0,f.useEffect)(()=>{if(b.length<2){y(``);return}let e=window.setTimeout(()=>y(b),250);return()=>window.clearTimeout(e)},[b]);let{data:x,loading:S,error:C}=t(m,{variables:{query:v,first:g},skip:v.length<2||n!=null}),w=(x?.guilds?.nodes??[]).filter(e=>e.id!==r),T=(x?.guilds?.totalCount??0)>g;return(0,p.jsx)(u,{className:`guild-feud-picker`,heading:s(`guildFeud.${e}Guild`),headingLevel:`h2`,children:n?(0,p.jsxs)(`div`,{className:`guild-feud-selected`,children:[(0,p.jsxs)(`div`,{children:[(0,p.jsx)(`strong`,{children:n.name}),(0,p.jsx)(`span`,{children:n.realm===c.Order?s(`guildFeud.order`):s(`guildFeud.destruction`)})]}),(0,p.jsx)(`button`,{className:`button is-small is-outlined`,type:`button`,onClick:o,children:s(`guildFeud.changeGuild`)})]}):(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(d,{id:`guild-feud-${e}-search`,label:s(`guildFeud.searchLabel`),value:h,onChange:_,placeholder:s(`guildFeud.searchPlaceholder`),type:`search`,inputMode:`search`}),b.length<2?(0,p.jsx)(`p`,{className:`help`,children:s(`guildFeud.searchHint`)}):v!==b||S?(0,p.jsx)(`progress`,{className:`progress is-small`,"aria-label":s(`common:loading`)}):C?(0,p.jsx)(l,{name:C.name,message:C.message}):w.length===0?(0,p.jsx)(`p`,{className:`help`,children:s(`guildFeud.noGuildMatches`)}):(0,p.jsx)(`div`,{className:`guild-feud-search-results`,children:w.map(e=>(0,p.jsxs)(`button`,{className:`button is-fullwidth is-justify-content-space-between`,type:`button`,onClick:()=>{_(``),y(``),a({id:e.id,name:e.name,realm:e.realm})},children:[(0,p.jsx)(`span`,{children:e.name}),(0,p.jsx)(`span`,{className:`is-size-7`,children:e.realm===c.Order?s(`guildFeud.order`):s(`guildFeud.destruction`)})]},e.id))}),T&&v===b&&!S&&(0,p.jsx)(`p`,{className:`help`,children:s(`guildFeud.refineSearch`)})]})})},v=()=>{let{t:e}=i([`common`,`pages`]),[n,r]=s(),a=n.get(`guild1`)??``,c=n.get(`guild2`)??``,[l,d]=(0,f.useState)(),[m,g]=(0,f.useState)(),v=a||c,y=c||a,{data:b,loading:x,variables:S}=t(h,{variables:{guildId1:v,guildId2:y},skip:!a&&!c||a===c});(0,f.useEffect)(()=>{b&&!x&&S.guildId1===v&&S.guildId2===y&&(d(a?b.guild1??void 0:void 0),g(c?b.guild2??void 0:void 0))},[a,c,b,v,y,x,S]);let C=(e,t)=>{let i=e===`first`?`guild1`:`guild2`,a=new URLSearchParams(n);t?a.set(i,t.id):a.delete(i),r(a,{replace:!0}),e===`first`?d(t):g(t)};return(0,p.jsxs)(`div`,{className:`container is-max-desktop mt-2 guild-feud-start`,children:[(0,p.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`Breadcrumb`,children:(0,p.jsxs)(`ul`,{children:[(0,p.jsx)(`li`,{children:(0,p.jsx)(o,{to:`/`,children:e(`common:home`)})}),(0,p.jsx)(`li`,{children:(0,p.jsx)(o,{to:`/guilds`,children:e(`pages:home.showGuildLeaderboard`)})}),(0,p.jsx)(`li`,{className:`is-active`,children:(0,p.jsx)(`span`,{"aria-current":`page`,children:e(`pages:guildFeud.startTitle`)})})]})}),(0,p.jsxs)(u,{heading:e(`pages:guildFeud.startTitle`),headingLevel:`h1`,children:[(0,p.jsx)(`p`,{className:`mb-4`,children:e(`pages:guildFeud.startDescription`)}),(0,p.jsxs)(`div`,{className:`columns guild-feud-picker-columns`,children:[(0,p.jsx)(`div`,{className:`column`,children:(0,p.jsx)(_,{side:`first`,selectedGuild:l,excludedGuildId:m?.id,onSelect:e=>C(`first`,e),onClear:()=>C(`first`)})}),(0,p.jsx)(`div`,{className:`column`,children:(0,p.jsx)(_,{side:`second`,selectedGuild:m,excludedGuildId:l?.id,onSelect:e=>C(`second`,e),onClear:()=>C(`second`)})})]}),l&&m&&(0,p.jsx)(`div`,{className:`has-text-centered mt-3`,children:(0,p.jsx)(o,{className:`button is-primary`,to:`/guild/${l.id}/feud/${m.id}`,children:e(`pages:guildFeud.startComparison`)})})]})]})};export{v as GuildFeudStart};