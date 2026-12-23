import{C as e,an as t,cn as n,g as r,h as i,m as a,v as o,y as s}from"./index-B81azBzR.js";import{o as c,t as l}from"./useQuery-gND5fu1a.js";import{i as u,r as d,t as f}from"./itemUtils-Dzm4-ENj.js";import{t as p}from"./ErrorMessage-CUZZCirp.js";import{s as m,u as h}from"./utils-BlX5oDq_.js";import{f as g,n as _,r as v,s as y,u as b}from"./schema-types-DqLBzt85.js";import{t as x}from"./GoldPrice-Bv5Gaifa.js";import{n as S,t as C}from"./ItemPopupTrigger-Do3IkO4E.js";import{t as w}from"./QueryPagination-BeNLGtU0.js";import{t as T}from"./WarhammerScrollPane-B-e7xrAd.js";import{n as E}from"./useSignedInQuery-CxeD2NBK.js";import{t as D}from"./WarhammerPanel-Bhv5t_jR.js";import{n as O,t as k}from"./OwnedItemTable-BiGsPXka.js";import{i as A}from"./WarhammerFormControls-CiM9IAWp.js";import{i as j,r as M}from"./ItemListEntryFragment-B0dLx-LG.js";var N=n(t(),1),P=a(),F=c`
  query GetItemRewardedFromQuests(
    $itemId: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    item(id: $itemId) {
      id
      rewardedFromQuests(
        first: $first
        last: $last
        before: $before
        after: $after
      ) {
        nodes {
          id
          name
          minLevel
          maxLevel
          xp
          gold
          type {
            isGroup
            isTravel
            isTome
            isRvR
            isPlayerKill
            isEpic
          }
          repeatableType
          rewardsChoice {
            item {
              id
              name
              iconUrl
            }
            count
          }
          rewardsGiven {
            item {
              id
              name
              iconUrl
            }
            count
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
  }
`,I=({itemId:e})=>{let[t,n]=(0,N.useState)(25),{t:i}=r([`common`,`components`,`pages`]),{loading:a,error:s,data:c,refetch:u}=l(F,{variables:{first:t,itemId:e}});if(a)return(0,P.jsx)(`progress`,{className:`progress`});if(s)return(0,P.jsx)(p,{name:s.name,message:s.message});let d=c?.item?.rewardedFromQuests;if(d?.nodes==null)return(0,P.jsx)(p,{customText:i(`common:notFound`)});let{pageInfo:f}=d;return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(T,{className:`item-relation-scroll`,ariaLabel:i(`pages:itemSources.scrollPaneLabel`),scrollUpLabel:i(`pages:characterPage.scrollUp`),scrollDownLabel:i(`pages:characterPage.scrollDown`),children:(0,P.jsxs)(`table`,{className:`table is-striped is-fullwidth`,children:[(0,P.jsx)(`thead`,{children:(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`th`,{children:i(`components:itemQuests.questName`)}),(0,P.jsxs)(`th`,{children:[i(`pages:quests.minLevel`),`–`,i(`pages:quests.maxLevel`)]}),(0,P.jsx)(`th`,{children:i(`pages:quests.xp`)}),(0,P.jsx)(`th`,{children:i(`pages:quests.gold`)}),(0,P.jsx)(`th`,{children:i(`components:itemQuests.given`)}),(0,P.jsx)(`th`,{children:i(`components:itemQuests.choice`)})]})}),(0,P.jsx)(`tbody`,{children:d.nodes.map(e=>(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`td`,{children:(0,P.jsx)(S,{interactive:!0,placement:`top`,content:(0,P.jsxs)(T,{className:`item-relation-tooltip`,ariaLabel:i(`pages:itemSources.scrollPaneLabel`),scrollUpLabel:i(`pages:characterPage.scrollUp`),scrollDownLabel:i(`pages:characterPage.scrollDown`),children:[(0,P.jsx)(`strong`,{children:e.name}),(0,P.jsxs)(`div`,{children:[i(`pages:quests.minLevel`),`: `,e.minLevel,e.maxLevel!==e.minLevel&&`–${e.maxLevel}`]}),(0,P.jsxs)(`div`,{children:[i(`pages:quests.xp`),`: `,e.xp.toLocaleString()]}),(0,P.jsxs)(`div`,{className:`icon-text`,children:[i(`pages:quests.gold`),`:`,` `,(0,P.jsx)(x,{price:e.gold})]}),(0,P.jsx)(`div`,{children:e.repeatableType===b.Weekly?i(`pages:quests.repeatabilityOptions.weekly`):e.repeatableType===b.Done?i(`pages:quests.repeatabilityOptions.done`):i(`pages:quests.repeatabilityOptions.none`)})]}),children:(0,P.jsx)(o,{to:`/quest/${e.id}`,children:(0,P.jsxs)(`span`,{className:`icon-text`,children:[(0,P.jsx)(`span`,{className:`icon has-text-info`,children:(0,P.jsx)(`img`,{src:`/images/icons/${h(e.type,e.repeatableType)}`,alt:`Quest Type`})}),(0,P.jsx)(`span`,{children:e.name})]})})})}),(0,P.jsxs)(`td`,{children:[e.minLevel,e.maxLevel!==e.minLevel&&`–${e.maxLevel}`]}),(0,P.jsx)(`td`,{children:e.xp.toLocaleString()}),(0,P.jsx)(`td`,{children:(0,P.jsx)(x,{price:e.gold})}),(0,P.jsxs)(`td`,{children:[(0,P.jsx)(`div`,{className:`mb-2 is-flex`,children:e.rewardsGiven.slice(0,5).map(t=>(0,P.jsx)(`div`,{children:(0,P.jsx)(C,{itemId:t.item.id,placement:`top`,children:(0,P.jsx)(`div`,{children:(0,P.jsx)(o,{to:`/item/${t.item.id}`,children:(0,P.jsx)(`figure`,{className:`image is-32x32`,children:(0,P.jsxs)(`div`,{style:{position:`relative`},children:[(0,P.jsx)(`img`,{style:{left:0,position:`absolute`,top:0},src:t.item.iconUrl,alt:t.item.name}),t.count>1&&(0,P.jsx)(`div`,{className:`has-text-white`,style:{position:`absolute`,right:4,top:0},children:t.count})]})})})})})},`${e.id}-${t.item.id}`))}),e.rewardsGiven.length>5&&(0,P.jsxs)(`div`,{children:[e.rewardsGiven.length-5,` other items`]})]}),(0,P.jsxs)(`td`,{children:[(0,P.jsx)(`div`,{className:`mb-2 is-flex`,children:e.rewardsChoice.slice(0,5).map(t=>(0,P.jsx)(`div`,{children:(0,P.jsx)(C,{itemId:t.item.id,placement:`top`,children:(0,P.jsx)(`div`,{children:(0,P.jsx)(o,{to:`/item/${t.item.id}`,children:(0,P.jsx)(`figure`,{className:`image is-32x32`,children:(0,P.jsxs)(`div`,{style:{position:`relative`},children:[(0,P.jsx)(`img`,{style:{left:0,position:`absolute`,top:0},src:t.item.iconUrl,alt:t.item.name}),t.count>1&&(0,P.jsx)(`div`,{className:`has-text-white`,style:{position:`absolute`,right:4,top:0},children:t.count})]})})})})})},`${e.id}-${t.item.id}`))}),e.rewardsChoice.length>5&&(0,P.jsxs)(`div`,{children:[e.rewardsChoice.length-5,` other items`]})]})]},e.id))})]})}),(0,P.jsx)(w,{layout:`footer`,pageInfo:f,perPage:t,onPerPageChange:n,refetch:u})]})},L=c`
  query GetMyItemHolders($id: ID!) {
    item(id: $id) {
      id
      myItems {
        ...OwnedItemEntry
      }
    }
  }
  ${k}
`,R=({itemId:e})=>{let{t}=r(`pages`),{session:n,data:i}=E(L,{variables:{id:e}}),a=i?.item?.myItems;return n==null||a==null?null:(0,P.jsx)(D,{className:`mb-4`,heading:t(`myLookups.yourCharacters`),children:a.length===0?(0,P.jsx)(`p`,{children:t(`myLookups.noItem`)}):(0,P.jsx)(O,{items:a,showCharacter:!0})})},z=e=>{let t=e.get(`career`);return t==null||t===`all`?{}:{usableByCareer:t}},B=e=>({...z(e)}),V=({onReset:e})=>{let{t}=r([`components`,`enums`]),[n,i]=s(),a=n.get(`career`)||`all`;return(0,P.jsx)(`div`,{className:`card mb-5`,children:(0,P.jsxs)(`div`,{className:`card-content`,children:[(0,P.jsx)(`div`,{className:`columns`,children:(0,P.jsx)(`div`,{className:`column`,children:(0,P.jsxs)(`div`,{className:`field`,children:[(0,P.jsx)(`label`,{className:`label`,children:t(`components:itemVendorsFilters.career`)}),(0,P.jsxs)(`select`,{value:a,onChange:e=>{let t=new URLSearchParams(n);t.delete(`after`),t.delete(`before`),e.target.value===`all`?t.delete(`career`):t.set(`career`,e.target.value),i(t)},children:[(0,P.jsx)(`option`,{value:`all`,children:t(`components:itemVendorsFilters.all`)}),(0,P.jsx)(`option`,{value:_.IronBreaker,children:t(`enums:career.${_.IronBreaker}`)}),(0,P.jsx)(`option`,{value:_.Slayer,children:t(`enums:career.${_.Slayer}`)}),(0,P.jsx)(`option`,{value:_.RunePriest,children:t(`enums:career.${_.RunePriest}`)}),(0,P.jsx)(`option`,{value:_.Engineer,children:t(`enums:career.${_.Engineer}`)}),(0,P.jsx)(`option`,{value:_.BlackOrc,children:t(`enums:career.${_.BlackOrc}`)}),(0,P.jsx)(`option`,{value:_.Choppa,children:t(`enums:career.${_.Choppa}`)}),(0,P.jsx)(`option`,{value:_.Shaman,children:t(`enums:career.${_.Shaman}`)}),(0,P.jsx)(`option`,{value:_.SquigHerder,children:t(`enums:career.${_.SquigHerder}`)}),(0,P.jsx)(`option`,{value:_.WitchHunter,children:t(`enums:career.${_.WitchHunter}`)}),(0,P.jsx)(`option`,{value:_.KnightOfTheBlazingSun,children:t(`enums:career.${_.KnightOfTheBlazingSun}`)}),(0,P.jsx)(`option`,{value:_.BrightWizard,children:t(`enums:career.${_.BrightWizard}`)}),(0,P.jsx)(`option`,{value:_.WarriorPriest,children:t(`enums:career.${_.WarriorPriest}`)}),(0,P.jsx)(`option`,{value:_.Chosen,children:t(`enums:career.${_.Chosen}`)}),(0,P.jsx)(`option`,{value:_.Marauder,children:t(`enums:career.${_.Marauder}`)}),(0,P.jsx)(`option`,{value:_.Zealot,children:t(`enums:career.${_.Zealot}`)}),(0,P.jsx)(`option`,{value:_.Magus,children:t(`enums:career.${_.Magus}`)}),(0,P.jsx)(`option`,{value:_.SwordMaster,children:t(`enums:career.${_.SwordMaster}`)}),(0,P.jsx)(`option`,{value:_.ShadowWarrior,children:t(`enums:career.${_.ShadowWarrior}`)}),(0,P.jsx)(`option`,{value:_.WhiteLion,children:t(`enums:career.${_.WhiteLion}`)}),(0,P.jsx)(`option`,{value:_.Archmage,children:t(`enums:career.${_.Archmage}`)}),(0,P.jsx)(`option`,{value:_.BlackGuard,children:t(`enums:career.${_.BlackGuard}`)}),(0,P.jsx)(`option`,{value:_.WitchElf,children:t(`enums:career.${_.WitchElf}`)}),(0,P.jsx)(`option`,{value:_.DiscipleOfKhaine,children:t(`enums:career.${_.DiscipleOfKhaine}`)}),(0,P.jsx)(`option`,{value:_.Sorcerer,children:t(`enums:career.${_.Sorcerer}`)})]})]})})}),(0,P.jsx)(`div`,{className:`is-flex is-justify-content-flex-end mt-2`,children:(0,P.jsx)(A,{disabled:a===`all`&&!n.has(`after`)&&!n.has(`before`),onClick:()=>{let t=new URLSearchParams(n);[`career`,`after`,`before`].forEach(e=>t.delete(e)),i(t),e()}})})]})})},H=c`
  query GetItemUsedToPurchase(
    $itemId: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
    $usableByCareer: Career
  ) {
    item(id: $itemId) {
      id
      usedToPurchase(
        first: $first
        last: $last
        before: $before
        after: $after
        usableByCareer: $usableByCareer
      ) {
        nodes {
          count
          item {
            id
            name
            iconUrl
          }
          price
          requiredItems {
            count
            item {
              id
              name
              iconUrl
            }
          }
          creatures {
            id
            name
            realm
            spawns {
              zone {
                name
              }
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
  }
`,U=({itemId:e})=>{let[t,n]=(0,N.useState)(25),{t:i}=r([`common`,`components`]),[a]=s(),{loading:c,error:u,data:d,refetch:f}=l(H,{variables:{...B(a),first:t,itemId:e}});if(c)return(0,P.jsx)(`progress`,{className:`progress`});if(u)return(0,P.jsx)(p,{name:u.name,message:u.message});let m=d?.item?.usedToPurchase;if(m?.nodes==null)return(0,P.jsx)(p,{customText:i(`common:notFound`)});let{pageInfo:h}=m,_=j(m.nodes);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(V,{onReset:()=>{f({itemId:e,first:t,last:void 0,after:void 0,before:void 0,usableByCareer:void 0})}}),(0,P.jsx)(T,{className:`item-relation-scroll`,ariaLabel:i(`pages:itemSources.scrollPaneLabel`),scrollUpLabel:i(`pages:characterPage.scrollUp`),scrollDownLabel:i(`pages:characterPage.scrollDown`),children:(0,P.jsxs)(`table`,{className:`table is-striped is-fullwidth`,children:[(0,P.jsx)(`thead`,{children:(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`th`,{children:i(`components:itemVendors.item`)}),(0,P.jsx)(`th`,{children:i(`components:itemVendors.price`)}),(0,P.jsx)(`th`,{children:i(`components:itemVendors.creatureName`)}),(0,P.jsx)(`th`,{children:i(`components:itemVendors.realm`)}),(0,P.jsx)(`th`,{children:i(`components:itemVendors.zone`)})]})}),(0,P.jsx)(`tbody`,{children:_.length===0?(0,P.jsx)(`tr`,{children:(0,P.jsx)(`td`,{colSpan:5,children:i(`pages:itemPage.noPublicVendorOffers`)})}):_.map(e=>{let t=e.creatures.filter(e=>e.spawns.length>0).length;return e.creatures.filter(e=>e.spawns.length>0).map((n,r)=>(0,P.jsxs)(`tr`,{children:[r===0&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`td`,{rowSpan:t,children:(0,P.jsx)(C,{itemId:e.item.id,placement:`top`,children:(0,P.jsxs)(`span`,{className:`icon-text`,children:[(0,P.jsx)(`figure`,{className:`image is-24x24 mx-1`,children:(0,P.jsx)(`img`,{src:e.item.iconUrl,alt:``})}),(0,P.jsx)(o,{to:`/item/${e.item.id}`,className:`mr-1`,children:e.item.name}),`x`,e.count]})})}),(0,P.jsxs)(`td`,{rowSpan:t,children:[(0,P.jsx)(x,{price:e.price}),e.requiredItems.map(e=>(0,P.jsxs)(`span`,{className:`icon-text`,children:[(0,P.jsx)(`figure`,{className:`image is-24x24 mx-1`,children:(0,P.jsx)(`img`,{src:e.item.iconUrl,alt:`Item Icon`})}),(0,P.jsx)(o,{to:`/item/${e.item.id}`,className:`mr-1`,children:e.item.name}),`x`,e.count]},e.item.id))]})]}),(0,P.jsx)(`td`,{children:(0,P.jsxs)(o,{to:`/creature/${n.id}`,children:[n.name,` `]})}),(0,P.jsxs)(`td`,{children:[n.realm===g.Order&&(0,P.jsx)(`figure`,{className:`image is-24x24 m-0`,children:(0,P.jsx)(`img`,{src:`/images/icons/scenario/order.png`,width:24,height:24,alt:i(`components:itemVendors.order`)})}),n.realm===g.Destruction&&(0,P.jsx)(`figure`,{className:`image is-24x24 m-0`,children:(0,P.jsx)(`img`,{src:`/images/icons/scenario/destruction.png`,width:24,height:24,alt:i(`components:itemVendors.destruction`)})})]}),(0,P.jsx)(`td`,{children:n.spawns.map(e=>e.zone.name).join(`, `)})]},`${e.item.id}-${n.id}`))})})]})}),(0,P.jsx)(w,{layout:`footer`,pageInfo:h,refetch:f,perPage:t,onPerPageChange:n})]})},W=c`
  query GetItemSoldByVendors(
    $itemId: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
  ) {
    item(id: $itemId) {
      id
      soldByVendors(
        first: $first
        last: $last
        before: $before
        after: $after
      ) {
        nodes {
          price
          requiredItems {
            count
            item {
              id
              name
              iconUrl
            }
          }
          creatures {
            id
            name
            title
            realm
            spawns {
              zone {
                name
              }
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
  }
`,G=`__blank_zone__`,K=({itemId:e})=>{let[t,n]=(0,N.useState)(25),[i,a]=s(),c=i.get(`vendorRealm`),u=Object.values(g).includes(c)?c:`all`,d=i.get(`vendorZone`)??`all`,{t:f}=r([`common`,`components`]),{loading:m,error:h,data:_,refetch:v}=l(W,{variables:{first:t,itemId:e}});if(m)return(0,P.jsx)(`progress`,{className:`progress`});if(h)return(0,P.jsx)(p,{name:h.name,message:h.message});let y=_?.item?.soldByVendors;if(y?.nodes==null)return(0,P.jsx)(p,{customText:f(`common:notFound`)});let{pageInfo:b}=y,S=j(y.nodes),E=u!==`all`||d!==`all`||i.has(`after`)||i.has(`before`),D=()=>{let n=new URLSearchParams(i);[`vendorRealm`,`vendorZone`,`after`,`before`].forEach(e=>n.delete(e)),a(n),v({itemId:e,first:t,last:void 0,after:void 0,before:void 0})},O=S.flatMap(e=>e.creatures.filter(e=>e.spawns.length>0).map(t=>({vendorItem:e,creature:t}))),k=[...new Set(O.map(({creature:e})=>e.realm).filter(e=>e!=null))].sort(),M=[...new Set(O.filter(({creature:e})=>u===`all`||e.realm===u).flatMap(({creature:e})=>e.spawns.map(e=>e.zone.name.trim()).filter(e=>e.length>0)))].sort((e,t)=>e.localeCompare(t)),F=O.some(({creature:e})=>(u===`all`||e.realm===u)&&e.spawns.some(e=>e.zone.name.trim().length===0))?[...M,G]:M,I=S.map(e=>({vendorItem:e,creatures:e.creatures.filter(e=>e.spawns.length>0).filter(e=>(u===`all`||e.realm===u)&&(d===`all`||(d===G?e.spawns.some(e=>e.zone.name.trim().length===0):e.spawns.some(e=>e.zone.name===d))))})).filter(({creatures:e})=>e.length>0),L=e=>e===g.Order?f(`components:itemVendors.order`):f(`components:itemVendors.destruction`);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`div`,{className:`item-vendor-filters`,children:[(0,P.jsxs)(`div`,{className:`field`,children:[(0,P.jsx)(`label`,{className:`label`,htmlFor:`vendor-realm-filter`,children:f(`components:itemVendors.realm`)}),(0,P.jsx)(`div`,{className:`select is-fullwidth`,children:(0,P.jsxs)(`select`,{id:`vendor-realm-filter`,value:u,onChange:n=>{let r=new URLSearchParams(i);n.target.value===`all`?r.delete(`vendorRealm`):r.set(`vendorRealm`,n.target.value),r.delete(`vendorZone`),r.delete(`after`),r.delete(`before`),a(r),v({itemId:e,first:t,last:void 0,after:void 0,before:void 0})},children:[(0,P.jsx)(`option`,{value:`all`,children:f(`components:itemVendorsFilters.all`)}),k.map(e=>(0,P.jsx)(`option`,{value:e,children:L(e)},e))]})})]}),(0,P.jsxs)(`div`,{className:`field`,children:[(0,P.jsx)(`label`,{className:`label`,htmlFor:`vendor-zone-filter`,children:f(`components:itemVendors.zone`)}),(0,P.jsx)(`div`,{className:`select is-fullwidth`,children:(0,P.jsxs)(`select`,{id:`vendor-zone-filter`,value:d,onChange:n=>{let r=new URLSearchParams(i);n.target.value===`all`?r.delete(`vendorZone`):r.set(`vendorZone`,n.target.value),r.delete(`after`),r.delete(`before`),a(r),v({itemId:e,first:t,last:void 0,after:void 0,before:void 0})},children:[(0,P.jsx)(`option`,{value:`all`,children:f(`components:itemVendorsFilters.all`)}),F.map(e=>(0,P.jsx)(`option`,{value:e,children:e===G?f(`components:itemVendorsFilters.blankZone`):e},e))]})})]})]}),(0,P.jsx)(`div`,{className:`is-flex is-justify-content-flex-end mt-2`,children:(0,P.jsx)(A,{disabled:!E,onClick:D})}),(0,P.jsx)(T,{className:`item-relation-scroll`,ariaLabel:f(`pages:itemSources.scrollPaneLabel`),scrollUpLabel:f(`pages:characterPage.scrollUp`),scrollDownLabel:f(`pages:characterPage.scrollDown`),children:(0,P.jsxs)(`table`,{className:`table is-striped is-fullwidth`,children:[(0,P.jsx)(`thead`,{children:(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`th`,{children:f(`components:itemVendors.creatureName`)}),(0,P.jsx)(`th`,{children:f(`components:itemVendors.realm`)}),(0,P.jsx)(`th`,{children:f(`components:itemVendors.zone`)})]})}),I.length===0?(0,P.jsx)(`tbody`,{children:(0,P.jsx)(`tr`,{children:(0,P.jsx)(`td`,{colSpan:3,children:f(`pages:itemPage.noPublicVendorOffers`)})})}):I.map(({vendorItem:e,creatures:t},n)=>(0,P.jsxs)(`tbody`,{children:[(0,P.jsx)(`tr`,{className:`item-vendor-price-row`,children:(0,P.jsxs)(`td`,{colSpan:3,children:[(0,P.jsxs)(`span`,{className:`has-text-weight-semibold`,children:[f(`components:itemVendors.price`),`:`]}),` `,(0,P.jsx)(x,{price:e.price}),e.requiredItems.map(e=>(0,P.jsx)(C,{itemId:e.item.id,placement:`top`,children:(0,P.jsxs)(`span`,{className:`icon-text ml-2`,children:[(0,P.jsx)(`figure`,{className:`image is-24x24 mx-1`,children:(0,P.jsx)(`img`,{src:e.item.iconUrl,alt:``})}),(0,P.jsx)(o,{to:`/item/${e.item.id}`,className:`mr-1`,children:e.item.name}),`x`,e.count]})},e.item.id))]})}),t.map(e=>(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`td`,{children:(0,P.jsx)(o,{to:`/creature/${e.id}`,children:e.name})}),(0,P.jsxs)(`td`,{children:[e.realm===g.Order&&(0,P.jsx)(`figure`,{className:`image is-24x24 m-0`,children:(0,P.jsx)(`img`,{src:`/images/icons/scenario/order.png`,width:24,height:24,alt:f(`components:itemVendors.order`)})}),e.realm===g.Destruction&&(0,P.jsx)(`figure`,{className:`image is-24x24 m-0`,children:(0,P.jsx)(`img`,{src:`/images/icons/scenario/destruction.png`,width:24,height:24,alt:f(`components:itemVendors.destruction`)})})]}),(0,P.jsx)(`td`,{children:e.spawns.map(e=>e.zone.name).join(`, `)})]},`${n}-${e.id}`))]},`vendor-group-${n}`))]})}),(0,P.jsx)(w,{layout:`footer`,pageInfo:b,refetch:v,perPage:t,onPerPageChange:n})]})},q=e=>{let t=new Map;for(let n of j(e)){let e=[...n.requiredItems].toSorted((e,t)=>e.item.id.localeCompare(t.item.id));if(n.price<=0&&e.length===0)continue;let r=JSON.stringify([n.price,e.map(({count:e,item:t})=>[t.id,e])]);t.has(r)||t.set(r,{...n,requiredItems:e})}return[...t.values()]},J=e=>e.flatMap(e=>e.requiredItems.filter(({item:e})=>!M.has(e.id)&&e.name.trim().toLowerCase()===`war crest`).map(({count:e,item:t})=>({count:e,iconUrl:t.iconUrl}))).toSorted((e,t)=>e.count-t.count)[0],Y=c`
  query GetItemDropSources(
    $itemId: ID!
    $first: Int
    $last: Int
    $before: String
    $after: String
    $includeCreatures: Boolean!
    $includeGameObjects: Boolean!
    $includeChapters: Boolean!
  ) {
    item(id: $itemId) {
      id
      dropsFromCreatures(
        first: $first
        last: $last
        before: $before
        after: $after
      ) @include(if: $includeCreatures) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
          hasPreviousPage
          startCursor
        }
        nodes {
          id
          name
          title
          modelName
          realm
          spawns {
            zone {
              id
              name
            }
          }
        }
      }
      dropsFromGameObjects(
        first: $first
        last: $last
        before: $before
        after: $after
      ) @include(if: $includeGameObjects) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
          hasPreviousPage
          startCursor
        }
        nodes {
          id
          name
          modelName
          spawns {
            position {
              zone {
                id
                name
              }
            }
          }
        }
      }
      rewardedFromChapters(
        first: $first
        last: $last
        before: $before
        after: $after
      ) @include(if: $includeChapters) {
        totalCount
        pageInfo {
          hasNextPage
          endCursor
          hasPreviousPage
          startCursor
        }
        nodes {
          id
          name
          rewards {
            tier
            count
            item {
              id
              name
              iconUrl
              careerRestriction
              raceRestriction
              type
            }
          }
        }
      }
    }
  }
`,X=({itemId:e,source:t})=>{let[n,i]=(0,N.useState)(25),[a,c]=s(),u=a.get(`career`),d=u!=null&&Object.values(_).includes(u)?u:`all`,{t:m}=r([`common`,`components`,`pages`]),{loading:h,error:v,data:y,refetch:b}=l(Y,{variables:{first:n,itemId:e,includeCreatures:t===`creatures`,includeGameObjects:t===`gameObjects`,includeChapters:t===`chapters`}});if(h)return(0,P.jsx)(`progress`,{className:`progress`});if(v)return(0,P.jsx)(p,{name:v.name,message:v.message});let x=y?.item,E=t===`creatures`?x?.dropsFromCreatures:null,D=t===`gameObjects`?x?.dropsFromGameObjects:null,O=t===`chapters`?x?.rewardedFromChapters:null,k=E??D??O;if(k==null)return(0,P.jsx)(p,{customText:m(`common:notFound`)});let j=O?.nodes?.some(e=>e.rewards.some(e=>e.item.careerRestriction.length>0))??!1,M=d!==`all`||a.has(`career`)||a.has(`after`)||a.has(`before`);return(0,P.jsxs)(P.Fragment,{children:[t===`chapters`&&j&&(0,P.jsxs)(`div`,{className:`field mb-3`,children:[(0,P.jsx)(`label`,{className:`label`,htmlFor:`chapter-rewards-career-select`,children:m(`pages:warJournalStoryline.careerFilter`)}),(0,P.jsx)(`div`,{className:`control`,children:(0,P.jsx)(`div`,{className:`select`,children:(0,P.jsxs)(`select`,{id:`chapter-rewards-career-select`,value:d,onChange:t=>{let r=new URLSearchParams(a),i=t.target.value;i===`all`?r.delete(`career`):r.set(`career`,i),r.delete(`after`),r.delete(`before`),c(r),b({itemId:e,first:n,last:void 0,after:void 0,before:void 0,includeCreatures:!1,includeGameObjects:!1,includeChapters:!0})},children:[(0,P.jsx)(`option`,{value:`all`,children:m(`pages:warJournalStoryline.allCareers`)}),Object.values(_).map(e=>(0,P.jsx)(`option`,{value:e,children:m(`enums:career.${e}`)},e))]})})})]}),t===`chapters`&&j&&(0,P.jsx)(`div`,{className:`is-flex is-justify-content-flex-end pr-2 mb-3`,children:(0,P.jsx)(A,{disabled:!M,onClick:()=>{let r=new URLSearchParams(a);[`career`,`after`,`before`].forEach(e=>r.delete(e)),c(r),b({itemId:e,first:n,last:void 0,after:void 0,before:void 0,includeCreatures:t===`creatures`,includeGameObjects:t===`gameObjects`,includeChapters:t===`chapters`})}})}),(0,P.jsx)(T,{className:`item-relation-scroll`,ariaLabel:m(`pages:itemSources.scrollPaneLabel`),scrollUpLabel:m(`pages:characterPage.scrollUp`),scrollDownLabel:m(`pages:characterPage.scrollDown`),children:(0,P.jsxs)(`table`,{className:`table is-striped is-fullwidth${t===`chapters`?` item-chapter-rewards`:``}`,children:[(0,P.jsxs)(`thead`,{children:[t===`creatures`&&(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`th`,{children:m(`components:itemVendors.creatureName`)}),(0,P.jsx)(`th`,{children:m(`components:itemVendors.realm`)}),(0,P.jsx)(`th`,{children:m(`components:itemVendors.zone`)})]}),t===`gameObjects`&&(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`th`,{children:m(`pages:gameObject.name`)}),(0,P.jsx)(`th`,{children:m(`pages:gameObject.modelName`)}),(0,P.jsx)(`th`,{children:m(`components:itemVendors.zone`)})]}),t===`chapters`&&(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`th`,{children:m(`pages:itemSources.chapter`)}),(0,P.jsx)(`th`,{children:m(`pages:itemSources.chapterId`)}),(0,P.jsx)(`th`,{children:m(`pages:itemSources.chapterInfluenceRewards`)})]})]}),(0,P.jsxs)(`tbody`,{children:[E?.nodes?.map(e=>{let t=e.spawns.map(e=>e.zone?.name).filter(e=>e!=null),n=e.realm===g.Order?m(`components:itemVendors.order`):m(`components:itemVendors.destruction`);return(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`td`,{children:(0,P.jsx)(S,{interactive:!0,content:(0,P.jsxs)(T,{className:`item-relation-tooltip`,ariaLabel:m(`pages:itemSources.scrollPaneLabel`),scrollUpLabel:m(`pages:characterPage.scrollUp`),scrollDownLabel:m(`pages:characterPage.scrollDown`),children:[(0,P.jsx)(`strong`,{children:e.name}),e.title&&(0,P.jsx)(`div`,{children:e.title.replaceAll(`_`,` `)}),(0,P.jsx)(`div`,{children:n}),e.modelName&&(0,P.jsx)(`div`,{children:e.modelName}),t.length>0&&(0,P.jsx)(`div`,{children:t.join(`, `)})]}),children:(0,P.jsx)(o,{to:`/creature/${e.id}`,children:e.name})})}),(0,P.jsx)(`td`,{children:n}),(0,P.jsx)(`td`,{children:[...new Set(t)].join(`, `)||`—`})]},e.id)}),D?.nodes?.map(e=>{let t=e.spawns.map(e=>e.position.zone?.name).filter(e=>e!=null);return(0,P.jsxs)(`tr`,{children:[(0,P.jsx)(`td`,{children:(0,P.jsx)(S,{interactive:!0,content:(0,P.jsxs)(T,{className:`item-relation-tooltip`,ariaLabel:m(`pages:itemSources.scrollPaneLabel`),scrollUpLabel:m(`pages:characterPage.scrollUp`),scrollDownLabel:m(`pages:characterPage.scrollDown`),children:[(0,P.jsx)(`strong`,{children:e.name}),e.modelName&&(0,P.jsx)(`div`,{children:e.modelName}),t.length>0&&(0,P.jsx)(`div`,{children:[...new Set(t)].join(`, `)})]}),children:(0,P.jsx)(o,{to:`/gameobject/${e.id}`,children:e.name})})}),(0,P.jsx)(`td`,{children:e.modelName||`—`}),(0,P.jsx)(`td`,{children:[...new Set(t)].join(`, `)||`—`})]},e.id)}),O?.nodes?.map(t=>{let n=t.rewards.filter(t=>t.item.id!==e).filter(e=>d===`all`||f(e.item,d));return(0,P.jsxs)(`tr`,{id:`chapter-${t.id}`,children:[(0,P.jsx)(`td`,{children:t.name}),(0,P.jsx)(`td`,{children:t.id}),(0,P.jsx)(`td`,{children:n.length===0?`—`:(0,P.jsxs)(`details`,{children:[(0,P.jsx)(`summary`,{children:m(`pages:itemSources.showOtherChapterRewards`,{count:n.length})}),(0,P.jsx)(`div`,{className:`is-flex is-flex-wrap-wrap mt-2`,children:n.map(e=>(0,P.jsxs)(`div`,{className:`icon-text mr-3 mb-2`,children:[(0,P.jsx)(C,{itemId:e.item.id,placement:`top`,children:(0,P.jsx)(o,{to:`/item/${e.item.id}`,children:(0,P.jsx)(`figure`,{className:`image is-24x24`,children:(0,P.jsx)(`img`,{src:e.item.iconUrl,alt:e.item.name})})})}),(0,P.jsxs)(`span`,{children:[(0,P.jsxs)(`span`,{className:`has-text-grey-light`,children:[m(`pages:chapter.tier${e.tier}`),`:`,` `]}),(0,P.jsx)(o,{to:`/item/${e.item.id}`,children:e.item.name}),e.count>1&&` ×${e.count}`]})]},`${t.id}-${e.tier}-${e.item.id}`))})]})})]},t.id)})]})]})}),(0,P.jsx)(w,{layout:`footer`,pageInfo:k.pageInfo,totalCount:k.totalCount,perPage:n,onPerPageChange:i,refetch:b})]})},Z=c`
  query GetItemInfo($id: ID!) {
    item(id: $id) {
      id
      name
      description
      careerRestriction
      description
      rarity
      itemLevel
      iconUrl
      stats {
        stat
        value
      }
      type
      levelRequirement
      renownRankRequirement
      slot
      armor
      careerRestriction
      talismanSlots
      speed
      dps
      itemSet {
        id
        name
        items {
          id
          name
          iconUrl
          soldByVendors(first: 20) {
            nodes {
              price
              requiredItems {
                count
                item {
                  id
                  name
                  iconUrl
                }
              }
            }
          }
        }
        bonuses {
          itemsRequired
          bonus {
            ... on Ability {
              description
              __typename
            }
            ... on ItemStat {
              stat
              value
              percentage
              __typename
            }
          }
        }
      }
      buffs {
        id
        description
      }
      soldByVendors(first: 25) {
        totalCount
        nodes {
          requiredItems {
            count
            item {
              id
            }
          }
          creatures {
            id
            spawns {
              zone {
                name
              }
            }
          }
        }
      }
      usedToPurchase(first: 50) {
        totalCount
        nodes {
          requiredItems {
            count
            item {
              id
            }
          }
        }
      }
      rewardedFromQuests {
        totalCount
      }
      dropsFromCreatures {
        totalCount
      }
      dropsFromGameObjects {
        totalCount
      }
      rewardedFromChapters {
        totalCount
      }
    }
  }
`,Q=({tab:t})=>{let{t:n}=r([`common`,`pages`]),{id:a}=e(),{loading:s,error:c,data:f}=l(Z,{variables:{id:a}});if(s)return(0,P.jsx)(`progress`,{className:`progress`});if(c)return(0,P.jsx)(p,{name:c.name,message:c.message});if(f?.item==null)return(0,P.jsx)(p,{customText:n(`common:notFound`)});let{item:h}=f,g=new URLSearchParams({query:h.name});if(h.slot!==v.None&&h.slot!==v.Event){let e=h.slot===v.MainHand?[v.MainHand,v.EitherHand]:h.slot===v.OffHand?[v.OffHand,v.EitherHand]:[h.slot];g.set(`slot`,e.join(`,`))}let _=`/items?${g.toString()}`,b=h.itemSet?`/items?set=${encodeURIComponent(h.itemSet.name)}`:null,S=j(h.soldByVendors?.nodes),w=new Set(S.flatMap(({creatures:e})=>e.filter(e=>e.spawns.length>0).map(e=>e.id))).size,T=h.itemSet?.items.map(e=>{let t=q(e.soldByVendors?.nodes);return{item:e,offers:t,warCrestCost:J(t)}}),E=T?.filter(({warCrestCost:e})=>e!=null)??[],D=E.reduce((e,{warCrestCost:t})=>e+(t?.count??0),0),O=[];j(h.soldByVendors?.nodes).length>0&&O.push(`vendors`),j(h.usedToPurchase?.nodes).length>0&&O.push(`purchase`),h.rewardedFromQuests?.totalCount&&O.push(`quests`),h.dropsFromCreatures?.totalCount&&O.push(`creatures`),h.dropsFromGameObjects?.totalCount&&O.push(`gameObjects`),h.rewardedFromChapters?.totalCount&&O.push(`chapters`);let k=O.includes(t)?t:O[0];return(0,P.jsxs)(`div`,{className:`container is-max-widescreen mt-2`,children:[(0,P.jsx)(`nav`,{className:`breadcrumb`,"aria-label":`breadcrumbs`,children:(0,P.jsxs)(`ul`,{children:[(0,P.jsx)(`li`,{children:(0,P.jsx)(o,{to:`/`,children:n(`common:home`)})}),(0,P.jsx)(`li`,{children:(0,P.jsx)(o,{to:`/items`,children:n(`common:items`)})}),(0,P.jsx)(`li`,{className:`is-active`,children:(0,P.jsx)(`div`,{className:`ml-2`,children:h.name})})]})}),(0,P.jsx)(`div`,{className:`card mb-5`,children:(0,P.jsx)(`div`,{className:`card-content`,children:(0,P.jsxs)(`article`,{className:`media`,children:[(0,P.jsx)(`figure`,{className:`media-left`,children:(0,P.jsx)(`figure`,{className:`image is-64x64 m-0`,children:(0,P.jsx)(`img`,{src:h.iconUrl,alt:`Item Icon`})})}),(0,P.jsx)(`div`,{className:`media-content item-detail-media-content`,children:(0,P.jsxs)(`div`,{className:`columns`,children:[(0,P.jsxs)(`div`,{className:`column`,children:[(0,P.jsx)(`div`,{className:`is-flex mb-4 item-detail-title-row`,children:(0,P.jsx)(`div`,{className:`is-size-3 is-family-secondary item-detail-name`,children:(0,P.jsx)(`div`,{className:d(h),children:h.name})})}),(0,P.jsx)(`div`,{className:`mb-1`,children:h.description}),(0,P.jsxs)(`div`,{className:`is-flex is-flex-wrap-wrap gap-2 mt-2 mb-3`,children:[(0,P.jsx)(o,{className:`button is-small is-outlined`,to:_,children:n(`pages:items.findSimilarEquipment`)}),b&&(0,P.jsx)(o,{className:`button is-small is-outlined`,to:b,children:n(`pages:items.browseThisSet`)})]}),h.slot!==v.None&&h.slot!==v.Event&&(0,P.jsx)(o,{className:`button is-small is-outlined mt-2`,to:`/item-compare?left=${encodeURIComponent(h.id)}`,children:n(`pages:itemCompare.compareThisItem`)}),h.slot!==v.None&&(0,P.jsx)(`div`,{children:n(`enums:itemSlot.${h.slot}`)}),h.type!==y.None&&(0,P.jsx)(`div`,{children:n(`enums:itemType.${h.type}`)}),h.itemLevel>0&&(0,P.jsxs)(`div`,{children:[`Item Level `,h.itemLevel]}),h.armor>0&&h.type!==y.Shield&&(0,P.jsxs)(`div`,{className:`stats-text-highlight`,children:[h.armor,` Armor`]}),h.dps>0&&h.type!==y.Shield&&(0,P.jsxs)(`div`,{className:`stats-text-highlight`,children:[(h.dps/10).toFixed(1),` DPS`]}),h.speed>0&&(0,P.jsxs)(`div`,{className:`stats-text-highlight`,children:[(h.speed/100).toFixed(1),` Speed`]}),h.type===y.Shield&&(0,P.jsxs)(`div`,{className:` stats-text-highlight`,children:[h.armor,` Block Rating`]}),(0,P.jsx)(`div`,{className:`stats-text-highlight`,children:h.stats.map(e=>(0,P.jsxs)(`div`,{children:[`+ `,e.value*u(e.stat),m(e.stat),` `,n(`enums:stat.${e.stat}`)]},e.stat))}),Array(h.talismanSlots).fill(0).map((e,t)=>(0,P.jsx)(`div`,{children:(0,P.jsxs)(`span`,{className:`icon-text`,children:[(0,P.jsx)(`figure`,{className:`image is-24x24 mr-1`,children:(0,P.jsx)(`img`,{src:`https://armory.returnofreckoning.com/icon/1`,alt:n(`components:itemVendors.order`)})}),`Empty Talisman Slot`]})},`empty-talisman-slot-${t}`)),h.itemSet&&(0,P.jsxs)(`div`,{className:`mb-3 item-text-set-bonus-enabled`,children:[h.itemSet.name,h.itemSet.bonuses.map((e,t)=>(0,P.jsxs)(`div`,{className:i(`ml-2`,`item-text-set-bonus-disabled`),children:[`(`,e.itemsRequired,` piece bonus):`,` `,e.bonus.__typename===`Ability`&&e.bonus.description,e.bonus.__typename===`ItemStat`&&`+ ${e.bonus.value*u(e.bonus.stat)} ${m(e.bonus.stat)} ${n(`enums:stat.${e.bonus.stat}`)}`]},`${e.itemsRequired}-${t}`))]}),h.buffs.length>0&&h.buffs.map(e=>(0,P.jsxs)(`div`,{className:`item-text-buff`,children:[`+ `,e.description]},e.id)),h.levelRequirement>0&&(0,P.jsxs)(`div`,{className:`has-text-white`,children:[`Minumum Rank: `,h.levelRequirement]}),h.renownRankRequirement>0&&(0,P.jsxs)(`div`,{className:`has-text-white`,children:[`Requires `,h.renownRankRequirement,` Renown`]}),h.careerRestriction.length>0&&(0,P.jsxs)(`div`,{className:`has-text-white`,children:[`Career:`,` `,h.careerRestriction.map((e,t)=>(0,P.jsxs)(`span`,{children:[t===0?``:`, `,n(`enums:career.${e}`)]},e))]})]}),h.itemSet&&(0,P.jsxs)(`div`,{className:`column`,children:[(0,P.jsx)(`div`,{className:`is-size-5 is-family-secondary`,children:h.itemSet.name}),T?.map(e=>(0,P.jsxs)(`div`,{className:`set-piece-row mb-1`,children:[(0,P.jsx)(`span`,{className:`set-piece-name`,children:(0,P.jsx)(C,{itemId:e.item.id,placement:`right-start`,offset:[0,6],children:(0,P.jsxs)(`span`,{className:`icon-text`,children:[(0,P.jsx)(`figure`,{className:`image is-24x24 m-0 mr-1`,children:(0,P.jsx)(`img`,{src:e.item.iconUrl,alt:``})}),e.item.id===h.id?(0,P.jsx)(`span`,{children:e.item.name}):(0,P.jsx)(o,{to:`/item/${e.item.id}`,children:e.item.name})]})})}),(0,P.jsx)(`span`,{className:`set-piece-cost`,children:e.offers.length>0?(0,P.jsx)(`span`,{className:`item-set-acquisition-options`,children:e.offers.map((t,r)=>(0,P.jsxs)(`span`,{className:`item-set-acquisition-option`,children:[e.offers.length>1&&(0,P.jsxs)(`span`,{children:[n(`pages:itemPage.from`),` `]}),t.price>0&&(0,P.jsx)(x,{price:t.price}),t.requiredItems.map(({count:e,item:t})=>(0,P.jsxs)(o,{className:`icon-text item-set-acquisition-currency`,title:`${e.toLocaleString()} ${t.name}`,to:`/item/${t.id}`,children:[(0,P.jsx)(`figure`,{className:`image is-16x16`,children:(0,P.jsx)(`img`,{src:t.iconUrl,alt:``})}),(0,P.jsxs)(`span`,{children:[t.name,` ×`,e.toLocaleString()]})]},t.id))]},`${e.item.id}-${r}`))}):(0,P.jsx)(`span`,{className:`has-text-grey`,children:n(`pages:itemPage.costNotListed`)})})]},e.item.id)),E.length>0&&(0,P.jsx)(`div`,{className:`set-piece-total mt-3 pt-3`,children:E.length===h.itemSet.items.length?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:n(`pages:itemPage.fullSetTotal`)}),(0,P.jsxs)(`span`,{className:`icon-text ml-2`,children:[(0,P.jsx)(`strong`,{children:D.toLocaleString()}),(0,P.jsx)(`figure`,{className:`image is-16x16 ml-1`,children:(0,P.jsx)(`img`,{src:E[0].warCrestCost?.iconUrl,alt:n(`pages:itemPage.warCrests`)})})]})]}):(0,P.jsx)(`div`,{children:n(`pages:itemPage.partialSetTotal`,{priced:E.length,total:h.itemSet.items.length,count:D.toLocaleString()})})})]})]})})]})})}),a!=null&&(0,P.jsx)(R,{itemId:a}),(0,P.jsxs)(`div`,{className:`tabs`,children:[O.includes(`vendors`)&&(0,P.jsx)(`li`,{className:k===`vendors`?`is-active`:``,children:(0,P.jsxs)(o,{to:`/item/${a}`,children:[n(`pages:itemPage.vendors`),` (`,w,`)`]})}),O.includes(`purchase`)&&(0,P.jsx)(`li`,{className:k===`purchase`?`is-active`:``,children:(0,P.jsx)(o,{to:`/item/${a}/purchase`,children:n(`pages:itemPage.purchase`)})}),O.includes(`quests`)&&(0,P.jsx)(`li`,{className:k===`quests`?`is-active`:``,children:(0,P.jsxs)(o,{to:`/item/${a}/quests`,children:[n(`pages:itemPage.quests`),` (`,h.rewardedFromQuests?.totalCount,`)`]})}),O.includes(`creatures`)&&(0,P.jsx)(`li`,{className:k===`creatures`?`is-active`:``,children:(0,P.jsxs)(o,{to:`/item/${a}/drops/creatures`,children:[n(`pages:itemSources.droppedByCreatures`),` (`,h.dropsFromCreatures?.totalCount,`)`]})}),O.includes(`gameObjects`)&&(0,P.jsx)(`li`,{className:k===`gameObjects`?`is-active`:``,children:(0,P.jsxs)(o,{to:`/item/${a}/drops/objects`,children:[n(`pages:itemSources.droppedByGameObjects`),` (`,h.dropsFromGameObjects?.totalCount,`)`]})}),O.includes(`chapters`)&&(0,P.jsx)(`li`,{className:k===`chapters`?`is-active`:``,children:(0,P.jsxs)(o,{to:`/item/${a}/chapters`,children:[n(`pages:itemSources.chapters`),` (`,h.rewardedFromChapters?.totalCount,`)`]})})]}),k===`vendors`&&(0,P.jsx)(K,{itemId:a}),k===`purchase`&&(0,P.jsx)(U,{itemId:a}),k===`quests`&&(0,P.jsx)(I,{itemId:a}),(k===`creatures`||k===`gameObjects`||k===`chapters`)&&(0,P.jsx)(X,{itemId:a,source:k})]})};export{Q as Item};