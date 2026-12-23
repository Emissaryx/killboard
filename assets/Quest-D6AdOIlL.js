import{C as e,an as t,cn as n,g as r,m as i,v as a,y as o}from"./index-B81azBzR.js";import{o as s,t as c}from"./useQuery-gND5fu1a.js";import{t as l}from"./tippy-react.esm-BZvoeoR1.js";import{t as u}from"./ErrorMessage-CUZZCirp.js";import{t as d}from"./GoldPrice-Bv5Gaifa.js";import{t as f}from"./ItemPopupTrigger-Do3IkO4E.js";import{t as p}from"./format-CUUjSg3w.js";import{n as m}from"./useSignedInQuery-CxeD2NBK.js";import{t as h}from"./CareerIcon-CN13ggpP.js";import{f as g,n as _}from"./schema-types-DqLBzt85.js";import{t as v}from"./MapFallback-Bz93XB00.js";import{t as y}from"./MapPositions-Df5MXprB.js";import{c as b,t as x}from"./utils-BlX5oDq_.js";import{t as S}from"./ZoneLink-cMp8EmW9.js";import{t as C}from"./itemUtils-Dzm4-ENj.js";var w=i(),T=s`
  query GetMyQuestCharacters($id: ID!) {
    quest(id: $id) {
      id
      myCharacters {
        character {
          id
          name
          career
        }
        done
        completedAt
        objectives {
          count
          objective {
            description
            count
          }
        }
      }
    }
  }
`,E=({questId:e})=>{let{t}=r(`pages`),{session:n,data:i}=m(T,{variables:{id:e}}),o=i?.quest?.myCharacters;return n==null||o==null?null:(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`div`,{className:`is-size-4 is-family-secondary has-text-info mt-3`,children:t(`myLookups.yourCharacters`)}),o.length===0?(0,w.jsx)(`p`,{children:t(`myLookups.noQuest`)}):(0,w.jsx)(`ul`,{children:o.map(e=>(0,w.jsxs)(`li`,{className:`mb-2`,children:[(0,w.jsxs)(`span`,{className:`icon-text`,children:[(0,w.jsx)(h,{career:e.character.career}),(0,w.jsx)(a,{to:`/profile/${e.character.id}/quests`,children:e.character.name})]}),`: `,e.done&&(e.completedAt==null?t(`myLookups.completed`):t(`myLookups.completedAt`,{date:p(new Date(e.completedAt),`PPp`)})),!e.done&&e.objectives.map(e=>`${e.objective.description} ${t(`myCharacter.quests.progress`,{count:e.count,needed:e.objective.count})}`).join(`, `)]},e.character.id))})]})},D=n(t(),1),O=({creature:e})=>{let{t}=r([`common`,`pages`]),[n,i]=(0,D.useState)(null),o=new Map;e.spawns.forEach(e=>{let{x:t,y:n,zone:r,mapSetup:i}=e.position;if(r==null||!b(r.name))return;let a=o.get(r.id)??{zone:r,mapSetup:null,positions:[]};i!=null&&Number.isFinite(i.nwCornerX)&&Number.isFinite(i.nwCornerY)&&Number.isFinite(i.seCornerX)&&Number.isFinite(i.seCornerY)&&i.seCornerX>i.nwCornerX&&i.seCornerY>i.nwCornerY&&(a.mapSetup=i),typeof t==`number`&&Number.isFinite(t)&&typeof n==`number`&&Number.isFinite(n)&&a.positions.push({x:t,y:n}),o.set(r.id,a)});let s=[...o.keys()],c=n!=null&&o.has(n)?n:s[0],l=c?o.get(c):void 0;return(0,w.jsxs)(`div`,{className:`box mb-3`,children:[(0,w.jsxs)(`div`,{className:`icon-text mb-2`,children:[(0,w.jsxs)(`span`,{className:`icon has-text-info`,children:[e.realm===g.Order&&(0,w.jsx)(`img`,{src:`/images/icons/scenario/order.png`,width:24,height:24,alt:t(`common:realmOrder`)}),e.realm===g.Destruction&&(0,w.jsx)(`img`,{src:`/images/icons/scenario/destruction.png`,width:24,height:24,alt:t(`components:realmDestruction`)}),e.realm===g.Neutral&&(0,w.jsx)(`img`,{src:`/images/icons/quest_green.png`,width:24,height:24,alt:t(`components:realmNeutral`)})]}),(0,w.jsx)(`span`,{children:(0,w.jsx)(a,{to:`/creature/${e.id}`,children:e.name})})]}),(0,w.jsxs)(`details`,{children:[(0,w.jsx)(`summary`,{className:`is-clickable has-text-link`,children:t(`pages:quest.showGiverLocation`)}),(0,w.jsx)(`div`,{className:`mt-3`,children:s.length===0?(0,w.jsx)(`div`,{className:`notification is-dark mb-0`,children:t(`pages:quest.giverLocationUnavailable`)}):(0,w.jsxs)(w.Fragment,{children:[s.length>1&&(0,w.jsxs)(`div`,{className:`field`,children:[(0,w.jsx)(`label`,{className:`label`,htmlFor:`quest-giver-zone-${e.id}`,children:t(`pages:quest.giverLocationZone`)}),(0,w.jsx)(`div`,{className:`control`,children:(0,w.jsx)(`div`,{className:`select`,children:(0,w.jsx)(`select`,{id:`quest-giver-zone-${e.id}`,value:c,onChange:e=>i(e.target.value),children:s.map(e=>(0,w.jsx)(`option`,{value:e,children:o.get(e)?.zone.name},e))})})})]}),l!=null&&(0,w.jsx)(`div`,{className:`card`,children:(0,w.jsxs)(`div`,{className:`card-content`,children:[(0,w.jsx)(`p`,{className:`is-family-secondary has-text-info mb-2`,children:(0,w.jsx)(S,{id:l.zone.id,name:l.zone.name})}),l.mapSetup==null?(0,w.jsx)(v,{zoneId:l.zone.id,zoneName:l.zone.name,mapUnavailableText:t(`pages:quest.giverMapUnavailable`),markersUnavailableText:t(`pages:quest.giverMarkersUnavailable`)}):(0,w.jsx)(`div`,{style:{width:`100%`,maxWidth:`480px`,margin:`0 auto`},children:(0,w.jsx)(y,{positions:l.positions,zoneId:Number(l.zone.id),nwCornerX:l.mapSetup.nwCornerX,nwCornerY:l.mapSetup.nwCornerY,seCornerX:l.mapSetup.seCornerX,seCornerY:l.mapSetup.seCornerY})})]})})]})})]})]})},k=({icon:e,size:t,alt:n,count:r,frameType:i=`square`,selected:a=!1})=>{let o=(()=>{switch(i){case`circle`:return x(a?`/images/icons/round_frame_press.png`:`/images/icons/round_frame.png`);case`hex`:return x(a?`/images/icons/hex_frame_press.png`:`/images/icons/hex_frame.png`);default:return x(a?`/images/icons/square_frame_press.png`:`/images/icons/square_frame.png`)}})();return(0,w.jsxs)(`div`,{style:{height:`${t}px`,position:`relative`,width:`${t}px`},children:[(0,w.jsx)(`img`,{style:{left:0,position:`absolute`,top:0},src:`https://armory.returnofreckoning.com/icon/${e}`,alt:n||`Icon ${e}`,width:t,height:t}),(0,w.jsx)(`img`,{style:{left:0,position:`absolute`,top:0},src:o,alt:`Icon frame`,width:t,height:t}),r&&(0,w.jsx)(`div`,{className:`has-text-weight-bold s-1`,style:{position:`absolute`,right:0,top:0},children:r})]})},A=s`
  query GetQuestInfo($id: ID!) {
    quest(id: $id) {
      id
      name
      type {
        isGroup
        isTravel
        isTome
        isRvR
        isPlayerKill
        isEpic
      }
      xp
      gold
      choiceCount
      rewardsChoice {
        count
        item {
          id
          iconUrl
          name
          careerRestriction
          raceRestriction
          type
        }
      }
      rewardsGiven {
        count
        item {
          id
          iconUrl
          name
          careerRestriction
          raceRestriction
          type
        }
      }
      description
      objectives {
        description
        count
      }
      journalEntry
      raceRestriction
      careerRestriction
      minLevel
      maxLevel
      minRenown
      maxRenown
      starterCreatures {
        id
        name
        realm
        spawns {
          id
          position {
            x
            y
            zone {
              id
              name
            }
            mapSetup {
              nwCornerX
              nwCornerY
              seCornerX
              seCornerY
            }
          }
        }
      }
    }
  }
`,j=()=>{let{t}=r([`common`,`pages`,`enums`]),{id:n}=e(),[i,s]=o(),{loading:p,error:m,data:h}=c(A,{variables:{id:n}});if(p)return(0,w.jsx)(`progress`,{className:`progress`});if(m)return(0,w.jsx)(u,{name:m.name,message:m.message});if(h?.quest==null)return(0,w.jsx)(u,{customText:t(`common:notFound`)});let{quest:g}=h,v=i.get(`career`),y=Object.values(_).includes(v)?v:null,b=g.rewardsGiven.filter(e=>y===null||C(e.item,y)),x=g.rewardsChoice.filter(e=>y===null||C(e.item,y)),S=[...g.rewardsGiven,...g.rewardsChoice].some(e=>e.item.careerRestriction.length>0);return(0,w.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,w.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,w.jsxs)(`ul`,{children:[(0,w.jsx)(`li`,{children:(0,w.jsx)(a,{to:`/`,children:t(`common:home`)})}),(0,w.jsx)(`li`,{children:(0,w.jsx)(a,{to:`/quests`,children:t(`common:quests`)})}),(0,w.jsx)(`li`,{className:`is-active`,children:(0,w.jsx)(`div`,{className:`ml-2`,children:g.name||t(`pages:quest.questId`,{questId:n})})})]})}),(0,w.jsx)(`div`,{className:`card mb-5`,children:(0,w.jsxs)(`div`,{className:`card-content`,children:[(0,w.jsx)(`div`,{className:`is-size-3 is-family-secondary has-text-info`,children:g.name}),(0,w.jsx)(`div`,{className:`mb-2`,children:g.description?.replace(`|n`,`Player`).replace(`|c`,`Career`)}),g.journalEntry&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`div`,{className:`columns is-centered`,children:(0,w.jsx)(`div`,{className:`column is-4`,children:(0,w.jsx)(`figure`,{children:(0,w.jsx)(`hr`,{})})})}),(0,w.jsx)(`div`,{className:`mb-2`,children:g.journalEntry.replace(`|n`,`Player`).replace(`|c`,`Career`)})]}),(0,w.jsx)(`div`,{className:`is-size-4 is-family-secondary has-text-info`,children:t(`pages:quest.objectives`)}),(0,w.jsx)(`div`,{className:`mb-3`,children:g.objectives.map(e=>(0,w.jsxs)(`div`,{className:`icon-text`,children:[(0,w.jsx)(`span`,{className:`icon has-text-info`,children:(0,w.jsx)(`img`,{src:`/images/icons/quest_blue.png`,alt:`Quest Objective`})}),(0,w.jsxs)(`span`,{children:[e.description.replace(`|n`,`Player`).replace(`|c`,`Career`),e.count>1&&(0,w.jsxs)(`span`,{children:[` 0 of `,e.count]})]})]}))}),(0,w.jsx)(`div`,{className:`is-size-4 is-family-secondary has-text-info`,children:t(`pages:quest.rewards`)}),S&&(0,w.jsxs)(`div`,{className:`field mb-3`,children:[(0,w.jsx)(`label`,{className:`label`,htmlFor:`quest-career-select`,children:t(`pages:quest.careerFilter`)}),(0,w.jsx)(`div`,{className:`control`,children:(0,w.jsx)(`div`,{className:`select`,children:(0,w.jsxs)(`select`,{id:`quest-career-select`,value:y??`all`,onChange:e=>{let t=new URLSearchParams(i);e.target.value===`all`?t.delete(`career`):t.set(`career`,e.target.value),s(t)},children:[(0,w.jsx)(`option`,{value:`all`,children:t(`pages:quest.allCareers`)}),Object.values(_).map(e=>(0,w.jsx)(`option`,{value:e,children:t(`enums:career.${e}`)},e))]})})})]}),(0,w.jsxs)(`div`,{className:`mb-2 is-flex`,children:[g.xp>0&&(0,w.jsx)(`div`,{children:(0,w.jsx)(l,{duration:0,placement:`right`,content:(0,w.jsxs)(`div`,{className:`tooltip-popup`,children:[(0,w.jsx)(`div`,{className:`is-size-5 is-family-secondary has-text-info`,children:t(`pages:quest.xp`)}),(0,w.jsx)(`div`,{children:g.xp})]}),children:(0,w.jsx)(`div`,{children:(0,w.jsx)(k,{icon:35,size:48,alt:t(`pages:quest.money`)})})})}),g.gold>0&&(0,w.jsx)(`div`,{children:(0,w.jsx)(l,{duration:0,placement:`right`,content:(0,w.jsxs)(`div`,{className:`tooltip-popup`,children:[(0,w.jsx)(`div`,{className:`is-size-5 is-family-secondary has-text-info`,children:t(`pages:quest.money`)}),(0,w.jsx)(`div`,{children:(0,w.jsx)(d,{price:g.gold})})]}),children:(0,w.jsx)(`div`,{children:(0,w.jsx)(k,{icon:34,size:48,alt:t(`pages:quest.money`)})})})}),b.map(e=>(0,w.jsx)(`div`,{children:(0,w.jsx)(f,{itemId:e.item.id,placement:`top`,children:(0,w.jsx)(`div`,{children:(0,w.jsx)(a,{to:`/item/${e.item.id}`,children:(0,w.jsx)(`figure`,{className:`image is-48x48`,children:(0,w.jsxs)(`div`,{style:{position:`relative`},children:[(0,w.jsx)(`img`,{style:{left:0,position:`absolute`,top:0},src:e.item.iconUrl,alt:e.item.name}),e.count>1&&(0,w.jsx)(`div`,{className:`has-text-white`,style:{position:`absolute`,right:6,top:0},children:e.count})]})})})})})},`${g.id}-${e.item.id}`))]}),g.choiceCount>0&&x.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`div`,{className:`is-size-4 is-family-secondary has-text-info mb-1`,children:t(`pages:quest.choiceCount`,{count:g.choiceCount})}),(0,w.jsx)(`div`,{className:`mb-2 is-flex is-flex-wrap-wrap`,children:x.map(e=>(0,w.jsx)(`div`,{children:(0,w.jsx)(f,{itemId:e.item.id,placement:`top`,children:(0,w.jsx)(`div`,{children:(0,w.jsx)(a,{to:`/item/${e.item.id}`,children:(0,w.jsx)(`figure`,{className:`image is-48x48`,children:(0,w.jsxs)(`div`,{style:{position:`relative`},children:[(0,w.jsx)(`img`,{style:{left:0,position:`absolute`,top:0},src:e.item.iconUrl,alt:e.item.name}),e.count>1&&(0,w.jsx)(`div`,{className:`has-text-white`,style:{position:`absolute`,right:6,top:0},children:e.count})]})})})})})},`${g.id}-${e.item.id}`))})]}),(0,w.jsx)(`div`,{className:`is-size-4 is-family-secondary has-text-info`,children:t(`pages:quest.questGivers`)}),(0,w.jsx)(`div`,{children:g.starterCreatures.map(e=>(0,w.jsx)(O,{creature:e},e.id))}),(0,w.jsx)(E,{questId:g.id})]})})]})};export{j as Quest};