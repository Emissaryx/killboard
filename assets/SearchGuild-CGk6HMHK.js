import{o as e,t}from"./useQuery-gND5fu1a.js";import{C as n,an as r,b as i,cn as a,g as o,h as s,m as c,v as l,x as u}from"./index-B81azBzR.js";import{t as d}from"./ErrorMessage-CUZZCirp.js";import{t as f}from"./useWindowDimensions-BncvsBRR.js";import{t as p}from"./QueryPagination-BeNLGtU0.js";import{r as m}from"./searchScope-Ci0lQ3tX.js";var h=a(r(),1),g=c(),_=e`
  query SearchGuilds(
    $query: String!
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    guilds(
      where: { name: { contains: $query } }
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      nodes {
        id
        name
        level
        leader {
          id
          level
          name
          renownRank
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
      totalCount
    }
  }
`,v=()=>{let{query:e=``}=n(),{hash:t}=u();return(0,g.jsx)(i,{to:`${m(e,`guilds`)}${t}`,replace:!0})},y=({query:e})=>{let[n,r]=(0,h.useState)(25),{t:i}=o([`common`,`pages`]),{loading:a,error:c,data:u,refetch:m}=t(_,{variables:{first:n,query:e}}),{width:v}=f(),y=v<=768,b=u?.guilds;return a?(0,g.jsx)(`progress`,{className:`progress`,"aria-label":i(`common:loading`)}):c?(0,g.jsx)(d,{name:c.name,message:c.message}):b?.nodes==null?(0,g.jsx)(d,{customText:i(`common:notFound`)}):(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(`p`,{className:`help search-result-count`,children:i(`pages:searchPage.matchCount`,{count:b.totalCount})}),(0,g.jsx)(`div`,{className:`table-container`,children:(0,g.jsxs)(`table`,{className:s(`table`,`is-striped`,`is-hoverable`,y?`is-narrow`:`is-fullwidth`),children:[(0,g.jsx)(`thead`,{children:(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`th`,{children:i(`pages:searchPageGuild.guild`)}),(0,g.jsx)(`th`,{children:i(`pages:searchPageGuild.leader`)}),(0,g.jsx)(`th`,{children:i(`pages:searchPageGuild.members`)}),(0,g.jsx)(`th`,{children:i(`pages:searchPageGuild.level`)})]})}),(0,g.jsx)(`tbody`,{children:b.nodes.length===0?(0,g.jsx)(`tr`,{children:(0,g.jsx)(`td`,{colSpan:4,children:i(`common:notFound`)})}):b.nodes.map(e=>(0,g.jsxs)(`tr`,{children:[(0,g.jsx)(`td`,{children:(0,g.jsx)(l,{to:`/guild/${e.id}`,children:e.name})}),(0,g.jsx)(`td`,{children:(0,g.jsx)(l,{to:`/character/${e.leader?.id}`,children:e.leader?.name})}),(0,g.jsx)(`td`,{children:e.members?.totalCount}),(0,g.jsx)(`td`,{children:e.level})]},e.id))})]})}),(0,g.jsx)(p,{layout:`footer`,pageInfo:b.pageInfo,perPage:n,onPerPageChange:r,refetch:m})]})};export{y as GuildSearchResults,v as SearchGuildRedirect};