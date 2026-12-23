import{o as e,t}from"./useQuery-gND5fu1a.js";import{an as n,cn as r,g as i,m as a}from"./index-B81azBzR.js";import{n as o}from"./utils-BlX5oDq_.js";import{t as s}from"./ErrorMessage-CUZZCirp.js";import{t as c}from"./GuildLink-DLH627Mm.js";var l=r(n(),1),u=a(),d=e`
  query GetCharacterInfo($id: ID!) {
    character(id: $id) {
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
`,f=({id:e,onLoaded:n})=>{let{t:r}=i([`common`,`components`,`enums`,`pages`]),{loading:a,error:f,data:p}=t(d,{variables:{id:e}});return(0,l.useEffect)(()=>{p?.character!=null&&n?.({id:p.character.id,name:p.character.name})},[p?.character,n]),a?(0,u.jsx)(`progress`,{className:`progress`}):f?(0,u.jsx)(s,{name:f.name,message:f.message}):p?.character==null?(0,u.jsx)(s,{customText:r(`common:notFound`)}):(0,u.jsxs)(`section`,{className:`character-identity-card card`,"aria-label":r(`pages:characterPage.characterIdentity`),children:[(0,u.jsx)(`img`,{className:`character-identity-emblem`,src:`/images/corner_icons/ea_icon_corner_character.png`,alt:``}),(0,u.jsxs)(`div`,{className:`character-identity-main`,children:[(0,u.jsx)(`a`,{className:`character-identity-name`,href:`https://www.returnofreckoning.com/armory/character/${e}`,target:`_blank`,rel:`noopener noreferrer`,children:p.character.name}),(0,u.jsxs)(`span`,{className:`character-identity-career`,children:[(0,u.jsx)(`img`,{src:o(p.character.career),alt:``}),r(`enums:career.${p.character.career}`)]})]}),(0,u.jsxs)(`div`,{className:`character-identity-facts`,children:[(0,u.jsxs)(`span`,{children:[(0,u.jsx)(`strong`,{children:r(`components:characterInfo.level`)}),` `,p.character.level]}),(0,u.jsxs)(`span`,{children:[(0,u.jsx)(`strong`,{children:r(`components:characterInfo.renownRank`)}),` `,p.character.renownRank]}),p.character.guildMembership?.guild&&(0,u.jsxs)(`span`,{className:`character-identity-guild`,children:[(0,u.jsx)(`strong`,{children:r(`components:characterInfo.guild`)}),` `,(0,u.jsx)(c,{guild:p.character.guildMembership.guild})]})]})]})};export{f as t};