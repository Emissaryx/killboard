import{i as e,r as t}from"./format-CUUjSg3w.js";import{o as n,t as r}from"./useQuery-gND5fu1a.js";import{cn as i,g as a,m as o,on as s,v as c,y as l}from"./index-B81azBzR.js";import{t as u}from"./CareerIcon-CN13ggpP.js";import{t as d}from"./GuildLink-DLH627Mm.js";import{t as f}from"./ErrorMessage-CUZZCirp.js";import{t as p}from"./SearchBox-DFLLBi6_.js";import{t as m}from"./GuildHeraldry-C9Zg2Bia.js";import{i as h,n as g,r as _,t as v}from"./SkirmishFilters-CpEK03X8.js";import{n as y,t as b}from"./SkirmishList-CJfW9dly.js";import{d as x,i as S,l as C,n as w,t as T,u as E}from"./_baseOrderBy-_b3hp9h1.js";import{c as D}from"./get-CCcdcvo9.js";var O=o(),k=({data:e})=>{let{t}=a([`common`,`components`]);return(0,O.jsxs)(`table`,{className:`table is-striped is-hoverable is-fullwidth is-marginless`,children:[(0,O.jsx)(`thead`,{children:(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`th`,{children:t(`components:leaderboard.rank`)}),(0,O.jsx)(`th`,{children:t(`components:leaderboard.player`)}),(0,O.jsx)(`th`,{className:`has-text-right`,children:t(`components:leaderboard.kills`)})]})}),(0,O.jsx)(`tbody`,{children:e.map(e=>(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{children:e.rank}),(0,O.jsx)(`td`,{children:(0,O.jsxs)(`div`,{className:`media leaderboard-player-data`,children:[(0,O.jsx)(`div`,{className:`media-left`,children:(0,O.jsx)(u,{career:e.character.career})}),(0,O.jsx)(`div`,{className:`media-content`,children:(0,O.jsxs)(`div`,{className:`content`,children:[(0,O.jsx)(c,{to:`/character/${e.character.id}`,children:(0,O.jsx)(`strong`,{children:e.character.name})}),(0,O.jsx)(`br`,{}),(0,O.jsx)(d,{guild:e.character.guildMembership?.guild})]})}),(0,O.jsxs)(`div`,{className:`media-content player-rr-lvl-container`,children:[(0,O.jsxs)(`span`,{children:[`Lvl `,e.character.level]}),(0,O.jsxs)(`span`,{children:[`RR `,e.character.renownRank]})]})]})}),(0,O.jsx)(`td`,{className:`has-text-right`,children:e.kills})]},e.rank))})]})},A=n`
  query GetWeeklyLeaderboard($year: Int!, $week: Int!) {
    weeklyKillLeaderboard(year: $year, week: $week) {
      rank
      kills
      character {
        id
        name
        career
        level
        renownRank
        guildMembership {
          guild {
            id
            name
          }
        }
      }
    }
  }
`,j=()=>{let{t:n}=a([`common`,`components`]),i=new Date,o=new Date(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate()),s=t(o),c=e(o),{loading:l,error:u,data:d}=r(A,{variables:{week:s,year:c}});return l?(0,O.jsx)(`progress`,{className:`progress`}):u?(0,O.jsx)(f,{name:u.name,message:u.message}):d?.weeklyKillLeaderboard==null?(0,O.jsx)(`p`,{children:n(`common:error`)}):(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:n(`components:leaderboard.weeklyTitle`)}),(0,O.jsx)(k,{data:d.weeklyKillLeaderboard.slice(0,10)})]})},M=n`
  query GetMonthlyLeaderboard($year: Int!, $month: Int!) {
    monthlyKillLeaderboard(year: $year, month: $month) {
      rank
      kills
      character {
        id
        name
        career
        level
        renownRank
        guildMembership {
          guild {
            id
            name
          }
        }
      }
    }
  }
`,N=()=>{let{t:e}=a([`common`,`components`]),t=new Date().getUTCMonth()+1,n=new Date().getUTCFullYear(),{loading:i,error:o,data:s}=r(M,{variables:{month:t,year:n}});return i?(0,O.jsx)(`progress`,{className:`progress`}):o?(0,O.jsx)(f,{name:o.name,message:o.message}):s?.monthlyKillLeaderboard==null?(0,O.jsx)(`p`,{children:e(`common:error`)}):(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:e(`components:leaderboard.monthlyTitle`)}),(0,O.jsx)(k,{data:s.monthlyKillLeaderboard.slice(0,10)})]})},P=({data:e})=>{let{t}=a([`common`,`components`]);return(0,O.jsx)(`div`,{className:`table-container`,children:(0,O.jsxs)(`table`,{className:`table is-striped is-hoverable is-fullwidth is-marginless`,children:[(0,O.jsx)(`thead`,{children:(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`th`,{children:t(`components:leaderboardGuild.rank`)}),(0,O.jsx)(`th`,{id:`th-guildname`,children:t(`components:leaderboardGuild.guildName`)}),(0,O.jsx)(`th`,{className:`has-text-right`,children:t(`components:leaderboardGuild.kills`)})]})}),(0,O.jsx)(`tbody`,{children:e.map(e=>(0,O.jsxs)(`tr`,{children:[(0,O.jsx)(`td`,{children:e.rank}),(0,O.jsx)(`td`,{"aria-labelledby":`th-guildname`,children:(0,O.jsxs)(`article`,{className:`media`,children:[(0,O.jsx)(`figure`,{className:`media-left`,children:(0,O.jsx)(m,{size:`48`,heraldry:e.guild.heraldry,realm:e.guild.realm})}),(0,O.jsx)(`div`,{className:`media-content`,children:(0,O.jsxs)(`div`,{className:`content`,children:[(0,O.jsx)(c,{to:`/guild/${e.guild.id}`,children:(0,O.jsx)(`strong`,{children:e.guild.name})}),(0,O.jsx)(`br`,{})]})})]})}),(0,O.jsx)(`td`,{className:`has-text-right`,children:e.kills})]},e.rank))})]})})},F=n`
  query GetMonthlyGuildLeaderboard($year: Int!, $month: Int!) {
    monthlyGuildKillLeaderboard(year: $year, month: $month) {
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
      rank
      kills
    }
  }
`,I=()=>{let{t:e}=a([`common`,`components`]),t=new Date().getUTCMonth()+1,n=new Date().getUTCFullYear(),{loading:i,error:o,data:s}=r(F,{variables:{month:t,year:n}});return i?(0,O.jsx)(`progress`,{className:`progress`}):o?(0,O.jsx)(f,{name:o.name,message:o.message}):s?.monthlyGuildKillLeaderboard==null?(0,O.jsx)(`p`,{children:e(`common:error`)}):(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:e(`components:leaderboardGuild.monthlyTitle`)}),(0,O.jsx)(P,{data:s.monthlyGuildKillLeaderboard.slice(0,10)})]})},L=n`
  query GetWeeklyGuildLeaderboard($year: Int!, $week: Int!) {
    weeklyGuildKillLeaderboard(year: $year, week: $week) {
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
      rank
      kills
    }
  }
`,R=()=>{let{t:n}=a([`common`,`components`]),i=new Date,o=new Date(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate()),s=t(o),c=e(o),{loading:l,error:u,data:d}=r(L,{variables:{week:s,year:c}});return l?(0,O.jsx)(`progress`,{className:`progress`}):u?(0,O.jsx)(f,{name:u.name,message:u.message}):d?.weeklyGuildKillLeaderboard==null?(0,O.jsx)(`p`,{children:n(`common:error`)}):(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:n(`components:leaderboardGuild.weeklyTitle`)}),(0,O.jsx)(P,{data:d.weeklyGuildKillLeaderboard.slice(0,10)})]})},z=n`
  query GetLatestSkirmishes(
    $first: Int
    $last: Int
    $before: String
    $after: String
    $where: SkirmishFilterInput
  ) {
    skirmishes(
      first: $first
      last: $last
      before: $before
      after: $after
      where: $where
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
`,B=({perPage:e=25})=>{let{t}=a(`components`),[n]=l();return(0,O.jsxs)(`div`,{children:[(0,O.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:t(`latestSkirmishes.title`)}),(0,O.jsx)(v,{}),(0,O.jsx)(b,{query:z,queryOptions:{variables:{where:g(n)}},perPage:e})]})},V=s(((e,t)=>{var n=T(),r=D();t.exports=function(e,t,i,a){return e==null?[]:(r(t)||(t=t==null?[]:[t]),i=a?void 0:i,r(i)||(i=i==null?[]:[i]),n(e,t,i))}})),H=s(((e,t)=>{t.exports=function(e,t,n,r){for(var i=e.length,a=n+(r?1:-1);r?a--:++a<i;)if(t(e[a],a,e))return a;return-1}})),U=s(((e,t)=>{t.exports=function(e){return e!==e}})),W=s(((e,t)=>{t.exports=function(e,t,n){for(var r=n-1,i=e.length;++r<i;)if(e[r]===t)return r;return-1}})),G=s(((e,t)=>{var n=H(),r=U(),i=W();t.exports=function(e,t,a){return t===t?i(e,t,a):n(e,r,a)}})),K=s(((e,t)=>{var n=G();t.exports=function(e,t){return!!(e!=null&&e.length)&&n(e,t,0)>-1}})),q=s(((e,t)=>{t.exports=function(e,t,n){for(var r=-1,i=e==null?0:e.length;++r<i;)if(n(t,e[r]))return!0;return!1}})),J=s(((e,t)=>{t.exports=function(){}})),Y=s(((e,t)=>{var n=S(),r=J(),i=C();t.exports=n&&1/i(new n([,-0]))[1]==1/0?function(e){return new n(e)}:r})),X=s(((e,t)=>{var n=x(),r=K(),i=q(),a=E(),o=Y(),s=C(),c=200;t.exports=function(e,t,l){var u=-1,d=r,f=e.length,p=!0,m=[],h=m;if(l)p=!1,d=i;else if(f>=c){var g=t?null:o(e);if(g)return s(g);p=!1,d=a,h=new n}else h=t?[]:m;e:for(;++u<f;){var _=e[u],v=t?t(_):_;if(_=l||_!==0?_:0,p&&v===v){for(var y=h.length;y--;)if(h[y]===v)continue e;t&&h.push(v),m.push(_)}else d(h,v,l)||(h!==m&&h.push(v),m.push(_))}return m}})),Z=s(((e,t)=>{var n=w(),r=X();t.exports=function(e,t){return e&&e.length?r(e,n(t,2)):[]}})),Q=i(V(),1),$=i(Z(),1),ee=n`
  query GetTopSkirmishes {
    topSkirmishes {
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
  }
`,te=()=>{let{t:e}=a(`components`),{loading:t,error:n,data:i}=r(ee);if(t)return(0,O.jsxs)(`div`,{className:`mb-3`,children:[(0,O.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:e(`topSkirmishes.title`)}),(0,O.jsx)(`progress`,{className:`progress`}),`;`]});if(n)return(0,O.jsxs)(`div`,{className:`mb-3`,children:[(0,O.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:e(`topSkirmishes.title`)}),(0,O.jsx)(f,{name:n.name,message:n.message}),` `]});let o=(0,$.default)((0,Q.default)(i?.topSkirmishes,e=>e.kills?.totalCount,`desc`),e=>e.id);return o==null?(0,O.jsx)(`p`,{children:e(`common:error`)}):(0,O.jsxs)(`div`,{className:`mb-3`,children:[(0,O.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:e(`topSkirmishes.title`)}),(0,O.jsx)(y,{data:o})]})},ne=({tab:e})=>{let{t}=a([`pages`]);return(0,O.jsxs)(`div`,{className:`container is-mobile mt-2`,children:[e===`scenarios`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(h,{}),(0,O.jsx)(_,{perPage:25})]}),e===`players`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(p,{}),(0,O.jsxs)(`div`,{className:`columns home-leaderboard-columns`,children:[(0,O.jsx)(`div`,{className:`column is-6`,children:(0,O.jsx)(N,{})}),(0,O.jsx)(`div`,{className:`column is-6`,children:(0,O.jsx)(j,{})})]})]}),e===`guilds`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(p,{}),(0,O.jsxs)(`div`,{className:`is-flex is-justify-content-flex-end is-flex-wrap-wrap mb-4`,style:{gap:`0.5rem`},children:[(0,O.jsx)(c,{className:`button is-outlined`,to:`/guild-feud`,children:t(`pages:guildFeud.navButton`)}),(0,O.jsx)(c,{className:`button is-outlined`,to:`/guild-register`,children:t(`pages:guildRegister.browse`)})]}),(0,O.jsxs)(`div`,{className:`columns home-leaderboard-columns`,children:[(0,O.jsx)(`div`,{className:`column is-6`,children:(0,O.jsx)(I,{})}),(0,O.jsx)(`div`,{className:`column is-6`,children:(0,O.jsx)(R,{})})]})]}),e===`skirmishes`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(te,{}),(0,O.jsx)(B,{})]})]})};export{ne as Home};