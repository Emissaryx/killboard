import{a as e,o as t,t as n}from"./useQuery-gND5fu1a.js";import{C as r,an as i,cn as a,g as o,h as s,m as c,v as l,y as u}from"./index-B81azBzR.js";import{t as d}from"./KillsList-CCvUVLH3.js";import{t as f}from"./ErrorMessage-CUZZCirp.js";import{t as p}from"./WarhammerPanel-Bhv5t_jR.js";import{n as m}from"./schema-types-DqLBzt85.js";import{t as h}from"./CareerIcon-CN13ggpP.js";import{a as g,i as _,r as v}from"./WarhammerFormControls-CiM9IAWp.js";import{t as y}from"./useWindowDimensions-BncvsBRR.js";import{n as b,t as x}from"./GuildInfo-DRU8nLsT.js";import{t as S}from"./KillsFilters-BzDd41pX.js";import{a as C,n as w,r as T,t as E}from"./SkirmishFilters-CpEK03X8.js";import{t as D}from"./SkirmishList-CJfW9dly.js";var O=c(),k=t`
  query GetLatestGuildDeaths(
    $id: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
    $time: DateTimeOperationFilterInput
    $damagePercent: UnsignedByteOperationFilterInput
  ) {
    kills(
      where: {
        victimGuildId: { eq: $id }
        time: $time
        damagePercent: $damagePercent
      }
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      nodes {
        id
        time
        position {
          zone {
            id
            name
          }
        }
        scenario {
          id
          name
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
      }
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
    }
  }
`,A=({id:e})=>{let{t}=o(`components`);return(0,O.jsx)(d,{title:t(`guildRecentDeaths.title`),query:k,queryOptions:{variables:{id:e,time:{}}},perPage:25})},j=t`
  query GetLatestGuildKills(
    $id: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
    $time: DateTimeOperationFilterInput
    $damagePercent: UnsignedByteOperationFilterInput
  ) {
    kills(
      where: {
        killerGuildId: { eq: $id }
        time: $time
        damagePercent: $damagePercent
      }
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      totalCount
      nodes {
        id
        time
        position {
          zone {
            id
            name
          }
        }
        scenario {
          id
          name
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
      }
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
    }
  }
`,M=({id:e})=>{let{t}=o(`components`);return(0,O.jsx)(d,{title:t(`guildRecentKills.title`),query:j,queryOptions:{variables:{id:e,time:{}}},perPage:25})},N=a(i(),1),ee=50,te=t`
  query GetGuildMembers($id: ID!, $first: Int, $after: String) {
    guild(id: $id) {
      members(first: $first, after: $after) {
        totalCount
        nodes {
          rank {
            name
            rank
          }
          character {
            id
            name
            career
            level
            renownRank
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
`,P=[25,50],ne=[`name`,`level`,`renownRank`,`rank`],F=(e,t)=>{switch(t){case`name`:return e.character.name.toLocaleLowerCase();case`level`:return e.character.level;case`renownRank`:return e.character.renownRank;case`rank`:return e.rank.rank;default:return``}},I=({id:t})=>{let n=e(),{t:r}=o([`common`,`pages`,`enums`]),[i,a]=u(),{width:c}=y(),d=c<=768,[b,x]=(0,N.useState)([]),[S,C]=(0,N.useState)(0),[w,T]=(0,N.useState)(0),[E,D]=(0,N.useState)(!0),[k,A]=(0,N.useState)(null),j=i.get(`career`),M=j&&Object.values(m).includes(j)?j:``,I=i.get(`guildRank`)??``,L=i.get(`memberSort`),R=ne.includes(L)?L:`name`,z=i.get(`memberDirection`)===`desc`?`desc`:`asc`,B=Number(i.get(`membersPerPage`)),V=i.toString(),H=P.includes(B)?B:25,U=Number(i.get(`membersPage`)),W=Number.isInteger(U)&&U>=0?U:0;(0,N.useEffect)(()=>{if(!new URLSearchParams(V).has(`membersPerPage`)||P.includes(B))return;let e=new URLSearchParams(V);e.delete(`membersPerPage`),e.delete(`membersPage`),a(e,{replace:!0})},[V,B,a]);let G=e=>{let t=new URLSearchParams(i);for(let[n,r]of Object.entries(e))r===null||r===``?t.delete(n):t.set(n,String(r));a(t)};(0,N.useEffect)(()=>{let e=!0;return(async()=>{if(x([]),C(0),T(0),A(null),D(!0),!t)D(!1);else try{let i=[],a,o=!0,s=0,c=new Set;for(;o;){let l=(await n.query({query:te,variables:{id:t,first:ee,after:a},fetchPolicy:`no-cache`})).data?.guild?.members;if(!l)throw Error(r(`common:notFound`));let{nodes:u,totalCount:d,pageInfo:{hasNextPage:f,endCursor:p}}=l;if(i.push(...u),s=d,o=f,a=p??void 0,o&&(!a||c.has(a)))throw Error(`The member list returned an invalid page cursor.`);a&&c.add(a),e&&(C(s),T(i.length))}e&&(x(i),C(s),T(i.length))}catch(t){e&&A(t instanceof Error?t:Error(String(t)))}finally{e&&D(!1)}})(),()=>{e=!1}},[n,t,r]);let K=(0,N.useMemo)(()=>[...new Set(b.map(e=>e.rank.name))].toSorted((e,t)=>e.localeCompare(t)),[b]),q=(0,N.useMemo)(()=>{let e=new Map;return b.forEach(({character:{career:t}})=>{e.set(t,(e.get(t)??0)+1)}),[...e.entries()].toSorted(([e,t],[n,i])=>i-t||r(`enums:career.${e}`).localeCompare(r(`enums:career.${n}`)))},[b,r]),J=b.length,Y=(0,N.useMemo)(()=>Object.values(m).toSorted((e,t)=>r(`enums:career.${e}`).localeCompare(r(`enums:career.${t}`))),[r]),X=(0,N.useMemo)(()=>b.filter(e=>(!M||e.character.career===M)&&(!I||e.rank.name===I)).toSorted((e,t)=>{let n=F(e,R),r=F(t,R),i=R===`name`?String(n).localeCompare(String(r)):n-r;return z===`asc`?i:-i}),[M,b,I,z,R]),Z=Math.ceil(X.length/H),Q=Math.min(W,Math.max(Z-1,0)),re=X.slice(Q*H,(Q+1)*H),ie=e=>{let t=e===`name`?`asc`:`desc`;e===R&&(t=z===`asc`?`desc`:`asc`),G({memberSort:e,memberDirection:t,membersPage:null})},$=(e,t)=>{let n=`none`;return e===R&&(n=z===`asc`?`ascending`:`descending`),(0,O.jsx)(`th`,{"aria-sort":n,children:(0,O.jsxs)(`button`,{className:`button is-ghost p-0 has-text-weight-bold`,type:`button`,onClick:()=>ie(e),children:[t,e===R&&(0,O.jsx)(`span`,{"aria-hidden":`true`,className:`ml-1`,children:z===`asc`?`↑`:`↓`})]})})};return k?(0,O.jsx)(f,{name:k.name,message:k.message}):(0,O.jsx)(`div`,{children:E?(0,O.jsxs)(`div`,{className:`mb-4`,children:[(0,O.jsx)(`p`,{className:`mb-2`,children:r(`pages:guildMembers.loadingMembers`,{loaded:w,total:S||`…`})}),(0,O.jsx)(`progress`,{className:`progress is-info`,max:S||void 0,value:S?w:void 0})]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`section`,{className:`warhammer-window-panel guild-member-composition mb-3`,"aria-labelledby":`guild-member-composition-title`,children:[(0,O.jsxs)(`div`,{className:`guild-member-composition-heading`,children:[(0,O.jsx)(`h2`,{className:`title is-5`,id:`guild-member-composition-title`,children:r(`pages:guildMembers.compositionTitle`)}),(0,O.jsx)(`p`,{className:`has-text-grey`,children:r(`pages:guildMembers.compositionCoverage`,{count:b.length,total:S})})]}),(0,O.jsx)(`div`,{className:`guild-member-career-grid`,children:q.map(([e,t])=>{let n=J>0?t/J*100:0,i=M===e,a=r(`enums:career.${e}`);return(0,O.jsxs)(`button`,{className:`guild-member-career${i?` is-selected`:``}`,type:`button`,"aria-pressed":i,"aria-label":r(`pages:guildMembers.careerShare`,{career:a,count:t,percentage:Math.round(n)}),onClick:()=>G({career:i?null:e,membersPage:null}),children:[(0,O.jsxs)(`span`,{className:`guild-member-career-label`,children:[(0,O.jsx)(h,{career:e}),(0,O.jsx)(`span`,{children:a}),(0,O.jsxs)(`strong`,{children:[t,` · `,Math.round(n),`%`]})]}),(0,O.jsx)(`span`,{className:`guild-member-career-track`,"aria-hidden":`true`,children:(0,O.jsx)(`span`,{style:{width:`${n}%`}})})]},e)})})]}),(0,O.jsx)(v,{className:`guild-member-filters`,children:(0,O.jsxs)(`div`,{className:`guild-member-filter-row`,children:[(0,O.jsx)(g,{id:`guild-member-career-filter`,label:r(`pages:guildMembers.classFilter`),value:M,options:[{value:``,label:r(`pages:guildMembers.allClasses`)},...Y.map(e=>({value:e,label:r(`enums:career.${e}`)}))],onChange:e=>G({career:e,membersPage:null})}),(0,O.jsx)(g,{id:`guild-member-rank-filter`,label:r(`pages:guildMembers.rankFilter`),value:I,options:[{value:``,label:r(`pages:guildMembers.allRanks`)},...K.map(e=>({value:e,label:e}))],onChange:e=>G({guildRank:e,membersPage:null})}),(0,O.jsxs)(`div`,{className:`guild-member-filter-summary`,children:[(0,O.jsx)(`span`,{children:r(`pages:guildMembers.showingMembers`,{shown:X.length,total:S})}),(0,O.jsx)(_,{disabled:!M&&!I,onClick:()=>G({career:null,guildRank:null,membersPage:null})})]})]})}),(0,O.jsxs)(p,{className:`guild-member-results-panel mb-3`,children:[(0,O.jsx)(`div`,{className:`table-container`,children:(0,O.jsxs)(`table`,{className:s(`table`,`is-striped`,`is-hoverable`,`is-fullwidth`,`warhammer-guild-member-table`,d&&`is-narrow`),children:[(0,O.jsx)(`thead`,{children:(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`th`,{"aria-label":r(`pages:guildMembers.class`),id:`th-career`,children:r(`pages:guildMembers.class`)}),$(`name`,r(`pages:guildMembers.name`)),$(`level`,r(`pages:guildMembers.level`)),$(`renownRank`,r(`pages:guildMembers.renownRank`)),$(`rank`,r(`pages:guildMembers.guildRank`))]})}),(0,O.jsxs)(`tbody`,{children:[re.map(e=>(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{"aria-labelledby":`th-career`,children:(0,O.jsx)(h,{career:e.character.career})}),(0,O.jsx)(`td`,{children:(0,O.jsx)(l,{to:`/character/${e.character.id}`,children:e.character.name})}),(0,O.jsx)(`td`,{children:e.character.level}),(0,O.jsx)(`td`,{children:e.character.renownRank}),(0,O.jsx)(`td`,{children:e.rank.name})]},e.character.id)),re.length===0&&(0,O.jsx)(`tr`,{children:(0,O.jsx)(`td`,{colSpan:5,className:`has-text-centered`,children:r(`pages:guildMembers.noMatchingMembers`)})})]})]})}),(0,O.jsxs)(`nav`,{className:`query-pagination-footer`,"aria-label":`${r(`common:prevPage`)} / ${r(`common:nextPage`)}`,children:[(0,O.jsx)(g,{id:`guild-members-per-page`,label:r(`common:itemsPerPage`),value:String(H),options:P.map(e=>({value:String(e),label:String(e)})),layout:`inline`,onChange:e=>{G({membersPerPage:Number(e),membersPage:null})}}),(0,O.jsxs)(`div`,{className:`query-pagination-actions`,children:[(0,O.jsx)(`button`,{className:`button is-small`,type:`button`,disabled:Q===0,onClick:()=>G({membersPage:Math.max(0,Q-1)}),children:r(`common:prevPage`)}),Z>1&&(0,O.jsx)(`span`,{className:`query-pagination-page`,"aria-live":`polite`,children:r(`pages:guildMembers.pageOf`,{page:Q+1,pages:Z})}),(0,O.jsx)(`button`,{className:`button is-small`,type:`button`,disabled:Q+1>=Z,onClick:()=>G({membersPage:Q+1}),children:r(`common:nextPage`)})]})]})]})]})})},L=t`
  query GetScenarioCount($where: ScenarioRecordFilterInput) {
    scenarios(where: $where) {
      totalCount
    }
  }
`,R=({characterId:e,guildId:t,wins:r,title:i,defaultLast30Days:a=!0})=>{let{t:s}=o([`common`,`components`]),[c]=u(),{loading:l,error:d,data:p}=n(L,{variables:{where:C(c,{characterId:e,guildId:t,wins:r,defaultLast30Days:a})}});return l?(0,O.jsx)(`progress`,{className:`progress`}):d?(0,O.jsx)(f,{name:d.name,message:d.message}):p?.scenarios?.totalCount==null?(0,O.jsx)(f,{customText:s(`common:notFound`)}):(0,O.jsxs)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:[i,` `,p.scenarios.totalCount!=null&&p.scenarios.totalCount]})},z=t`
  query GetGuildLatestSkirmishes(
    $where: SkirmishFilterInput
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    skirmishes(
      where: $where
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      nodes {
        id
        scenario {
          id
          name
        }
        primaryZone {
          id
          name
        }
        primaryZoneArea {
          id
          name
        }
        startTime
        endTime
        topGuildsByPlayers {
          guild {
            id
            name
            realm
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
          }
          count
        }
        numberOfKills
        numberOfKillsOrder
        numberOfKillsDestruction
        numberOfPlayers
        numberOfPlayersOrder
        numberOfPlayersDestruction
      }
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
    }
  }
`,B=({guildId:e,perPage:t=25})=>{let[n]=u();return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(E,{}),(0,O.jsx)(p,{as:`div`,className:`guild-skirmishes-results-panel`,children:(0,O.jsx)(D,{query:z,queryOptions:{variables:{where:{...w(n),...e==null?{}:{scoreboardEntries:{some:{guildId:{eq:e}}}}}}},perPage:t})})]})},V=[7,30,90],H=(e,t=new Date)=>{let n=e*24*60*60*1e3,r=t.getTime();return{previousFrom:new Date(r-2*n).toISOString(),from:new Date(r-n).toISOString(),to:t.toISOString()}},U=(e,t)=>{let n=e-t;return`${n>0?`+`:``}${n.toLocaleString()}`},W=e=>{let t=Number(e.get(`period`));return V.find(e=>e===t)??30},G=(e,t)=>{let n=new URLSearchParams(e);return n.set(`period`,String(t)),n},K=t`
  query GetGuildOverview(
    $id: ID!
    $previousFrom: DateTime!
    $from: DateTime!
    $to: DateTime!
  ) {
    killsByGuild: kills(
      first: 0
      where: { killerGuildId: { eq: $id }, time: { gte: $from, lt: $to } }
    ) {
      totalCount
    }
    deathsByGuild: kills(
      first: 0
      where: { victimGuildId: { eq: $id }, time: { gte: $from, lt: $to } }
    ) {
      totalCount
    }
    previousKillsByGuild: kills(
      first: 0
      where: {
        killerGuildId: { eq: $id }
        time: { gte: $previousFrom, lt: $from }
      }
    ) {
      totalCount
    }
    previousDeathsByGuild: kills(
      first: 0
      where: {
        victimGuildId: { eq: $id }
        time: { gte: $previousFrom, lt: $from }
      }
    ) {
      totalCount
    }
    skirmishes(
      first: 5
      where: {
        startTime: { gte: $from, lt: $to }
        scoreboardEntries: { some: { guildId: { eq: $id } } }
      }
    ) {
      nodes {
        id
        startTime
        endTime
        numberOfKills
        numberOfPlayers
        primaryZone {
          name
        }
        primaryZoneArea {
          name
        }
        scenario {
          name
        }
        topGuildsByKills {
          guild {
            id
            name
            realm
          }
          count
        }
      }
    }
  }
`,q=e=>new Intl.DateTimeFormat(void 0,{month:`short`,day:`numeric`,hour:`numeric`,minute:`2-digit`}).format(new Date(e)),J=(e,t)=>{let n=Math.max(0,Math.round((new Date(t).getTime()-new Date(e).getTime())/1e3)),r=Math.floor(n/60),i=n%60;return r>0?`${r}m ${i}s`:`${i}s`},Y=({id:e,realm:t})=>{let{t:r}=o([`common`,`components`]),[i,a]=u(),c=W(i),d=(0,N.useMemo)(()=>H(c),[c]),{loading:m,error:h,data:g}=n(K,{variables:{id:e,...d}});if(h)return(0,O.jsx)(f,{name:h.name,message:h.message});let _=g?.killsByGuild?.totalCount??0,v=g?.deathsByGuild?.totalCount??0,y=_-v,b=g?.previousKillsByGuild?.totalCount??0,x=g?.previousDeathsByGuild?.totalCount??0,S=b-x,C=g?.skirmishes?.nodes??[],w=new Map;for(let e of C)for(let n of e.topGuildsByKills)if(n.guild.realm!==t){let e=w.get(n.guild.id)??{id:n.guild.id,name:n.guild.name,kills:0};e.kills+=n.count,w.set(n.guild.id,e)}let T=[...w.values()].toSorted((e,t)=>t.kills-e.kills).slice(0,3);return(0,O.jsxs)(`div`,{className:`guild-overview`,children:[(0,O.jsxs)(p,{className:`guild-overview-panel mb-5`,children:[(0,O.jsxs)(`div`,{className:`level is-mobile mb-4`,children:[(0,O.jsx)(`div`,{className:`level-left`,children:(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`p`,{className:`heading mb-1`,children:r(`components:guildOverview.battleRecord`)}),(0,O.jsx)(`h2`,{className:`title is-4 mb-0`,children:r(`components:guildOverview.lastDays`,{count:c})})]})}),(0,O.jsx)(`div`,{className:`level-right`,children:(0,O.jsx)(`div`,{className:`select is-small`,children:(0,O.jsx)(`select`,{"aria-label":r(`components:guildOverview.timeRange`),value:c,onChange:e=>{let t=Number(e.currentTarget.value),n=V.find(e=>e===t)??30;a(G(i,n))},children:V.map(e=>(0,O.jsx)(`option`,{value:e,children:r(`components:guildOverview.lastDays`,{count:e})},e))})})})]}),m?(0,O.jsx)(`progress`,{className:`progress is-small`}):(0,O.jsxs)(`div`,{className:`columns is-mobile is-variable is-2`,children:[(0,O.jsx)(`div`,{className:`column`,children:(0,O.jsxs)(`div`,{className:`guild-stat`,children:[(0,O.jsx)(`p`,{className:`heading`,children:r(`components:guildOverview.guildKills`)}),(0,O.jsx)(`p`,{className:`title is-3`,children:_.toLocaleString()})]})}),(0,O.jsx)(`div`,{className:`column`,children:(0,O.jsxs)(`div`,{className:`guild-stat`,children:[(0,O.jsx)(`p`,{className:`heading`,children:r(`components:guildOverview.guildDeaths`)}),(0,O.jsx)(`p`,{className:`title is-3`,children:v.toLocaleString()})]})}),(0,O.jsx)(`div`,{className:`column`,children:(0,O.jsxs)(`div`,{className:`guild-stat`,children:[(0,O.jsx)(`p`,{className:`heading`,children:r(`components:guildOverview.netRecord`)}),(0,O.jsxs)(`p`,{className:s(`title is-3`,{"has-text-success":y>0,"has-text-danger":y<0}),children:[y>0?`+`:``,y.toLocaleString()]})]})})]}),!m&&(0,O.jsx)(`p`,{className:`guild-overview-period-comparison is-size-7 has-text-grey`,children:r(`components:guildOverview.previousPeriodComparison`,{days:c,kills:U(_,b),deaths:U(v,x),net:U(y,S)})}),(0,O.jsx)(`p`,{className:`is-size-7 has-text-grey mt-3`,children:r(`components:guildOverview.recordNote`)})]}),(0,O.jsxs)(`div`,{className:`columns is-variable is-5`,children:[(0,O.jsx)(`div`,{className:`column is-two-thirds`,children:(0,O.jsxs)(p,{className:`guild-overview-panel guild-overview-battles h-100`,children:[(0,O.jsxs)(`div`,{className:`level is-mobile mb-4`,children:[(0,O.jsx)(`div`,{className:`level-left`,children:(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`h2`,{className:`title is-4 mb-1`,children:r(`components:guildOverview.recentBattles`)}),(0,O.jsx)(`p`,{className:`subtitle is-6 mb-0`,children:r(`components:guildOverview.recentBattlesNote`)})]})}),(0,O.jsx)(`div`,{className:`level-right`,children:(0,O.jsx)(l,{className:`button is-small is-outlined`,to:`/guild/${e}/skirmishes`,children:r(`components:guildOverview.allBattles`)})})]}),m&&(0,O.jsx)(`progress`,{className:`progress is-small`}),!m&&C.length===0&&(0,O.jsx)(`p`,{className:`has-text-grey`,children:r(`components:guildOverview.noBattles`)}),!m&&C.length>0&&(0,O.jsx)(`div`,{className:`guild-battle-list`,children:C.map(e=>(0,O.jsxs)(l,{className:`guild-battle-row`,to:`/skirmish/${e.id}`,children:[(0,O.jsxs)(`span`,{className:`guild-battle-main`,children:[(0,O.jsx)(`strong`,{children:e.scenario?.name??e.primaryZoneArea?.name??e.primaryZone?.name??r(`components:guildOverview.openBattle`)}),(0,O.jsxs)(`span`,{className:`is-size-7 has-text-grey`,children:[q(e.startTime),` ·`,` `,J(e.startTime,e.endTime)]})]}),(0,O.jsxs)(`span`,{className:`guild-battle-result`,children:[(0,O.jsx)(`strong`,{children:e.numberOfKills.toLocaleString()}),(0,O.jsx)(`span`,{className:`is-size-7 has-text-grey`,children:r(`components:guildOverview.kills`)})]}),(0,O.jsxs)(`span`,{className:`guild-battle-result`,children:[(0,O.jsx)(`strong`,{children:e.numberOfPlayers.toLocaleString()}),(0,O.jsx)(`span`,{className:`is-size-7 has-text-grey`,children:r(`components:guildOverview.players`)})]}),(0,O.jsx)(`span`,{"aria-hidden":`true`,className:`guild-battle-arrow`,children:`›`})]},e.id))})]})}),(0,O.jsx)(`div`,{className:`column`,children:(0,O.jsxs)(p,{className:`guild-overview-panel guild-overview-rivals h-100`,children:[(0,O.jsx)(`p`,{className:`heading mb-1`,children:r(`components:guildOverview.rivalWatch`)}),(0,O.jsx)(`h2`,{className:`title is-4 mb-2`,children:r(`components:guildOverview.rivalWatchTitle`)}),(0,O.jsx)(`p`,{className:`is-size-7 has-text-grey mb-4`,children:r(`components:guildOverview.rivalWatchNote`)}),m&&(0,O.jsx)(`progress`,{className:`progress is-small`}),!m&&T.length===0&&(0,O.jsx)(`p`,{className:`has-text-grey`,children:r(`components:guildOverview.noRivals`)}),!m&&T.length>0&&(0,O.jsx)(`ol`,{className:`guild-rival-list`,children:T.map((t,n)=>(0,O.jsxs)(`li`,{children:[(0,O.jsx)(`span`,{className:`guild-rival-rank`,children:n+1}),(0,O.jsxs)(`span`,{className:`guild-rival-details`,children:[(0,O.jsx)(l,{to:`/guild/${t.id}`,children:t.name}),(0,O.jsx)(l,{className:`guild-feud-link`,to:`/guild/${e}/feud/${t.id}?period=${c}`,children:r(`components:guildOverview.headToHead`)})]}),(0,O.jsx)(`span`,{className:`guild-rival-kills`,children:t.kills.toLocaleString()})]},t.id))}),(0,O.jsx)(`p`,{className:`is-size-7 has-text-grey mt-4`,children:r(`components:guildOverview.rivalDataScope`,{count:C.length})})]})})]})]})},X=t`
  query GetGuildInfo($id: ID!) {
    guild(id: $id) {
      ...GuildInfo
      name
      description
      briefDescription
      level
      realm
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
        career
      }
      members {
        totalCount
        nodes {
          rank {
            name
          }
          character {
            id
            name
            career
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

  ${x}
`,Z=({tab:e})=>{let{t}=o([`common`,`pages`]),{id:i}=r(),{loading:a,error:s,data:c}=n(X,{variables:{id:Number(i)}});return a?(0,O.jsx)(`progress`,{className:`progress`}):s?(0,O.jsx)(f,{name:s.name,message:s.message}):c?.guild==null?(0,O.jsx)(f,{customText:t(`common:notFound`)}):(0,O.jsxs)(`div`,{className:`container is-max-widescreen guild-profile-page`,children:[(0,O.jsx)(`nav`,{className:`breadcrumb character-breadcrumb`,"aria-label":`breadcrumbs`,children:(0,O.jsxs)(`ul`,{children:[(0,O.jsx)(`li`,{children:(0,O.jsx)(l,{to:`/`,children:t(`common:home`)})}),(0,O.jsx)(`li`,{className:`is-active`,children:(0,O.jsx)(l,{to:`/guild/${i}`,children:t(`pages:guildPage.guildId`,{guildId:i})})})]})}),(0,O.jsx)(b,{guild:c.guild}),(0,O.jsx)(`div`,{className:`tabs guild-tabs warhammer-profile-tabs`,children:(0,O.jsxs)(`ul`,{children:[(0,O.jsx)(`li`,{className:e===`overview`?`is-active`:``,children:(0,O.jsx)(l,{to:`/guild/${i}`,children:(0,O.jsx)(`span`,{className:`warhammer-tab-label`,children:t(`pages:guildPage.overview`)})})}),(0,O.jsx)(`li`,{className:e===`kills`?`is-active`:``,children:(0,O.jsx)(l,{to:`/guild/${i}/kills`,children:(0,O.jsx)(`span`,{className:`warhammer-tab-label`,children:t(`pages:guildPage.kills`)})})}),(0,O.jsx)(`li`,{className:e===`members`?`is-active`:``,children:(0,O.jsx)(l,{to:`/guild/${i}/members`,children:(0,O.jsx)(`span`,{className:`warhammer-tab-label`,children:t(`pages:guildPage.members`)})})}),(0,O.jsx)(`li`,{className:e===`scenarios`?`is-active`:``,children:(0,O.jsx)(l,{to:`/guild/${i}/scenarios`,children:(0,O.jsx)(`span`,{className:`warhammer-tab-label`,children:t(`pages:guildPage.scenarios`)})})}),(0,O.jsx)(`li`,{className:e===`skirmishes`?`is-active`:``,children:(0,O.jsx)(l,{to:`/guild/${i}/skirmishes`,children:(0,O.jsx)(`span`,{className:`warhammer-tab-label`,children:t(`pages:guildPage.skirmishes`)})})})]})}),e===`overview`&&(0,O.jsx)(Y,{id:Number(i),realm:c.guild.realm}),e===`kills`&&(0,O.jsxs)(`div`,{children:[(0,O.jsx)(S,{}),(0,O.jsx)(p,{as:`div`,className:`guild-kills-results-panel mb-4`,children:(0,O.jsx)(M,{id:Number(i)})}),(0,O.jsx)(p,{as:`div`,className:`guild-deaths-results-panel mb-4`,children:(0,O.jsx)(A,{id:Number(i)})})]}),e===`members`&&(0,O.jsx)(I,{id:i}),e===`scenarios`&&(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`div`,{className:`columns is-desktop`,children:[(0,O.jsx)(`div`,{className:`column`,children:(0,O.jsx)(R,{guildId:i,wins:!0,title:`Wins`})}),(0,O.jsx)(`div`,{className:`column`,children:(0,O.jsx)(R,{guildId:i,wins:!1,title:`Losses`})})]}),(0,O.jsx)(T,{guildId:i})]}),e===`skirmishes`&&(0,O.jsx)(B,{guildId:i})]})};export{Z as Guild};