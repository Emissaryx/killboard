import{o as e,t}from"./useQuery-gND5fu1a.js";import{an as n,cn as r,g as i,m as a,v as o,y as s}from"./index-B81azBzR.js";import{t as c}from"./ErrorMessage-CUZZCirp.js";import{t as l}from"./WarhammerKillTabs-DFUgzDav.js";import{a as u,i as d,r as f}from"./WarhammerFormControls-CiM9IAWp.js";import{t as p}from"./CareerIcon-CN13ggpP.js";import{t as m}from"./careerRealm-D439eIpp.js";import{t as h}from"./instanceRunFamilies-Dun-Hxuu.js";import{t as g}from"./killTime-CglQ2l4j.js";var _=r(n(),1),v=a(),y=e`
  query GetRecentActivity(
    $from: DateTime!
    $first: Int!
    $runWhere: InstanceRunFilterInput!
  ) {
    kills(first: $first, where: { time: { gte: $from } }) {
      totalCount
      nodes {
        id
        time
        deathblow {
          id
          name
          career
        }
        victim {
          character {
            id
            name
            career
          }
        }
        scenario {
          name
        }
        position {
          zoneId
          zone {
            name
          }
        }
      }
    }
    skirmishes(first: $first, where: { startTime: { gte: $from } }) {
      totalCount
      nodes {
        id
        startTime
        scenario {
          name
        }
        primaryZone {
          name
        }
        primaryZoneArea {
          name
        }
        numberOfPlayers
        numberOfKills
      }
    }
    instanceRuns(first: $first, where: $runWhere, order: { start: DESC }) {
      totalCount
      nodes {
        id
        start
        instance {
          name
        }
        encounters {
          completed
        }
        scoreboardEntries {
          character {
            id
          }
        }
      }
    }
  }
`,b=h.find(e=>e.key===`altdorf-sewers`)?.ids.map(Number)??[],x=[`last30m`,`last2h`,`last24h`,`last7d`],S=[`all`,`kill`,`skirmish`,`instance`],C=e=>{let t=new Date,n={last30m:18e5,last2h:72e5,last24h:864e5,last7d:6048e5}[e];return new Date(t.getTime()-n)},w=e=>e?`is-${m(e)}`:``,T=()=>{let{t:e}=i([`common`,`pages`,`components`,`enums`]),[n,r]=s(),a=n.get(`period`),m=x.includes(a)?a:`last24h`,h=n.get(`activityType`),T=S.includes(h)?h:`all`,E=n.get(`timeZone`)===`local`?`local`:`altdorf`,D=(0,_.useMemo)(()=>{let e=C(m).toISOString();return{from:e,first:10,runWhere:{or:[{completedEncounters:{gte:1}},{instanceId:{in:b}}],start:{gte:e}}}},[m]),{data:O,loading:k,error:A}=t(y,{variables:D}),j=(0,_.useMemo)(()=>{let t=(O?.kills?.nodes??[]).map(t=>({id:t.id,kind:`kill`,time:t.time,title:(0,v.jsxs)(v.Fragment,{children:[t.deathblow&&(0,v.jsx)(`span`,{className:`activity-career-icon`,title:e(`pages:activityPage.killerCareer`,{career:e(`enums:career.${t.deathblow.career}`)}),"aria-label":e(`pages:activityPage.killerCareer`,{career:e(`enums:career.${t.deathblow.career}`)}),children:(0,v.jsx)(p,{career:t.deathblow.career})}),t.deathblow?(0,v.jsx)(o,{className:`activity-character ${w(t.deathblow.career)}`,to:`/character/${t.deathblow.id}`,children:t.deathblow.name}):e(`pages:activityPage.unknownPlayer`),` `,e(`pages:activityPage.killed`),` `,t.victim.character&&(0,v.jsx)(`span`,{className:`activity-career-icon`,title:e(`pages:activityPage.victimCareer`,{career:e(`enums:career.${t.victim.character.career}`)}),"aria-label":e(`pages:activityPage.victimCareer`,{career:e(`enums:career.${t.victim.character.career}`)}),children:(0,v.jsx)(p,{career:t.victim.character.career})}),t.victim.character?(0,v.jsx)(o,{className:`activity-character ${w(t.victim.character.career)}`,to:`/character/${t.victim.character.id}`,children:t.victim.character.name}):e(`pages:activityPage.unknownPlayer`)]}),detail:``,location:t.position.zone?.name??t.scenario?.name??e(`pages:activityPage.unknownLocation`),href:`/kill/${t.id}`,mapHref:t.position.zoneId!=null&&t.position.zoneId!==`0`?`/zone_heatmap/${t.position.zoneId}`:void 0})),n=(O?.skirmishes?.nodes??[]).map(t=>{let n=t.scenario?.name??e(`pages:activityPage.skirmish`),r=t.primaryZoneArea?.name??t.primaryZone?.name??``;return{id:t.id,kind:`skirmish`,time:t.startTime,title:n,detail:[e(`pages:activityPage.skirmishPlayerCount`,{count:t.numberOfPlayers}),e(`pages:activityPage.skirmishKillCount`,{count:t.numberOfKills})].join(` · `),location:r===n?``:r||e(`pages:activityPage.unknownLocation`),href:`/skirmish/${t.id}`}}),r=(O?.instanceRuns?.nodes??[]).map(t=>({id:t.id,kind:`instance`,time:t.start,title:t.instance.name,detail:[e(`pages:activityPage.instanceBossCount`,{count:t.encounters.filter(e=>e.completed).length}),e(`pages:activityPage.instancePlayerCount`,{count:t.scoreboardEntries.length})].join(` · `),location:e(`pages:activityPage.unknownLocation`),href:`/instance-run/${t.id}`}));return[...t,...n,...r].filter(e=>T===`all`||e.kind===T).sort((e,t)=>Date.parse(t.time)-Date.parse(e.time))},[T,O,e]),M=(e,t)=>{let i=new URLSearchParams(n);t?i.set(e,t):i.delete(e),r(i)},N=()=>{let e=new URLSearchParams(n);[`period`,`activityType`,`after`,`before`,`first`,`last`].forEach(t=>e.delete(t)),r(e)},P=m!==`last24h`||T!==`all`||[`after`,`before`,`first`,`last`].some(e=>n.has(e));return(0,v.jsxs)(`div`,{className:`container is-max-widescreen mt-2 activity-page`,children:[(0,v.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,v.jsxs)(`ul`,{children:[(0,v.jsx)(`li`,{children:(0,v.jsx)(o,{to:`/`,children:e(`common:home`)})}),(0,v.jsx)(`li`,{children:(0,v.jsx)(o,{to:`/kills`,children:e(`pages:killsPage.title`)})}),(0,v.jsx)(`li`,{className:`is-active`,children:(0,v.jsx)(o,{to:`/activity`,children:e(`pages:activityPage.title`)})})]})}),(0,v.jsx)(l,{active:`activity`}),(0,v.jsxs)(`section`,{className:`warhammer-window-panel activity-panel`,"aria-labelledby":`activity-page-title`,children:[(0,v.jsxs)(`div`,{className:`activity-page-heading`,children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`h1`,{className:`title is-3 is-family-secondary`,id:`activity-page-title`,children:e(`pages:activityPage.title`)}),(0,v.jsx)(`p`,{className:`has-text-grey`,children:e(`pages:activityPage.description`)})]}),(0,v.jsx)(f,{className:`activity-filter-shell`,children:(0,v.jsxs)(`div`,{className:`warhammer-filter-grid activity-filter-grid activity-page-filters`,children:[(0,v.jsx)(u,{id:`activity-type`,label:e(`pages:activityPage.activityType`),value:T,options:S.map(t=>({value:t,label:e(t===`all`?`pages:activityPage.allActivityTypes`:`pages:activityPage.types.${t}`)})),onChange:e=>M(`activityType`,e===`all`?``:e)}),(0,v.jsx)(u,{id:`activity-period`,label:e(`pages:activityPage.period`),value:m,options:x.map(t=>({value:t,label:e(`components:killsFilters.${t}`)})),onChange:e=>M(`period`,e)}),(0,v.jsx)(u,{id:`activity-time-zone`,label:e(`components:killsFilters.timeZone`),value:E,options:[{value:`altdorf`,label:e(`components:killsFilters.altdorfTime`)},{value:`local`,label:e(`components:killsFilters.computerTime`)}],onChange:e=>M(`timeZone`,e===`local`?`local`:``)}),(0,v.jsx)(`div`,{className:`activity-reset-action`,children:(0,v.jsx)(d,{disabled:!P,onClick:N})})]})})]}),(0,v.jsx)(`p`,{className:`is-size-7 has-text-grey mt-4`,children:e(`pages:activityPage.methodology`)}),!k&&!A&&(0,v.jsxs)(`div`,{className:`activity-counts`,"aria-label":e(`pages:activityPage.recordsInPeriod`),children:[(0,v.jsxs)(`button`,{type:`button`,className:`activity-count${T===`kill`?` is-selected`:``}`,"aria-pressed":T===`kill`,onClick:()=>M(`activityType`,T===`kill`?``:`kill`),children:[(0,v.jsx)(`span`,{children:e(`pages:activityPage.types.kill`)}),(0,v.jsx)(`strong`,{children:e(`pages:activityPage.countSummary`,{shown:O?.kills?.nodes?.length??0,total:(O?.kills?.totalCount??0).toLocaleString()})})]}),(0,v.jsxs)(`button`,{type:`button`,className:`activity-count${T===`skirmish`?` is-selected`:``}`,"aria-pressed":T===`skirmish`,onClick:()=>M(`activityType`,T===`skirmish`?``:`skirmish`),children:[(0,v.jsx)(`span`,{children:e(`pages:activityPage.types.skirmish`)}),(0,v.jsx)(`strong`,{children:e(`pages:activityPage.countSummary`,{shown:O?.skirmishes?.nodes?.length??0,total:(O?.skirmishes?.totalCount??0).toLocaleString()})})]}),(0,v.jsxs)(`button`,{type:`button`,className:`activity-count${T===`instance`?` is-selected`:``}`,"aria-pressed":T===`instance`,onClick:()=>M(`activityType`,T===`instance`?``:`instance`),children:[(0,v.jsx)(`span`,{children:e(`pages:activityPage.types.instance`)}),(0,v.jsx)(`strong`,{children:e(`pages:activityPage.countSummary`,{shown:O?.instanceRuns?.nodes?.length??0,total:(O?.instanceRuns?.totalCount??0).toLocaleString()})})]})]}),k&&(0,v.jsx)(`progress`,{className:`progress mt-4`}),A&&(0,v.jsx)(c,{name:A.name,message:A.message}),!k&&!A&&j.length===0&&(0,v.jsx)(`p`,{className:`has-text-grey mt-4`,children:e(`common:noResults`)}),!k&&!A&&j.length>0&&(0,v.jsxs)(`div`,{className:`activity-log mt-3`,role:`table`,"aria-label":e(`pages:activityPage.title`),children:[(0,v.jsxs)(`div`,{className:`activity-log-header`,role:`row`,children:[(0,v.jsx)(`span`,{role:`columnheader`,children:e(`pages:activityPage.time`)}),(0,v.jsx)(`span`,{role:`columnheader`,children:e(`pages:activityPage.activityType`)}),(0,v.jsx)(`span`,{role:`columnheader`,children:e(`pages:activityPage.event`)}),(0,v.jsx)(`span`,{role:`columnheader`,children:e(`pages:activityPage.location`)}),(0,v.jsx)(`span`,{role:`columnheader`,children:e(`pages:activityPage.details`)})]}),j.map(t=>(0,v.jsxs)(`article`,{className:`activity-log-row`,role:`row`,children:[(0,v.jsx)(`time`,{role:`cell`,dateTime:t.time,children:g(new Date(t.time),E,`full`)}),(0,v.jsxs)(`span`,{role:`cell`,className:`activity-kind activity-kind-${t.kind}`,title:e(`pages:activityPage.types.${t.kind}`),"aria-label":e(`pages:activityPage.types.${t.kind}`),children:[(0,v.jsx)(`span`,{className:`is-sr-only`,children:e(`pages:activityPage.types.${t.kind}`)}),(0,v.jsx)(`img`,{src:t.kind===`kill`?`/images/icons/rvr.png`:t.kind===`skirmish`?`/images/icons/scenario.png`:`/images/icons/quest_rvr.png`,alt:``})]}),(0,v.jsxs)(`div`,{role:`cell`,className:`activity-event`,children:[(0,v.jsx)(`span`,{className:`activity-log-title`,children:t.title}),t.detail&&(0,v.jsx)(`small`,{children:t.detail})]}),(0,v.jsx)(`span`,{role:`cell`,className:`activity-location`,children:t.mapHref?(0,v.jsx)(o,{to:t.mapHref,"aria-label":e(`pages:activityPage.openZoneHeatmap`,{zone:t.location}),children:t.location}):t.location}),(0,v.jsx)(o,{role:`cell`,className:`button is-small activity-details-link`,to:t.href,children:e(`pages:activityPage.details`)})]},`${t.kind}-${t.id}`))]})]})]})};export{T as Activity};