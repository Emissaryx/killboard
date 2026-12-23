import{o as e,t}from"./useQuery-gND5fu1a.js";import{an as n,cn as r,g as i,h as a,m as o,v as s,y as c}from"./index-B81azBzR.js";import{t as l}from"./ErrorMessage-CUZZCirp.js";import{t as u}from"./useWindowDimensions-BncvsBRR.js";import{t as d}from"./GuildHeraldry-C9Zg2Bia.js";import{t as f}from"./GuildLink-DLH627Mm.js";import{t as p}from"./CareerIcon-CN13ggpP.js";import{t as m}from"./QueryPagination-BeNLGtU0.js";var h=r(n(),1),g=o(),_=e`
  query GetRankedLeaderboard(
    $season: ID
    $type: RankedLeaderboardRatingType!
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    rankedSeason(id: $season) {
      id
      mainSeason
      name
      start
      end
      leaderboard(
        type: $type
        first: $first
        last: $last
        before: $before
        after: $after
      ) {
        nodes {
          character {
            id
            name
            career
          }
          guild {
            id
            name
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
          careerRank
          rank
          rating
          wins
          losses
          draws
          renownRank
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
`,v=({season:e,type:n})=>{let{t:r}=i([`components`,`common`]),{width:o}=u(),c=o<=768,[v,y]=(0,h.useState)(20),{loading:b,error:x,data:S,refetch:C}=t(_,{variables:{first:v,season:e,type:n===`solo`?`RANKED_SOLO`:`RANKED_GROUP`}});if(b)return(0,g.jsx)(`progress`,{className:`progress`});if(x)return(0,g.jsx)(l,{name:x.name,message:x.message});if(S?.rankedSeason?.leaderboard?.nodes==null)return(0,g.jsx)(l,{customText:r(`common:notFound`)});let w=S.rankedSeason.leaderboard.nodes,{pageInfo:T}=S.rankedSeason.leaderboard;return(0,g.jsxs)(`div`,{className:`table-container`,children:[(0,g.jsxs)(`table`,{className:a(`table`,`is-striped`,`is-hoverable`,`is-marginless`,c?`is-narrow`:`is-fullwidth`),children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`th`,{children:r(`components:rankedLeaderboard.rank`)}),c?(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`th`,{children:r(`components:rankedLeaderboard.name`)}),(0,g.jsx)(`th`,{"aria-label":`empty header`})]}):(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`th`,{id:`th-career`,children:r(`components:rankedLeaderboard.career`)}),(0,g.jsx)(`th`,{children:r(`components:rankedLeaderboard.name`)}),(0,g.jsx)(`th`,{colSpan:2,children:r(`components:rankedLeaderboard.guild`)}),(0,g.jsx)(`th`,{align:`right`,children:r(`components:rankedLeaderboard.renownRank`)}),(0,g.jsx)(`th`,{align:`right`,children:r(`components:rankedLeaderboard.wins`)}),(0,g.jsx)(`th`,{align:`right`,children:r(`components:rankedLeaderboard.losses`)}),(0,g.jsx)(`th`,{align:`right`,children:r(`components:rankedLeaderboard.draws`)})]}),(0,g.jsx)(`th`,{align:`right`,children:r(`components:rankedLeaderboard.rating`)})]})}),(0,g.jsx)(`tbody`,{children:w.map(e=>(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{children:e.rank}),c?(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`td`,{children:(0,g.jsxs)(`article`,{className:`media`,children:[(0,g.jsx)(`figure`,{className:`media-left`,children:(0,g.jsx)(p,{career:e.character.career})}),(0,g.jsx)(`div`,{className:`media-content`,children:(0,g.jsxs)(`div`,{className:`content`,children:[(0,g.jsx)(s,{to:`/character/${e.character.id}`,children:(0,g.jsx)(`strong`,{children:e.character.name})}),(0,g.jsx)(`br`,{}),(0,g.jsx)(f,{guild:e.guild}),(0,g.jsx)(`br`,{}),(0,g.jsxs)(`small`,{children:[r(`components:rankedLeaderboard.renownRank`),`\xA0`,e.renownRank]})]})})]})}),(0,g.jsxs)(`td`,{align:`right`,children:[(0,g.jsxs)(`small`,{children:[r(`components:rankedLeaderboard.wins`),`\xA0`,e.wins]}),(0,g.jsx)(`br`,{}),(0,g.jsxs)(`small`,{children:[r(`components:rankedLeaderboard.losses`),`\xA0`,e.losses]}),(0,g.jsx)(`br`,{}),(0,g.jsxs)(`small`,{children:[r(`components:rankedLeaderboard.draws`),`\xA0`,e.draws]})]})]}):(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`td`,{"aria-labelledby":`th-career`,children:(0,g.jsx)(p,{career:e.character.career})}),(0,g.jsx)(`td`,{children:(0,g.jsx)(s,{to:`/character/${e.character.id}`,children:e.character.name})}),(0,g.jsx)(`td`,{children:e.guild?.id!=null&&(0,g.jsx)(s,{to:`/guild/${e.guild.id}`,children:(0,g.jsx)(d,{size:`32`,heraldry:e.guild.heraldry,realm:e.guild.realm})})}),(0,g.jsx)(`td`,{children:(0,g.jsx)(f,{guild:e.guild})}),(0,g.jsx)(`td`,{align:`right`,children:e.renownRank}),(0,g.jsx)(`td`,{align:`right`,children:e.wins}),(0,g.jsx)(`td`,{align:`right`,children:e.losses}),(0,g.jsx)(`td`,{align:`right`,children:e.draws})]}),(0,g.jsx)(`td`,{align:`right`,children:e.rating})]},e.character.id))})]}),(0,g.jsx)(m,{pageInfo:T,perPage:v,onPerPageChange:y,refetch:C})]})},y=e`
  query GetRankedLeaderboardSeasons {
    rankedSeasons {
      id
      name
      start
      end
      mainSeason
    }
  }
`,b=()=>{let{t:e}=i([`common`,`pages`]),[n,r]=c(),{loading:a,error:o,data:u}=t(y,{});if(a)return(0,g.jsx)(`progress`,{className:`progress`});if(o)return(0,g.jsx)(l,{name:o.name,message:o.message});if(u?.rankedSeasons==null)return(0,g.jsx)(l,{customText:e(`common:notFound`)});let[d]=u.rankedSeasons.filter(e=>e.mainSeason).slice(-1),f=n.get(`season`)??d.id,p=n.get(`type`)??`solo`;return(0,g.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,g.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,g.jsxs)(`ul`,{children:[(0,g.jsx)(`li`,{children:(0,g.jsx)(s,{to:`/`,children:e(`common:home`)})}),(0,g.jsx)(`li`,{className:`is-active`,children:(0,g.jsx)(s,{to:`/ranked-leaderboard`,children:e(`common:rankedLeaderboard`)})})]})}),(0,g.jsxs)(`div`,{children:[(0,g.jsx)(`div`,{className:`card mb-5`,children:(0,g.jsx)(`div`,{className:`card-content`,children:(0,g.jsxs)(`div`,{className:`columns`,children:[(0,g.jsx)(`div`,{className:`column`,children:(0,g.jsx)(`div`,{className:`select`,children:(0,g.jsx)(`select`,{value:f,onChange:e=>{n.set(`season`,e.target.value),r(n)},children:u?.rankedSeasons.map(e=>(0,g.jsx)(`option`,{value:e.id,children:e.name}))})})}),(0,g.jsx)(`div`,{className:`column`,children:(0,g.jsx)(`div`,{className:`select`,children:(0,g.jsxs)(`select`,{value:p,onChange:e=>{n.set(`type`,e.target.value),r(n)},children:[(0,g.jsx)(`option`,{value:`solo`,children:e(`pages:rankedLeaderboard.typeSolo`)}),(0,g.jsx)(`option`,{value:`group`,children:e(`pages:rankedLeaderboard.typeGroup`)})]})})})]})})}),(0,g.jsx)(v,{season:f,type:p})]})]})};export{b as RankedLeaderboard};