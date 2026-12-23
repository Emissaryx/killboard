import{g as e,m as t,v as n}from"./index-B81azBzR.js";import{t as r}from"./tippy-react.esm-BZvoeoR1.js";import{t as i}from"./CareerIcon-CN13ggpP.js";import{t as a}from"./GuildHeraldry-C9Zg2Bia.js";import{n as o}from"./useSortableData-wqSnFmyG.js";import{o as s}from"./useQuery-gND5fu1a.js";var c=t(),l=s`
  fragment InstanceRunScoreboardEntry on InstanceRunScoreboardEntry {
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
    level
    renownRank
    archetype
    itemRating
    deaths
    damage
    killDamage
    healing
    healingSelf
    healingOthers
    protection
    protectionSelf
    protectionOthers
    damageReceived
    resurrectionsDone
    healingReceived
    protectionReceived
  }
`,u=s`
  fragment InstanceEncounterRunScoreboardEntry on InstanceEncounterRunScoreboardEntry {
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
    level
    renownRank
    archetype
    itemRating
    deaths
    damage
    killDamage
    healing
    healingSelf
    healingOthers
    protection
    protectionSelf
    protectionOthers
    damageReceived
    resurrectionsDone
    healingReceived
    protectionReceived
  }
`,d=({entries:t})=>{let{items:s,requestSort:l,sortConfig:u}=o(t),{t:d}=e([`components`]),f=e=>u&&u.key===e?u.direction:``;return(0,c.jsx)(`div`,{className:`table-container`,children:(0,c.jsxs)(`table`,{className:`table is-fullwidth`,children:[(0,c.jsx)(`thead`,{className:`is-relative`,children:(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`th`,{id:`th-career`,align:`left`,onClick:()=>l(`career`),className:`${f(`career`)} is-clickable has-text-link`,children:d(`components:scoreboard.career`)}),(0,c.jsx)(`th`,{align:`left`,onClick:()=>l(`name`),className:`${f(`name`)} is-clickable has-text-link`,children:d(`components:scoreboard.name`)}),(0,c.jsx)(`th`,{colSpan:2,align:`left`,onClick:()=>l(`guild`),className:`${f(`guild`)} is-clickable has-text-link`,children:d(`components:scoreboard.guild`)}),(0,c.jsx)(`th`,{align:`left`,onClick:()=>l(`level`),className:`${f(`level`)} is-clickable has-text-link`,children:d(`components:scoreboard.rank`)}),(0,c.jsx)(`th`,{align:`left`,onClick:()=>l(`itemRating`),className:`${f(`itemRating`)} is-clickable has-text-link`,children:d(`components:scoreboard.itemRating`)}),(0,c.jsx)(`th`,{align:`left`,onClick:()=>l(`deaths`),className:`${f(`deaths`)} is-clickable has-text-link`,children:d(`components:scoreboard.deaths`)}),(0,c.jsx)(`th`,{align:`left`,onClick:()=>l(`damage`),className:`${f(`damage`)} is-clickable has-text-link`,children:d(`components:scoreboard.damage`)}),(0,c.jsx)(`th`,{align:`left`,onClick:()=>l(`healing`),className:`${f(`healing`)} is-clickable has-text-link`,children:d(`components:scoreboard.healing`)}),(0,c.jsx)(`th`,{align:`left`,onClick:()=>l(`protection`),className:`${f(`protection`)} is-clickable has-text-link`,children:d(`components:scoreboard.protection`)})]})}),(0,c.jsx)(`tbody`,{children:s.map(e=>(0,c.jsxs)(`tr`,{children:[(0,c.jsx)(`td`,{"aria-labelledby":`th-career`,children:(0,c.jsx)(i,{career:e.character.career})}),(0,c.jsx)(`td`,{children:(0,c.jsx)(n,{to:`/character/${e.character.id}`,children:e.character.name})}),(0,c.jsx)(`td`,{children:e.guild&&(0,c.jsx)(n,{to:`/guild/${e.guild.id}`,children:(0,c.jsx)(a,{size:`32`,heraldry:e.guild.heraldry,realm:e.guild.realm})})}),(0,c.jsx)(`td`,{children:e.guild&&(0,c.jsx)(n,{to:`/guild/${e.guild.id}`,children:e.guild.name})}),(0,c.jsx)(`td`,{align:`left`,children:e.level}),(0,c.jsx)(`td`,{align:`left`,children:e.itemRating}),(0,c.jsx)(`td`,{align:`left`,children:(0,c.jsx)(r,{duration:0,placement:`top`,content:(0,c.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Damage Receive: `,e.damageReceived,(0,c.jsx)(`br`,{}),`Healing Received: `,e.healingReceived,(0,c.jsx)(`br`,{}),`Protection Received: `,e.protectionReceived]}),children:(0,c.jsx)(`span`,{children:e.deaths})})}),(0,c.jsx)(`td`,{align:`left`,children:(0,c.jsx)(r,{duration:0,placement:`top`,content:(0,c.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Kill Damage: `,e.killDamage]}),children:(0,c.jsx)(`span`,{children:Number(e.damage).toLocaleString()})})}),(0,c.jsx)(`td`,{align:`left`,children:(0,c.jsx)(r,{duration:0,placement:`top`,content:(0,c.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Healing of Self: `,e.healingSelf,(0,c.jsx)(`br`,{}),`Healing of Others: `,e.healingOthers,(0,c.jsx)(`br`,{}),`Resurrections Done: `,e.resurrectionsDone]}),children:(0,c.jsx)(`span`,{children:Number(e.healing).toLocaleString()})})}),(0,c.jsx)(`td`,{align:`left`,children:(0,c.jsx)(r,{duration:0,placement:`top`,content:(0,c.jsxs)(`div`,{className:`scoreboard-tooltip`,children:[`Protection of Self: `,e.protectionSelf,(0,c.jsx)(`br`,{}),`Protection of Others: `,e.protectionOthers]}),children:(0,c.jsx)(`span`,{children:Number(e.protection).toLocaleString()})})})]},e.character.id))})]})})};export{l as n,d as r,u as t};