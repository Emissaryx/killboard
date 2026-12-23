import{_ as e,an as t,cn as n,m as r}from"./index-B81azBzR.js";import{t as i}from"./tippy-react.esm-BZvoeoR1.js";import{o as a,t as o}from"./useQuery-gND5fu1a.js";import{i as s,n as c,t as l}from"./ItemListEntryFragment-B0dLx-LG.js";import{t as u}from"./ErrorMessage-CUZZCirp.js";var d=n(t(),1),f=r(),p=e=>e.startsWith(`top`)?[`bottom`,`right`,`left`]:e.startsWith(`right`)?[`left-start`,`bottom-start`,`top-start`]:e.startsWith(`left`)?[`right-start`,`bottom-start`,`top-start`]:[`top`,`right`,`left`],m=({children:e,content:t,placement:n=`top`,offset:r,interactive:a=!1,onShow:o})=>{let s=(0,d.useRef)(null);return(0,f.jsx)(i,{appendTo:()=>document.body,duration:0,interactive:a,placement:n,offset:r,onShow:o,onMount:e=>{s.current=new ResizeObserver(()=>{e.popperInstance?.update()}),s.current.observe(e.popper)},onHidden:()=>{s.current?.disconnect(),s.current=null},popperOptions:{strategy:`fixed`,modifiers:[{name:`flip`,options:{fallbackPlacements:p(n),padding:8,rootBoundary:`viewport`}},{name:`preventOverflow`,options:{altAxis:!0,boundary:`viewport`,padding:8,rootBoundary:`viewport`}}]},content:t,children:e})},h=a`
  query GetItemPopupInfo($id: ID!) {
    item(id: $id) {
      ...ItemListEntry
      soldByVendors(first: 50) {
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
  }

  ${l}
`,g=({itemId:t})=>{let{loading:n,error:r,data:i,refetch:a}=o(h,{variables:{id:t}});return n?null:r?(0,f.jsx)(u,{name:r.name,message:r.message,onRetry:()=>void a()}):i?.item==null?(0,f.jsx)(u,{customText:e(`common:notFound`)}):(0,f.jsx)(c,{item:i.item,talismans:[],itemsEquipped:[],popupClassName:`item-popup-tooltip`,vendorCosts:s(i.item.soldByVendors?.nodes)})},_=({itemId:e,children:t,placement:n=`top`,offset:r,lazy:i=!0})=>{let[a,o]=(0,d.useState)(!i);return(0,f.jsx)(m,{placement:n,offset:r,onShow:i?()=>o(!0):void 0,content:a?(0,f.jsx)(g,{itemId:e}):null,children:t})};export{m as n,_ as t};