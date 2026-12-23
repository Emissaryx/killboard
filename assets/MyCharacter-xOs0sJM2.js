import{o as e}from"./useQuery-gND5fu1a.js";import{t}from"./format-CUUjSg3w.js";import{C as n,an as r,cn as i,g as a,m as o,v as s}from"./index-B81azBzR.js";import{n as c,t as l}from"./useSignedInQuery-CxeD2NBK.js";import{t as u}from"./CareerIcon-CN13ggpP.js";import{t as d}from"./GoldPrice-Bv5Gaifa.js";import{t as f}from"./ErrorMessage-CUZZCirp.js";import{t as p}from"./WarhammerPanel-Bhv5t_jR.js";/* empty css                               */import{a as m}from"./schema-types-DqLBzt85.js";import{i as h,n as g,o as _,r as v,t as y}from"./OwnedItemTable-BiGsPXka.js";import{t as b}from"./QueryPagination-BeNLGtU0.js";import{t as x}from"./SignInPanel-BE3-BjB8.js";var S=o(),C=e`
  query GetMyCharacterInfluence($id: ID!) {
    me {
      character(id: $id) {
        influences {
          influence
          tier1Claimed
          tier2Claimed
          tier3Claimed
          chapter {
            id
            name
            tier1Influence
            tier2Influence
            tier3Influence
            warJournalEntries {
              id
              storyline {
                id
              }
            }
          }
        }
      }
    }
  }
`,w=(e,t,n)=>e?`claimed`:t>=n?`ready`:`locked`,T={claimed:`has-text-success`,ready:`has-text-warning`,locked:void 0},E=({id:e})=>{let{t}=a(`pages`),{data:n,loading:r,error:i}=c(C,{variables:{id:e}});if(r)return(0,S.jsx)(`progress`,{className:`progress`});if(i!=null)return(0,S.jsx)(f,{name:i.name,message:i.message});let o=(n?.me.character?.influences??[]).filter(e=>e.chapter!=null);return o.length===0?(0,S.jsx)(`p`,{children:t(`myCharacter.influence.none`)}):(0,S.jsxs)(`table`,{className:`table is-fullwidth is-striped is-narrow`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`th`,{children:t(`myCharacter.influence.chapter`)}),(0,S.jsx)(`th`,{children:t(`myCharacter.influence.influence`)}),[1,2,3].map(e=>(0,S.jsx)(`th`,{children:t(`myCharacter.influence.tier`,{tier:e})},e))]})}),(0,S.jsx)(`tbody`,{children:o.map((e,n)=>{let r=e.chapter,i=r==null?[]:[{claimed:e.tier1Claimed,needed:r.tier1Influence},{claimed:e.tier2Claimed,needed:r.tier2Influence},{claimed:e.tier3Claimed,needed:r.tier3Influence}],a=r?.tier3Influence??0,o=a>0?Math.min(e.influence,a):e.influence,c=r?.warJournalEntries[0],l=r?.name??`?`;return(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{children:c==null?l:(0,S.jsx)(s,{to:`/storylines/${c.storyline.id}/${c.id}`,children:l})}),(0,S.jsx)(`td`,{children:a>0?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`progress`,{className:`progress is-small is-primary mb-1`,value:o,max:a}),o,` / `,a]}):o}),i.map(({claimed:e,needed:n},r)=>{let i=w(e,o,n);return(0,S.jsx)(`td`,{className:T[i],children:t(`myCharacter.influence.${i}`)},r)})]},r?.id??`#${n}`)})})]})},D=e`
  query GetMyCharacterItems($id: ID!) {
    me {
      character(id: $id) {
        items {
          ...OwnedItemEntry
        }
      }
    }
  }
  ${y}
`,O=[m.Equipped,m.Backpack,m.Bank,m.Crafting,m.Currency,m.Quest,m.Overflow],k=({id:e})=>{let{t}=a(`pages`),n=v(),{data:r,loading:i,error:o}=c(D,{variables:{id:e}}),s=_(o),l=c(h,{variables:{id:e},skip:!s,fetchPolicy:`no-cache`});if(i||s&&l.loading)return(0,S.jsx)(`progress`,{className:`progress`});if(s&&l.error!=null)return(0,S.jsx)(f,{name:l.error.name,message:l.error.message});if(o!=null&&!s)return(0,S.jsx)(f,{name:o.name,message:o.message});let u=s?l.data?.me.character?.items??[]:r?.me.character?.items??[];if(u.length===0)return(0,S.jsx)(`p`,{children:t(`myItems.noItems`)});let d=new Map;for(let e of u.toSorted((e,t)=>O.indexOf(e.location)-O.indexOf(t.location)||(e.bank??``).localeCompare(t.bank??``)||e.slot-t.slot)){let t=n(e);d.set(t,[...d.get(t)??[],e])}return(0,S.jsx)(S.Fragment,{children:[...d].map(([e,t])=>(0,S.jsxs)(`section`,{className:`mb-5`,children:[(0,S.jsx)(`h3`,{className:`title is-6 mb-2`,children:e}),(0,S.jsx)(g,{items:t,showCharacter:!1,inventoryFallback:s})]},e))})},A=e`
  query GetMyCharacterQuests($id: ID!) {
    me {
      character(id: $id) {
        quests {
          done
          completedAt
          quest {
            id
            name
          }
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
  }
`,j=({quest:e})=>e.quest==null?(0,S.jsx)(`span`,{children:`?`}):(0,S.jsx)(s,{to:`/quest/${e.quest.id}`,children:e.quest.name}),M=({id:e})=>{let{t:n}=a(`pages`),{data:r,loading:i,error:o}=c(A,{variables:{id:e}});if(i)return(0,S.jsx)(`progress`,{className:`progress`});if(o!=null)return(0,S.jsx)(f,{name:o.name,message:o.message});let s=r?.me.character?.quests??[],l=s.filter(e=>!e.done),u=s.filter(e=>e.done);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`section`,{className:`mb-5`,children:[(0,S.jsx)(`h3`,{className:`title is-6 mb-2`,children:n(`myCharacter.quests.active`,{count:l.length})}),l.length===0?(0,S.jsx)(`p`,{children:n(`myCharacter.quests.noneActive`)}):(0,S.jsxs)(`table`,{className:`table is-fullwidth is-striped is-narrow`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`th`,{children:n(`myCharacter.quests.quest`)}),(0,S.jsx)(`th`,{children:n(`myCharacter.quests.objectives`)})]})}),(0,S.jsx)(`tbody`,{children:l.map((e,t)=>(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{children:(0,S.jsx)(j,{quest:e})}),(0,S.jsx)(`td`,{children:e.objectives.map((e,t)=>(0,S.jsxs)(`div`,{className:e.count>=e.objective.count?`has-text-success`:void 0,children:[e.objective.description,` `,n(`myCharacter.quests.progress`,{count:e.count,needed:e.objective.count})]},t))})]},e.quest?.id??`#${t}`))})]})]}),(0,S.jsxs)(`section`,{children:[(0,S.jsx)(`h3`,{className:`title is-6 mb-2`,children:n(`myCharacter.quests.done`,{count:u.length})}),u.length===0?(0,S.jsx)(`p`,{children:n(`myCharacter.quests.noneDone`)}):(0,S.jsxs)(`table`,{className:`table is-fullwidth is-striped is-narrow`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`th`,{children:n(`myCharacter.quests.quest`)}),(0,S.jsx)(`th`,{children:n(`myCharacter.quests.completedAt`)})]})}),(0,S.jsx)(`tbody`,{children:u.map((e,n)=>(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{children:(0,S.jsx)(j,{quest:e})}),(0,S.jsx)(`td`,{children:e.completedAt==null?`—`:t(new Date(e.completedAt),`PPp`)})]},e.quest?.id??`#${n}`))})]})]})]})},N=i(r(),1),P=e`
  query GetMyCharacterTome(
    $id: ID!
    $first: Int
    $after: String
    $last: Int
    $before: String
  ) {
    me {
      character(id: $id) {
        tomeUnlocks(
          first: $first
          after: $after
          last: $last
          before: $before
        ) {
          totalCount
          pageInfo {
            hasNextPage
            hasPreviousPage
            startCursor
            endCursor
          }
          nodes {
            id
            name
            description
            myCharacters {
              id
              name
            }
          }
        }
      }
    }
  }
`,F=({id:e})=>{let{t}=a(`pages`),[n,r]=(0,N.useState)(25),{data:i,loading:o,error:l,refetch:u}=c(P,{variables:{id:e,first:n}});if(o)return(0,S.jsx)(`progress`,{className:`progress`});if(l!=null)return(0,S.jsx)(f,{name:l.name,message:l.message});let d=i?.me.character?.tomeUnlocks,p=d?.nodes??[];return d==null||d.totalCount===0?(0,S.jsx)(`p`,{children:t(`myCharacter.tome.none`)}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`p`,{className:`mb-3`,children:t(`myCharacter.tome.count`,{count:d.totalCount})}),(0,S.jsxs)(`table`,{className:`table is-fullwidth is-striped is-narrow`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`th`,{children:t(`myCharacter.tome.entry`)}),(0,S.jsx)(`th`,{children:t(`myCharacter.tome.description`)}),(0,S.jsx)(`th`,{children:t(`myCharacter.tome.alsoUnlockedBy`)})]})}),(0,S.jsx)(`tbody`,{children:p.map(t=>(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{children:t.name}),(0,S.jsx)(`td`,{children:t.description}),(0,S.jsx)(`td`,{children:(t.myCharacters??[]).filter(t=>t.id!==e).map((e,t)=>(0,S.jsxs)(N.Fragment,{children:[t>0&&`, `,(0,S.jsx)(s,{to:`/profile/${e.id}/tome`,children:e.name})]},e.id))})]},t.id))})]}),(0,S.jsx)(b,{layout:`footer`,paginationId:`my-character-tome`,pageInfo:d.pageInfo,totalCount:d.totalCount,perPage:n,onPerPageChange:r,refetch:u})]})},I=e`
  query GetMyCharacter($id: ID!) {
    me {
      character(id: $id) {
        character {
          id
          name
          career
          level
          renownRank
        }
        money
        playedTime
        xp
        xpForLevel
        restXp
        renown
        renownForRank
        backpackSlots
        bankSlots
        lastLoggedIn
        online
      }
    }
  }
`,L=[`items`,`quests`,`influence`,`tome`],R=({label:e,children:t})=>(0,S.jsxs)(`div`,{className:`column is-one-third-desktop is-half-tablet`,children:[(0,S.jsx)(`p`,{className:`heading`,children:e}),(0,S.jsx)(`div`,{children:t})]}),z=({value:e,max:t})=>t==null?(0,S.jsx)(`span`,{children:e}):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`progress`,{className:`progress is-small is-primary mb-1`,value:Math.min(e,t),max:t}),(0,S.jsxs)(`span`,{children:[e,` / `,t]})]}),B=({tab:e})=>{let{t:r}=a(`pages`),{id:i=``}=n(),{session:o,signIn:m,data:h,loading:g,error:_,code:v}=c(I,{variables:{id:i}});if(o==null)return(0,S.jsx)(x,{heading:r(`myCharacters.title`),onSignIn:m});let y=h?.me.character,b=y?.character,C=Math.floor((y?.playedTime??0)/3600),w=Math.floor((y?.playedTime??0)%3600/60);return(0,S.jsxs)(`div`,{className:`container is-max-widescreen mt-4`,children:[(0,S.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,S.jsxs)(`ul`,{children:[(0,S.jsx)(`li`,{children:(0,S.jsx)(s,{to:`/profile`,children:r(`myCharacters.title`)})}),(0,S.jsx)(`li`,{className:`is-active`,children:(0,S.jsx)(s,{to:`/profile/${i}`,children:b?.name??i})})]})}),(0,S.jsxs)(p,{heading:b==null?r(`myCharacter.title`):(0,S.jsxs)(`span`,{className:`icon-text`,children:[(0,S.jsx)(u,{career:b.career}),b.name]}),headingContent:b!=null&&(0,S.jsx)(s,{className:`button`,to:`/character/${b.id}`,children:r(`myCharacter.publicProfile`)}),children:[g&&(0,S.jsx)(`progress`,{className:`progress`}),_!=null&&!l(v)&&(0,S.jsx)(f,{name:_.name,message:_.message}),h!=null&&y==null&&(0,S.jsx)(`p`,{children:r(`myCharacter.notYours`)}),y!=null&&b!=null&&(0,S.jsxs)(`div`,{className:`columns is-multiline`,children:[(0,S.jsxs)(R,{label:r(`myCharacter.level`,{level:b.level}),children:[(0,S.jsx)(z,{value:y.xp,max:y.xpForLevel}),y.restXp>0&&(0,S.jsx)(`div`,{className:`is-size-7`,children:r(`myCharacter.restXp`,{restXp:y.restXp})})]}),(0,S.jsx)(R,{label:r(`myCharacter.renownRank`,{renownRank:b.renownRank}),children:(0,S.jsx)(z,{value:y.renown,max:y.renownForRank})}),(0,S.jsx)(R,{label:r(`myCharacter.money`),children:y.money===0?`0`:(0,S.jsx)(d,{price:y.money})}),(0,S.jsx)(R,{label:r(`myCharacter.playedTime`),children:r(`myCharacter.playedTimeValue`,{hours:C,minutes:w})}),(0,S.jsx)(R,{label:r(`myCharacter.slots`),children:r(`myCharacter.slotsValue`,{backpack:y.backpackSlots,bank:y.bankSlots})}),(0,S.jsx)(R,{label:r(`myCharacter.lastLoggedIn`),children:y.online?(0,S.jsx)(`span`,{className:`tag is-success`,children:r(`myCharacter.online`)}):y.lastLoggedIn==null?r(`myCharacter.never`):t(new Date(y.lastLoggedIn),`PPp`)})]})]}),y!=null&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`nav`,{className:`tabs is-boxed warhammer-profile-tabs mt-4`,"aria-label":r(`myCharacter.sections`),children:(0,S.jsx)(`ul`,{children:L.map(t=>(0,S.jsx)(`li`,{className:t===e?`is-active`:void 0,children:(0,S.jsx)(s,{to:t===`items`?`/profile/${i}`:`/profile/${i}/${t}`,"aria-current":t===e?`page`:void 0,children:(0,S.jsx)(`span`,{className:`warhammer-tab-label`,children:r(`myCharacter.tab.${t}`)})})},t))})}),(0,S.jsxs)(p,{children:[e===`items`&&(0,S.jsx)(k,{id:i}),e===`quests`&&(0,S.jsx)(M,{id:i}),e===`influence`&&(0,S.jsx)(E,{id:i}),e===`tome`&&(0,S.jsx)(F,{id:i})]})]})]})};export{B as MyCharacter};