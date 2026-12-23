import{C as e,an as t,cn as n,g as r,m as i,v as a,y as o}from"./index-B81azBzR.js";import{o as s,t as c}from"./useQuery-gND5fu1a.js";import{t as l}from"./ErrorMessage-CUZZCirp.js";import{n as u,t as d}from"./GuildInfo-DRU8nLsT.js";import{t as f}from"./GuildFeud-DOaCEMns.js";import{a as p,i as m,n as h,r as g}from"./WarhammerFormControls-CiM9IAWp.js";var _=n(t(),1),v=i(),y=[`7`,`30`,`90`,`all`],b=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,x=e=>{if(!e||!/^\d{4}-\d{2}-\d{2}$/.test(e))return``;let t=new Date(`${e}T00:00:00.000Z`);return!Number.isNaN(t.getTime())&&t.toISOString().slice(0,10)===e?e:``},S=(e,t=!1)=>{let[n,r,i]=e.split(`-`).map(Number),a=new Date(n,r-1,i);return t&&a.setDate(a.getDate()+1),a.toISOString()},C=[`after`,`before`,`cursor`,`page`,`perPage`],w=s`
  query GetGuildFeudInfo(
    $guildId1: ID!
    $guildId2: ID!
    $time: DateTimeOperationFilterInput
  ) {
    guild1: guild(id: $guildId1) {
      ...GuildInfo
    }

    guild2: guild(id: $guildId2) {
      ...GuildInfo
    }

    guild1kills: kills(
      first: 0
      where: {
        killerGuildId: { eq: $guildId1 }
        victimGuildId: { eq: $guildId2 }
        time: $time
      }
    ) {
      totalCount
    }

    guild2kills: kills(
      first: 0
      where: {
        killerGuildId: { eq: $guildId2 }
        victimGuildId: { eq: $guildId1 }
        time: $time
      }
    ) {
      totalCount
    }
  }

  ${d}
`,T=()=>{let{t}=r([`common`,`pages`]),{guildId1:n,guildId2:i}=e(),[s,d]=o(),T=s.get(`period`)??`30`,E=s.get(`period`)===`custom`||s.has(`from`)||s.has(`through`),D=`30`;E?D=`custom`:y.includes(T)&&(D=T);let O=x(s.get(`from`)),k=x(s.get(`through`)),A=D!==`30`||s.get(`period`)!==null&&s.get(`period`)!==`30`,j=(0,_.useMemo)(()=>{if(D===`custom`){let e={};return O&&(e.gte=S(O)),k&&(e.lt=S(k,!0)),Object.keys(e).length?e:void 0}if(D!==`all`)return{gte:new Date(Date.now()-Number(D)*24*60*60*1e3).toISOString()}},[O,D,k]),{loading:M,error:N,data:P}=c(w,{variables:{guildId1:n??``,guildId2:i??``,time:j}});if(M)return(0,v.jsx)(`progress`,{className:`progress`});if(N)return(0,v.jsx)(l,{name:N.name,message:N.message});if(P?.guild1==null||P?.guild2==null)return(0,v.jsx)(l,{customText:t(`common:notFound`)});let F=P.guild1kills?.totalCount??0,I=P.guild2kills?.totalCount??0,L=Math.abs(F-I),R=[{value:`7`,label:t(`pages:guildFeud.lastDays`,{count:7})},{value:`30`,label:t(`pages:guildFeud.lastDays`,{count:30})},{value:`90`,label:t(`pages:guildFeud.lastDays`,{count:90})},{value:`all`,label:t(`pages:guildFeud.allTime`)},{value:`custom`,label:t(`pages:guildFeud.customRange`)}],z=e=>{let t=new URLSearchParams(s);if(C.forEach(e=>t.delete(e)),e===`custom`){let e=new Date,n=new Date(e);n.setDate(n.getDate()-29),t.set(`period`,`custom`),t.set(`from`,b(n)),t.set(`through`,b(e))}else t.set(`period`,e),t.delete(`from`),t.delete(`through`);d(t)},B=(e,t)=>{let n=new URLSearchParams(s);C.forEach(e=>n.delete(e)),n.set(`period`,`custom`),t?n.set(e,t):n.delete(e),d(n)},V=`/guild-feud?${new URLSearchParams({guild1:n??``,guild2:i??``}).toString()}`;return(0,v.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,v.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,v.jsxs)(`ul`,{children:[(0,v.jsx)(`li`,{children:(0,v.jsx)(a,{to:`/`,children:t(`common:home`)})}),(0,v.jsx)(`li`,{className:`is-active`,children:(0,v.jsx)(a,{to:`/guild/${n}/feud/${i}`,children:t(`pages:guildFeud.guildFeudId`,{guildId1:n,guildId2:i})})})]})}),(0,v.jsx)(`div`,{className:`has-text-right mb-2`,children:(0,v.jsx)(a,{className:`button is-outlined guild-feud-change-action`,to:V,children:t(`pages:guildFeud.changeGuilds`)})}),(0,v.jsxs)(`div`,{className:`columns is-desktop guild-feud-comparison`,children:[(0,v.jsx)(`div`,{className:`column is-5`,children:(0,v.jsx)(u,{guild:P.guild1})}),(0,v.jsx)(`div`,{className:`column`,children:(0,v.jsx)(`div`,{className:`container is-flex is-justify-content-center`,children:(0,v.jsx)(`figure`,{className:`image is-128x128 mt-2`,children:(0,v.jsx)(`img`,{src:`/images/corner_icons/swordhammer.png`,alt:`Guild Feud`})})})}),(0,v.jsx)(`div`,{className:`column is-5`,children:(0,v.jsx)(u,{guild:P.guild2})})]}),(0,v.jsxs)(g,{className:`guild-feud-filter-panel`,children:[(0,v.jsxs)(`div`,{className:`guild-feud-filter-controls`,children:[(0,v.jsx)(p,{id:`guild-feud-period`,label:t(`pages:guildFeud.periodLabel`),value:D,options:R,onChange:z}),D===`custom`&&(0,v.jsxs)(`div`,{className:`guild-feud-date-controls`,children:[(0,v.jsx)(h,{id:`guild-feud-start-date`,label:t(`pages:guildFeud.startDate`),value:O,max:k||void 0,onChange:e=>B(`from`,e)}),(0,v.jsx)(h,{id:`guild-feud-end-date`,label:t(`pages:guildFeud.endDate`),value:k,min:O||void 0,max:b(new Date),onChange:e=>B(`through`,e)})]}),(0,v.jsx)(m,{disabled:!A,onClick:()=>{let e=new URLSearchParams(s);[`period`,`from`,`through`,...C].forEach(t=>e.delete(t)),d(e)}})]}),(0,v.jsxs)(`div`,{className:`guild-feud-kill-counts`,"aria-live":`polite`,"aria-label":t(`pages:guildFeud.recordedKills`),children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{children:t(`pages:guildFeud.directionCount`,{guild1:P.guild1.name,guild2:P.guild2.name})}),(0,v.jsx)(`strong`,{children:F.toLocaleString()})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{children:t(`pages:guildFeud.directionCount`,{guild1:P.guild2.name,guild2:P.guild1.name})}),(0,v.jsx)(`strong`,{children:I.toLocaleString()})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{children:t(`pages:guildFeud.killDifference`)}),(0,v.jsx)(`strong`,{children:L.toLocaleString()})]})]})]}),(0,v.jsx)(f,{guild1:n||``,guild2:i||``,time:j})]})};export{T as GuildFeudPage};