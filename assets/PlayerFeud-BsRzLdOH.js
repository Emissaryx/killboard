import{o as e}from"./useQuery-gND5fu1a.js";import{g as t,m as n,v as r}from"./index-B81azBzR.js";import{t as i}from"./KillsList-CCvUVLH3.js";var a=n(),o=e`
  query GetPlayerFeud(
    $player1Id: ID!
    $player2Id: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    kills(
      where: {
        or: [
          {
            killerCharacterId: { eq: $player1Id }
            victimCharacterId: { eq: $player2Id }
          }
          {
            killerCharacterId: { eq: $player2Id }
            victimCharacterId: { eq: $player1Id }
          }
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
`,s=({player1:e,player2:n})=>{let{t:s}=t(`components`);return(0,a.jsxs)(`div`,{className:`mt-3`,children:[(0,a.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase`,children:(0,a.jsx)(r,{to:`/character/${e}/feud/${n}`,children:s(`playerFeud.title`)})}),(0,a.jsx)(i,{query:o,queryOptions:{variables:{player1Id:e,player2Id:n}},perPage:25})]})};export{s as t};