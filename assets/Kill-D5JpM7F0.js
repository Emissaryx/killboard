import{o as e,t}from"./useQuery-gND5fu1a.js";import{t as n}from"./format-CUUjSg3w.js";import{t as r}from"./formatISO-q3jSDQ9N.js";import{a as i,c as a,o,r as s,s as c,t as l}from"./_baseOrderBy-_b3hp9h1.js";import{a as u,d,l as f,o as p}from"./memoize-Cdc0B6xe.js";import{c as m}from"./get-CCcdcvo9.js";import{C as h,cn as g,g as _,m as v,on as y,v as b}from"./index-B81azBzR.js";import{t as x}from"./CareerIcon-CN13ggpP.js";import{t as S}from"./GuildLink-DLH627Mm.js";import{t as C}from"./GuildHeraldry-C9Zg2Bia.js";import{t as w}from"./PlayerFeud-BsRzLdOH.js";import{n as T,r as E}from"./markerIcons-DcEKNgJd.js";import{a as D,n as O}from"./ZoneLeafletMap-DrYwg2zD.js";import{t as k}from"./GuildFeud-DOaCEMns.js";import{t as A}from"./ErrorMessage-CUZZCirp.js";import{t as j}from"./ZoneLink-cMp8EmW9.js";import{n as M}from"./ids-DiPMg3XU.js";var N=y(((e,t)=>{var n=d(),r=c(),i=m(),a=n?n.isConcatSpreadable:void 0;t.exports=function(e){return i(e)||r(e)||!!(a&&e&&e[a])}})),P=y(((e,t)=>{var n=a(),r=N();function i(e,t,a,o,s){var c=-1,l=e.length;for(a||=r,s||=[];++c<l;){var u=e[c];t>0&&a(u)?t>1?i(u,t-1,a,o,s):n(s,u):o||(s[s.length]=u)}return s}t.exports=i})),F=y(((e,t)=>{t.exports=function(e,t,n){switch(n.length){case 0:return e.call(t);case 1:return e.call(t,n[0]);case 2:return e.call(t,n[0],n[1]);case 3:return e.call(t,n[0],n[1],n[2])}return e.apply(t,n)}})),I=y(((e,t)=>{var n=F(),r=Math.max;t.exports=function(e,t,i){return t=r(t===void 0?e.length-1:t,0),function(){for(var a=arguments,o=-1,s=r(a.length-t,0),c=Array(s);++o<s;)c[o]=a[t+o];o=-1;for(var l=Array(t+1);++o<t;)l[o]=a[o];return l[t]=i(c),n(e,this,l)}}})),L=y(((e,t)=>{t.exports=function(e){return function(){return e}}})),R=y(((e,t)=>{var n=p();t.exports=function(){try{var e=n(Object,`defineProperty`);return e({},``,{}),e}catch{}}()})),ee=y(((e,t)=>{var n=L(),r=R(),i=s();t.exports=r?function(e,t){return r(e,`toString`,{configurable:!0,enumerable:!1,value:n(t),writable:!0})}:i})),z=y(((e,t)=>{var n=Date.now;t.exports=function(e){var t=0,r=0;return function(){var i=n(),a=16-(i-r);if(r=i,a>0){if(++t>=800)return arguments[0]}else t=0;return e.apply(void 0,arguments)}}})),B=y(((e,t)=>{var n=ee();t.exports=z()(n)})),V=y(((e,t)=>{var n=s(),r=I(),i=B();t.exports=function(e,t){return i(r(e,t,n),e+``)}})),H=y(((e,t)=>{var n=u(),r=i(),a=o(),s=f();t.exports=function(e,t,i){if(!s(i))return!1;var o=typeof t;return(o==`number`?r(i)&&a(t,i.length):o==`string`&&t in i)?n(i[t],e):!1}})),U=y(((e,t)=>{var n=P(),r=l(),i=V(),a=H();t.exports=i(function(e,t){if(e==null)return[];var i=t.length;return i>1&&a(e,t[0],t[1])?t=[]:i>2&&a(t[0],t[1],t[2])&&(t=[t[0]]),r(e,n(t,1),[])})})),W=y(((e,t)=>{t.exports=function(e,t){for(var n,r=-1,i=e.length;++r<i;){var a=t(e[r]);a!==void 0&&(n=n===void 0?a:n+a)}return n}})),G=y(((e,t)=>{var n=W(),r=s();t.exports=function(e){return e&&e.length?n(e,r):0}})),K=g(U(),1),q=g(G(),1),J=v(),Y=e`
  fragment Attacker on Attacker {
    damagePercent
    level
    renownRank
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
  }
`,X=e`
  fragment AbilityKillDamage on AbilityKillDamage {
    ability {
      id
      name
      iconUrl
    }
    damageAmount
  }
`,Z=e=>e.ability?e.ability.name||`Unknown`:`Auto Attack`,Q=({title:e,attacker:t,killDamage:n,showKillDamage:r,deathblow:i})=>{let a=n.reduce((e,t)=>{let n=e.find(e=>Z(e)===Z(t)&&e.ability?.iconUrl===t.ability?.iconUrl);return n?n.damageAmount+=t.damageAmount:e.push({...t}),e},[]),o=(0,q.default)(n.map(e=>e.damageAmount));return(0,J.jsxs)(`div`,{className:`card mb-2`,children:[(0,J.jsxs)(`header`,{className:`card-header has-background-info-dark`,children:[(0,J.jsx)(`div`,{className:`card-header-icon`,children:(0,J.jsx)(x,{career:t.character.career})}),(0,J.jsxs)(`p`,{className:`card-header-title has-text-white`,children:[(0,J.jsxs)(`strong`,{className:`mr-1`,children:[e,`:`]}),(0,J.jsx)(b,{to:`/character/${t.character.id}`,children:t.character.name})]}),i&&(0,J.jsx)(`div`,{className:`card-header-icon`,children:(0,J.jsx)(`img`,{src:`/images/icons/kills.png`,alt:`Deathblow`,title:`Deathblow`,width:19,height:31})}),(0,J.jsxs)(`div`,{className:`m-3`,children:[(0,J.jsx)(`span`,{className:`tag  is-medium is-rounded is-info mr-2`,children:(0,q.default)(n.map(e=>e.damageAmount))}),(0,J.jsxs)(`span`,{className:`tag  is-medium is-rounded`,children:[t.damagePercent,`%`]})]})]}),(0,J.jsxs)(`div`,{className:`card-content py-2`,children:[(0,J.jsxs)(`article`,{className:`media`,children:[(0,J.jsx)(`figure`,{className:`media-left`,children:(0,J.jsxs)(`small`,{children:[`Lvl `,t.level,(0,J.jsx)(`br`,{}),`RR `,t.renownRank]})}),t.guild?.id!=null&&t.guild.name&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`figure`,{className:`media-left`,children:(0,J.jsx)(C,{size:`48`,heraldry:t.guild.heraldry,realm:t.guild.realm})}),(0,J.jsx)(`div`,{className:`media-content`,children:(0,J.jsx)(S,{guild:t.guild})})]})]}),r&&n.length>0&&(0,J.jsx)(`table`,{className:`table is-striped is-narrow`,width:`100%`,children:(0,J.jsx)(`tbody`,{children:a.toSorted((e,t)=>t.damageAmount-e.damageAmount).map((e,t)=>(0,J.jsxs)(`tr`,{children:[(0,J.jsx)(`td`,{style:{verticalAlign:`middle`},children:e.ability&&(0,J.jsx)(`figure`,{className:`image is-24x24`,children:(0,J.jsx)(`img`,{src:e.ability.iconUrl,alt:`Heraldry`})})}),(0,J.jsx)(`td`,{children:Z(e)}),(0,J.jsx)(`td`,{align:`right`,children:e.damageAmount}),(0,J.jsxs)(`td`,{align:`right`,children:[(e.damageAmount/o*100).toFixed(1),`%`]})]},`${e.ability?.id??`auto`}-${t}`))})})]})]})},$=({x:e,y:t,zoneId:n,nwCornerX:r,nwCornerY:i,seCornerX:a,seCornerY:o})=>{let{t:s}=_(`components`);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`div`,{className:`is-size-4 is-family-secondary is-uppercase `,children:s(`map.title`)}),n!=null&&(0,J.jsx)(O,{zoneId:n,label:s(`map.title`),children:e!=null&&t!=null&&(0,J.jsx)(E,{position:D(e,t,{nwCornerX:r,nwCornerY:i,seCornerX:a,seCornerY:o}),icon:T,interactive:!1})})]})},te=e`
  query GetKill($id: ID!) {
    kill(id: $id, includeAssists: true) {
      scenario {
        id
        name
      }
      instanceId
      skirmish {
        id
      }
      time
      position {
        zoneId
        zone {
          name
        }
        x
        y
        mapSetup {
          nwCornerX
          nwCornerY
          seCornerX
          seCornerY
        }
      }
      victim {
        level
        renownRank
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
      }
      attackers {
        ...Attacker
      }
      damageSources {
        __typename
        ... on PlayerKillDamage {
          attacker {
            id
          }
          abilities {
            ...AbilityKillDamage
          }
        }
      }
      deathblow {
        id
      }
    }
  }

  ${X}
  ${Y}
`,ne=()=>{let{t:e}=_([`common`,`pages`]),{id:i}=h(),{loading:a,error:o,data:s}=t(te,{variables:{id:i}}),c=s?.kill;if(a||c==null)return(0,J.jsx)(`progress`,{className:`progress`});if(o)return(0,J.jsx)(A,{name:o.name,message:o.message});let l=new Date(c.time),u=e=>c.damageSources.flatMap(t=>t.__typename===`PlayerKillDamage`&&t.attacker?.id===e?t.abilities:[]);return(0,J.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,J.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,J.jsxs)(`ul`,{children:[(0,J.jsx)(`li`,{children:(0,J.jsx)(b,{to:`/`,children:e(`common:home`)})}),(0,J.jsx)(`li`,{className:`is-active`,children:(0,J.jsx)(b,{to:`/kill/${i}`,children:e(`pages:killPage.killId`,{killId:i})})})]})}),(0,J.jsx)(`div`,{className:`card mb-5`,children:(0,J.jsx)(`div`,{className:`card-content`,children:(0,J.jsxs)(`article`,{className:`media`,children:[(0,J.jsx)(`figure`,{className:`media-left`,children:(0,J.jsx)(`figure`,{className:`image is-128x128`,children:(0,J.jsx)(`img`,{src:`/images/corner_icons/ea_icon_corner_rvr.png`,alt:`Guild`})})}),(0,J.jsxs)(`div`,{className:`media-content`,children:[(0,J.jsx)(`p`,{className:`is-size-4`,children:(0,J.jsx)(`strong`,{children:c.scenario==null?(0,J.jsx)(j,{id:c.position.zoneId,name:c.position.zone?.name}):c.scenario?.name})}),(0,J.jsxs)(`p`,{children:[(0,J.jsx)(`strong`,{children:`Date: `}),r(l,{representation:`date`})]}),(0,J.jsxs)(`p`,{children:[(0,J.jsx)(`strong`,{children:`Time: `}),n(l,`HH:mm:ss`)]}),c.instanceId&&(0,J.jsx)(`p`,{children:(0,J.jsx)(b,{to:`/scenario/${c.instanceId}`,children:`Scenario Scoreboard`})}),c.skirmish?.id&&(0,J.jsx)(`p`,{children:(0,J.jsx)(b,{to:`/skirmish/${c.skirmish.id}`,children:`Skirmish`})})]})]})})}),(0,J.jsxs)(`div`,{className:`columns`,children:[(0,J.jsxs)(`div`,{className:`column`,children:[(0,J.jsx)(Q,{title:e(`pages:killPage.killer`),attacker:c.attackers[0],killDamage:u(c.attackers[0].character.id),showKillDamage:!0,deathblow:c.deathblow?.id===c.attackers[0].character.id}),(0,K.default)(c.attackers.slice(1),e=>-e.damagePercent).map(e=>(0,J.jsx)(Q,{title:`Assist`,attacker:e,killDamage:u(e.character.id),showKillDamage:!0,deathblow:c.deathblow?.id===e.character.id},`assisting_attacker_${e.character.id}`))]}),(0,J.jsx)(`div`,{className:`column`,children:(0,J.jsxs)(`div`,{className:`card`,children:[(0,J.jsxs)(`header`,{className:`card-header has-background-info-dark`,children:[(0,J.jsx)(`div`,{className:`card-header-icon`,children:(0,J.jsx)(x,{career:c.victim.character.career})}),(0,J.jsxs)(`p`,{className:`card-header-title has-text-white`,children:[(0,J.jsx)(`strong`,{className:`mr-1`,children:`Victim:`}),(0,J.jsx)(b,{to:`/character/${c.victim.character.id}`,children:c.victim.character.name})]})]}),c.victim.guild&&(0,J.jsx)(`div`,{className:`card-content py-2`,children:(0,J.jsxs)(`article`,{className:`media`,children:[(0,J.jsx)(`figure`,{className:`media-left`,children:(0,J.jsxs)(`small`,{children:[`Lvl `,c.victim.level,(0,J.jsx)(`br`,{}),`RR `,c.victim.renownRank]})}),(0,J.jsx)(`figure`,{className:`media-left`,children:(0,J.jsx)(C,{size:`48`,heraldry:c.victim.guild.heraldry,realm:c.victim.guild.realm})}),(0,J.jsx)(`div`,{className:`media-content`,children:(0,J.jsx)(S,{guild:c.victim.guild})})]})}),(0,J.jsx)(`div`,{className:`card-content`,children:(0,J.jsx)($,{zoneId:M(c.position?.zoneId)??void 0,x:c.position?.x,y:c.position?.y,nwCornerX:c.position?.mapSetup?.nwCornerX??0,nwCornerY:c.position?.mapSetup?.nwCornerY??0,seCornerX:c.position?.mapSetup?.seCornerX??0,seCornerY:c.position?.mapSetup?.seCornerY??0})})]})})]}),(0,J.jsx)(w,{player1:c.attackers[0].character.id??``,player2:c.victim.character.id??``}),c.attackers[0].guild&&c.victim.guild&&(0,J.jsx)(k,{guild1:c.attackers[0].guild.id??``,guild2:c.victim.guild.id??``})]})};export{ne as Kill};