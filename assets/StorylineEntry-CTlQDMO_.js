import{C as e,an as t,cn as n,g as r,m as i,v as a,y as o}from"./index-B81azBzR.js";import{o as s,t as c}from"./useQuery-gND5fu1a.js";import{t as l}from"./ErrorMessage-CUZZCirp.js";import{n as u}from"./schema-types-DqLBzt85.js";import{t as d}from"./ItemListEntryFragment-B0dLx-LG.js";import{t as f}from"./ItemPopupTrigger-Do3IkO4E.js";import{t as p}from"./itemUtils-Dzm4-ENj.js";import{a as m,d as h,i as g,l as _,n as v,r as y,t as b,u as x}from"./ZoneOverviewMap-CxDs07kO.js";import{t as S}from"./ZoneLink-cMp8EmW9.js";var C=i(),w=s`
  fragment ChapterInfluenceReward on ChapterInfluenceReward {
    count
    tier
    item {
      ...ItemListEntry
    }
  }

  ${d}
`,T=({rewards:e,tier:t,career:n=null})=>(0,C.jsx)(`div`,{className:`mb-2 is-flex is-flex-direction-row is-flex-wrap-wrap`,children:e.filter(e=>e.tier===t).filter(e=>n===null||p(e.item,n)).map(e=>(0,C.jsx)(`div`,{children:(0,C.jsx)(f,{itemId:e.item.id,placement:`top`,children:(0,C.jsx)(`div`,{children:(0,C.jsx)(a,{to:`/item/${e.item.id}`,children:(0,C.jsx)(`figure`,{className:`image is-48x48`,children:(0,C.jsxs)(`div`,{style:{position:`relative`},children:[(0,C.jsx)(`img`,{style:{left:0,position:`absolute`,top:0},src:e.item.iconUrl,alt:e.item.name}),e.count>1&&(0,C.jsx)(`div`,{className:`has-text-white`,style:{position:`absolute`,right:6,top:0},children:e.count})]})})})})})},e.item.id))}),E=n(t(),1),D=s`
  query GetStorylineEntryZoneMap($id: ID!) {
    zone(id: $id) {
      id
      mapSetup {
        nwCornerX
        nwCornerY
        seCornerX
        seCornerY
      }
      ...ZoneMapPoints
    }
  }
  ${m}
`,O=s`
  query GetHubServiceNpcs(
    $zoneId: ID!
    $titles: StringOperationFilterInput
    $questGiver: String
    $after: String
  ) {
    creatures(
      first: 50
      after: $after
      where: {
        zones: { some: { eq: $zoneId } }
        or: [{ title: $titles }, { name: { eq: $questGiver } }]
      }
    ) {
      nodes {
        id
        name
        title
        realm
        spawns {
          position {
            zoneId
            x
            y
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`,k=({zoneId:e,entry:t,questGiver:n})=>{let{t:i}=r([`common`,`pages`]),{loading:a,error:o,data:s}=c(D,{variables:{id:e}}),{data:u,fetchMore:d}=c(O,{variables:{zoneId:e,titles:{in:v},questGiver:n??``,after:null}}),f=s?.zone,p=u?.creatures?.pageInfo;(0,E.useEffect)(()=>{p?.hasNextPage&&d({variables:{after:p.endCursor},updateQuery:(e,{fetchMoreResult:t})=>({creatures:t.creatures&&{...t.creatures,nodes:[...e.creatures?.nodes??[],...t.creatures.nodes??[]]}})})},[p,d]);let{points:m,npcs:S,isEntryOnly:w}=(0,E.useMemo)(()=>{let r=_(f?.mapPoints??[],f?.id??e),i=h(r,t),a=y(u?.creatures?.nodes??[],e,n),o=[...r.chapters,...r.warcamps],s=[...i.chapters,...i.warcamps],c=new Set(s.flatMap(e=>g(e,o,a).map(e=>e.key))),l=a.filter(e=>e.questGiver||c.has(e.key));return x(i)||l.length>0?{points:{...i,landmarks:r.landmarks},npcs:l,isEntryOnly:!0}:{points:r,npcs:[],isEntryOnly:!1}},[f,e,t,u,n]);return a?(0,C.jsx)(`progress`,{className:`progress`,"aria-label":i(`common:loading`)}):o?(0,C.jsx)(l,{name:o.name,message:o.message}):f?.mapSetup==null?(0,C.jsx)(`div`,{className:`notification is-dark mb-0`,children:i(`pages:warJournalStoryline.mapUnavailable`)}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(b,{zoneId:f.id,mapSetup:f.mapSetup,points:m,npcs:S,journalEntries:[t]}),(0,C.jsx)(`p`,{className:`help mt-2`,children:i(w?`pages:warJournalStoryline.mapShowsEntry`:`pages:warJournalStoryline.mapShowsZone`)})]})},A=s`
  query GetWarJournalEntry($id: ID!) {
    warJournalEntry(id: $id) {
      storyline {
        id
        name
      }
      id
      name
      locationText
      npcName
      text
      title
      shortTitle
      isRvR
      area {
        id
        name
      }
      zone {
        id
        name
      }
      activities {
        id
        name
        text
        activityType
        zone {
          id
          name
        }
        tasks {
          name
          text
        }
      }
      influenceRewards {
        ...ChapterInfluenceReward
      }
    }
  }
  ${w}
`,j=()=>{let{t}=r([`common`,`pages`,`enums`]),{id:n,storylineId:i}=e(),{loading:s,error:d,data:f}=c(A,{variables:{id:n}}),[p,m]=o();if(s)return(0,C.jsx)(`progress`,{className:`progress`});if(d)return(0,C.jsx)(l,{name:d.name,message:d.message});let h=f?.warJournalEntry;if(h==null)return(0,C.jsx)(l,{customText:t(`common:notFound`)});let g=h.activities.filter(e=>e.name);return(0,C.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,C.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,C.jsxs)(`ul`,{children:[(0,C.jsx)(`li`,{children:(0,C.jsx)(a,{to:`/`,children:t(`common:home`)})}),(0,C.jsx)(`li`,{children:(0,C.jsx)(a,{to:`/storylines`,children:t(`common:storylines`)})}),(0,C.jsx)(`li`,{children:(0,C.jsx)(a,{to:`/storylines/${i}`,children:t(`pages:warJournalStoryline.storylineName`,{storylineName:h.storyline.name})})}),(0,C.jsx)(`li`,{className:`is-active`,children:(0,C.jsx)(a,{to:`/storylines/${i}/${n}`,children:h.name})})]})}),(0,C.jsx)(`section`,{className:`card mb-5`,"aria-labelledby":`storyline-entry-title`,children:(0,C.jsxs)(`div`,{className:`card-content`,children:[(0,C.jsxs)(`div`,{className:`is-flex is-justify-content-space-between is-align-items-flex-start is-flex-wrap-wrap`,children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`h1`,{id:`storyline-entry-title`,className:`title is-3 is-family-secondary has-text-info`,children:h.name}),h.title&&h.title!==h.name&&(0,C.jsx)(`p`,{className:`is-size-5 is-family-secondary has-text-primary`,children:h.title}),h.shortTitle&&h.shortTitle!==h.title&&(0,C.jsx)(`p`,{className:`has-text-grey`,children:h.shortTitle})]}),h.isRvR&&(0,C.jsx)(`span`,{className:`tag is-warning is-light`,children:t(`pages:warJournalStoryline.rvr`)})]}),h.text&&(0,C.jsx)(`div`,{className:`content mt-4`,dangerouslySetInnerHTML:{__html:h.text}})]})}),(h.npcName||h.locationText||h.zone||h.area)&&(0,C.jsxs)(`div`,{className:`columns is-variable is-4 mb-2`,children:[(0,C.jsx)(`div`,{className:`column is-5`,children:(0,C.jsx)(`section`,{className:`card mb-5`,"aria-labelledby":`quest-location-title`,children:(0,C.jsxs)(`div`,{className:`card-content`,children:[(0,C.jsx)(`h2`,{id:`quest-location-title`,className:`title is-4 is-family-secondary has-text-info`,children:t(`pages:warJournalStoryline.questLocation`)}),h.npcName&&(0,C.jsx)(`p`,{className:`is-size-5 has-text-primary`,children:h.npcName}),h.area?.name&&(0,C.jsx)(`p`,{children:h.area.name}),h.zone?.name&&(0,C.jsx)(`p`,{className:`has-text-grey`,children:(0,C.jsx)(S,{id:h.zone.id,name:h.zone.name})}),h.locationText&&(0,C.jsx)(`p`,{className:`mt-3`,children:h.locationText})]})})}),h.zone&&(0,C.jsx)(`div`,{className:`column`,children:(0,C.jsx)(`section`,{className:`card mb-5`,"aria-labelledby":`quest-zone-map-title`,children:(0,C.jsxs)(`div`,{className:`card-content`,children:[(0,C.jsx)(`h2`,{id:`quest-zone-map-title`,className:`title is-4 is-family-secondary has-text-info`,children:t(`pages:warJournalStoryline.zoneMap`,{zone:h.zone.name})}),(0,C.jsx)(k,{zoneId:h.zone.id,questGiver:h.npcName,entry:{id:h.id,name:h.name,title:h.title,area:h.area?{name:h.area.name}:null,storyline:h.storyline,activities:g.filter(e=>e.zone==null||e.zone.id===h.zone?.id)}})]})})})]}),g.length>0&&(0,C.jsx)(`section`,{className:`card mb-5`,"aria-labelledby":`storyline-activities-title`,children:(0,C.jsxs)(`div`,{className:`card-content`,children:[(0,C.jsxs)(`div`,{className:`is-flex is-justify-content-space-between is-align-items-baseline is-flex-wrap-wrap mb-3`,children:[(0,C.jsx)(`h2`,{id:`storyline-activities-title`,className:`title is-4 is-family-secondary has-text-info mb-2`,children:t(`pages:warJournalStoryline.objectives`)}),(0,C.jsx)(`span`,{className:`has-text-grey`,children:t(`pages:warJournalStoryline.activityCount`,{count:g.length})})]}),g.map((e,n)=>(0,C.jsxs)(`details`,{className:`storyline-activity mb-3`,children:[(0,C.jsxs)(`summary`,{className:`is-clickable p-3`,style:{backgroundColor:`rgba(12, 14, 17, 0.85)`},children:[(0,C.jsxs)(`span`,{className:`has-text-weight-semibold`,children:[n+1,`. `,e.name]}),(0,C.jsx)(`span`,{className:`tag is-dark ml-2`,children:e.activityType}),e.tasks.length>0&&(0,C.jsx)(`span`,{className:`has-text-grey ml-2`,children:t(`pages:warJournalStoryline.taskCount`,{count:e.tasks.length})}),e.zone?.name&&(0,C.jsx)(`span`,{className:`has-text-grey ml-2`,children:e.zone.name})]}),(0,C.jsxs)(`div`,{className:`content p-4`,children:[e.text&&(0,C.jsx)(`div`,{dangerouslySetInnerHTML:{__html:e.text}}),e.tasks.length>0&&(0,C.jsx)(`ol`,{children:e.tasks.map((t,n)=>(0,C.jsxs)(`li`,{children:[(0,C.jsx)(`span`,{className:`has-text-weight-semibold`,children:t.name}),t.text&&(0,C.jsx)(`div`,{dangerouslySetInnerHTML:{__html:t.text}})]},`${e.id}-${n}`))}),(0,C.jsx)(a,{className:`button is-small is-primary mt-2`,to:`/storylines/${i}/${h.id}/${e.id}`,children:t(`pages:warJournalStoryline.openActivity`)})]})]},e.id))]})}),h.influenceRewards.length>0&&(0,C.jsx)(`section`,{className:`card mb-5`,"aria-labelledby":`influence-rewards-title`,children:(0,C.jsxs)(`div`,{className:`card-content`,children:[(0,C.jsxs)(`div`,{className:`columns is-vcentered`,children:[(0,C.jsx)(`div`,{className:`column`,children:(0,C.jsx)(`h2`,{id:`influence-rewards-title`,className:`title is-4 is-family-secondary has-text-info`,children:t(`pages:warJournalStoryline.influenceRewards`)})}),(0,C.jsxs)(`div`,{className:`column is-5`,children:[(0,C.jsx)(`label`,{className:`label`,htmlFor:`storyline-career-filter`,children:t(`pages:warJournalStoryline.careerFilter`)}),(0,C.jsx)(`div`,{className:`select is-fullwidth`,children:(0,C.jsxs)(`select`,{id:`storyline-career-filter`,value:p.get(`career`)||`all`,onChange:e=>{let t=new URLSearchParams(p);e.currentTarget.value===`all`?t.delete(`career`):t.set(`career`,e.currentTarget.value),m(t)},children:[(0,C.jsx)(`option`,{value:`all`,children:t(`pages:warJournalStoryline.allCareers`)}),Object.entries(u).map(([e,n])=>(0,C.jsx)(`option`,{value:n,children:t(`enums:career.${n}`,{defaultValue:e})},n))]})})]})]}),[1,2,3].map(e=>(0,C.jsxs)(`section`,{className:`mb-4`,children:[(0,C.jsx)(`h3`,{className:`title is-5 is-family-secondary has-text-primary`,children:t(e===1?`pages:warJournalStoryline.basicRewards`:e===2?`pages:warJournalStoryline.advancedRewards`:`pages:warJournalStoryline.eliteRewards`)}),(0,C.jsx)(T,{rewards:h.influenceRewards,tier:e,career:p.get(`career`)})]},e))]})})]})};export{j as StorylineEntry};