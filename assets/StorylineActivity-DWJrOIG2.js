import{C as e,g as t,h as n,m as r,v as i}from"./index-B81azBzR.js";import{o as a,t as o}from"./useQuery-gND5fu1a.js";import{t as s}from"./ErrorMessage-CUZZCirp.js";import{t as c}from"./useWindowDimensions-BncvsBRR.js";import{t as l}from"./ZoneLink-cMp8EmW9.js";var u=r(),d=a`
  query GetWarJournalActivity($id: ID!) {
    warJournalEntry(id: $id) {
      id
      storyline {
        name
      }
      name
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
    }
  }
`,f=()=>{let{t:r}=t([`common`,`pages`]),{id:a,storylineId:f,storylineEntryId:p}=e(),{loading:m,error:h,data:g}=o(d,{variables:{id:p}}),{width:_}=c(),v=_<=768;if(m)return(0,u.jsx)(`progress`,{className:`progress`});if(h)return(0,u.jsx)(s,{name:h.name,message:h.message});let y=g?.warJournalEntry;if(y==null)return(0,u.jsx)(s,{customText:r(`common:notFound`)});let b=y.activities.find(e=>e.id===a);return b==null?(0,u.jsx)(s,{customText:r(`common:notFound`)}):(0,u.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,u.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,u.jsxs)(`ul`,{children:[(0,u.jsx)(`li`,{children:(0,u.jsx)(i,{to:`/`,children:r(`common:home`)})}),(0,u.jsx)(`li`,{children:(0,u.jsx)(i,{to:`/storylines`,children:r(`common:storylines`)})}),(0,u.jsx)(`li`,{children:(0,u.jsx)(i,{to:`/storylines/${f}`,children:r(`pages:warJournalStorylineActivity.storylineName`,{storylineName:y.storyline.name})})}),(0,u.jsx)(`li`,{children:(0,u.jsx)(i,{to:`/storylines/${f}/${p}`,children:r(`pages:warJournalStorylineActivity.storylineEntryName`,{storylineEntryName:y.name})})}),(0,u.jsx)(`li`,{className:`is-active`,children:(0,u.jsx)(i,{to:`/storylines/${f}/${p}/${a}`,children:r(`pages:warJournalStorylineActivity.storylineActivityName`,{storylineActivityName:b.name})})})]})}),(0,u.jsx)(`div`,{className:`card mb-5`,children:(0,u.jsxs)(`div`,{className:`card-content`,children:[(0,u.jsx)(`h1`,{className:`title is-3 is-family-secondary has-text-info`,children:b.name}),(0,u.jsxs)(`div`,{className:`tags mb-3`,children:[(0,u.jsx)(`span`,{className:`tag is-warning is-light`,children:b.activityType}),b.zone?.name&&(0,u.jsx)(l,{id:b.zone.id,name:b.zone.name,className:`tag is-dark`})]}),b.text&&(0,u.jsx)(`div`,{className:`content`,dangerouslySetInnerHTML:{__html:b.text}})]})}),b.tasks.length>0&&(0,u.jsx)(`div`,{className:`table-container`,children:(0,u.jsxs)(`table`,{className:n(`table`,`is-striped`,`is-hoverable`,v?`is-narrow`:`is-fullwidth`),children:[(0,u.jsx)(`thead`,{children:(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`th`,{children:r(`pages:warJournalStorylineActivity.taskNumber`)}),(0,u.jsx)(`th`,{children:r(`pages:warJournalStorylineActivity.taskName`)})]})}),(0,u.jsx)(`tbody`,{children:b.tasks.map((e,t)=>(0,u.jsxs)(`tr`,{children:[(0,u.jsx)(`td`,{children:t+1}),(0,u.jsxs)(`td`,{children:[(0,u.jsx)(`strong`,{children:e.name}),e.text&&(0,u.jsx)(`div`,{className:`content is-small mt-1 mb-0`,dangerouslySetInnerHTML:{__html:e.text}})]})]},`${b.id}-${t}`))})]})})]})};export{f as StorylineActivity};