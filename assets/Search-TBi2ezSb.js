import{o as e,t}from"./useQuery-gND5fu1a.js";import{C as n,an as r,cn as i,g as a,h as o,m as s,v as c,y as l}from"./index-B81azBzR.js";import{t as u}from"./CareerIcon-CN13ggpP.js";import{t as d}from"./GuildLink-DLH627Mm.js";import{t as f}from"./SearchBox-DFLLBi6_.js";import{n as p}from"./searchScope-Ci0lQ3tX.js";import{GuildSearchResults as m}from"./SearchGuild-CGk6HMHK.js";import{t as h}from"./ErrorMessage-CUZZCirp.js";import{t as g}from"./QueryPagination-BeNLGtU0.js";import{t as _}from"./ItemPopupTrigger-Do3IkO4E.js";import{r as v}from"./itemUtils-Dzm4-ENj.js";import{t as y}from"./useWindowDimensions-BncvsBRR.js";var b=e=>{switch(e.__typename){case`Keep`:case`BattlefieldObjective`:case`PublicQuest`:case`LandmarkMapPoint`:case`WarcampMapPoint`:return e.position.zone;case`Instance`:return e.zone;default:return null}},x=e=>{switch(e.__typename){case`Character`:return`/character/${e.id}`;case`Guild`:return`/guild/${e.id}`;case`Item`:return`/item/${e.id}`;case`Quest`:return`/quest/${e.id}`;case`Creature`:return`/creature/${e.id}`;case`Instance`:return`/instance/${e.id}`;case`LiveEvent`:return`/events`;case`WarJournalStoryline`:return`/storylines/${e.id}`;case`WarJournalEntry`:return`/storylines/${e.storyline.id}/${e.id}`;case`Zone`:return`/zone/${e.id}`;case`Keep`:case`BattlefieldObjective`:case`PublicQuest`:case`LandmarkMapPoint`:case`WarcampMapPoint`:{let t=b(e);return t?`/zone/${t.id}`:null}case`GameObject`:return`/gameobject/${e.id}`;default:return null}},S=e=>({Instance:`fa-solid fa-dungeon`,LandmarkMapPoint:`fa-solid fa-map-pin`,LiveEvent:`fa-solid fa-calendar-days`,WarJournalEntry:`fa-solid fa-book-open`,WarJournalStoryline:`fa-solid fa-book-open`,WarcampMapPoint:`fa-solid fa-flag`})[e.__typename],C=i(r(),1),w=s(),T=e`
  query Search(
    $query: String!
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    search(
      query: $query
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      nodes {
        __typename
        name
        ... on Character {
          id
          level
          career
          renownRank
          guildMembership {
            guild {
              id
              name
            }
          }
        }
        ... on Guild {
          id
        }
        ... on Item {
          id
          iconUrl
          rarity
          itemSet {
            id
          }
        }
        ... on Quest {
          id
        }
        ... on Creature {
          id
        }
        ... on Instance {
          id
        }
        ... on WarJournalStoryline {
          id
        }
        ... on WarJournalEntry {
          id
          storyline {
            id
            name
          }
        }
        ... on Zone {
          id
        }
        ... on GameObject {
          id
        }
        ... on Keep {
          id
          position {
            zone {
              id
              name
            }
          }
        }
        ... on BattlefieldObjective {
          id
          position {
            zone {
              id
              name
            }
          }
        }
        ... on PublicQuest {
          id
          position {
            zone {
              id
              name
            }
          }
        }
        ... on LandmarkMapPoint {
          id
          position {
            zone {
              id
              name
            }
          }
        }
        ... on WarcampMapPoint {
          id
          position {
            zone {
              id
              name
            }
          }
        }
        ... on Instance {
          zone {
            id
            name
          }
        }
        ... on WarJournalEntry {
          storyline {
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
      totalCount
    }
  }
`,E=e`
  query SearchPlayers(
    $query: String!
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    characters(
      where: { name: { contains: $query } }
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      nodes {
        __typename
        id
        name
        level
        career
        renownRank
        guildMembership {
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
      totalCount
    }
  }
`,D=({result:e})=>{if(e.__typename===`Character`)return(0,w.jsx)(u,{career:e.career});if(e.__typename===`Item`)return(0,w.jsx)(_,{itemId:e.id,children:(0,w.jsx)(c,{to:`/item/${e.id}`,children:(0,w.jsx)(`figure`,{className:`image is-32x32 m-0`,children:(0,w.jsx)(`img`,{src:e.iconUrl,alt:e.name})})})});let t=S(e);return t?(0,w.jsx)(`span`,{className:`icon`,"aria-hidden":`true`,children:(0,w.jsx)(`i`,{className:t})}):null},O=({result:e})=>{let t=x(e),n=(0,w.jsx)(`strong`,{className:e.__typename===`Item`?v(e):void 0,children:e.name});return t?(0,w.jsx)(c,{to:t,children:n}):(0,w.jsx)(w.Fragment,{children:n})},k=({result:e})=>{let{t}=a(`pages`);if(e.__typename===`Character`)return(0,w.jsxs)(`small`,{children:[t(`searchPage.levelShort`,{level:e.level}),(0,w.jsx)(`br`,{}),t(`searchPage.renownRankShort`,{rank:e.renownRank})]});if(e.__typename===`WarJournalEntry`)return(0,w.jsx)(`small`,{children:(0,w.jsx)(c,{to:`/storylines/${e.storyline.id}`,children:e.storyline.name})});let n=b(e);return n?(0,w.jsx)(`small`,{children:(0,w.jsx)(c,{to:`/zone/${n.id}`,children:n.name})}):null},A=({query:e,playersOnly:n})=>{let[r,i]=(0,C.useState)(25),{t:s}=a([`common`,`pages`]),c=t(T,{variables:{first:r,query:e},skip:n}),l=t(E,{variables:{first:r,query:e},skip:!n}),u=n?l.loading:c.loading,f=n?l.error:c.error,p=n?l.refetch:c.refetch,{width:m}=y(),_=m<=768,v=n?l.data?.characters:c.data?.search,b=v?.nodes??[];return u?(0,w.jsx)(`progress`,{className:`progress`,"aria-label":s(`common:loading`)}):f?(0,w.jsx)(h,{name:f.name,message:f.message}):v==null?(0,w.jsx)(h,{customText:s(`common:notFound`)}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{className:`help search-result-count`,children:s(`pages:searchPage.matchCount`,{count:v.totalCount})}),(0,w.jsx)(`div`,{className:`table-container`,children:(0,w.jsxs)(`table`,{className:o(`table`,`is-striped`,`is-hoverable`,_?`is-narrow`:`is-fullwidth`),children:[(0,w.jsx)(`thead`,{children:(0,w.jsxs)(`tr`,{children:[(0,w.jsx)(`th`,{}),(0,w.jsx)(`th`,{children:s(`pages:searchPage.name`)}),(0,w.jsx)(`th`,{children:s(`pages:searchPage.info`)}),(0,w.jsx)(`th`,{align:`right`,children:s(`pages:searchPage.type`)})]})}),(0,w.jsx)(`tbody`,{children:b.length===0?(0,w.jsx)(`tr`,{children:(0,w.jsx)(`td`,{colSpan:4,children:s(`common:notFound`)})}):b.map(e=>(0,w.jsxs)(`tr`,{children:[(0,w.jsx)(`td`,{children:(0,w.jsx)(D,{result:e})}),(0,w.jsxs)(`td`,{children:[(0,w.jsx)(O,{result:e}),e.__typename===`Character`&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`br`,{}),(0,w.jsx)(d,{guild:e.guildMembership?.guild})]})]}),(0,w.jsx)(`td`,{children:(0,w.jsx)(k,{result:e})}),(0,w.jsx)(`td`,{align:`right`,children:(0,w.jsx)(`span`,{className:`tag is-primary`,children:s(`pages:searchPage.types.${e.__typename}`,{defaultValue:e.__typename})})})]},`${e.__typename}-${`id`in e?e.id:e.name}`))})]})}),(0,w.jsx)(g,{layout:`footer`,pageInfo:v.pageInfo,perPage:r,onPerPageChange:i,refetch:p})]})},j=()=>{let{t:e}=a([`common`,`pages`]),{query:t=``}=n(),[r]=l(),i=p(r.get(`scope`));return(0,w.jsxs)(`div`,{className:`container is-max-desktop mt-2`,children:[(0,w.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,w.jsxs)(`ul`,{children:[(0,w.jsx)(`li`,{children:(0,w.jsx)(c,{to:`/`,children:e(`common:home`)})}),(0,w.jsx)(`li`,{className:`is-active`,children:(0,w.jsx)(c,{to:`/search`,children:e(`pages:searchPage.search`)})})]})}),(0,w.jsx)(f,{initialQuery:t,scope:i}),i===`guilds`?(0,w.jsx)(m,{query:t}):(0,w.jsx)(A,{query:t,playersOnly:i===`players`})]})};export{j as Search};