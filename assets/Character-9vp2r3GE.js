const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/NpcModelView-B9u_EbBa.js","assets/heraldryProfile-oq1GXFb6.js","assets/index-B81azBzR.js","assets/index-BGLFU7Iu.css","assets/useQuery-gND5fu1a.js","assets/schema-types-DqLBzt85.js","assets/itemUtils-Dzm4-ENj.js","assets/ItemListEntryFragment-B0dLx-LG.js","assets/WarhammerScrollPane-B-e7xrAd.js","assets/WarhammerScrollPane-Dv56uZ7i.css","assets/utils-BlX5oDq_.js","assets/addDays-Bk_0HqvA.js","assets/GoldPrice-Bv5Gaifa.js","assets/ids-DiPMg3XU.js"])))=>i.map(i=>d[i]);
import{C as e,an as t,c as n,cn as r,g as i,m as a,v as o,y as s}from"./index-B81azBzR.js";import{t as c}from"./CharacterInfo-BIZG7jml.js";import{a as l,o as u,t as d}from"./useQuery-gND5fu1a.js";import{t as f}from"./KillsList-CCvUVLH3.js";import{t as p}from"./KillsFilters-BzDd41pX.js";import{a as m,i as h,n as g,r as _,t as v}from"./SkirmishFilters-CpEK03X8.js";import{t as y}from"./ErrorMessage-CUZZCirp.js";import{r as b}from"./WarhammerFormControls-CiM9IAWp.js";import{m as x,r as S}from"./schema-types-DqLBzt85.js";import{B as ee,C as te,K as C,S as ne,T as w,U as re,_ as ie,a as ae,b as T,c as oe,f as E,g as se,h as ce,i as le,j as D,m as O,n as ue,p as k,q as A,r as de,s as fe,t as j,v as pe,w as M,y as me}from"./heraldryProfile-oq1GXFb6.js";import{n as N}from"./ItemListEntryFragment-B0dLx-LG.js";import{t as P}from"./ids-DiPMg3XU.js";import{t as F}from"./WarhammerScrollPane-B-e7xrAd.js";import{r as I}from"./itemUtils-Dzm4-ENj.js";import{t as L}from"./equipmentStats-D07_0kax.js";import{t as R}from"./SkirmishList-CJfW9dly.js";var z=a(),B=u`
  query GetLatestCharacterDeaths(
    $id: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
    $time: DateTimeOperationFilterInput
    $damagePercent: UnsignedByteOperationFilterInput
  ) {
    kills(
      where: {
        victimCharacterId: { eq: $id }
        time: $time
        damagePercent: $damagePercent
      }
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      nodes {
        id
        time
        position {
          zone {
            id
            name
          }
        }
        scenario {
          id
          name
        }
        attackers {
          level
          renownRank
          damagePercent
          character {
            id
            career
            name
          }
          guild {
            id
            name
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
    }
  }
`,V=({id:e,perPage:t,onPerPageChange:n})=>{let{t:r}=i(`components`);return(0,z.jsx)(f,{title:r(`characterRecentDeaths.title`),query:B,queryOptions:{variables:{id:e,time:{}}},perPage:t,onPerPageChange:n,showPageSize:!1,paginationId:`character-deaths`,paginationTargetId:`character-deaths-pagination-slot`,paginationClassName:`character-kill-pagination-item`,showTime:!1,showVictim:!1,mobileCards:!0,feudPlayerId:e})},H=u`
  query GetLatestCharacterKills(
    $id: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
    $time: DateTimeOperationFilterInput
    $damagePercent: UnsignedByteOperationFilterInput
  ) {
    kills(
      where: {
        killerCharacterId: { eq: $id }
        time: $time
        damagePercent: $damagePercent
      }
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      totalCount
      nodes {
        id
        time
        position {
          zone {
            id
            name
          }
        }
        scenario {
          id
          name
        }
        attackers {
          damagePercent
        }
        victim {
          level
          renownRank
          character {
            id
            career
            name
          }
          guild {
            id
            name
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
    }
  }
`,he=({id:e,perPage:t,onPerPageChange:n})=>{let{t:r}=i(`components`);return(0,z.jsx)(f,{title:r(`characterRecentKills.title`),query:H,queryOptions:{variables:{id:e,time:{}}},perPage:t,onPerPageChange:n,paginationId:`character-kills`,paginationTargetId:`character-kills-pagination-slot`,paginationClassName:`character-kill-pagination-item`,showTime:!1,showKiller:!1,mobileCards:!0,feudPlayerId:e})},ge=u`
  query GetCharacterScenarioSummary(
    $played: ScenarioRecordFilterInput!
    $wins: ScenarioRecordFilterInput!
    $losses: ScenarioRecordFilterInput!
    $solo: ScenarioRecordFilterInput!
    $grouped: ScenarioRecordFilterInput!
  ) {
    played: scenarios(where: $played, first: 0) {
      totalCount
    }
    wins: scenarios(where: $wins, first: 0) {
      totalCount
    }
    losses: scenarios(where: $losses, first: 0) {
      totalCount
    }
    solo: scenarios(where: $solo, first: 0) {
      totalCount
    }
    grouped: scenarios(where: $grouped, first: 0) {
      totalCount
    }
  }
`,U=(e,t,n=!1)=>({...e,...n?{winner:{in:[0,1]}}:{},scoreboardEntries:{some:{...e.scoreboardEntries?.some,...t}}}),W=e=>new Intl.NumberFormat().format(e),_e=({characterId:e})=>{let{t}=i([`common`,`components`]),[n]=s(),r=m(n,{characterId:e}),a=n.get(`groupSize`),o=a===`solo`||a===`duo`||a===`small`||a===`full`||a===`warband`||a===`large`,{loading:c,error:l,data:u}=d(ge,{variables:{played:r,wins:U(r,{isWinner:{eq:!0}},!0),losses:U(r,{isWinner:{eq:!1}},!0),solo:o?r:U(r,{premadeSize:{eq:1}}),grouped:o?r:U(r,{premadeSize:{gte:2}})}});if(c)return(0,z.jsx)(`progress`,{className:`progress`});if(l)return(0,z.jsx)(y,{name:l.name,message:l.message});if(u?.played?.totalCount==null||u.wins?.totalCount==null||u.losses?.totalCount==null||u.solo?.totalCount==null||u.grouped?.totalCount==null)return(0,z.jsx)(y,{customText:t(`common:notFound`)});let f=u.played.totalCount,p=u.wins.totalCount,h=u.losses.totalCount,g=o&&a!==`solo`?0:u.solo.totalCount,_=a===`solo`?0:u.grouped.totalCount,v=p+h,x=v?Math.round(p/v*100):null,S=Math.max(0,f-g-_);return(0,z.jsxs)(b,{className:`character-scenario-summary`,children:[(0,z.jsx)(`h2`,{className:`character-scenario-summary-title is-family-secondary`,children:t(`components:characterScenarioSummary.title`)}),(0,z.jsxs)(`div`,{className:`character-scenario-summary-grid`,children:[(0,z.jsxs)(`div`,{className:`character-scenario-summary-stat`,children:[(0,z.jsx)(`span`,{children:t(`components:characterScenarioSummary.record`)}),(0,z.jsxs)(`strong`,{children:[W(p),`–`,W(h)]})]}),(0,z.jsxs)(`div`,{className:`character-scenario-summary-stat`,children:[(0,z.jsx)(`span`,{children:t(`components:characterScenarioSummary.winRate`)}),(0,z.jsx)(`strong`,{children:x==null?`—`:`${x}%`})]}),(0,z.jsxs)(`div`,{className:`character-scenario-summary-queue`,children:[(0,z.jsx)(`span`,{children:t(`components:characterScenarioSummary.queueBreakdown`,{solo:W(g),group:W(_)})}),S>0&&(0,z.jsx)(`small`,{children:t(`components:characterScenarioSummary.groupDataUnavailable`,{count:S,formattedCount:W(S)})})]})]}),(0,z.jsx)(`p`,{className:`character-scenario-summary-note`,children:t(`components:characterScenarioSummary.coverage`)})]})},G=r(t(),1),ve=({selected:e,onSelect:t})=>{let{t:n}=i(`pages`),r=[{id:`character`,label:n(`characterPage.armoryCharacterView`)},{id:`gearBonuses`,label:n(`characterPage.armoryGearBonusesView`)}],a=(e,n)=>{let i=r.findIndex(e=>e.id===n),a=e.key===`ArrowRight`||e.key===`ArrowDown`?(i+1)%r.length:e.key===`ArrowLeft`||e.key===`ArrowUp`?(i-1+r.length)%r.length:e.key===`Home`?0:e.key===`End`?r.length-1:-1;if(a<0)return;e.preventDefault(),t(r[a].id);let o=e.currentTarget.closest(`[role="tablist"]`)?.querySelectorAll(`[role="tab"]`);requestAnimationFrame(()=>o?.[a]?.focus())};return(0,z.jsx)(`nav`,{className:`tabs is-boxed warhammer-profile-tabs character-armory-center-tabs`,role:`tablist`,"aria-label":n(`characterPage.armoryViewNavigation`),children:(0,z.jsx)(`ul`,{children:r.map(({id:n,label:r})=>(0,z.jsx)(`li`,{className:e===n?`is-active`:``,children:(0,z.jsx)(`a`,{id:`character-armory-${n}-tab`,href:`#character-armory-${n}`,role:`tab`,"aria-selected":e===n,"aria-controls":`character-armory-${n}-panel`,tabIndex:e===n?0:-1,onClick:e=>{e.preventDefault(),t(n)},onKeyDown:e=>a(e,n),children:(0,z.jsx)(`span`,{className:`warhammer-tab-label`,children:r})})},n))})})},K=({character:e,onReturnToBonuses:t})=>{let{t:n}=i([`pages`,`enums`]);return(0,z.jsxs)(`div`,{className:`character-armory-viewer-unavailable`,children:[(0,z.jsx)(`p`,{children:n(`characterPage.armoryViewerUnavailable`)}),e&&(0,z.jsxs)(`dl`,{className:`character-armory-recorded-identity`,children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`dt`,{children:n(`characterPage.armoryIdentity.career`)}),(0,z.jsx)(`dd`,{children:n(`enums:career.${e.career}`)})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`dt`,{children:n(`characterPage.armoryIdentity.race`)}),(0,z.jsx)(`dd`,{children:n(`enums:race.${e.race}`)})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`dt`,{children:n(`characterPage.armoryIdentity.gender`)}),(0,z.jsx)(`dd`,{children:n(`characterPage.armoryIdentity.${e.gender.toLowerCase()}`)})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`dt`,{children:n(`characterPage.armoryIdentity.helm`)}),(0,z.jsx)(`dd`,{children:n(`characterPage.armoryIdentity.${e.showHelm?`shown`:`hidden`}`)})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`dt`,{children:n(`characterPage.armoryIdentity.cloak`)}),(0,z.jsx)(`dd`,{children:n(`characterPage.armoryIdentity.${e.showCloak?`shown`:`hidden`}`)})]}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`dt`,{children:n(`characterPage.armoryIdentity.cloakHeraldry`)}),(0,z.jsx)(`dd`,{children:n(`characterPage.armoryIdentity.${e.showCloakHeraldry?`shown`:`hidden`}`)})]})]}),(0,z.jsx)(`button`,{className:`button is-small`,type:`button`,onClick:t,children:n(`characterPage.armoryReturnToBonuses`)})]})},ye=(0,G.lazy)(()=>n(async()=>{let{NpcModelView:e}=await import(`./NpcModelView-B9u_EbBa.js`).then(e=>e.n);return{NpcModelView:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13])).then(({NpcModelView:e})=>({default:e}))),be=class extends G.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?this.props.fallback:this.props.children}},xe=({data:e,character:t,onReturnToBonuses:n,fitRef:r,locked:i=!0,platformVisible:a})=>{let o=(0,G.useRef)(null),s=r??o;return(0,z.jsx)(be,{fallback:(0,z.jsx)(K,{character:t,onReturnToBonuses:n}),children:(0,z.jsx)(G.Suspense,{fallback:(0,z.jsx)(`div`,{className:`character-armory-viewer-loading`,role:`status`,children:`Loading the recorded character…`}),children:(0,z.jsx)(`div`,{className:`character-armory-viewer-model${i?` is-locked`:``}`,"data-interaction-locked":i,inert:i,children:(0,z.jsx)(ye,{snapshot:{...e,renderer:{...e.renderer,rotate:!1}},height:`100%`,fitRef:s,platformGround:M.ground,platformVisible:a,fitOnGeometryReady:!0,fitKey:`${e.identity.characterId}:${e.identity.body}`})})})})},Se=e=>[e.red,e.green,e.blue,e.intensity],q=e=>e?{diffuse:Se(e.diffuse),specular:Se(e.specular)}:void 0,Ce=(e,t)=>e.map(({equipSlot:e,item:n,alternateAppearance:r,primaryDye:i,secondaryDye:a,trophyLocation:o,trophyLocationIndex:s})=>k(e,n,r,t,{dyes:E(n.dyeable,[q(i),q(n.basePrimaryDye)],[q(a),q(n.baseSecondaryDye)]),trophyLocation:o,trophyLocationIndex:s})),J=(e,t)=>{let n=e?.options.find(e=>e.value===t)??e?.options[0];return n?.diffuse&&n.specular?T(n.diffuse,n.specular):n?.color?te(n.color):void 0},Y=(e,t,n,r,i=`primary`)=>{let a=(n?t?.partPalettes?.[n]?.[i]:void 0)??r;return a==null?void 0:e.find(e=>e.index===a)},X=(e,t,n)=>e?.options.find(e=>e.value===(t??0))?.parts.find(e=>RegExp(`_${n}_`).test(`_${e}_`)),we=(e,t,n={})=>{let r=de(e.career),i=pe(e.race),a=ie(e.gender);if(r==null||i==null||a==null)return null;let{body:o,model:s}=me(t.figures,t.npcIndex,P(e.modelId));if(!o||!s)return null;let c=ce(t.artCatalog.arts,e.career,a,o);if(!c)return null;let l=t.creatorFeatures.careers[e.career]?.genders[String(a)];if(!l)return null;let u=se(l,e.appearanceTraits),d=c.groups,f=O(l,`Face`),p=O(l,`Hair`),m=O(l,`Beard`),h=X(d.find(e=>e.index===f?.index),u.traitOptions[f?.index??-1],`head`),g=X(d.find(e=>e.index===p?.index),u.traitOptions[p?.index??-1],`hair`),_=X(d.find(e=>e.index===m?.index),u.traitOptions[m?.index??-1],`beard`),v=t.paletteCatalog.arts[String(c.artId)],y=v?.palettes??c.colors,b=e=>{let t=O(l,e);return{feature:t,palette:t==null?void 0:y.find(e=>e.index===t.index)}},x=b(`Hair colour`),ee=b(`Skin colour`),te=b(`Eye colour`),C=x.palette??Y(y,v,g,v?.hairPaletteIndex),w=ee.palette??Y(y,v,`base_body_01`,v?.skinPaletteIndex),T=te.palette??Y(y,v,h,null,`secondary`),E=J(C,u.hairColor??0),D=J(Y(y,v,_,v?.beardPaletteIndex)??C,u.beardColor??u.hairColor??0),k=J(w,u.skinColor??0),A=J(T,u.eyeColor??0),j=l.filter(e=>/colou?r/i.test(e.label)).flatMap(e=>{let t=y.find(t=>t.index===e.index);if(!t)return[];let n=e.label.toLowerCase(),r=J(t,n===`hair colour`?u.hairColor??0:n===`skin colour`?u.skinColor??0:n===`eye colour`?u.eyeColor??0:n===`beard colour`?u.beardColor??u.hairColor??0:u.creatorColors[e.index]??0);return r?[{index:e.index,dyes:r}]:[]}),M=Object.fromEntries(Object.entries(v?.partPalettes??{}).map(([e,t])=>[e,ne(t,j)]));k&&(M.base_body_01=k,h&&(M[h]=A?{diffuse:[...k.diffuse.slice(0,4),...A.diffuse.slice(0,4)],specular:[...k.specular.slice(0,4),...A.specular.slice(0,4)]}:k)),g&&E&&(M[g]=E),_&&D&&(M[_]=D);let N={showHelm:n.showHelm??e.showHelm,showCloak:n.showCloak??e.showCloak,showCloakHeraldry:e.showCloakHeraldry},F=Ce(e.items,N),I=e=>{let n=F.find(t=>t.slot===e&&t.visible)?.modelId;return n==null?0:t.heldModels[String(n)]?.animMatrixId??0},L=oe(I(S.MainHand),I(S.OffHand),I(S.RangedWeapon),``,Object.keys(t.animationSet?.lists??{}),(e,n)=>re(t.animMatrix,e,n)),R=fe(t.animationSet?.lists,L.stance);if(R==null)return null;let z=w!=null,B=t.figures.parts.base_body_01?.includes(o)&&(o===`cmm`||o===`cwm`||z)?o:void 0,V=d,H={identity:{characterId:Number(e.id),characterName:e.name,career:e.career,careerId:r,artId:c.artId,race:i,sex:a,body:o,modelId:P(e.modelId),playerBaseBody:B,playerBaseAnimationSet:t.animationSet?.set??s.set},orderedTraits:e.appearanceTraits,artGroups:V.map(e=>({index:e.index,options:e.options.map(e=>({value:e.value,parts:e.parts}))})),partLocations:t.partLocations,figurePartVariants:t.figurePartVariants,appliedFigureDyes:M,equipment:F,heraldry:ue(e.guildMembership?.guild.heraldry),visibility:N,appearance:t.appearance,dyes:t.dyes,strings:t.strings,figures:t.figures,npcIndex:t.npcIndex,heldItems:le(F,t.heldModels,L.rangedDrawn),heldMotionRows:t.heldMotionRows,weaponScale:t.weaponScaleIndex.weaponScaleByCreatureModel[e.modelId]??t.weaponScaleIndex.default,motion:R,speed:1,rotate:!1};return ae(H)},Te=u`
  query GetCharacterAppearanceRecords($id: ID!) {
    character(id: $id) {
      id
      appearanceModel {
        figureParts {
          ...FigurePartRecords
        }
      }
      items {
        figurePart {
          ...FigurePartRecords
        }
      }
    }
  }

  fragment FigurePartRecords on ModelFigurePart {
    id
    name
    record
    artSwitches
    textures {
      id
      name
    }
    tintSets
  }
`,Ee=({appearanceModel:e,items:t})=>{let n={},r={},i={},a=new Map;for(let o of[...e.figureParts,...t.map(e=>e.figurePart)]){if(!o?.name)continue;let e=o.record,t=o.name.toLowerCase();n[t]=e,i[e.sourceIndex]=t;for(let{id:e,name:t}of o.textures)i[e]=t;for(let e of o.artSwitches)r[e.id]=e;for(let e of o.tintSets)a.set(`${e.maskSourceIndex},${e.colorSourceIndex},${e.tintSourceIndex}`,e)}return{appearance:{parts:n,switches:r},dyes:{tintSets:[...a.values()]},strings:i}},De=async(e,t,n)=>{let{data:r}=await e.query({query:Te,variables:{id:t},fetchPolicy:`no-cache`,context:{fetchOptions:{signal:n},queryDeduplication:!1}});if(!r?.character)throw Error(`No appearance records for character ${t}`);return Ee(r.character)},Oe=async(e,t,n,r)=>{let[i,a,o,s,c,l,u,d,f,p,m,h]=await Promise.all([De(e,t,r),C(`${D}/art/figures/index.json`,r),C(`${D}/npcs/index.json`,r),C(`/gear-preview/held-models.json`,r),C(`/gear-preview/weapon-scales.v1.json`,r),C(`/gear-preview/looks.json`,r),C(`/gear-preview/character-features.v1.json`,r),C(`/gear-preview/appearance-palettes.json`,r),C(`/gear-preview/figure-part-locations.v1.json`,r),C(`/gear-preview/figure-part-variants.v1.json`,r),A(`${D}/data/gamedata/anim_matrix.csv`,r),C(`/gear-preview/held-motion-events.v1.json`,r)]),g=o[String(n)],_=Object.entries(o).find(([e,t])=>/^10(?:0[1-9]|1[0-3])$/.test(e)&&t.skeleton===g?.skeleton)?.[1],v=g?.skeleton===`cmm_skeleton`?11:_?.set??g?.set,y=v==null?null:await C(`${D}/animsets/${v}.json`,r).then(e=>({...e,set:v}));return{...i,figures:a,npcIndex:o,heldModels:s.models,weaponScaleIndex:c,animationSet:y,animMatrix:ee(m),heldMotionRows:h.schema===`emissaryx/gear-preview/held-motion-events/1`?h.rows:[],artCatalog:l,creatorFeatures:u,paletteCatalog:d,partLocations:f.parts,figurePartVariants:p.parts}},ke=/bot\b|bot\/|spider|crawl|slurp|externalagent|facebookexternalhit|bingpreview|lighthouse/i,Ae=(e=globalThis.navigator?.userAgent??``)=>ke.test(e),Z={black:`#050505`,grey:`#2f2f2f`,stone:`linear-gradient(180deg, rgba(26, 24, 21, .14), rgba(10, 9, 8, .5)), url("/images/ror.jpg") center / cover no-repeat, #27231e`,gold:M.background},je=({character:e,onReturnToBonuses:t})=>{let{t:n}=i(`pages`),r=l(),[a]=(0,G.useState)(Ae),[o,s]=(0,G.useState)(a?{status:`failed`}:{status:`loading`}),[c,u]=(0,G.useState)(e.showHelm),[d,f]=(0,G.useState)(e.showCloak),[p,m]=(0,G.useState)(`gold`),[h,g]=(0,G.useState)(!0),[_,v]=(0,G.useState)(`checking`),y=(0,G.useRef)(null);(0,G.useEffect)(()=>{u(e.showHelm),f(e.showCloak)},[e.id]),(0,G.useEffect)(()=>{if(a)return;let t=new AbortController;return s({status:`loading`}),Oe(r,e.id,P(e.modelId),t.signal).then(e=>s({status:`ready`,sources:e}),()=>{t.signal.aborted||s({status:`failed`})}),()=>t.abort()},[e.id,r,a]);let b=(0,G.useMemo)(()=>o.status===`ready`?we(e,o.sources,{showHelm:c,showCloak:d}):null,[e,o,d,c]),x=(0,z.jsx)(`div`,{className:`character-armory-character-stage`,style:{background:Z[p]},children:(0,z.jsx)(K,{character:e,onReturnToBonuses:t})});return(0,G.useEffect)(()=>{let e=b?.renderer.motion;if(!e){v(`missing`);return}let t=new AbortController;return v(`checking`),fetch(`https://assets.warol.net/live/art/anims/${e}.glb`,{method:`HEAD`,signal:t.signal}).then(e=>{t.signal.aborted||v(e.ok?`ready`:`missing`)},()=>{t.signal.aborted||v(`missing`)}),()=>t.abort()},[b?.renderer.motion]),o.status===`loading`?(0,z.jsx)(`div`,{className:`character-armory-character-stage character-armory-viewer-loading-stage`,style:{background:Z[p]},children:(0,z.jsx)(`div`,{className:`character-armory-viewer-loading`,role:`status`,children:`Loading the recorded character…`})}):o.status===`failed`||b==null?x:_===`checking`?(0,z.jsx)(`div`,{className:`character-armory-character-stage character-armory-viewer-loading-stage`,style:{background:Z[p]},children:(0,z.jsx)(`div`,{className:`character-armory-viewer-loading`,role:`status`,children:`Checking the character’s idle animation…`})}):_===`missing`?x:(0,z.jsxs)(`div`,{className:`character-armory-viewer-layout`,children:[(0,z.jsx)(`div`,{className:`character-armory-character-stage`,style:{background:Z[p]},children:(0,z.jsx)(xe,{data:b,character:e,locked:h,platformVisible:p===`gold`,fitRef:y,onReturnToBonuses:t})}),(0,z.jsxs)(`div`,{className:`character-armory-viewer-controls`,children:[(0,z.jsxs)(`label`,{className:`checkbox`,children:[(0,z.jsx)(`input`,{type:`checkbox`,checked:h,onChange:e=>g(e.currentTarget.checked)}),` `,n(`pages:characterPage.armoryControls.lockView`)]}),(0,z.jsxs)(`label`,{className:`checkbox`,children:[(0,z.jsx)(`input`,{type:`checkbox`,checked:c,onChange:e=>u(e.currentTarget.checked)}),` `,n(`pages:characterPage.armoryControls.showHelm`)]}),(0,z.jsxs)(`label`,{className:`checkbox`,children:[(0,z.jsx)(`input`,{type:`checkbox`,checked:d,onChange:e=>f(e.currentTarget.checked)}),` `,n(`pages:characterPage.armoryControls.showCloak`)]}),(0,z.jsxs)(`label`,{className:`character-armory-viewer-background`,htmlFor:`character-armory-background`,children:[(0,z.jsx)(`span`,{children:n(`pages:characterPage.armoryControls.background`)}),(0,z.jsxs)(`select`,{id:`character-armory-background`,value:p,onChange:e=>m(e.currentTarget.value),children:[(0,z.jsx)(`option`,{value:`black`,children:n(`pages:characterPage.armoryControls.black`)}),(0,z.jsx)(`option`,{value:`grey`,children:n(`pages:characterPage.armoryControls.neutralGrey`)}),(0,z.jsx)(`option`,{value:`stone`,children:n(`pages:characterPage.armoryControls.darkStone`)}),(0,z.jsx)(`option`,{value:`gold`,children:n(`pages:characterPage.armoryControls.gold`)})]})]}),(0,z.jsx)(`button`,{className:`button is-small character-armory-viewer-reset`,type:`button`,onClick:()=>y.current?.(),children:n(`pages:characterPage.armoryControls.resetView`)})]}),(0,z.jsx)(`p`,{className:`character-armory-viewer-guide`,children:n(`pages:characterPage.armoryControls.guide`)})]})},Me=(e,t,n)=>{let r=Math.min(312,n.width-16),i=n.width-e.right-8-8,a=e.left-8-8,o=i>=r||i>=a?e.right+8:e.left-r-8,s=Math.max(8,Math.min(o,n.width-r-8)),c=Math.min(n.height*.68,n.height-16),l=Math.min(t.height,c);return{left:s,top:Math.max(8,Math.min(e.top,n.height-l-8)),width:r,maxHeight:c}},Ne=e=>{let t=[],n=[{channel:`primary`,dye:e.primaryDye},{channel:`secondary`,dye:e.secondaryDye}];for(let{channel:e,dye:r}of n)r&&t.push({channel:e,dye:r});return t},Pe=[[x.Strength,x.WeaponSkill],[x.BallisticSkill,x.Initiative],[x.Intelligence,x.Willpower],[x.Toughness,x.Wounds]],Fe=new Set(Pe.flat()),Ie=e=>[e.flat?`${e.flat>0?`+`:``}${e.flat}`:``,e.percent?`${e.percent>0?`+`:``}${e.percent}%`:``].filter(Boolean).join(` · `),Le={[S.Event]:`ge_accessory`,[S.Helm]:`ge_helm`,[S.Shoulder]:`ge_shoulders`,[S.Back]:`ge_back`,[S.Body]:`ge_body`,[S.Gloves]:`ge_gloves`,[S.Belt]:`ge_belt`,[S.Boots]:`ge_boots`,[S.Jewellery1]:`ge_accessory`,[S.Jewellery2]:`ge_accessory`,[S.Jewellery3]:`ge_accessory`,[S.Jewellery4]:`ge_accessory`,[S.Trophy1]:`ge_trophy`,[S.Trophy2]:`ge_trophy`,[S.Trophy3]:`ge_trophy`,[S.Trophy4]:`ge_trophy`,[S.Trophy5]:`ge_trophy`,[S.Pocket1]:`ge_pocket`,[S.Pocket2]:`ge_pocket`,[S.MainHand]:`ge_righthand`,[S.Standard]:`ge_banner`,[S.OffHand]:`ge_lefthand`,[S.RangedWeapon]:`ge_range`},Q=e=>({slot:e,emptyIcon:Le[e]??`ge_accessory`}),Re=[{title:`eventItem`,slots:[Q(S.Event)]},{title:`armor`,slots:[S.Helm,S.Shoulder,S.Back,S.Body,S.Gloves,S.Belt,S.Boots].map(Q)}],ze=[{title:`jewellery`,slots:[S.Jewellery1,S.Jewellery2,S.Jewellery3,S.Jewellery4].map(Q)},{title:`trophies`,slots:[S.Trophy1,S.Trophy2,S.Trophy3,S.Trophy4,S.Trophy5].map(Q)}],Be=[S.MainHand,S.Standard,S.OffHand,S.RangedWeapon].map(Q),Ve=[S.Pocket1,S.Pocket2].map(Q),$=({definition:e,entry:t,label:n,items:r,side:i=`left`})=>{let[a,s]=(0,G.useState)(!1),c=(0,G.useRef)(null),[l,u]=(0,G.useState)({left:8,top:8,width:312,maxHeight:480}),d=(0,G.useRef)(null),f=(0,G.useRef)(null),p=t?.item.name,m=t?Ne(t):[],h=p?`${n}: ${p}`:`${n} (empty)`,g=t?.item.iconUrl??`/gear-preview/ui/empty/${e.emptyIcon}.png`,_=()=>{c.current&&clearTimeout(c.current),c.current=null,s(!!t)},v=()=>{c.current&&clearTimeout(c.current),c.current=setTimeout(()=>{s(!1),c.current=null},180)};return(0,G.useEffect)(()=>()=>{c.current&&clearTimeout(c.current)},[]),(0,G.useLayoutEffect)(()=>{if(!a||!d.current||!f.current)return;let e=()=>{if(!d.current||!f.current)return;let e=d.current.getBoundingClientRect(),t=f.current.getBoundingClientRect();u(Me(e,t,{width:window.innerWidth,height:window.innerHeight}))};e();let t=new ResizeObserver(e);return t.observe(f.current),window.addEventListener(`resize`,e),window.addEventListener(`scroll`,e,!0),()=>{t.disconnect(),window.removeEventListener(`resize`,e),window.removeEventListener(`scroll`,e,!0)}},[a,l.width]),(0,z.jsxs)(`div`,{className:`character-armory-slot character-armory-slot-${i}`,onMouseEnter:_,onMouseLeave:v,onFocus:_,onBlur:v,children:[t?(0,z.jsx)(o,{className:`character-armory-slot-frame is-equipped`,to:`/item/${t.item.id}`,"aria-label":h,children:(0,z.jsx)(`img`,{ref:d,src:g,alt:h,loading:`lazy`,decoding:`async`})}):(0,z.jsx)(`div`,{className:`character-armory-slot-frame is-empty`,"aria-label":h,children:(0,z.jsx)(`img`,{ref:d,src:g,alt:h,loading:`lazy`,decoding:`async`})}),(0,z.jsxs)(`div`,{className:`character-armory-slot-copy`,children:[(0,z.jsx)(`span`,{className:`character-armory-slot-label`,children:n}),t&&(0,z.jsx)(o,{className:`character-armory-slot-name ${I(t.item)}`,to:`/item/${t.item.id}`,children:t.item.name})]}),t&&a&&(0,z.jsx)(N,{item:t.item,talismans:t.talismans,itemsEquipped:r,alternateAppearance:t.alternateAppearance,dyeDetails:m,showEquippedItemLabel:!0,popupClassName:`popup character-armory-slot-popup`,popupRef:f,popupPosition:l,onMouseEnter:_,onMouseLeave:v})]})},He=u`
  query GetCharacterArmory($id: ID!) {
    character(id: $id) {
      id
      name
      career
      race
      gender
      modelId
      appearanceTraits
      showHelm
      showCloak
      showCloakHeraldry
      ...CharacterCloakHeraldry
      items {
        ...EquippedCharacterItem
        trophyLocation
        trophyLocationIndex
        alternateAppearance {
          id
          name
          iconUrl
          modelId
        }
        primaryDye {
          id
          name
          diffuse {
            hex
            red
            green
            blue
            intensity
          }
          specular {
            red
            green
            blue
            intensity
          }
        }
        secondaryDye {
          id
          name
          diffuse {
            hex
            red
            green
            blue
            intensity
          }
          specular {
            red
            green
            blue
            intensity
          }
        }
        item {
          modelId
          dyeable
          basePrimaryDye {
            id
            name
            diffuse {
              hex
              red
              green
              blue
              intensity
            }
            specular {
              red
              green
              blue
              intensity
            }
          }
          baseSecondaryDye {
            id
            name
            diffuse {
              hex
              red
              green
              blue
              intensity
            }
            specular {
              red
              green
              blue
              intensity
            }
          }
        }
      }
    }
  }

  ${w}
  ${j}
`,Ue=({id:e})=>{let{t}=i([`components`,`pages`,`enums`]),[n,r]=(0,G.useState)(`character`),{loading:a,error:o,data:s}=d(He,{variables:{id:e}});if(a)return(0,z.jsx)(`progress`,{className:`progress`});if(o)return(0,z.jsx)(y,{name:o.name,message:o.message});if(s?.character===null)return(0,z.jsx)(y,{customText:t(`common:notFound`)});let c=s&&s.character,l=c?c.items:[],u=L(l.map(({item:e,talismans:t})=>({...e,talismans:t}))),f=[...u.entries()].sort(([e],[t])=>e.localeCompare(t)).filter(([e])=>!Fe.has(e)),p=new Map(l.map(e=>[e.equipSlot,e])),m=e=>{r(e)};return(0,z.jsxs)(`section`,{className:`character-armory-paperdoll`,children:[(0,z.jsxs)(`div`,{className:`character-armory-paperdoll-main`,children:[(0,z.jsx)(`aside`,{className:`character-armory-side character-armory-side-left`,children:Re.map(e=>(0,z.jsxs)(`section`,{className:`character-armory-slot-group`,children:[(0,z.jsx)(`h3`,{children:t(`pages:characterPage.armorySection.${e.title}`)}),(0,z.jsx)(`div`,{className:`character-armory-slot-stack`,children:e.slots.map(e=>(0,z.jsx)($,{definition:e,entry:p.get(e.slot),label:e.slot===S.Event?t(`pages:characterPage.armorySlot.event`):t(`enums:itemSlot.${e.slot}`),items:l,side:`left`},e.slot))})]},e.title))}),(0,z.jsxs)(`div`,{className:`character-armory-center`,children:[(0,z.jsx)(ve,{selected:n,onSelect:m}),(0,z.jsx)(`div`,{id:`character-armory-character-panel`,className:`character-armory-character-panel`,role:`tabpanel`,"aria-labelledby":`character-armory-character-tab`,hidden:n!==`character`,children:n===`character`&&(0,z.jsx)(`div`,{className:`character-armory-character-panel-content`,children:c&&(0,z.jsx)(je,{character:c,onReturnToBonuses:()=>m(`gearBonuses`)},c.id)})}),(0,z.jsx)(`div`,{id:`character-armory-bonuses-panel`,role:`tabpanel`,"aria-labelledby":`character-armory-bonuses-tab`,hidden:n!==`gearBonuses`,children:n===`gearBonuses`&&(0,z.jsxs)(F,{className:`character-armory-stats-window`,viewportClassName:`character-armory-stats-screen`,ariaLabel:t(`pages:characterPage.equippedGearBonuses`),scrollUpLabel:t(`pages:characterPage.scrollUp`),scrollDownLabel:t(`pages:characterPage.scrollDown`),children:[(0,z.jsx)(`h2`,{children:t(`pages:characterPage.equippedGearBonuses`)}),(0,z.jsx)(`p`,{className:`character-armory-stats-note`,children:t(`pages:characterPage.gearBonusesNote`)}),(0,z.jsx)(`div`,{className:`character-armory-primary-gear-stats`,children:Pe.map(([e,n])=>(0,z.jsx)(`div`,{className:`character-armory-primary-stat-row`,children:[e,n].map(e=>(0,z.jsxs)(`div`,{className:`character-armory-gear-stat`,children:[(0,z.jsx)(`span`,{children:t(`enums:stat.${e}`)}),(0,z.jsx)(`span`,{children:Ie(u.get(e)??{flat:0,percent:0})||`—`})]},e))},`${e}-${n}`))}),f.length>0&&(0,z.jsxs)(`div`,{className:`character-armory-other-gear-stats`,children:[(0,z.jsx)(`h3`,{children:t(`pages:characterPage.otherGearBonuses`,{count:f.length})}),(0,z.jsx)(`div`,{className:`character-armory-gear-stat-list`,children:f.map(([e,n])=>(0,z.jsxs)(`div`,{className:`character-armory-gear-stat`,children:[(0,z.jsx)(`span`,{children:t(`enums:stat.${e}`)}),(0,z.jsx)(`span`,{children:Ie(n)})]},e))})]})]})})]}),(0,z.jsx)(`aside`,{className:`character-armory-side character-armory-side-right`,children:ze.map(e=>(0,z.jsxs)(`section`,{className:`character-armory-slot-group`,children:[(0,z.jsx)(`h3`,{children:t(`pages:characterPage.armorySection.${e.title}`)}),(0,z.jsx)(`div`,{className:`character-armory-slot-stack`,children:e.slots.map(e=>(0,z.jsx)($,{definition:e,entry:p.get(e.slot),label:t(`enums:itemSlot.${e.slot}`),items:l,side:`right`},e.slot))})]},e.title))})]}),(0,z.jsxs)(`div`,{className:`character-armory-bottom`,children:[(0,z.jsxs)(`section`,{className:`character-armory-bottom-group`,children:[(0,z.jsx)(`h3`,{children:t(`pages:characterPage.armorySection.pocket`)}),(0,z.jsx)(`div`,{className:`character-armory-bottom-slots`,children:Ve.map(e=>(0,z.jsx)($,{definition:e,entry:p.get(e.slot),label:t(`pages:characterPage.armorySlot.pocket`),items:l,side:`bottom`},e.slot))})]}),(0,z.jsxs)(`section`,{className:`character-armory-bottom-group`,children:[(0,z.jsx)(`h3`,{children:t(`pages:characterPage.armorySection.weapons`)}),(0,z.jsx)(`div`,{className:`character-armory-bottom-slots`,children:Be.map(e=>(0,z.jsx)($,{definition:e,entry:p.get(e.slot),label:t(`enums:itemSlot.${e.slot}`),items:l,side:`bottom`},e.slot))})]})]})]})},We=u`
  query GetCharacterLatestSkirmishes(
    $where: SkirmishFilterInput
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    skirmishes(
      where: $where
      first: $first
      last: $last
      before: $before
      after: $after
    ) {
      nodes {
        id
        scenario {
          id
          name
        }
        primaryZone {
          id
          name
        }
        primaryZoneArea {
          id
          name
        }
        startTime
        endTime
        topGuildsByPlayers {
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
          count
        }
        numberOfKills
        numberOfKillsOrder
        numberOfKillsDestruction
        numberOfPlayers
        numberOfPlayersOrder
        numberOfPlayersDestruction
      }
      pageInfo {
        hasNextPage
        endCursor
        hasPreviousPage
        startCursor
      }
    }
  }
`,Ge=({characterId:e,perPage:t=25})=>{let[n]=s();return(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(v,{}),(0,z.jsx)(R,{query:We,queryOptions:{variables:{where:{...g(n),...e==null?{}:{scoreboardEntries:{some:{characterId:{eq:e}}}}}}},perPage:t})]})},Ke=({tab:t})=>{let{t:n}=i([`common`,`pages`]),{id:r}=e(),[a,s]=(0,G.useState)(25);return(0,z.jsxs)(`div`,{className:`container is-max-widescreen character-page`,children:[(0,z.jsx)(`nav`,{className:`breadcrumb character-breadcrumb`,"aria-label":`breadcrumbs`,children:(0,z.jsxs)(`ul`,{children:[(0,z.jsx)(`li`,{children:(0,z.jsx)(o,{to:`/`,children:n(`common:home`)})}),(0,z.jsx)(`li`,{className:`is-active`,children:(0,z.jsx)(o,{to:`/character/${r}`,children:n(`pages:characterPage.characterId`,{characterId:r})})})]})}),(0,z.jsx)(c,{id:Number(r)}),(0,z.jsx)(`nav`,{className:`tabs is-boxed character-tabs`,"aria-label":n(`pages:characterPage.characterNavigation`),children:(0,z.jsxs)(`ul`,{children:[(0,z.jsx)(`li`,{className:t===`armory`?`is-active`:``,children:(0,z.jsx)(o,{to:`/character/${r}/armory`,"aria-current":t===`armory`?`page`:void 0,children:(0,z.jsx)(`span`,{className:`warhammer-tab-label`,children:n(`pages:characterPage.armory`)})})}),(0,z.jsx)(`li`,{className:t===`kills`?`is-active`:``,children:(0,z.jsx)(o,{to:`/character/${r}/kills`,"aria-current":t===`kills`?`page`:void 0,children:(0,z.jsx)(`span`,{className:`warhammer-tab-label`,children:n(`pages:characterPage.kills`)})})}),(0,z.jsx)(`li`,{className:t===`scenarios`?`is-active`:``,children:(0,z.jsx)(o,{to:`/character/${r}/scenarios`,"aria-current":t===`scenarios`?`page`:void 0,children:(0,z.jsx)(`span`,{className:`warhammer-tab-label`,children:n(`pages:characterPage.scenarios`)})})}),(0,z.jsx)(`li`,{className:t===`skirmishes`?`is-active`:``,children:(0,z.jsx)(o,{to:`/character/${r}/skirmishes`,"aria-current":t===`skirmishes`?`page`:void 0,children:(0,z.jsx)(`span`,{className:`warhammer-tab-label`,children:n(`pages:characterPage.skirmishes`)})})})]})}),(0,z.jsxs)(`main`,{className:`character-page-content`,children:[t===`kills`&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(p,{}),(0,z.jsxs)(`div`,{className:`columns is-desktop character-kill-columns`,children:[(0,z.jsx)(`div`,{className:`column`,children:(0,z.jsx)(he,{id:Number(r),perPage:a,onPerPageChange:s})}),(0,z.jsx)(`div`,{className:`column`,children:(0,z.jsx)(V,{id:Number(r),perPage:a,onPerPageChange:s})})]}),(0,z.jsxs)(`div`,{className:`character-kill-pagination`,id:`character-kill-pagination-footer`,children:[(0,z.jsx)(`div`,{className:`character-kill-pagination-slot`,id:`character-kills-pagination-slot`}),(0,z.jsx)(`div`,{className:`character-kill-pagination-slot`,id:`character-deaths-pagination-slot`})]})]}),t===`scenarios`&&(0,z.jsxs)(`div`,{children:[(0,z.jsx)(h,{}),r&&(0,z.jsx)(_e,{characterId:r}),(0,z.jsx)(_,{characterId:r,perPage:25})]}),t===`skirmishes`&&(0,z.jsx)(Ge,{characterId:r}),t===`armory`&&(0,z.jsx)(Ue,{id:Number(r)})]})]})};export{Ke as Character};