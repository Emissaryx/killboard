import{o as e,t}from"./useQuery-gND5fu1a.js";import{t as n}from"./format-CUUjSg3w.js";import{d as r,f as i,l as a,n as o}from"./utils-BlX5oDq_.js";import{t as s}from"./formatISO-q3jSDQ9N.js";import{C as c,an as l,cn as u,g as d,h as f,m as p,v as m}from"./index-B81azBzR.js";import{t as h}from"./ErrorMessage-CUZZCirp.js";import{f as g}from"./schema-types-DqLBzt85.js";import{t as _}from"./tippy-react.esm-BZvoeoR1.js";import{t as v}from"./CareerIcon-CN13ggpP.js";import{t as y}from"./GuildHeraldry-C9Zg2Bia.js";import{t as b}from"./useSortableData-wqSnFmyG.js";import{t as x}from"./QueryPagination-BeNLGtU0.js";import{t as S}from"./WarhammerPanel-Bhv5t_jR.js";import{t as C}from"./GuildLink-DLH627Mm.js";import{t as w}from"./ZoneHeatmap-Ck0-Kd2d.js";import{a as T,l as E,t as D}from"./ZoneOverviewMap-CxDs07kO.js";import{t as O}from"./KillsList-CCvUVLH3.js";import{t as k}from"./CharacterInfo-BIZG7jml.js";import{t as A}from"./ZoneLink-cMp8EmW9.js";var j=u(l(),1),M=p(),N=e`
  query GetSkirmishScoreboard(
    $id: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
    $order: [SkirmishScoreboardEntrySortInput!]
  ) {
    skirmish(id: $id) {
      id
      scoreboardEntries(
        first: $first
        last: $last
        before: $before
        after: $after
        order: $order
      ) {
        nodes {
          realm
          kills
          killsSolo
          deaths
          deathBlows
          damage
          damageReceived
          healing
          healingReceived
          protection
          protectionReceived
          killDamage
          healingSelf
          healingOthers
          protectionSelf
          protectionOthers
          resurrectionsDone
          level
          renownRank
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
`,P=({id:e})=>{let[n,r]=j.useState(25),{t:i}=d([`components`]),{loading:a,error:o,data:s,refetch:c}=t(N,{variables:{first:n,id:e,order:[{deathBlows:`DESC`}]}}),[l,u]=j.useState({direction:b.descending,key:`deathBlows`}),f=e=>{let t=b.descending;l&&l.key===e&&l.direction===b.descending&&(t=b.ascending),u({direction:t,key:e}),c({order:{[e]:t===b.ascending?`ASC`:`DESC`}})},p=e=>l&&l.key===e?l.direction:``;if(a)return(0,M.jsx)(`progress`,{className:`progress`});if(o)return(0,M.jsx)(h,{name:o.name,message:o.message});if(s?.skirmish?.scoreboardEntries?.nodes==null)return(0,M.jsx)(h,{customText:i(`common:notFound`)});let g=s.skirmish.scoreboardEntries.nodes,{pageInfo:C}=s.skirmish.scoreboardEntries;return(0,M.jsx)(S,{className:`skirmish-scoreboard-panel`,children:(0,M.jsxs)(`div`,{className:`table-container`,children:[(0,M.jsxs)(`table`,{className:`table is-fullwidth`,children:[(0,M.jsx)(`thead`,{className:`is-relative`,children:(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`th`,{align:`left`,id:`th-career`,children:i(`components:skirmishScoreboard.career`)}),(0,M.jsx)(`th`,{align:`left`,children:i(`components:skirmishScoreboard.name`)}),(0,M.jsx)(`th`,{colSpan:2,align:`left`,children:i(`components:skirmishScoreboard.guild`)}),(0,M.jsx)(`th`,{align:`left`,onClick:()=>f(`level`),className:`${p(`level`)} is-clickable has-text-link`,children:i(`components:skirmishScoreboard.rank`)}),(0,M.jsx)(`th`,{align:`left`,onClick:()=>f(`kills`),className:`${p(`kills`)} is-clickable has-text-link`,children:i(`components:skirmishScoreboard.kills`)}),(0,M.jsx)(`th`,{align:`left`,onClick:()=>f(`deaths`),className:`${p(`deaths`)} is-clickable has-text-link`,children:i(`components:skirmishScoreboard.deaths`)}),(0,M.jsx)(`th`,{align:`left`,onClick:()=>f(`deathBlows`),className:`${p(`deathBlows`)} is-clickable has-text-link`,children:i(`components:skirmishScoreboard.dbs`)}),(0,M.jsx)(`th`,{align:`left`,onClick:()=>f(`damage`),className:`${p(`damage`)} is-clickable has-text-link`,children:i(`components:skirmishScoreboard.damage`)}),(0,M.jsx)(`th`,{align:`left`,onClick:()=>f(`killDamage`),className:`${p(`killDamage`)} is-clickable has-text-link`,children:i(`components:skirmishScoreboard.killDamage`)}),(0,M.jsx)(`th`,{align:`left`,onClick:()=>f(`healing`),className:`${p(`healing`)} is-clickable has-text-link`,children:i(`components:skirmishScoreboard.healing`)}),(0,M.jsx)(`th`,{align:`left`,onClick:()=>f(`protection`),className:`${p(`protection`)} is-clickable has-text-link`,children:i(`components:skirmishScoreboard.protection`)})]})}),(0,M.jsx)(`tbody`,{children:g.map(t=>(0,M.jsxs)(`tr`,{className:`skirmish-scoreboard-row-realm-${t.realm}`.toLowerCase(),children:[(0,M.jsx)(`td`,{"aria-labelledby":`th-career`,children:(0,M.jsx)(v,{career:t.character.career})}),(0,M.jsx)(`td`,{children:(0,M.jsx)(m,{to:`/character/${t.character.id}`,children:t.character.name})}),(0,M.jsx)(`td`,{children:t.guild&&(0,M.jsx)(m,{to:`/guild/${t.guild.id}`,children:(0,M.jsx)(y,{size:`32`,heraldry:t.guild.heraldry,realm:t.guild.realm})})}),(0,M.jsx)(`td`,{children:t.guild&&(0,M.jsx)(m,{to:`/guild/${t.guild.id}`,children:t.guild.name})}),(0,M.jsx)(`td`,{align:`left`,children:t.level}),(0,M.jsx)(`td`,{align:`left`,children:(0,M.jsx)(_,{placement:`top`,content:(0,M.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Solo Kills: `,t.killsSolo]}),children:(0,M.jsx)(`span`,{children:t.kills})})}),(0,M.jsx)(`td`,{align:`left`,children:(0,M.jsx)(_,{duration:0,placement:`top`,content:(0,M.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Damage Receive: `,t.damageReceived,(0,M.jsx)(`br`,{}),`Healing Received: `,t.healingReceived,(0,M.jsx)(`br`,{}),`Protection Received: `,t.protectionReceived]}),children:(0,M.jsx)(`span`,{children:t.deaths})})}),(0,M.jsx)(`td`,{align:`left`,children:t.deathBlows}),(0,M.jsx)(`td`,{align:`left`,children:(0,M.jsx)(`span`,{children:Number(t.damage).toLocaleString()})}),(0,M.jsx)(`td`,{align:`left`,children:(0,M.jsx)(m,{to:`/skirmish/${e}/damage/${t.character.id}`,children:(0,M.jsx)(`span`,{children:Number(t.killDamage).toLocaleString()})})}),(0,M.jsx)(`td`,{align:`left`,children:(0,M.jsx)(_,{duration:0,placement:`top`,content:(0,M.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Healing of Self: `,t.healingSelf,(0,M.jsx)(`br`,{}),`Healing of Others: `,t.healingOthers,(0,M.jsx)(`br`,{}),`Resurrections Done: `,t.resurrectionsDone]}),children:(0,M.jsx)(`span`,{children:Number(t.healing).toLocaleString()})})}),(0,M.jsx)(`td`,{align:`left`,children:(0,M.jsx)(_,{duration:0,placement:`top`,content:(0,M.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Protection of Self: `,t.protectionSelf,(0,M.jsx)(`br`,{}),`Protection of Others: `,t.protectionOthers]}),children:(0,M.jsx)(`span`,{children:Number(t.protection).toLocaleString()})})})]},t.character.id))})]}),(0,M.jsx)(x,{layout:`footer`,pageInfo:C,perPage:n,onPerPageChange:r,refetch:c})]})})},F=e`
  query GetSkirmishTopPlayer(
    $id: ID!
    $order: [SkirmishScoreboardEntrySortInput!]
  ) {
    skirmish(id: $id) {
      id
      scoreboardEntries(first: 1, order: $order) {
        nodes {
          realm
          damage
          healing
          protection
          deathBlows
          level
          renownRank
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
        }
      }
    }
  }
`,I=({id:e,attribute:n,title:r,className:i})=>{let{t:a}=d([`pages`]),{loading:s,error:c,data:l}=t(F,{variables:{id:e,order:[{[n]:`DESC`}]}});if(s)return(0,M.jsx)(S,{heading:a(r),headingLevel:`h3`,className:f(`skirmish-top-player`,i),children:(0,M.jsx)(`progress`,{className:`progress`})});if(c||l?.skirmish?.scoreboardEntries?.nodes==null||l?.skirmish.scoreboardEntries.nodes.length===0||l?.skirmish.scoreboardEntries.nodes[0][n]===0)return(0,M.jsx)(S,{heading:a(r),headingLevel:`h3`,headingContent:(0,M.jsx)(`span`,{className:`has-text-grey`,children:`-`}),className:f(`skirmish-top-player`,i),children:(0,M.jsxs)(`small`,{children:[`Lvl -`,(0,M.jsx)(`br`,{}),`RR -`]})});let[u]=l.skirmish.scoreboardEntries.nodes;return(0,M.jsxs)(S,{heading:a(r),headingLevel:`h3`,headingContent:(0,M.jsx)(`span`,{className:`has-text-grey`,children:Number(u[n]).toLocaleString()}),className:f(`skirmish-top-player`,i),children:[(0,M.jsx)(`div`,{children:(0,M.jsxs)(`span`,{className:`icon-text`,children:[(0,M.jsx)(`span`,{className:`icon`,children:(0,M.jsx)(`img`,{src:o(u.character.career),alt:a(`enums:career.${u.character.career}`)??``})}),(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`div`,{children:(0,M.jsx)(m,{to:`/character/${u.character.id}`,children:u.character.name})}),(0,M.jsxs)(`small`,{children:[`Lvl `,(0,M.jsx)(`strong`,{children:u.level}),` / RR`,` `,(0,M.jsx)(`strong`,{children:u.renownRank})]})]})]})}),u.guild?.id!=null&&u.guild.name&&(0,M.jsxs)(`span`,{className:`icon-text`,children:[(0,M.jsx)(`span`,{className:`icon`,children:(0,M.jsx)(y,{size:`24`,heraldry:u.guild.heraldry,realm:u.guild.realm})}),(0,M.jsx)(C,{guild:u.guild})]})]})},L=e`
  query GetSkirmishZoneMap($id: ID!) {
    zone(id: $id) {
      id
      mapSetup {
        nwCornerX
        nwCornerY
        seCornerX
        seCornerY
      }
      ...ZoneMapPoints
    }
  }
  ${T}
`,R=[`chapters`,`objectives`,`keeps`,`landmarks`],z=({zoneId:e,heatmap:n,size:r})=>{let{t:i}=d(`pages`),{data:a}=t(L,{variables:{id:e},skip:e===``}),o=a?.zone,s=(0,j.useMemo)(()=>E(o?.mapPoints??[],o?.id??``),[o]);return o?.mapSetup==null?(0,M.jsx)(w,{zoneId:e,points:n,size:r}):(0,M.jsx)(`div`,{style:{maxWidth:`100%`,width:`${r}px`},children:(0,M.jsx)(D,{zoneId:o.id,mapSetup:o.mapSetup,points:s,heatmap:n,heatmapShown:!0,heatmapLabel:i(`zonePage.layers.kills`),layers:R})})},B=e`
  query GetSkirmishKills(
    $first: Int
    $last: Int
    $before: String
    $after: String
    $skirmishId: ID!
    $damagePercent: UnsignedByteOperationFilterInput
  ) {
    kills(
      first: $first
      last: $last
      before: $before
      after: $after
      where: { skirmishId: { eq: $skirmishId }, damagePercent: $damagePercent }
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
`,V=({id:e})=>(0,M.jsx)(O,{query:B,queryOptions:{variables:{skirmishId:e}},perPage:25}),H=e`
  query GetSkirmishDamage($id: ID!) {
    skirmish(id: $id) {
      id
      killDamage {
        attackerType
        damageType
        ability {
          id
          name
          iconUrl
        }
        damageAmount
      }
    }
  }
`,U=({id:e})=>{let{loading:n,error:r,data:i}=t(H,{variables:{id:e}}),o=i?.skirmish?.killDamage;if(n||o==null)return(0,M.jsx)(`progress`,{className:`progress`});if(r)return(0,M.jsx)(h,{name:r.name,message:r.message});let s=o.reduce((e,t)=>{let n=e.find(e=>a(e)===a(t)&&e.ability?.iconUrl===t.ability?.iconUrl);return n?n.damageAmount+=t.damageAmount:e.push({...t}),e},[]),c=o.reduce((e,t)=>e+t.damageAmount,0);return(0,M.jsx)(`table`,{className:`table is-striped is-narrow`,width:`100%`,children:(0,M.jsxs)(`tbody`,{children:[s.toSorted((e,t)=>t.damageAmount-e.damageAmount).map(e=>(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`td`,{style:{verticalAlign:`middle`},children:e.ability&&(0,M.jsx)(`figure`,{className:`image is-24x24`,children:(0,M.jsx)(`img`,{src:e.ability.iconUrl,alt:`Ability Icon`})})}),(0,M.jsx)(`td`,{children:a(e)}),(0,M.jsx)(`td`,{align:`right`,children:Number(e.damageAmount).toLocaleString()}),(0,M.jsxs)(`td`,{align:`right`,children:[(Number(e.damageAmount)/c*100).toFixed(2).toLocaleString(),` `,`%`]})]})),(0,M.jsxs)(`tr`,{children:[(0,M.jsxs)(`td`,{align:`right`,colSpan:3,children:[`Total: `,c.toLocaleString()]}),(0,M.jsx)(`td`,{})]})]})})},W=e`
  query GetSkirmishDamageByCharacter($id: ID!, $characterId: ID!) {
    character(id: $characterId) {
      name
      renownRank
      level
      career
      guildMembership {
        guild {
          id
          name
        }
      }
    }
    skirmish(id: $id) {
      id
      killDamageByCharacter(id: $characterId) {
        attackerType
        damageType
        ability {
          id
          name
          iconUrl
        }
        damageAmount
      }
    }
  }
`,G=({id:e})=>{let{characterId:n}=c(),{loading:r,error:i,data:o}=t(W,{variables:{characterId:n,id:e}}),s=o?.skirmish?.killDamageByCharacter;if(r||s==null)return(0,M.jsx)(`progress`,{className:`progress`});if(i)return(0,M.jsx)(h,{name:i.name,message:i.message});let l=s.reduce((e,t)=>{let n=e.find(e=>a(e)===a(t)&&e.ability?.iconUrl===t.ability?.iconUrl);return n?n.damageAmount+=t.damageAmount:e.push({...t}),e},[]),u=s.reduce((e,t)=>e+t.damageAmount,0);return(0,M.jsxs)(`div`,{children:[(0,M.jsx)(k,{id:Number(n)}),(0,M.jsx)(`table`,{className:`table is-striped is-narrow`,width:`100%`,children:(0,M.jsxs)(`tbody`,{children:[l.toSorted((e,t)=>t.damageAmount-e.damageAmount).map(e=>(0,M.jsxs)(`tr`,{children:[(0,M.jsx)(`td`,{style:{verticalAlign:`middle`},children:e.ability&&(0,M.jsx)(`figure`,{className:`image is-24x24`,children:(0,M.jsx)(`img`,{src:e.ability.iconUrl,alt:`Ability Icon`})})}),(0,M.jsx)(`td`,{children:a(e)}),(0,M.jsx)(`td`,{align:`right`,children:Number(e.damageAmount).toLocaleString()}),(0,M.jsxs)(`td`,{align:`right`,children:[(Number(e.damageAmount)/u*100).toFixed(2).toLocaleString(),` `,`%`]})]})),(0,M.jsxs)(`tr`,{children:[(0,M.jsxs)(`td`,{align:`right`,colSpan:3,children:[`Total: `,u.toLocaleString()]}),(0,M.jsx)(`td`,{})]})]})})]})},K=e`
  query GetSkirmishInfo($id: ID!) {
    skirmish(id: $id) {
      id
      instance {
        id
        scenario {
          id
          name
        }
      }
      primaryZone {
        id
        name
      }
      startTime
      endTime
      heatmap {
        x
        y
        count
      }
      numberOfKills
      numberOfKillsOrder
      numberOfKillsDestruction
      numberOfPlayers
      numberOfPlayersOrder
      numberOfPlayersDestruction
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
      topGuildsByKills {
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
    }
  }
`,q=({tab:e})=>{let{t:a}=d([`common`,`pages`]),{id:o}=c(),{loading:l,error:u,data:f}=t(K,{variables:{id:o}});if(l)return(0,M.jsx)(`progress`,{className:`progress`});if(u)return(0,M.jsx)(h,{name:u.name,message:u.message});if(f?.skirmish==null)return(0,M.jsx)(h,{customText:a(`common:notFound`)});let{skirmish:p}=f,_=new Date(p.startTime),v=new Date(p.endTime),b=r({end:v,start:_});(b.days||b.hours||b.minutes)&&(b.seconds=void 0);let x=i(b);return(0,M.jsxs)(`div`,{className:`container is-max-widescreen mt-2 skirmish-page`,children:[(0,M.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,M.jsxs)(`ul`,{children:[(0,M.jsx)(`li`,{children:(0,M.jsx)(m,{to:`/`,children:a(`common:home`)})}),(0,M.jsx)(`li`,{children:(0,M.jsx)(m,{to:`/skirmishes`,children:a(`common:skirmishes`)})}),(0,M.jsx)(`li`,{className:`is-active`,children:(0,M.jsx)(m,{to:`/skirmish/${o}`,children:a(`pages:skirmishPage.skirmishId`,{skirmishId:o})})})]})}),(0,M.jsxs)(`div`,{className:`columns is-desktop`,children:[(0,M.jsx)(`div`,{className:`column`,style:{height:`200px`},children:(0,M.jsxs)(S,{as:`section`,className:`skirmish-summary-panel`,style:{height:`100%`},children:[(0,M.jsx)(`p`,{className:`is-size-5`,children:(0,M.jsx)(`strong`,{children:p.instance==null?(0,M.jsx)(A,{id:p.primaryZone?.id,name:p.primaryZone?.name}):(0,M.jsx)(m,{to:`/scenario/${p.instance.id}`,children:p.instance.scenario.name})})}),(0,M.jsxs)(`div`,{className:`is-flex is-justify-content-space-between`,children:[(0,M.jsx)(`div`,{children:(0,M.jsx)(`strong`,{children:a(`pages:skirmishPage.startTime`)})}),(0,M.jsxs)(`div`,{children:[s(_,{representation:`date`}),` `,n(_,`HH:mm`)]})]}),(0,M.jsxs)(`div`,{className:`is-flex is-justify-content-space-between`,children:[(0,M.jsx)(`div`,{children:(0,M.jsx)(`strong`,{children:a(`pages:skirmishPage.duration`)})}),(0,M.jsx)(`div`,{children:x})]}),(0,M.jsxs)(`div`,{className:`is-flex is-justify-content-space-between`,children:[(0,M.jsx)(`div`,{children:(0,M.jsx)(`strong`,{children:a(`pages:skirmishPage.totalPlayers`)})}),(0,M.jsxs)(`div`,{children:[p.numberOfPlayers,(0,M.jsxs)(`span`,{className:`has-text-grey`,children:[` `,`(`,(0,M.jsx)(`span`,{className:`text-color-order`,children:p.numberOfPlayersOrder}),` `,`/`,` `,(0,M.jsx)(`span`,{className:`text-color-destruction`,children:p.numberOfPlayersDestruction}),`)`]})]})]}),(0,M.jsxs)(`div`,{className:`is-flex is-justify-content-space-between`,children:[(0,M.jsx)(`div`,{children:(0,M.jsx)(`strong`,{children:a(`pages:skirmishPage.totalKills`)})}),(0,M.jsxs)(`div`,{children:[p.numberOfKills,` `,(0,M.jsxs)(`span`,{className:`has-text-grey`,children:[` `,`(`,(0,M.jsx)(`span`,{className:`text-color-order`,children:p.numberOfKillsOrder}),` `,`/`,` `,(0,M.jsx)(`span`,{className:`text-color-destruction`,children:p.numberOfKillsDestruction}),`)`]})]})]})]})}),(0,M.jsx)(`div`,{className:`column`,style:{height:`200px`},children:(0,M.jsxs)(S,{as:`section`,className:`skirmish-summary-panel`,style:{height:`100%`},children:[(0,M.jsx)(`p`,{className:`is-size-5`,children:(0,M.jsx)(`strong`,{children:`Most Players`})}),p.topGuildsByPlayers.map(e=>(0,M.jsxs)(`div`,{className:`is-flex is-justify-content-space-between mb-1`,children:[(0,M.jsxs)(`span`,{className:`icon-text`,children:[(0,M.jsx)(`span`,{className:`icon`,children:(0,M.jsx)(y,{size:`24`,heraldry:e.guild.heraldry,realm:e.guild.realm})}),(0,M.jsx)(m,{to:`/guild/${e.guild.id}`,children:e.guild.name})]}),(0,M.jsx)(`div`,{className:e.guild.realm===g.Destruction?`text-color-destruction`:`text-color-order`,children:e.count})]},e.guild.id))]})}),(0,M.jsx)(`div`,{className:`column`,style:{height:`200px`},children:(0,M.jsxs)(S,{as:`section`,className:`skirmish-summary-panel`,style:{height:`100%`},children:[(0,M.jsx)(`p`,{className:`is-size-5`,children:(0,M.jsx)(`strong`,{children:`Most Kills`})}),p.topGuildsByKills.map(e=>(0,M.jsxs)(`div`,{className:`is-flex is-justify-content-space-between mb-1`,children:[(0,M.jsxs)(`span`,{className:`icon-text`,children:[(0,M.jsx)(`span`,{className:`icon`,children:(0,M.jsx)(y,{size:`24`,realm:e.guild.realm,heraldry:e.guild.heraldry})}),(0,M.jsx)(m,{to:`/guild/${e.guild.id}`,children:e.guild.name})]}),(0,M.jsx)(`div`,{className:e.guild.realm===g.Destruction?`text-color-destruction`:`text-color-order`,children:e.count})]},e.guild.id))]})})]}),(0,M.jsxs)(`div`,{className:`columns is-desktop`,children:[(0,M.jsxs)(`div`,{className:`column is-4`,children:[(0,M.jsx)(I,{id:o??``,attribute:`damage`,title:`pages:skirmishPage.topDamagePlayer`,className:`skirmish-top-damage-player`}),(0,M.jsx)(I,{id:o??``,attribute:`healing`,title:`pages:skirmishPage.topHealingPlayer`,className:`skirmish-top-healing-player`})]}),(0,M.jsxs)(`div`,{className:`column is-4`,children:[(0,M.jsx)(I,{id:o??``,attribute:`deathBlows`,title:`pages:skirmishPage.topDeathBlowsPlayer`,className:`skirmish-top-deathblows-player`}),(0,M.jsx)(I,{id:o??``,attribute:`protection`,title:`pages:skirmishPage.topProtectionPlayer`,className:`skirmish-top-protection-player`})]}),(0,M.jsx)(`div`,{className:`column is-4`,children:(0,M.jsx)(`div`,{className:`mx-4`,children:(0,M.jsx)(S,{as:`div`,className:`skirmish-heatmap-panel`,children:(0,M.jsx)(z,{zoneId:p.primaryZone?.id??``,heatmap:f.skirmish.heatmap,size:300})})})})]}),(0,M.jsxs)(`div`,{className:`tabs`,children:[(0,M.jsx)(`li`,{className:e===`scoreboard`?`is-active`:``,children:(0,M.jsx)(m,{to:`/skirmish/${o}`,children:a(`pages:skirmishPage.scoreboard`)})}),(0,M.jsx)(`li`,{className:e===`kills`?`is-active`:``,children:(0,M.jsx)(m,{to:`/skirmish/${o}/kills`,children:a(`pages:skirmishPage.kills`)})}),(0,M.jsx)(`li`,{className:e===`damage`?`is-active`:``,children:(0,M.jsx)(m,{to:`/skirmish/${o}/damage`,children:a(`pages:skirmishPage.damage`)})})]}),e===`scoreboard`&&(0,M.jsx)(P,{id:o??``}),e===`kills`&&(0,M.jsx)(V,{id:o??``}),e===`damage`&&(0,M.jsx)(U,{id:o??``}),e===`characterDamage`&&(0,M.jsx)(G,{id:o??``})]})};export{q as Skirmish};