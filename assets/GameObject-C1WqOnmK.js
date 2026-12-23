import{C as e,b as t,g as n,m as r,v as i}from"./index-B81azBzR.js";import{o as a,t as o}from"./useQuery-gND5fu1a.js";import{t as s}from"./ErrorMessage-CUZZCirp.js";import{t as c}from"./MapPositions-Df5MXprB.js";import{t as l}from"./MapFallback-Bz93XB00.js";import{c as u,o as d,u as f}from"./utils-BlX5oDq_.js";var p=r(),m=a`
  query GetGameObject($id: ID!) {
    gameObject(id: $id) {
      id
      name
      modelName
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
      questsStarter {
        id
        name
        type {
          isEpic
          isGroup
          isNone
          isPlayerKill
          isRvR
          isTome
          isTravel
        }
        repeatableType
      }
    }
  }
`,h=()=>{let{t:r}=n([`common`,`pages`]),{id:a,zoneId:h}=e(),{loading:g,error:_,data:v}=o(m,{variables:{id:a}});if(g)return(0,p.jsx)(`progress`,{className:`progress`});if(_)return(0,p.jsx)(s,{name:_.name,message:_.message});let y=v?.gameObject;if(y==null)return(0,p.jsx)(s,{customText:r(`common:notFound`)});let b=y.spawns.reduce((e,t)=>{let{zone:n,mapSetup:r}=t.position;if(n!=null&&u(n.name)){let t=e.get(n.id)?.[1];e.set(n.id,[n,d(r)?r:t])}return e},new Map),x=[...b.keys()],S=h&&b.has(h)?h:x[0];if(h!=null&&!b.has(h))return(0,p.jsx)(t,{to:S?`/gameobject/${a}/zone/${S}`:`/gameobject/${a}`,replace:!0});let C=S?b.get(S)?.[0]:void 0,w=S?b.get(S)?.[1]:void 0,T=y.questsStarter.length>0,E=T?`quests`:void 0;return(0,p.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,p.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,p.jsxs)(`ul`,{children:[(0,p.jsx)(`li`,{children:(0,p.jsx)(i,{to:`/`,children:r(`common:home`)})}),(0,p.jsx)(`li`,{className:`is-active`,children:(0,p.jsx)(i,{to:`/gameobject/${a}`,children:r(`pages:gameobject.gameobjectId`,{gameobjectId:a})})})]})}),(0,p.jsx)(`div`,{className:`card mb-5`,children:(0,p.jsxs)(`div`,{className:`card-content`,children:[(0,p.jsx)(`p`,{className:`is-size-4 is-family-secondary has-text-info`,children:y.name}),(0,p.jsx)(`p`,{children:y.modelName})]})}),(0,p.jsx)(`div`,{className:`tabs`,children:(0,p.jsx)(`ul`,{children:T&&(0,p.jsx)(`li`,{className:E===`quests`?`is-active`:``,children:(0,p.jsxs)(i,{to:`/gameobject/${a}/quests`,children:[(0,p.jsx)(`img`,{src:`/images/corner_icons/ea_icon_corner_quest.png`,alt:`Quest Icon`,width:24,height:24,className:`px-1`}),r(`pages:gameobject.questsStarter`)]})})})}),E===`quests`&&(0,p.jsx)(`div`,{className:`card mb-5`,children:(0,p.jsxs)(`div`,{className:`card-content`,children:[(0,p.jsx)(`p`,{className:`is-size-4 is-family-secondary has-text-info`,children:r(`pages:gameobject.questsStarter`)}),y.questsStarter.map(e=>(0,p.jsx)(i,{to:`/quest/${e.id}`,children:(0,p.jsxs)(`div`,{className:`icon-text`,children:[(0,p.jsx)(`span`,{className:`icon has-text-info`,children:(0,p.jsx)(`img`,{src:`/images/icons/${f(e.type,e.repeatableType)}`,alt:`Quest Type`})}),(0,p.jsx)(`span`,{children:e.name})]})}))]})}),(0,p.jsx)(`div`,{className:`tabs`,children:(0,p.jsx)(`ul`,{children:x.map(e=>(0,p.jsx)(`li`,{className:h===e?`is-active`:``,children:(0,p.jsx)(i,{to:`/gameobject/${a}/zone/${e}`,children:b.get(e)?.[0].name||r(`pages:gameobject.zoneId`,{zoneId:e})})},e))})}),(0,p.jsx)(`div`,{className:`card mb-5`,children:(0,p.jsxs)(`div`,{className:`card-content`,children:[C!=null&&w!=null&&(0,p.jsx)(`div`,{className:T?void 0:`map-only-viewport-fit`,style:{width:`100%`,maxWidth:T?`640px`:`min(640px, calc(100vw - 4rem), max(280px, calc(100vh - 26rem)))`,margin:`0 auto`},children:(0,p.jsx)(c,{positions:y.spawns.filter(e=>e.position.zone?.id===C.id).map(e=>({x:e.position.x,y:e.position.y})),zoneId:Number(C.id),nwCornerX:w.nwCornerX,nwCornerY:w.nwCornerY,seCornerX:w.seCornerX,seCornerY:w.seCornerY})}),y.spawns.length===0&&(0,p.jsx)(`div`,{className:`notification is-dark mb-0`,children:r(`pages:gameobject.noSpawnLocations`)}),y.spawns.length>0&&(C==null||w==null)&&(0,p.jsx)(l,{zoneId:C?.id,zoneName:C?.name,mapUnavailableText:r(`pages:gameobject.mapUnavailable`),markersUnavailableText:r(`pages:gameobject.mapMarkersUnavailable`)},C?.id??`unmapped`)]})})]})};export{h as GameObject};