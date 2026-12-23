import{C as e,g as t,m as n,v as r}from"./index-B81azBzR.js";import{o as i,t as a}from"./useQuery-gND5fu1a.js";import{t as o}from"./PlayerFeud-BsRzLdOH.js";import{t as s}from"./ErrorMessage-CUZZCirp.js";import{n as c}from"./utils-BlX5oDq_.js";var l=n(),u=({character:e,id:n})=>{let{t:i}=t([`common`,`components`,`enums`]);return(0,l.jsx)(`div`,{className:`card mb-5`,children:(0,l.jsx)(`div`,{className:`card-content`,children:(0,l.jsxs)(`article`,{className:`media`,children:[(0,l.jsx)(`figure`,{className:`media-left`,children:(0,l.jsx)(`figure`,{className:`image is-128x128`,children:(0,l.jsx)(`img`,{src:`/images/corner_icons/ea_icon_corner_character.png`,alt:`Character`})})}),(0,l.jsxs)(`div`,{className:`media-content`,children:[(0,l.jsx)(`a`,{className:`is-size-4`,target:`_blank`,rel:`noopener noreferrer`,href:`https://www.returnofreckoning.com/armory/character/${n}`,children:(0,l.jsx)(`strong`,{children:e.name})}),(0,l.jsx)(`p`,{children:(0,l.jsxs)(`span`,{className:`icon-text`,children:[(0,l.jsx)(`strong`,{children:`${i(`components:characterInfo.career`)} `}),(0,l.jsx)(`span`,{className:`icon`,children:(0,l.jsx)(`img`,{src:c(e.career),alt:i(`enums:career.${e.career}`)??``})}),(0,l.jsx)(`span`,{children:i(`enums:career.${e.career}`)})]})}),(0,l.jsxs)(`p`,{children:[(0,l.jsx)(`strong`,{children:`${i(`components:characterInfo.level`)} `}),e.level]}),(0,l.jsxs)(`p`,{children:[(0,l.jsx)(`strong`,{children:`${i(`components:characterInfo.renownRank`)} `}),e.renownRank]}),e.guildMembership?.guild!=null&&(0,l.jsxs)(`p`,{children:[(0,l.jsx)(`strong`,{children:`${i(`components:characterInfo.guild`)} `}),(0,l.jsx)(r,{to:`/guild/${e.guildMembership.guild.id}`,children:e.guildMembership.guild.name})]})]})]})})})},d=i`
  query GetPlayerFeudInfo($playerId1: ID!, $playerId2: ID!) {
    player1: character(id: $playerId1) {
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

    player2: character(id: $playerId2) {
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

    player1kills: kills(
      first: 0
      where: {
        killerCharacterId: { eq: $playerId1 }
        victimCharacterId: { eq: $playerId2 }
      }
    ) {
      totalCount
    }

    player2kills: kills(
      first: 0
      where: {
        killerCharacterId: { eq: $playerId2 }
        victimCharacterId: { eq: $playerId1 }
      }
    ) {
      totalCount
    }
  }
`,f=()=>{let{t:n}=t([`common`,`pages`]),{playerId1:i,playerId2:c}=e(),{loading:f,error:p,data:m}=a(d,{variables:{playerId1:i,playerId2:c}});return f?(0,l.jsx)(`progress`,{className:`progress`}):p?(0,l.jsx)(s,{name:p.name,message:p.message}):m?.player1==null||m?.player2==null?(0,l.jsx)(s,{customText:n(`common:notFound`)}):(0,l.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,l.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,l.jsxs)(`ul`,{children:[(0,l.jsx)(`li`,{children:(0,l.jsx)(r,{to:`/`,children:n(`common:home`)})}),(0,l.jsx)(`li`,{className:`is-active`,children:(0,l.jsx)(r,{to:`/character/${i}/feud/${c}`,children:n(`pages:playerFeud.playerFeudId`,{playerId1:i,playerId2:c})})})]})}),(0,l.jsxs)(`div`,{className:`columns is-desktop`,children:[(0,l.jsx)(`div`,{className:`column is-5`,children:(0,l.jsx)(u,{id:i||``,character:m.player1})}),(0,l.jsxs)(`div`,{className:`column`,children:[(0,l.jsx)(`div`,{className:`container is-flex is-justify-content-center`,children:(0,l.jsx)(`figure`,{className:`image is-128x128 mt-2`,children:(0,l.jsx)(`img`,{src:`/images/corner_icons/swordhammer.png`,alt:`Player Feud`})})}),(0,l.jsxs)(`div`,{className:`container is-flex is-justify-content-center is-size-5`,children:[(0,l.jsx)(`span`,{className:`has-text-weight-bold has-text-info`,children:m.player1kills.totalCount}),(0,l.jsx)(`span`,{className:`mx-3`,children:`vs`}),` `,(0,l.jsx)(`span`,{className:`has-text-weight-bold has-text-info`,children:m.player2kills.totalCount})]})]}),(0,l.jsx)(`div`,{className:`column is-5`,children:(0,l.jsx)(u,{id:c||``,character:m.player2})})]}),(0,l.jsx)(o,{player1:i||``,player2:c||``})]})};export{f as PlayerFeudPage};