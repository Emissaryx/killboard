import{o as e}from"./useQuery-gND5fu1a.js";import{g as t,m as n,v as r}from"./index-B81azBzR.js";import{t as i}from"./WarhammerPanel-Bhv5t_jR.js";import{t as a}from"./KillsList-CCvUVLH3.js";var o=n(),s=e`
  query GetGuildFeud(
    $guild1Id: ID!
    $guild2Id: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
    $time: DateTimeOperationFilterInput
  ) {
    kills(
      where: {
        time: $time
        or: [
          { killerGuildId: { eq: $guild1Id }, victimGuildId: { eq: $guild2Id } }
          { killerGuildId: { eq: $guild2Id }, victimGuildId: { eq: $guild1Id } }
        ]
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
          zoneId
        }
        scenario {
          id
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
      }
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
    }
  }
`,c=({guild1:e,guild2:n,time:c})=>{let{t:l}=t(`components`);return(0,o.jsx)(i,{className:`mt-3 guild-feud-results-panel`,heading:(0,o.jsx)(r,{to:`/guild/${e}/feud/${n}`,children:l(`guildFeud.title`)}),children:(0,o.jsx)(a,{query:s,queryOptions:{variables:{guild1Id:e,guild2Id:n,time:c}},perPage:25,mobileCards:!0,preserveQueryTime:!0})})};export{c as t};