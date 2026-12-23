import{o as e,t}from"./useQuery-gND5fu1a.js";import{C as n,g as r,m as i,v as a,y as o}from"./index-B81azBzR.js";import{t as s}from"./ErrorMessage-CUZZCirp.js";import{t as c}from"./WarhammerPanel-Bhv5t_jR.js";import{t as l}from"./InstanceRunsList-bOzWOIcZ.js";import{t as u}from"./format-CUUjSg3w.js";import{d,f}from"./utils-BlX5oDq_.js";var p=i(),m=e`
  query InstanceRecentCharacters($instanceId: ID!) {
    instanceRuns(
      first: 50
      where: { instanceId: { eq: $instanceId } }
      order: { start: DESC }
    ) {
      nodes {
        id
        start
        scoreboardEntries {
          character {
            id
            name
          }
        }
      }
    }
  }
`,h=({instanceId:e})=>{let{t:n}=r([`common`,`pages`]),{data:i,error:o,loading:c}=t(m,{variables:{instanceId:e}});if(c)return(0,p.jsx)(`progress`,{className:`progress`});if(o)return(0,p.jsx)(s,{name:o.name,message:o.message});let l=i?.instanceRuns?.nodes??[],d=new Map;for(let e of l){let{start:t}=e;for(let{character:n}of e.scoreboardEntries){let e=d.get(n.id);e?e.runs+=1:d.set(n.id,{id:n.id,name:n.name,runs:1,lastSeen:t})}}let f=[...d.values()].toSorted((e,t)=>t.runs-e.runs||e.name.localeCompare(t.name));return f.length===0?(0,p.jsx)(`p`,{children:n(`common:noResults`)}):(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`p`,{className:`mb-3`,children:n(`pages:instanceHub.recentCharactersNote`,{count:f.length})}),(0,p.jsx)(`div`,{className:`table-container`,children:(0,p.jsxs)(`table`,{className:`table is-striped is-hoverable is-fullwidth`,children:[(0,p.jsx)(`thead`,{children:(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`th`,{children:n(`pages:instanceHub.character`)}),(0,p.jsx)(`th`,{children:n(`pages:instanceHub.recentRuns`)}),(0,p.jsx)(`th`,{children:n(`pages:instanceHub.lastSeen`)})]})}),(0,p.jsx)(`tbody`,{children:f.slice(0,25).map(e=>(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{children:(0,p.jsx)(a,{to:`/character/${e.id}`,children:e.name})}),(0,p.jsx)(`td`,{children:e.runs}),(0,p.jsx)(`td`,{children:u(new Date(e.lastSeen),`yyyy-MM-dd HH:mm`)})]},e.id))})]})})]})},g=e`
  query InstanceRecentLeaderboard($instanceId: ID!) {
    instanceRuns(
      first: 50
      where: { instanceId: { eq: $instanceId } }
      order: { start: DESC }
    ) {
      nodes {
        id
        encounters {
          id
          encounterId
          start
          end
          completed
          encounter {
            name
          }
          scoreboardEntries {
            character {
              id
              name
            }
          }
        }
      }
    }
  }
`,_=({instanceId:e})=>{let{t:n}=r([`common`,`pages`]),{data:i,error:o,loading:c}=t(g,{variables:{instanceId:e}});if(c)return(0,p.jsx)(`progress`,{className:`progress`});if(o)return(0,p.jsx)(s,{name:o.name,message:o.message});let l=new Map;for(let e of i?.instanceRuns?.nodes??[]){let{id:t,encounters:n}=e;for(let e of n){let{id:n,encounterId:r,start:i,end:a,completed:o,encounter:s,scoreboardEntries:c}=e,u=new Date(a).getTime()-new Date(i).getTime();if(o&&s&&u>0){let e=l.get(r);(!e||u<e.durationMs)&&l.set(r,{id:n,encounterId:r,name:s.name,durationMs:u,endedAt:a,runId:t,participants:c.map(({character:e})=>({id:e.id,name:e.name}))})}}}let m=[...l.values()].toSorted((e,t)=>e.durationMs-t.durationMs);return m.length===0?(0,p.jsx)(`p`,{children:n(`common:noResults`)}):(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`p`,{className:`mb-3`,children:n(`pages:instanceHub.recentLeaderboardNote`)}),(0,p.jsx)(`div`,{className:`table-container`,children:(0,p.jsxs)(`table`,{className:`table is-striped is-hoverable is-fullwidth`,children:[(0,p.jsx)(`thead`,{children:(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`th`,{children:n(`pages:instanceHub.encounter`)}),(0,p.jsx)(`th`,{children:n(`pages:instanceHub.fastestDuration`)}),(0,p.jsx)(`th`,{children:n(`pages:instanceHub.recordDate`)}),(0,p.jsx)(`th`,{children:n(`pages:instanceHub.recordGroup`)}),(0,p.jsx)(`th`,{})]})}),(0,p.jsx)(`tbody`,{children:m.map(e=>(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{children:e.name}),(0,p.jsx)(`td`,{children:f(d({start:0,end:e.durationMs}))}),(0,p.jsx)(`td`,{children:u(new Date(e.endedAt),`yyyy-MM-dd HH:mm`)}),(0,p.jsx)(`td`,{children:e.participants.map((e,t)=>(0,p.jsxs)(`span`,{children:[t>0&&`, `,(0,p.jsx)(a,{to:`/character/${e.id}`,children:e.name})]},e.id))}),(0,p.jsx)(`td`,{children:(0,p.jsx)(a,{className:`button is-small`,to:`/instance-run/${e.runId}/${e.id}`,children:n(`pages:instanceHub.viewRun`)})})]},e.encounterId))})]})})]})},v=e`
  query InstanceDetail($id: ID!) {
    instance(id: $id) {
      id
      name
    }
  }
`,y=()=>{let{id:e=``}=n(),[i]=o(),{t:u}=r([`common`,`pages`]),{data:d,error:f,loading:m}=t(v,{variables:{id:e}}),g=i.get(`tab`),y=g===`characters`||g===`leaderboards`?g:`runs`;if(m)return(0,p.jsx)(`progress`,{className:`progress`});if(f)return(0,p.jsx)(s,{name:f.name,message:f.message});if(!d?.instance)return(0,p.jsx)(s,{customText:u(`common:notFound`)});let{instance:b}=d;return(0,p.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,p.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,p.jsxs)(`ul`,{children:[(0,p.jsx)(`li`,{children:(0,p.jsx)(a,{to:`/`,children:u(`common:home`)})}),(0,p.jsx)(`li`,{children:(0,p.jsx)(a,{to:`/instances`,children:u(`common:instances`)})}),(0,p.jsx)(`li`,{className:`is-active`,children:(0,p.jsx)(`span`,{"aria-current":`page`,children:b.name})})]})}),(0,p.jsx)(c,{heading:b.name,headingLevel:`h1`,className:`instance-hub-header mb-4`}),(0,p.jsx)(`nav`,{className:`tabs is-boxed warhammer-profile-tabs instance-hub-tabs`,"aria-label":u(`pages:instanceHub.navigationLabel`),children:(0,p.jsx)(`ul`,{children:[`runs`,`characters`,`leaderboards`].map(t=>(0,p.jsx)(`li`,{className:y===t?`is-active`:``,children:(0,p.jsx)(a,{to:`/instance/${e}?tab=${t}`,"aria-current":y===t?`page`:void 0,children:u(`pages:instanceHub.tabs.${t}`)})},t))})}),y===`runs`&&(0,p.jsx)(l,{instanceId:e}),y===`characters`&&(0,p.jsx)(h,{instanceId:e}),y===`leaderboards`&&(0,p.jsx)(_,{instanceId:e})]})};export{y as Instance};