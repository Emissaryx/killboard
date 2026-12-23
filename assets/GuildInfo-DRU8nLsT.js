import{g as e,m as t,v as n}from"./index-B81azBzR.js";import{t as r}from"./GuildHeraldry-C9Zg2Bia.js";import{o as i}from"./useQuery-gND5fu1a.js";import{f as a}from"./schema-types-DqLBzt85.js";var o=t(),s=i`
  fragment GuildInfo on Guild {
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
    }
  }
`,c=({guild:t})=>{let{t:i}=e([`components`]);return(0,o.jsxs)(`section`,{className:`guild-profile-card warhammer-identity-frame is-${t.realm===a.Order?`order`:`destruction`}`,children:[(0,o.jsx)(r,{size:`64`,heraldry:t.heraldry,realm:t.realm}),(0,o.jsxs)(`div`,{className:`guild-profile-main`,children:[(0,o.jsx)(`h1`,{className:`guild-profile-name`,children:t.name}),t.briefDescription&&(0,o.jsx)(`p`,{className:`guild-profile-motto`,children:t.briefDescription}),(0,o.jsxs)(`div`,{className:`guild-profile-facts`,children:[(0,o.jsx)(`span`,{className:`guild-profile-fact guild-profile-realm`,children:t.realm===a.Order?`Order`:`Destruction`}),(0,o.jsx)(`span`,{className:`guild-profile-fact`,children:i(`components:guildInfo.guildLevel`,{level:t.level})}),(0,o.jsx)(`span`,{className:`guild-profile-fact`,children:i(`components:guildInfo.memberCount`,{count:t.members?.totalCount??0})})]})]}),t.leader&&(0,o.jsxs)(`p`,{className:`guild-profile-leader`,children:[(0,o.jsx)(`span`,{children:i(`components:guildInfo.leader`)}),(0,o.jsx)(n,{to:`/character/${t.leader.id}`,children:t.leader.name})]}),t.description&&(0,o.jsxs)(`details`,{className:`guild-profile-description`,children:[(0,o.jsx)(`summary`,{children:i(`components:guildInfo.aboutGuild`)}),(0,o.jsx)(`div`,{children:t.description})]})]})};export{c as n,s as t};