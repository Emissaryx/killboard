import{g as e,h as t,m as n}from"./index-B81azBzR.js";import{o as r}from"./useQuery-gND5fu1a.js";import{r as i,s as a}from"./schema-types-DqLBzt85.js";import{t as o}from"./WarhammerScrollPane-B-e7xrAd.js";import{s}from"./utils-BlX5oDq_.js";import{i as c,n as l,r as u}from"./itemUtils-Dzm4-ENj.js";import{t as d}from"./GoldPrice-Bv5Gaifa.js";var f=new Set([`666666`]),p=e=>(e?.requiredItems??[]).some(e=>f.has(e.item?.id??``)),m=e=>(e??[]).filter(e=>!p(e)),h=n(),g=(e,t)=>{let n=0;return e?(t.forEach(t=>{t.item.itemSet&&t.item.itemSet.id===e.id&&t.equipSlot!==i.None&&(n+=1)}),n):0},_=({item:n,talismans:r,itemsEquipped:i,appliedDyeNames:f=[],alternateAppearance:p,dyeDetails:_=[],showEquippedItemLabel:v=!1,appearanceOnly:y=!1,popupClassName:b=`popup`,popupRef:x,popupPosition:S,vendorCosts:C=[],onMouseEnter:w,onMouseLeave:T})=>{let{t:E}=e([`enums`,`pages`]),D=[...new Map(m(C).map(e=>{let t=[...e.requiredItems].sort((e,t)=>e.item.id.localeCompare(t.item.id));return[JSON.stringify({price:e.price,requiredItems:t.map(({count:e,item:t})=>[t.id,e])}),{...e,requiredItems:t}]})).values()],O=n.itemSet?g(n.itemSet,i):0;return y?(0,h.jsxs)(`div`,{className:t(b,`gear-preview__appearance-tooltip`),children:[(0,h.jsx)(`strong`,{children:`Appearance`}),(0,h.jsx)(`span`,{className:`gear-preview__appearance-tooltip-icon item-figure ${l(n)}`,children:(0,h.jsx)(`img`,{src:n.iconUrl,alt:``})}),(0,h.jsx)(`span`,{className:u(n),children:n.name})]}):(0,h.jsxs)(o,{outerRef:x,className:t(b,`warhammer-equipment-tooltip`),ariaLabel:E(`pages:itemPopup.scrollPaneLabel`,{name:n.name}),scrollUpLabel:E(`pages:characterPage.scrollUp`),scrollDownLabel:E(`pages:characterPage.scrollDown`),onMouseEnter:w,onMouseLeave:T,style:S?{boxSizing:`border-box`,left:S.left,top:S.top,width:S.width,minWidth:0,maxHeight:S.maxHeight,position:`fixed`}:void 0,children:[(0,h.jsxs)(`div`,{className:`item-popup-header mb-4`,children:[(0,h.jsxs)(`div`,{className:`is-flex item-popup-title`,children:[(0,h.jsx)(`figure`,{className:`image is-32x32 m-0`,children:(0,h.jsx)(`img`,{src:n.iconUrl,alt:`Character`,className:`character-item-icon ite-${n.rarity}`})}),(0,h.jsxs)(`div`,{className:`ml-2 is-size-6`,children:[v&&(0,h.jsx)(`div`,{className:`character-armory-tooltip-equipped-label`,children:E(`pages:characterPage.armoryTooltip.equippedItem`)}),(0,h.jsx)(`div`,{className:u(n),children:n.name})]})]}),D.length>0&&(0,h.jsxs)(`div`,{className:`item-popup-costs`,"aria-label":E(`pages:itemPopup.vendorCosts`),children:[D.slice(0,3).map((e,t)=>(0,h.jsxs)(`div`,{className:`item-popup-cost-option`,children:[e.price>0&&(0,h.jsx)(`span`,{className:`item-popup-gold-cost`,children:(0,h.jsx)(d,{price:e.price})}),e.requiredItems.length>0&&(0,h.jsx)(`div`,{className:`item-popup-currency-list`,children:e.requiredItems.map(e=>(0,h.jsx)(`span`,{className:`item-popup-currency-cost`,title:e.item.name,children:(0,h.jsxs)(`span`,{className:`item-popup-currency-detail`,children:[(0,h.jsxs)(`span`,{className:`item-popup-currency-icon-count`,children:[(0,h.jsx)(`figure`,{className:`image is-16x16 m-0`,children:(0,h.jsx)(`img`,{src:e.item.iconUrl,alt:``})}),(0,h.jsx)(`span`,{children:e.count.toLocaleString()})]}),(0,h.jsx)(`span`,{className:`item-popup-currency-name`,children:e.item.name})]})},`${e.item.id}-${e.count}`))})]},`${t}-${e.price}`)),D.length>3&&(0,h.jsx)(`div`,{className:`item-popup-more-costs`,children:E(`pages:itemPopup.moreOptions`,{count:D.length-3})})]})]}),(0,h.jsx)(`div`,{className:`is-size-7`,children:E(`enums:itemSlot.${n.slot}`)}),n.type!==a.None&&(0,h.jsx)(`div`,{className:`is-size-7`,children:E(`enums:itemType.${n.type}`)}),n.itemLevel>0&&(0,h.jsxs)(`div`,{className:`is-size-7`,children:[`Item Level `,n.itemLevel]}),f.length>0&&(0,h.jsxs)(`div`,{className:`gear-preview__tooltip-dyes`,children:[`The item has been dyed `,f.join(` and `)]}),_.length>0&&(0,h.jsx)(`div`,{className:`character-armory-tooltip-dyes`,children:_.map(({channel:e,dye:t})=>(0,h.jsxs)(`div`,{className:`character-armory-tooltip-dye`,title:t.name,children:[(0,h.jsx)(`span`,{className:`character-armory-tooltip-dye-swatch`,style:{backgroundColor:t.diffuse.hex},role:`img`,"aria-label":t.name}),(0,h.jsxs)(`span`,{children:[E(`pages:characterPage.armoryTooltip.${e}Dye`),`:`,` `,t.name]})]},e))}),n.armor>0&&n.type!==a.Shield&&(0,h.jsxs)(`div`,{className:`is-size-7 stats-text-highlight`,children:[n.armor,` Armor`]}),n.dps>0&&n.type!==a.Shield&&(0,h.jsxs)(`div`,{className:`is-size-7 stats-text-highlight`,children:[(n.dps/10).toFixed(1),` DPS`]}),n.speed>0&&(0,h.jsxs)(`div`,{className:`is-size-7 stats-text-highlight`,children:[(n.speed/100).toFixed(1),` Speed`]}),n.type===a.Shield&&(0,h.jsxs)(`div`,{className:`is-size-7 stats-text-highlight`,children:[n.armor,` Block Rating`]}),(0,h.jsx)(`div`,{className:`is-size-7 stats-text-highlight`,children:n.stats.map(e=>(0,h.jsxs)(`div`,{children:[`+ `,e.value*c(e.stat),s(e.stat),` `,E(`enums:stat.${e.stat}`)]},e.stat))}),r.map(e=>(0,h.jsxs)(`div`,{className:`is-flex is-flex-direction-row my-2`,children:[(0,h.jsx)(`figure`,{className:`image is-32x32 m-0 mr-1`,children:(0,h.jsx)(`img`,{src:e.iconUrl,alt:e.name})}),(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`div`,{className:`is-size-7 stats-text-highlight`,children:e.name}),e.stats.map((e,t)=>(0,h.jsxs)(`div`,{className:`is-size-7 stats-text-highlight`,children:[`+ `,e.value*c(e.stat),s(e.stat),` `,E(`enums:stat.${e.stat}`)]},`${e.stat}-${t}`)),e.buffs.length>0&&e.buffs.map(e=>(0,h.jsx)(`div`,{className:`is-size-7 item-text-buff`,children:e.description},e.id))]})]},e.id)),n.talismanSlots>r.length&&(0,h.jsx)(`div`,{className:`is-size-7`,children:`Empty Talisman Slot`}),n.buffs.length>0&&n.buffs.map(e=>(0,h.jsxs)(`div`,{className:`is-size-7 item-text-buff`,children:[`+ `,e.description]},e.id)),n.levelRequirement>0&&(0,h.jsxs)(`div`,{className:`is-size-7 has-text-white`,children:[`Minumum Rank: `,n.levelRequirement]}),n.renownRankRequirement>0&&(0,h.jsxs)(`div`,{className:`is-size-7 has-text-white`,children:[`Requires `,n.renownRankRequirement,` Renown`]}),n.careerRestriction.length>0&&(0,h.jsxs)(`div`,{className:`is-size-7 has-text-white`,children:[`Career:`,` `,n.careerRestriction.map((e,t)=>(0,h.jsxs)(`span`,{children:[t===0?``:`, `,E(`enums:career.${e}`)]},e))]}),p&&(0,h.jsxs)(`div`,{className:t(`gear-preview__tooltip-appearance-applied`,{"character-armory-tooltip-appearance":v}),children:[(0,h.jsx)(`div`,{children:v?E(`pages:characterPage.armoryTooltip.alternateAppearance`):`Alternate appearance applied`}),v?(0,h.jsxs)(`div`,{className:`character-armory-tooltip-appearance-item`,children:[(0,h.jsx)(`img`,{src:p.iconUrl,alt:``}),(0,h.jsx)(`span`,{children:p.name})]}):(0,h.jsx)(`div`,{children:p.name})]}),n.itemSet&&(0,h.jsxs)(`div`,{className:`is-size-7 mb-3 item-text-set-bonus-enabled`,children:[n.itemSet.name,n.itemSet.bonuses.map(e=>(0,h.jsxs)(`div`,{className:t(`ml-2`,{"item-text-set-bonus-disabled":O<e.itemsRequired,"item-text-set-bonus-enabled":O>=e.itemsRequired}),children:[`(`,e.itemsRequired,` piece bonus):`,` `,e.bonus.__typename===`Ability`&&e.bonus.description,e.bonus.__typename===`ItemStat`&&`+ ${e.bonus.value*c(e.bonus.stat)} ${s(e.bonus.stat)} ${E(`enums:stat.${e.bonus.stat}`)}`]},e.itemsRequired))]})]})},v=r`
  fragment ItemListEntry on Item {
    id
    iconUrl
    name
    careerRestriction
    raceRestriction
    uniqueEquipped
    description
    type
    slot
    rarity
    armor
    dps
    speed
    levelRequirement
    renownRankRequirement
    itemLevel
    talismanSlots
    itemSet {
      id
      name
      items {
        id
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
    abilities {
      id
      description
    }
    buffs {
      id
      description
    }
    stats {
      stat
      value
      percentage
    }
  }
`;export{m as i,_ as n,f as r,v as t};