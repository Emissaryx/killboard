import{o as e,t}from"./useQuery-gND5fu1a.js";import{C as n,an as r,cn as i,g as a,h as o,m as s,v as c,y as l}from"./index-B81azBzR.js";import{t as u}from"./format-CUUjSg3w.js";import{d,f}from"./utils-BlX5oDq_.js";import{t as p}from"./formatISO-q3jSDQ9N.js";import{t as m}from"./ErrorMessage-CUZZCirp.js";import{t as h}from"./schema-types-DqLBzt85.js";import{n as g,r as _}from"./InstanceRunScoreboard-Cpxdqb4X.js";import{n as v,r as y}from"./instanceRunFamilies-Dun-Hxuu.js";var b=i(r(),1),x=s(),S=50,C=e`
  query InstanceFamilyRuns(
    $familyIds: [ID!]!
    $startFrom: DateTime!
    $startTo: DateTime!
    $first: Int!
  ) {
    instanceRuns(
      first: $first
      where: {
        instanceId: { in: $familyIds }
        start: { gte: $startFrom, lte: $startTo }
      }
      order: { start: ASC }
    ) {
      totalCount
      nodes {
        id
        start
        end
        instance {
          name
          encounters {
            id
            name
          }
        }
        scoreboardEntries {
          character {
            id
          }
        }
        encounters {
          id
          start
          end
          completed
          instanceId
          encounterId
          scoreboardEntries {
            itemRating
            archetype
            deaths
          }
          encounter {
            name
          }
        }
      }
    }
  }
`,w=e`
  query InstanceRun($id: ID!, $runIds: [ID!]!) {
    instanceRun(id: $id) {
      id
      start
      end
      instance {
        id
        name
        encounters {
          id
          name
        }
      }
      scoreboardEntries {
        ...InstanceRunScoreboardEntry
      }
      encounters {
        id
        start
        end
        completed
        instanceId
        encounterId
        scoreboardEntries {
          itemRating
          archetype
          deaths
          damage
          healing
        }
        encounter {
          name
        }
      }
    }
    instanceRuns(first: 50, where: { id: { in: $runIds } }) {
      nodes {
        id
        start
        end
        instance {
          name
          encounters {
            id
            name
          }
        }
        scoreboardEntries {
          character {
            id
          }
        }
        encounters {
          id
          start
          end
          completed
          instanceId
          encounterId
          scoreboardEntries {
            itemRating
            archetype
            deaths
            damage
            healing
          }
          encounter {
            name
          }
        }
      }
    }
  }

  ${g}
`,T=(e,t)=>{let n=new Set(t),r=e.filter(e=>n.has(e)).length,i=Math.min(e.length,t.length),a=Math.max(e.length,t.length);return r>=3&&r/i>=.75&&r/a>=.5},E=()=>{let{id:e}=n(),[r]=l(),[i,s]=(0,b.useState)(()=>new Set),g=r.get(`runs`)?.split(`,`).map(e=>e.trim()).filter(Boolean),E=r.has(`runs`),{t:D}=a([`common`,`pages`]),{data:O,error:k,loading:A}=t(w,{variables:{id:e,runIds:g?.length?g:e?[e]:[]}}),j=O?.instanceRuns?.nodes??[],M=O?.instanceRun?v(O.instanceRun.instance.id):void 0,N=j.map(e=>new Date(e.start).getTime()),P=j.map(e=>new Date(e.end).getTime()),ee=N.length?Math.min(...N)-36e5:0,F=P.length?Math.max(...P)+36e5:0,{data:I,error:L,loading:R}=t(C,{variables:{familyIds:M?.ids??[],startFrom:new Date(ee).toISOString(),startTo:new Date(F).toISOString(),first:S},skip:!E||!M||j.length===0});if(A||!O?.instanceRun?.encounters||!O.instanceRuns?.nodes||E&&R)return(0,x.jsx)(`progress`,{className:`progress`});if(k)return(0,x.jsx)(m,{name:k.name,message:k.message});if(L)return(0,x.jsx)(m,{name:L.name,message:L.message});let{instanceRun:z}=O,B=(I?.instanceRuns?.nodes??[]).filter(e=>{let t=e.scoreboardEntries.map(e=>e.character.id),n=new Date(e.start).getTime(),r=new Date(e.end).getTime();return j.some(e=>{let i=e.scoreboardEntries.map(e=>e.character.id),a=new Date(e.start).getTime(),o=new Date(e.end).getTime();return T(t,i)&&n<=o+36e5&&r>=a-36e5})}),V=(I?.instanceRuns?.totalCount??0)>(I?.instanceRuns?.nodes?.length??0),H=[...new Map([...j,...B].map(e=>[e.id,e])).values()],U=H.flatMap(e=>e.encounters.map(t=>({...t,instanceRunId:e.id,sectionName:e.instance.name}))).sort((e,t)=>new Date(e.start).getTime()-new Date(t.start).getTime()),W=E?[...U.reduce((e,t)=>{let n=e.get(t.encounterId)??[];return n.push(t),e.set(t.encounterId,n),e},new Map)].map(([e,t])=>{let n=t.sort((e,t)=>new Date(e.start).getTime()-new Date(t.start).getTime()),r=n.findLast(e=>e.completed)??n.at(-1);return{key:`${M?.key??z.instance.id}:${e}`,primary:r,attempts:n,primaryAttemptNumber:n.findIndex(e=>e.id===r.id)+1}}).sort((e,t)=>new Date(e.primary.end).getTime()-new Date(t.primary.end).getTime()):U.map(e=>({key:e.id,primary:e,attempts:[e],primaryAttemptNumber:1})),G=W.filter(e=>e.primary.completed).map(e=>e.primary),K=new Map(G.map((e,t)=>[e.id,t])),te=new Set(H.flatMap(e=>(e.instance.encounters?.map(e=>e?.id)??[]).filter(e=>!!e))),q=new Set(U.filter(e=>e.completed).map(e=>e.encounterId)),J=Math.max(te.size,q.size),Y=y(z.instance.id,U),ne=new Date(z.start),re=new Date(z.end),X=E?G[0]:void 0,Z=E?G[G.length-1]:void 0,Q=X?new Date(X.end):ne,ie=Z?new Date(Z.end):re,ae=d({end:ie,start:Q}),oe=f(ae),$=z.scoreboardEntries.map(e=>e.itemRating),se=Math.min(...$),ce=Math.max(...$),le=$.reduce((e,t)=>e+t)/$.length,ue=z.scoreboardEntries.filter(e=>e.archetype===h.Tank).length,de=z.scoreboardEntries.filter(e=>e.archetype===h.Healer).length,fe=z.scoreboardEntries.filter(e=>[h.MeleeDps,h.RangedDps].includes(e.archetype)).length;return(0,x.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,x.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,x.jsxs)(`ul`,{children:[(0,x.jsx)(`li`,{children:(0,x.jsx)(c,{to:`/`,children:D(`common:home`)})}),(0,x.jsx)(`li`,{children:(0,x.jsx)(c,{to:`/instance-runs/`,children:D(`common:instanceRuns`)})}),(0,x.jsx)(`li`,{className:`is-active`,children:(0,x.jsx)(c,{to:`/instance-run/${e}`,children:D(`pages:instanceRun.title`,{id:e})})})]})}),(0,x.jsx)(`p`,{className:`is-size-4`,children:(0,x.jsx)(`strong`,{children:E?M?.name??z.instance?.name:z.instance?.name})}),(0,x.jsx)(`div`,{className:`card mb-5`,children:(0,x.jsx)(`div`,{className:`card-content`,children:(0,x.jsxs)(`article`,{className:`media`,children:[(0,x.jsxs)(`div`,{className:`media-content`,children:[(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(E?`pages:instanceRuns.firstBossKill`:`pages:instanceRun.startTime`)}),` `,p(Q,{representation:`date`}),` `,u(Q,`HH:mm`)]}),E&&Z&&(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRuns.lastBossKill`)}),` `,u(new Date(Z.end),`yyyy-MM-dd HH:mm`)]}),(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRun.duration`)}),` `,oe]}),E&&(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRuns.bossesRecorded`)}),` `,(0,x.jsx)(`span`,{title:Y?D(`pages:instanceRuns.lostValeCompletionTitle`):void 0,children:Y?`${D(`pages:instanceRuns.complete`)} (${q.size} / ${J})`:J?`${q.size} / ${J}`:q.size})]})]}),(0,x.jsxs)(`div`,{className:`media-content`,children:[(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRun.itemRatingMin`)}),` `,se]}),(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRun.itemRatingAverage`)}),` `,le.toFixed(0)]}),(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRun.itemRatingMax`)}),` `,ce]})]}),(0,x.jsxs)(`div`,{className:`media-content`,children:[(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRun.numTanks`)}),` `,ue]}),(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRun.numHealers`)}),` `,de]}),(0,x.jsxs)(`p`,{children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRun.numDps`)}),` `,fe]})]})]})})}),E&&V&&(0,x.jsx)(`p`,{className:`is-size-7 has-text-warning mb-3`,role:`note`,children:D(`pages:instanceRun.relatedRunsLimitNote`,{count:S})}),(0,x.jsx)(`div`,{className:`table-container instance-run-detail-table`,children:(0,x.jsxs)(`table`,{className:o(`table`,`is-striped`,`is-hoverable`,`is-marginless`,`is-fullwidth`,`mb-5`),children:[(0,x.jsx)(`thead`,{children:(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`th`,{children:D(`pages:instanceRuns.bossKillTime`)}),(0,x.jsx)(`th`,{children:D(`pages:instanceRun.encounter`)}),(0,x.jsx)(`th`,{className:`is-hidden-mobile`,children:D(`pages:instanceRun.instance`)}),(0,x.jsx)(`th`,{children:D(`pages:instanceRuns.sincePreviousBoss`)}),(0,x.jsx)(`th`,{children:D(`pages:instanceRun.duration`)}),(0,x.jsx)(`th`,{className:`is-hidden-mobile`,children:D(`pages:instanceRun.itemRatingMin`)}),(0,x.jsx)(`th`,{className:`is-hidden-mobile`,children:D(`pages:instanceRun.itemRatingAverage`)}),(0,x.jsx)(`th`,{className:`is-hidden-mobile`,children:D(`pages:instanceRun.itemRatingMax`)}),(0,x.jsx)(`th`,{className:`is-hidden-mobile`,children:D(`pages:instanceRun.deaths`)}),(0,x.jsx)(`th`,{align:`center`,className:`is-hidden-mobile`,children:(0,x.jsx)(`span`,{className:`icon`,children:(0,x.jsx)(`img`,{src:`/images/icons/protection.png`,width:28,height:33,alt:D(`pages:instanceRun.numTanks`)??``,title:D(`pages:instanceRun.numTanks`)??``})})}),(0,x.jsx)(`th`,{align:`center`,className:`is-hidden-mobile`,children:(0,x.jsx)(`span`,{className:`icon`,children:(0,x.jsx)(`img`,{src:`/images/icons/healing.png`,width:28,height:28,alt:D(`pages:instanceRun.numHealers`)??``,title:D(`pages:instanceRun.numHealers`)??``})})}),(0,x.jsx)(`th`,{align:`center`,className:`is-hidden-mobile`,children:(0,x.jsx)(`span`,{className:`icon`,children:(0,x.jsx)(`img`,{src:`/images/icons/damage.png`,width:30,height:32,alt:D(`pages:instanceRun.numDps`)??``,title:D(`pages:instanceRun.numDps`)??``})})}),(0,x.jsx)(`th`,{children:D(`common:details`)})]})}),(0,x.jsx)(`tbody`,{children:W.flatMap(e=>{let t=e.primary,n=new Date(t.start),r=new Date(t.end),a=d({end:r,start:n}),l=f(a),p=K.get(t.id),m=p!=null&&p>0?G[p-1]:void 0,g=m?f(d({start:new Date(m.end),end:r})):`—`,_=t.scoreboardEntries.map(e=>e.itemRating),v=Math.min(..._),y=Math.max(..._),S=_.reduce((e,t)=>e+t)/_.length,C=t.scoreboardEntries.filter(e=>e.archetype===h.Tank).length,w=t.scoreboardEntries.filter(e=>e.archetype===h.Healer).length,T=t.scoreboardEntries.filter(e=>[h.MeleeDps,h.RangedDps].includes(e.archetype)).length,O=`attempts-${encodeURIComponent(e.key)}`,k=i.has(e.key);return(0,x.jsxs)(b.Fragment,{children:[(0,x.jsxs)(`tr`,{children:[(0,x.jsx)(`td`,{children:(0,x.jsx)(`small`,{children:(0,x.jsx)(`time`,{dateTime:r.toISOString(),style:{whiteSpace:`nowrap`},children:u(r,`yyyy-MM-dd HH:mm`)})})}),(0,x.jsxs)(`td`,{children:[` `,t.completed?(0,x.jsxs)(`span`,{className:`icon-text`,children:[(0,x.jsx)(`span`,{className:`icon`,children:(0,x.jsx)(`i`,{className:`fas fa-star mr-2 has-text-warning`})}),t.encounter?.name]}):(0,x.jsxs)(`span`,{className:`icon-text`,children:[(0,x.jsx)(`span`,{className:`icon`,children:(0,x.jsx)(`i`,{className:`fa-solid fa-circle-exclamation  mr-2 has-text-danger`})}),t.encounter?.name]}),E&&(0,x.jsx)(`small`,{className:o(`is-block`,t.completed?`has-text-success`:`has-text-danger`),children:D(`pages:instanceRun.attemptStatus`,{attempt:e.primaryAttemptNumber,status:D(t.completed?`pages:instanceRun.completed`:`pages:instanceRun.wipe`)})}),E&&e.attempts.length>1&&(0,x.jsx)(`button`,{type:`button`,className:`button is-small is-text mt-1`,"aria-expanded":k,"aria-controls":O,onClick:()=>{s(t=>{let n=new Set(t);return n.has(e.key)?n.delete(e.key):n.add(e.key),n})},children:D(k?`pages:instanceRun.hideAttempts`:`pages:instanceRun.showAttempts`,{count:e.attempts.length})}),(0,x.jsx)(`small`,{className:`has-text-grey-light instance-run-mobile-section`,children:t.sectionName})]}),(0,x.jsx)(`td`,{className:`is-hidden-mobile`,children:t.sectionName}),(0,x.jsx)(`td`,{children:g}),(0,x.jsx)(`td`,{children:(0,x.jsx)(`small`,{children:l})}),(0,x.jsx)(`td`,{align:`center`,className:`is-hidden-mobile`,children:t.scoreboardEntries.map(e=>e.deaths).reduce((e,t)=>e+t,0)}),(0,x.jsx)(`td`,{align:`center`,className:`is-hidden-mobile`,children:v}),(0,x.jsx)(`td`,{align:`center`,className:`is-hidden-mobile`,children:S.toFixed(0)}),(0,x.jsx)(`td`,{align:`center`,className:`is-hidden-mobile`,children:y}),(0,x.jsx)(`td`,{align:`center`,className:`is-hidden-mobile`,children:C}),(0,x.jsx)(`td`,{align:`center`,className:`is-hidden-mobile`,children:w}),(0,x.jsx)(`td`,{align:`center`,className:`is-hidden-mobile`,children:T}),(0,x.jsx)(`td`,{children:(0,x.jsx)(c,{to:`/instance-run/${t.instanceRunId}/${t.id}`,className:`instance-run-action-link is-pulled-right`,children:D(`common:details`)})})]}),E&&e.attempts.length>1&&k&&(0,x.jsx)(`tr`,{children:(0,x.jsx)(`td`,{colSpan:13,children:(0,x.jsx)(`ol`,{className:`instance-run-attempt-list my-2`,id:O,style:{boxSizing:`border-box`,maxWidth:`calc(100vw - 2rem)`,overflowWrap:`anywhere`,paddingInlineStart:`1.5rem`,width:`100%`},children:e.attempts.map((e,t)=>{let n=new Date(e.start),r=new Date(e.end),i=f(d({start:n,end:r}));return(0,x.jsxs)(`li`,{className:`py-1`,children:[(0,x.jsx)(`strong`,{children:D(`pages:instanceRun.attemptNumber`,{attempt:t+1})}),` `,(0,x.jsx)(`span`,{className:e.completed?`has-text-success`:`has-text-danger`,children:D(e.completed?`pages:instanceRun.completed`:`pages:instanceRun.wipe`)}),` `,(0,x.jsx)(`time`,{dateTime:n.toISOString(),children:u(n,`yyyy-MM-dd HH:mm`)}),` – `,(0,x.jsx)(`time`,{dateTime:r.toISOString(),children:u(r,`HH:mm`)}),` · `,i,` · `,(0,x.jsx)(c,{to:`/instance-run/${e.instanceRunId}/${e.id}`,children:D(`common:details`)})]},e.id)})})})})]},e.key)})})]})}),(0,x.jsx)(_,{entries:O.instanceRun.scoreboardEntries})]})};export{E as InstanceRun};