import{a as e,c as t,o as n}from"./useQuery-gND5fu1a.js";import{an as r,cn as i,g as a,m as o,v as s}from"./index-B81azBzR.js";import{n as c}from"./itemUtils-Dzm4-ENj.js";import{n as l,t as u}from"./ItemPopupTrigger-Do3IkO4E.js";import{t as d}from"./ItemListEntryFragment-B0dLx-LG.js";var f=i(r(),1),p="ItemRarity cannot coerce the runtime value of type `Common.Enums.ItemRarity`",m=e=>e?.message.includes(p)??!1,h=n`
  fragment OwnedItemRarityFallback on OwnedItem {
    character {
      id
      name
    }
    location
    bank
    slot
    count
    item {
      id
      name
      iconUrl
      itemSet {
        id
      }
    }
  }
`,g=n`
  query GetMyCharacterItemsRarityFallback($id: ID!) {
    me {
      character(id: $id) {
        items {
          ...OwnedItemRarityFallback
        }
      }
    }
  }

  ${h}
`,_=n`
  query GetMyItemsRarityFallback($search: String!) {
    me {
      items(where: { item: { name: { contains: $search } } }) {
        ...OwnedItemRarityFallback
      }
    }
  }

  ${h}
`,v=e=>{let n=e.map((e,t)=>`$id${t}: ID!`).join(`, `),r=e.map((e,t)=>`item${t}: item(id: $id${t}) { id rarity }`).join(`
`);return{query:t(`query InventoryItemRarities(${n}) { ${r} }`),variables:Object.fromEntries(e.map((e,t)=>[`id${t}`,e])),aliases:e.map((e,t)=>`item${t}`)}},y=25,b=250,x=(t,n)=>{let r=e(),i=n?JSON.stringify([...new Set(t)]):``,[a,o]=(0,f.useState)({});return(0,f.useEffect)(()=>{let e=i?JSON.parse(i):[],t=!0;return e.length===0?(o({}),()=>{t=!1}):(o({}),(async()=>{let n={};for(let i=0;i<e.length;i+=y){if(!t)return;let a=e.slice(i,i+y),{query:s,variables:c,aliases:l}=v(a);try{let e=await r.query({query:s,variables:c,errorPolicy:`all`,fetchPolicy:`no-cache`});if(e.error!=null&&!m(e.error))throw e.error;a.forEach((t,r)=>{n[t]=e.data?.[l[r]]?.rarity??null})}catch{a.forEach(e=>{n[e]=null})}t&&o({...n}),i+y<e.length&&await new Promise(e=>setTimeout(e,b))}})(),()=>{t=!1})},[r,i]),a},S=o(),C=n`
  fragment OwnedItemEntry on OwnedItem {
    character {
      id
      name
    }
    location
    bank
    slot
    count
    item {
      ...ItemListEntry
    }
  }
  ${d}
`,w=()=>{let{t:e}=a(`pages`);return t=>t.bank??e(`myItems.location.${t.location.toLowerCase()}`)},T=({item:e,rarity:t,useBasicTooltip:n})=>{let r=(0,S.jsx)(s,{to:`/item/${e.id}`,children:(0,S.jsx)(`figure`,{className:`${t==null?``:c({rarity:t,itemSet:e.itemSet})} [item-figure] image is-64x64 m-0`,children:(0,S.jsx)(`img`,{src:e.iconUrl,alt:e.name})})});return n&&t==null?(0,S.jsx)(l,{placement:`right-start`,offset:[0,6],content:(0,S.jsx)(`span`,{className:`item-popup-tooltip`,children:e.name}),children:r}):(0,S.jsx)(u,{itemId:e.id,placement:`right-start`,offset:[0,6],children:r})},E=({items:e,showCharacter:t,inventoryFallback:n=!1})=>{let{t:r}=a(`pages`),i=w(),o=x(e.map(({item:e})=>e.id),n);return(0,S.jsx)(`div`,{className:`table-container`,children:(0,S.jsxs)(`table`,{className:`table is-fullwidth is-striped is-hoverable is-narrow`,children:[(0,S.jsx)(`thead`,{children:(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`th`,{"aria-label":r(`myItems.icon`)}),(0,S.jsx)(`th`,{children:r(`myItems.item`)}),(0,S.jsx)(`th`,{className:`has-text-right`,children:r(`myItems.count`)}),t&&(0,S.jsx)(`th`,{children:r(`myItems.character`)}),(0,S.jsx)(`th`,{children:r(`myItems.where`)})]})}),(0,S.jsx)(`tbody`,{children:e.map(e=>(0,S.jsxs)(`tr`,{children:[(0,S.jsx)(`td`,{children:(0,S.jsx)(T,{item:e.item,rarity:n?o[e.item.id]:e.item.rarity,useBasicTooltip:n})}),(0,S.jsx)(`td`,{className:`is-vcentered`,children:(0,S.jsx)(s,{to:`/item/${e.item.id}`,children:e.item.name})}),(0,S.jsx)(`td`,{className:`is-vcentered has-text-right`,children:e.count}),t&&(0,S.jsx)(`td`,{className:`is-vcentered`,children:(0,S.jsx)(s,{to:`/profile/${e.character.id}`,children:e.character.name})}),(0,S.jsx)(`td`,{className:`is-vcentered`,children:i(e)})]},`${e.character.id}-${e.location}-${e.bank??``}-${e.slot}`))})]})})};export{_ as a,g as i,E as n,m as o,w as r,C as t};