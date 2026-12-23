import{o as e,t}from"./useQuery-gND5fu1a.js";import{d as n,f as r}from"./utils-BlX5oDq_.js";import{C as i,g as a,m as o,v as s,y as c}from"./index-B81azBzR.js";import{t as l}from"./ErrorMessage-CUZZCirp.js";import{t as u}from"./killTime-CglQ2l4j.js";import{t as d}from"./KillsList-CCvUVLH3.js";import{t as f}from"./tippy-react.esm-BZvoeoR1.js";import{n as p}from"./schema-types-DqLBzt85.js";import{t as m}from"./CareerIcon-CN13ggpP.js";import{t as h}from"./WarhammerPanel-Bhv5t_jR.js";import{t as g}from"./GuildHeraldry-C9Zg2Bia.js";import{n as _}from"./useSortableData-wqSnFmyG.js";import{t as v}from"./ZoneHeatmap-Ck0-Kd2d.js";import{t as y}from"./SkirmishList-CJfW9dly.js";import{a as b}from"./WarhammerFormControls-CiM9IAWp.js";var x=o(),S=e`
  query GetScenarioKills(
    $first: Int
    $last: Int
    $before: String
    $after: String
    $filter: KillFilterInput
  ) {
    kills(
      where: $filter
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
          zoneId
        }
        scenario {
          id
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
`,C=({id:e})=>{let{t}=a(`components`);return(0,x.jsx)(d,{title:t(`scenarioKills.title`),query:S,queryOptions:{variables:{filter:{instanceId:{eq:e}}}},perPage:25})},w=e=>e===0?`order`:e===1?`destruction`:`unknown`,T=({entries:e})=>{let{items:t,requestSort:n,sortConfig:r}=_(e),{t:i}=a([`components`,`enums`,`pages`]),o=e.filter(e=>e.quitter).length,c=e.some(e=>e.premadeSize!=null||e.premadeGroup!=null),l=new Set([p.BlackGuard,p.BlackOrc,p.Chosen,p.IronBreaker,p.KnightOfTheBlazingSun,p.SwordMaster]),u=new Set([p.Choppa,p.Slayer,p.Marauder,p.WitchElf,p.WitchHunter,p.WhiteLion]),d=new Set([p.BrightWizard,p.Engineer,p.Magus,p.ShadowWarrior,p.Sorcerer,p.SquigHerder]),v=new Set([p.DiscipleOfKhaine,p.WarriorPriest]),y=new Set([p.Archmage,p.DiscipleOfKhaine,p.RunePriest,p.Shaman,p.WarriorPriest,p.Zealot]),b=[`tank`,`healer`,`meleeDps`,`rangedDps`],S=[0,1].map(t=>{let n=e.filter(e=>e.team===t),r=new Map(b.map(e=>[e,new Map]));return n.forEach(e=>{let t=e.character.career,n;n=l.has(t)?`tank`:u.has(t)?`meleeDps`:d.has(t)?`rangedDps`:y.has(t)&&Number(e.killDamage)>Number(e.healing)?v.has(t)?`meleeDps`:`rangedDps`:`healer`;let i=r.get(n);i.set(t,(i.get(t)??0)+1)}),{team:t,playerCount:n.length,roles:b.map(e=>{let t=[...r.get(e).entries()].sort(([e,t],[n,r])=>r-t||i(`enums:career.${e}`).localeCompare(i(`enums:career.${n}`)));return{role:e,count:t.reduce((e,[,t])=>e+t,0),careers:t}})}}),C=[{key:`deathBlows`,label:i(`components:scenarioScoreboard.dbs`),value:e=>e.deathBlows},{key:`killDamage`,label:i(`components:scenarioScoreboard.killDamage`),value:e=>Number(e.killDamage)},{key:`healing`,label:i(`components:scenarioScoreboard.healing`),value:e=>Number(e.healing)},{key:`protection`,label:i(`components:scenarioScoreboard.protection`),value:e=>Number(e.protection)},{key:`objectiveScore`,label:i(`components:scenarioScoreboard.objectiveScore`),value:e=>Number(e.objectiveScore)}].flatMap(t=>{let n=Math.max(0,...e.map(t.value));if(n===0)return[];let r=e.filter(e=>t.value(e)===n),i=new Set(r.map(e=>w(e.team)));return[{...t,value:n,leaders:r,cardTone:i.size===1?[...i][0]:`mixed`}]}),T=e=>r&&r.key===e?r.direction:``;return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`p`,{className:`has-text-grey is-size-7 mb-2`,children:i(`components:scenarioScoreboard.quittersSummary`,{count:o})}),(0,x.jsx)(`p`,{className:`has-text-grey is-size-7 mb-2`,role:`note`,children:i(c?`components:scenarioScoreboard.queueGroupNote`:`components:scenarioScoreboard.queueGroupUnavailableNote`)}),(0,x.jsxs)(`section`,{className:`scenario-team-composition mb-4`,"aria-label":i(`components:scenarioScoreboard.teamComposition`),children:[(0,x.jsx)(`h2`,{className:`title is-5 mb-2`,children:i(`components:scenarioScoreboard.teamComposition`)}),(0,x.jsx)(`p`,{className:`has-text-grey is-size-7 mb-3`,children:i(`components:scenarioScoreboard.teamCompositionNote`)}),(0,x.jsx)(`div`,{className:`columns is-variable is-3 mb-0`,children:S.map(({team:e,playerCount:t,roles:n})=>(0,x.jsx)(`div`,{className:`column pt-2 pb-2`,children:(0,x.jsxs)(h,{as:`div`,className:`scenario-team-composition__side scenario-team-composition__side--${e}`,children:[(0,x.jsxs)(`h3`,{className:`has-text-weight-bold mb-2`,children:[i(e===0?`pages:scenarioPage.order`:`pages:scenarioPage.destruction`),` `,(0,x.jsxs)(`span`,{className:`has-text-grey is-size-7`,children:[`(`,t,`)`]})]}),t>0?(0,x.jsx)(`div`,{className:`scenario-team-composition__roles`,children:n.map(({role:e,count:t,careers:n})=>(0,x.jsxs)(`div`,{className:`scenario-team-composition__role`,children:[(0,x.jsxs)(`h4`,{className:`has-text-weight-semibold mb-1`,children:[i(`components:scenarioScoreboard.roles.${e}`),` `,(0,x.jsxs)(`span`,{className:`has-text-grey is-size-7`,children:[`(`,t,`)`]})]}),n.length>0?(0,x.jsx)(`ul`,{className:`scenario-team-composition__careers`,children:n.map(([e,t])=>(0,x.jsxs)(`li`,{children:[(0,x.jsx)(m,{career:e}),(0,x.jsx)(`span`,{children:e===p.KnightOfTheBlazingSun?`Knight`:i(`enums:career.${e}`)}),(0,x.jsx)(`span`,{className:`tag is-dark`,children:t})]},e))}):(0,x.jsx)(`p`,{className:`has-text-grey is-size-7 mb-0`,children:`—`})]},e))}):(0,x.jsx)(`p`,{className:`has-text-grey is-size-7`,children:i(`components:scenarioScoreboard.noRecordedPlayers`)})]})},e))})]}),C.length>0&&(0,x.jsxs)(`section`,{className:`scenario-match-leaders mb-4`,"aria-label":i(`components:scenarioScoreboard.matchLeaders`),children:[(0,x.jsx)(`h2`,{className:`title is-5 mb-2`,children:i(`components:scenarioScoreboard.matchLeaders`)}),(0,x.jsx)(`p`,{className:`has-text-grey is-size-7 mb-3`,children:i(`components:scenarioScoreboard.matchLeadersNote`)}),(0,x.jsx)(`div`,{className:`columns is-multiline is-variable is-2`,children:C.map(e=>(0,x.jsx)(`div`,{className:`column is-6-tablet is-4-widescreen`,children:(0,x.jsxs)(h,{as:`div`,className:`scenario-match-leaders__card scenario-match-leaders__card--${e.cardTone}`,children:[(0,x.jsx)(`p`,{className:`has-text-grey is-size-7 mb-1`,children:e.label}),(0,x.jsx)(`p`,{className:`has-text-weight-bold mb-1`,children:e.value.toLocaleString()}),(0,x.jsx)(`p`,{className:`scenario-match-leaders__names mb-0`,children:e.leaders.map(e=>{let t=w(e.team),n=e.team===0?i(`pages:scenarioPage.order`):e.team===1?i(`pages:scenarioPage.destruction`):``;return(0,x.jsx)(`span`,{className:`scenario-match-leaders__name scenario-match-leaders__name--${t}`,children:(0,x.jsx)(s,{to:`/character/${e.character.id}`,title:n,children:e.character.name})},e.character.id)})})]})},e.key))})]}),(0,x.jsx)(`div`,{className:`table-container`,children:(0,x.jsxs)(`table`,{className:`table is-fullwidth`,children:[(0,x.jsx)(`thead`,{className:`is-relative`,children:(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`th`,{id:`th-career`,align:`left`,onClick:()=>n(`character.career`),className:`${T(`career`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.career`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`character.name`),className:`${T(`name`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.name`)}),(0,x.jsx)(`th`,{colSpan:2,align:`left`,onClick:()=>n(`guild.name`),className:`${T(`guild`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.guild`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`level`),className:`${T(`level`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.rank`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`kills`),className:`${T(`kills`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.kills`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`deaths`),className:`${T(`deaths`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.deaths`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`deathBlows`),className:`${T(`deathBlows`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.dbs`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`damage`),className:`${T(`damage`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.damage`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`killDamage`),className:`${T(`killDamage`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.killDamage`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`healing`),className:`${T(`healing`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.healing`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`protection`),className:`${T(`protection`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.protection`)}),(0,x.jsx)(`th`,{align:`left`,onClick:()=>n(`objectiveScore`),className:`${T(`objectiveScore`)} is-clickable has-text-link`,children:i(`components:scenarioScoreboard.objectiveScore`)})]})}),(0,x.jsx)(`tbody`,{children:t.map(e=>(0,x.jsxs)(`tr`,{className:`scenario-scoreboard-row-team-${e.team}`,children:[(0,x.jsx)(`td`,{"aria-labelledby":`th-career`,children:(0,x.jsx)(m,{career:e.character.career})}),(0,x.jsxs)(`td`,{children:[(0,x.jsx)(s,{to:`/character/${e.character.id}`,children:e.character.name}),e.quitter&&(0,x.jsx)(`span`,{className:`tag is-warning is-light is-small ml-2`,children:i(`components:scenarioScoreboard.quitter`)}),(0,x.jsxs)(`div`,{className:`scenario-scoreboard__queue-groups`,"aria-label":i(`components:scenarioScoreboard.queueGroupDetails`),children:[e.premadeGroup!=null&&(0,x.jsxs)(`span`,{className:`scenario-scoreboard__queue-label`,title:i(`components:scenarioScoreboard.queueGroupTitle`),children:[i(`components:scenarioScoreboard.queueGroup`,{group:e.premadeGroup}),e.premadeSize!=null&&(0,x.jsxs)(x.Fragment,{children:[` `,`·`,` `,i(`components:scenarioScoreboard.queuePlayerCount`,{count:e.premadeSize})]})]}),e.premadeGroup==null&&e.premadeSize===1&&(0,x.jsx)(`span`,{className:`scenario-scoreboard__queue-label scenario-scoreboard__queue-label--solo`,title:i(`components:scenarioScoreboard.queueSoloTitle`),children:i(`components:scenarioScoreboard.queueSolo`)}),e.premadeGroup==null&&e.premadeSize!=null&&e.premadeSize>1&&(0,x.jsx)(`span`,{className:`scenario-scoreboard__queue-label`,title:i(`components:scenarioScoreboard.queueGroupTitle`),children:i(`components:scenarioScoreboard.queuePlayerCount`,{count:e.premadeSize})}),e.premadeGroup==null&&e.premadeSize==null&&(0,x.jsx)(`span`,{className:`scenario-scoreboard__queue-label scenario-scoreboard__queue-label--unknown`,title:i(`components:scenarioScoreboard.queueGroupUnavailableTitle`),children:i(`components:scenarioScoreboard.queueGroupUnavailable`)}),e.premadeWarband!=null&&(0,x.jsx)(`span`,{className:`scenario-scoreboard__queue-label scenario-scoreboard__queue-label--warband`,title:i(`components:scenarioScoreboard.queueWarbandTitle`),children:i(`components:scenarioScoreboard.queueWarband`,{warband:e.premadeWarband})})]})]}),(0,x.jsx)(`td`,{children:e.guild&&(0,x.jsx)(s,{to:`/guild/${e.guild.id}`,children:(0,x.jsx)(g,{size:`32`,heraldry:e.guild.heraldry,realm:e.guild.realm})})}),(0,x.jsx)(`td`,{children:e.guild&&(0,x.jsx)(s,{to:`/guild/${e.guild.id}`,children:e.guild.name})}),(0,x.jsx)(`td`,{align:`left`,children:e.level}),(0,x.jsx)(`td`,{align:`left`,children:(0,x.jsx)(f,{placement:`top`,content:(0,x.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Solo Kills: `,e.killsSolo]}),children:(0,x.jsx)(`span`,{children:e.kills})})}),(0,x.jsx)(`td`,{align:`left`,children:(0,x.jsx)(f,{duration:0,placement:`top`,content:(0,x.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Damage Receive: `,e.damageReceived,(0,x.jsx)(`br`,{}),`Healing Received: `,e.healingReceived,(0,x.jsx)(`br`,{}),`Protection Received: `,e.protectionReceived]}),children:(0,x.jsx)(`span`,{children:e.deaths})})}),(0,x.jsx)(`td`,{align:`left`,children:e.deathBlows}),(0,x.jsx)(`td`,{align:`left`,children:(0,x.jsx)(`span`,{children:Number(e.damage).toLocaleString()})}),(0,x.jsx)(`td`,{align:`left`,children:(0,x.jsx)(`span`,{children:Number(e.killDamage).toLocaleString()})}),(0,x.jsx)(`td`,{align:`left`,children:(0,x.jsx)(f,{duration:0,placement:`top`,content:(0,x.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Healing of Self: `,e.healingSelf,(0,x.jsx)(`br`,{}),`Healing of Others: `,e.healingOthers,(0,x.jsx)(`br`,{}),`Resurrections Done: `,e.resurrectionsDone]}),children:(0,x.jsx)(`span`,{children:Number(e.healing).toLocaleString()})})}),(0,x.jsx)(`td`,{align:`left`,children:(0,x.jsx)(f,{duration:0,placement:`top`,content:(0,x.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Protection of Self: `,e.protectionSelf,(0,x.jsx)(`br`,{}),`Protection of Others: `,e.protectionOthers]}),children:(0,x.jsx)(`span`,{children:Number(e.protection).toLocaleString()})})}),(0,x.jsx)(`td`,{align:`left`,children:Number(e.objectiveScore).toLocaleString()})]},e.character.id))})]})})]})},E=e`
  query GetScenarioHeatmap($id: ID) {
    killsHeatmap(instanceId: $id) {
      x
      y
      count
    }
  }
`,D=({zoneId:e,id:n})=>{let{loading:r,error:i,data:o}=t(E,{variables:{id:n}}),{t:s}=a([`common`,`components`]);return r?(0,x.jsx)(`progress`,{className:`progress`}):i?(0,x.jsx)(l,{name:i.name,message:i.message}):o?.killsHeatmap==null||o.killsHeatmap.length===0?(0,x.jsx)(l,{customText:s(`common:notFound`)}):(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`p`,{className:`mb-2`,children:s(`components:scenarioHeatmap.description`)}),(0,x.jsx)(v,{zoneId:e,points:o.killsHeatmap,size:500})]})},O=e`
  query GetScenarioSkirmishes(
    $instanceId: ID
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    skirmishes(
      where: { instanceId: { eq: $instanceId } }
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
`,k=({id:e,perPage:t=25})=>(0,x.jsx)(y,{query:O,queryOptions:{variables:{instanceId:e}},perPage:t}),A=e`
  fragment ScenarioScoreboardEntry on ScenarioScoreboardEntry {
    character {
      id
      name
      career
    }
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
    team
    premadeGroup
    premadeSize
    premadeWarband
    level
    renownRank
    quitter
    protection
    kills
    deathBlows
    deaths
    damage
    healing
    objectiveScore
    killsSolo
    killDamage
    healingSelf
    healingOthers
    protectionSelf
    protectionOthers
    damageReceived
    resurrectionsDone
    healingReceived
    protectionReceived
  }
`,j=e`
  query GetScenarioInfo($id: ID!) {
    scenario(id: $id) {
      id
      scenario {
        id
        name
        zone {
          id
        }
      }
      tier
      startTime
      endTime
      winner
      points
      queueType
      wasSurrender
      scoreboardEntries {
        ...ScenarioScoreboardEntry
      }
    }
  }

  ${A}
`,M={0:`Standard`,1:`Group Ranked`,2:`Discordant Skirmish`,3:`Unused`,4:`City Siege`,5:`Solo Ranked`,6:`Group Challenge`},N=({tab:e})=>{let{t:o}=a([`common`,`pages`,`components`]),{id:d}=i(),[f,p]=c(),m=f.get(`timeZone`)===`local`?`local`:`altdorf`,{loading:g,error:_,data:v}=t(j,{variables:{id:d}});if(g)return(0,x.jsx)(`progress`,{className:`progress`});if(_)return(0,x.jsx)(l,{name:_.name,message:_.message});if(v?.scenario==null)return(0,x.jsx)(l,{customText:o(`common:notFound`)});let{scenario:y}=v,S=new Date(y.startTime),w=new Date(y.endTime),E=r(n({end:w,start:S})),O=[0,1].map(e=>Math.max(0,...(y.scoreboardEntries??[]).filter(t=>t.team===e).map(e=>Number(e.kills))));return(0,x.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,x.jsx)(`nav`,{className:`breadcrumb scenario-breadcrumb`,"aria-label":`breadcrumbs`,children:(0,x.jsxs)(`ul`,{children:[(0,x.jsx)(`li`,{children:(0,x.jsx)(s,{to:`/`,children:o(`common:home`)})}),(0,x.jsx)(`li`,{children:(0,x.jsx)(s,{to:`/scenarios`,children:o(`common:scenarios`)})}),(0,x.jsx)(`li`,{className:`is-active`,children:(0,x.jsx)(s,{to:`/scenario/${d}`,children:o(`pages:scenarioPage.scenarioId`,{scenarioId:d})})})]})}),(0,x.jsx)(h,{className:`scenario-match-header`,"aria-label":y.scenario.name,heading:y.scenario.name,headingLevel:`h1`,headingClassName:`scenario-match-name`,headingContent:(0,x.jsxs)(`dl`,{className:`scenario-match-facts`,children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`dt`,{children:o(`pages:scenarioPage.date`)}),(0,x.jsx)(`dd`,{children:u(S,m,`date`)})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`dt`,{children:o(`pages:scenarioPage.time`)}),(0,x.jsx)(`dd`,{children:u(S,m,`time`)})]}),(0,x.jsxs)(`div`,{className:`scenario-match-time-zone`,children:[(0,x.jsx)(`dt`,{className:`is-sr-only`,children:o(`components:killsFilters.timeZone`)}),(0,x.jsx)(`dd`,{children:(0,x.jsx)(b,{id:`scenario-time-zone`,label:o(`components:killsFilters.timeZone`)??``,value:m,options:[{value:`altdorf`,label:o(`components:killsFilters.altdorfTime`)??``},{value:`local`,label:o(`components:killsFilters.computerTime`)??``}],onChange:e=>{let t=new URLSearchParams(f);e===`local`?t.set(`timeZone`,`local`):t.delete(`timeZone`),p(t,{replace:!0})}})})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`dt`,{children:o(`pages:scenarioPage.duration`)}),(0,x.jsx)(`dd`,{children:E})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`dt`,{children:o(`pages:scenarioPage.type`)}),(0,x.jsx)(`dd`,{children:M[y.queueType]})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`dt`,{children:o(`pages:scenarioPage.tier`)}),(0,x.jsx)(`dd`,{children:y.tier})]})]}),children:(0,x.jsxs)(`div`,{className:`scenario-match-results`,role:`group`,"aria-label":o(`pages:scenarioPage.score`)??`Scenario score`,children:[(0,x.jsxs)(`div`,{className:`scenario-result-card scenario-result-card--order`,children:[(0,x.jsx)(`img`,{src:`/images/icons/scenario/order.png`,width:42,height:42,alt:``}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`scenario-result-realm`,children:o(`pages:scenarioPage.order`)}),(0,x.jsx)(`strong`,{className:`scenario-score-order`,children:y.points?.[0]}),(0,x.jsxs)(`span`,{className:`scenario-most-kills scenario-most-kills--order`,children:[o(`components:scenarioScoreboard.mostKills`),`:`,` `,O[0]]})]}),y.wasSurrender&&y.points[1]>y.points[0]&&(0,x.jsx)(`img`,{className:`scenario-surrender-mark`,src:`/images/icons/scenario/surrender.png`,width:28,height:28,title:o(`pages:scenarioPage.surrender`)??``,alt:o(`pages:scenarioPage.surrender`)??``})]}),(0,x.jsxs)(`div`,{className:`scenario-result-card scenario-result-card--destruction`,children:[(0,x.jsx)(`img`,{src:`/images/icons/scenario/destruction.png`,width:42,height:42,alt:``}),(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`span`,{className:`scenario-result-realm`,children:o(`pages:scenarioPage.destruction`)}),(0,x.jsx)(`strong`,{className:`scenario-score-destruction`,children:y.points?.[1]}),(0,x.jsxs)(`span`,{className:`scenario-most-kills scenario-most-kills--destruction`,children:[o(`components:scenarioScoreboard.mostKills`),`:`,` `,O[1]]})]}),y.wasSurrender&&y.points[0]>y.points[1]&&(0,x.jsx)(`img`,{className:`scenario-surrender-mark`,src:`/images/icons/scenario/surrender.png`,width:28,height:28,title:o(`pages:scenarioPage.surrender`)??``,alt:o(`pages:scenarioPage.surrender`)??``})]})]})}),(0,x.jsx)(`nav`,{className:`tabs is-boxed warhammer-profile-tabs scenario-detail-tabs`,"aria-label":o(`common:scenarioNavigation`)??o(`common:scenarios`),children:(0,x.jsxs)(`ul`,{children:[(0,x.jsx)(`li`,{className:e===`scoreboard`?`is-active`:``,children:(0,x.jsx)(s,{to:`/scenario/${d}`,"aria-current":e===`scoreboard`?`page`:void 0,children:(0,x.jsx)(`span`,{className:`warhammer-tab-label`,children:o(`pages:scenarioPage.scoreboard`)})})}),(0,x.jsx)(`li`,{className:e===`kills`?`is-active`:``,children:(0,x.jsx)(s,{to:`/scenario/${d}/kills`,"aria-current":e===`kills`?`page`:void 0,children:(0,x.jsx)(`span`,{className:`warhammer-tab-label`,children:o(`pages:scenarioPage.kills`)})})}),(0,x.jsx)(`li`,{className:e===`skirmishes`?`is-active`:``,children:(0,x.jsx)(s,{to:`/scenario/${d}/skirmishes`,"aria-current":e===`skirmishes`?`page`:void 0,children:(0,x.jsx)(`span`,{className:`warhammer-tab-label`,children:o(`pages:scenarioPage.skirmishes`)})})}),(0,x.jsx)(`li`,{className:e===`map`?`is-active`:``,children:(0,x.jsx)(s,{to:`/scenario/${d}/map`,"aria-current":e===`map`?`page`:void 0,children:(0,x.jsx)(`span`,{className:`warhammer-tab-label`,children:o(`pages:scenarioPage.map`)})})})]})}),e===`scoreboard`&&(0,x.jsx)(h,{className:`scenario-scoreboard-panel`,"aria-label":o(`pages:scenarioPage.scoreboard`),children:(0,x.jsx)(T,{entries:y.scoreboardEntries})}),e===`kills`&&(0,x.jsx)(C,{id:d||``}),e===`skirmishes`&&(0,x.jsx)(k,{id:d||``}),e===`map`&&(0,x.jsx)(D,{zoneId:y.scenario.zone.id,id:d||``})]})};export{N as Scenario};