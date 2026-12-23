import{a as e,o as t}from"./useQuery-gND5fu1a.js";import{C as n,S as r,an as i,c as a,cn as o,g as s,m as c,p as l,v as u,y as d}from"./index-B81azBzR.js";import{n as f,t as p}from"./useSignedInQuery-CxeD2NBK.js";import{t as m}from"./ErrorMessage-CUZZCirp.js";import{t as h}from"./WarhammerPanel-Bhv5t_jR.js";import{n as g}from"./utils-BlX5oDq_.js";import{a as _}from"./WarhammerFormControls-CiM9IAWp.js";import{n as v}from"./schema-types-DqLBzt85.js";import{t as y}from"./format-CUUjSg3w.js";import{t as b}from"./careerRealm-D439eIpp.js";import{S as x,_ as S,a as C,b as w,c as T,d as E,f as D,g as ee,h as O,i as k,l as A,m as j,n as M,o as N,p as P,r as F,s as I,t as L,u as te,v as ne,x as R,y as re}from"./yearInReviewStats-D9AJ9zW3.js";import{n as ie}from"./instanceRunFamilies-Dun-Hxuu.js";var z=o(i(),1),B=c(),ae=e=>{let t=new Map;return{add:(e,n,r,i,a)=>{t.set(e,[...t.get(e)??[],{id:n,title:r,content:i,...a}])},waiting:(n,r)=>{let i=e.find(e=>e.id===n);t.set(n,[{id:n,title:i?.title??n,content:r}])},sections:()=>e.flatMap(e=>{let n=t.get(e.id);return n?[{...e,pages:n}]:[]})}},oe=`page`,se=`title-facing`,V=`pages:yearInReview.tome.sections`,ce=e=>e instanceof HTMLElement&&(e.isContentEditable||[`INPUT`,`SELECT`,`TEXTAREA`].includes(e.tagName)),le=()=>(0,B.jsx)(`span`,{className:`tome-leader`,"aria-hidden":`true`}),ue=({facts:e})=>(0,B.jsx)(`dl`,{className:`tome-facts`,children:e.map(e=>(0,B.jsxs)(`div`,{className:`tome-line`,children:[(0,B.jsx)(`dt`,{children:e.label}),(0,B.jsx)(le,{}),(0,B.jsx)(`dd`,{children:e.value})]},e.label))}),de=({runningHead:e,cover:t,sections:n,back:i,onOpen:a})=>{let{t:o}=s([`pages`]),[c]=d(),l=r(),f=n.flatMap(e=>e.pages),p=[],m=0;for(let e of n){let t=e.pages.length;for(let n=0;n<t;){let t=e.pages[n],r=n===0&&e.backdrop?e.backdrop:null;if(t.alone||r)p.push({section:e,left:m+n,right:null,backdrop:r??t.backdrop??null}),n+=1;else{let t=e.pages[n+1],r=t!=null&&!t.alone&&!t.opens;p.push({section:e,left:m+n,right:r?m+n+1:null,backdrop:null}),n+=r?2:1}}m+=t}let h=c.get(oe),_=f.findIndex(e=>e.id===h),v=e=>{let t=0;for(let r of n){if(r.id===e)return r.pages.length>0?t:-1;t+=r.pages.length}return-1},y=_===-1?v(h):_,b=y===-1?null:p.find(e=>e.left===y||e.right===y)??null,x=b?.section??null,S=b?.backdrop??null,C=x?.id??null,w=x?n.indexOf(x):-1,T=b?b.left-v(C):-1,E=`${C}:${T}`,[D,ee]=(0,z.useState)({at:E,place:[w,T],section:C,flip:{count:0,back:!1,multi:!0}});if(D.at!==E){let[e,t]=D.place;ee({at:E,place:[w,T],section:C,flip:{count:D.flip.count+1,back:w<e||w===e&&T<t,multi:C!==D.section}})}let{flip:O}=D,k=(()=>{if(b){let e=n[w+1];return e?[b.section.id,e.id]:[b.section.id]}return h!=null&&h!==`title-facing`?n.map(e=>e.id):n.length>0?[n[0].id]:[]})().join(`,`);(0,z.useEffect)(()=>{a&&k&&a(k.split(`,`))},[a,k]);let A=k.split(`,`),j=[...new Set(p.filter(e=>A.includes(e.section.id)&&e.backdrop).map(e=>e.backdrop?.src??``))].join(`,`),M=(0,z.useRef)(new Map);(0,z.useEffect)(()=>{if(j)for(let e of j.split(`,`)){if(M.current.has(e))continue;let t=new Image;t.src=e,M.current.set(e,t)}},[j]);let N=e=>{let t=new URLSearchParams(c);e==null?t.delete(oe):t.set(oe,e);let n=t.toString();return n?`?${n}`:`?`},P=e=>N(e<0?null:f[e].id),F=b?b.right??b.left:-1,I=b?P(b.left-1):null,L=F+1<f.length?P(F+1):null,te=b?b.right==null?L:P(b.right):N(se),ne=b?P(b.left):N(null);(0,z.useEffect)(()=>{let e=e=>{if(e.altKey||e.ctrlKey||e.metaKey||ce(e.target))return;let t=e.key===`ArrowLeft`?I:e.key===`ArrowRight`?L:null;t!=null&&(e.preventDefault(),l(t))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[l,L,I]);let R=(e,t,n=!1)=>{let r=`tome-turn is-${e}${n?` is-phone`:``}`;return t==null?(0,B.jsx)(`span`,{className:`${r} is-empty`}):(0,B.jsx)(u,{className:r,to:t,"aria-label":o(`pages:yearInReview.tome.${e}`)})},re=e=>e==null?null:(0,B.jsx)(`div`,{className:`tome-stat-page`,children:f[e].content},f[e].id),ie=(0,B.jsxs)(`div`,{className:`tome-title-page`,children:[(0,B.jsxs)(`div`,{className:`tome-title-scroll`,children:[(0,B.jsx)(`img`,{src:`/images/tome/title.webp`,alt:``}),(0,B.jsxs)(`h2`,{className:`tome-title-text`,children:[(0,B.jsx)(`span`,{className:`is-sr-only`,children:o(`pages:yearInReview.tome.title`,{year:t.year})}),(0,B.jsxs)(`span`,{className:`tome-title-lettering`,"aria-hidden":`true`,children:[(0,B.jsxs)(`span`,{className:`tome-title-line`,children:[(0,B.jsx)(`small`,{className:`is-the`,children:o(`pages:yearInReview.tome.titleThe`)}),o(`pages:yearInReview.tome.titleMain`),(0,B.jsx)(`small`,{className:`is-of`,children:o(`pages:yearInReview.tome.titleOf`)})]}),(0,B.jsx)(`span`,{className:`tome-title-line`,children:o(`pages:yearInReview.tome.titleEnd`,{year:t.year})})]})]})]}),t.kicker&&(0,B.jsx)(`p`,{className:`tome-kicker`,children:t.kicker}),t.name&&(0,B.jsxs)(`p`,{className:`tome-name`,children:[t.career&&(0,B.jsx)(`img`,{className:`tome-title-career`,src:g(t.career),alt:``,width:32,height:32}),t.name]}),(0,B.jsx)(`img`,{className:`tome-diamonds`,src:`/images/tome/diamonds.png`,alt:``}),t.subtitle&&(0,B.jsx)(`p`,{className:`tome-subtitle`,children:t.subtitle}),t.tally&&(0,B.jsx)(`div`,{className:`tome-stat-page tome-title-tally`,children:t.tally})]}),ae=t.facing?(0,B.jsx)(`div`,{className:`tome-stat-page`,children:t.facing}):(0,B.jsxs)(B.Fragment,{children:[t.heading&&(0,B.jsx)(`h2`,{className:`tome-heading`,children:t.heading}),(0,B.jsx)(`img`,{className:`tome-diamonds`,src:`/images/tome/diamonds.png`,alt:``}),t.facts&&(0,B.jsx)(ue,{facts:t.facts}),t.extra&&(0,B.jsx)(`p`,{className:`tome-extra`,children:t.extra})]}),V=b==null,le=V?h===se:y===b.right,de=x&&(0,B.jsx)(`img`,{className:`tome-emblem`,src:`/images/tome/emblem-${x.bookmark}.png`,alt:``}),fe=b?b.right==null?``:f[b.right].title:e,H=S?{"--tome-backdrop":`url(${S.src})`}:void 0;return(0,B.jsxs)(`div`,{className:`tome${V?` is-cover`:``}${le?` is-on-right`:``}`,children:[(0,B.jsxs)(`nav`,{className:`tome-bookmarks`,"aria-label":o(`pages:yearInReview.tome.bookmarks`),children:[(0,B.jsx)(u,{className:`tome-bookmark is-home`,to:N(null),title:o(`pages:yearInReview.tome.home`),"aria-label":o(`pages:yearInReview.tome.home`),"aria-current":V?`page`:void 0}),n.map(e=>(0,B.jsx)(u,{className:`tome-bookmark is-${e.bookmark}`,to:N(e.pages[0].id),title:e.title,"aria-label":e.title,"aria-current":e.id===x?.id?`true`:void 0},e.id))]}),(0,B.jsxs)(`div`,{className:`tome-spread${S?` has-backdrop`:``}${O.multi?` is-multi`:``}`,"aria-live":`polite`,children:[(0,B.jsx)(`span`,{className:`tome-flip${O.back?` is-back`:``}`,"aria-hidden":`true`},O.count),(0,B.jsxs)(`section`,{className:`tome-page is-left`,style:H,children:[i&&(0,B.jsx)(u,{className:`tome-back`,to:i.to,title:i.label,"aria-label":i.label}),(0,B.jsx)(`p`,{className:`tome-running-head`,children:x?x.title:e}),(0,B.jsx)(`div`,{className:`tome-page-body`,children:b?re(b.left):ie}),(0,B.jsxs)(`div`,{className:`tome-page-foot`,children:[R(`previous`,I),de,R(`next`,te,!0)]})]},`left-${O.count}`),(0,B.jsxs)(`section`,{className:`tome-page is-right`,style:H,children:[(0,B.jsx)(`p`,{className:`tome-running-head`,children:(0,B.jsx)(`span`,{children:fe})}),(0,B.jsxs)(`div`,{className:`tome-page-body`,children:[b?re(b.right):ae,S&&(0,B.jsx)(`p`,{className:`is-sr-only`,children:S.caption})]}),(0,B.jsxs)(`div`,{className:`tome-page-foot`,children:[R(`previous`,ne,!0),b?.right!=null&&!S&&de,R(`next`,L)]})]},`right-${O.count}`)]})]})},fe=`killboard.returnofreckoning.com`,H=`pages:yearInReview.share`,pe=()=>typeof ClipboardItem<`u`&&typeof navigator.clipboard?.write==`function`,me=(e,t)=>{if(!globalThis.matchMedia?.(`(pointer: coarse)`).matches)return null;let n=new File([e],t,{type:`image/png`});return navigator.canShare?.({files:[n]})?n:null},he=({caption:e,year:t})=>{let{t:n}=s([`pages`]),[r]=d(),[i,o]=(0,z.useState)(null),[c,u]=(0,z.useState)(null),f=r.get(`page`)??`title`,p=`tome-of-war-${t}-${f}.png`,m=e=>l(e,`year_in_review`,`${t}-${f}`),g=i?.state===`ready`?me(i.blob,p):null,_=()=>{let t=document.querySelector(`.tome`);u(null),t?(o({state:`drawing`}),a(async()=>{let{spreadImage:e}=await import(`./spreadImage-grSlU9zN.js`);return{spreadImage:e}},[]).then(({spreadImage:n})=>n(t,`${e} · ${fe}`)).then(e=>o({state:`ready`,blob:e,url:URL.createObjectURL(e)})).catch(()=>o({state:`failed`}))):o({state:`failed`})},v=()=>o(null),y=i?.state===`ready`?i.url:null;(0,z.useEffect)(()=>()=>{y&&URL.revokeObjectURL(y)},[y]),(0,z.useEffect)(()=>{if(!i)return;let e=e=>{e.key===`Escape`&&v()};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[i]);let b=async e=>{try{await navigator.clipboard.write([new ClipboardItem({"image/png":e})]),u(`copied`),m(`clipboard`)}catch{u(`copyFailed`)}};return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`button`,{type:`button`,className:`button`,onClick:_,children:n(`${H}.button`)}),i&&(0,B.jsxs)(`div`,{className:`modal is-active tome-share-modal`,children:[(0,B.jsx)(`button`,{type:`button`,className:`modal-background`,"aria-label":n(`${H}.close`),onClick:v}),(0,B.jsx)(`div`,{className:`modal-content`,role:`dialog`,"aria-modal":`true`,"aria-label":n(`${H}.title`),children:(0,B.jsxs)(h,{heading:n(`${H}.title`),headingLevel:`h3`,children:[i.state===`drawing`&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`p`,{children:n(`${H}.drawing`)}),(0,B.jsx)(`progress`,{className:`progress is-warning`})]}),i.state===`failed`&&(0,B.jsx)(`p`,{children:n(`${H}.failed`)}),i.state===`ready`&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`img`,{className:`tome-share-preview`,src:i.url,alt:n(`${H}.alt`,{caption:e})}),(0,B.jsxs)(`div`,{className:`tome-share-actions`,children:[pe()&&(0,B.jsx)(`button`,{type:`button`,className:`button`,onClick:()=>void b(i.blob),children:n(`${H}.copy`)}),g&&(0,B.jsx)(`button`,{type:`button`,className:`button`,onClick:()=>{navigator.share({files:[g]}).then(()=>m(`share_sheet`)).catch(()=>void 0)},children:n(`${H}.share`)}),(0,B.jsx)(`a`,{className:`button`,href:i.url,download:p,onClick:()=>m(`download`),children:n(`${H}.download`)}),(0,B.jsx)(`button`,{type:`button`,className:`button`,onClick:v,children:n(`${H}.close`)})]}),c&&(0,B.jsx)(`p`,{className:`tome-share-sent`,role:`status`,children:n(`${H}.${c}`)})]})]})})]})]})},ge={[v.Chosen]:{name:`Chaos, Chosen`,image:`/images/tome/bestiary/chosen.webp`,lore:[`A Chosen Champion of Tzeentch is a sight to behold. Warped by the blessings of the Lord of Change, these hulking behemoths have the power and size to match even the mightiest of mortal creatures. Their thick Chaos armor can ward off punishing blows, while the fell weapons they wield can cleave through the heaviest defenses.`,`These "blessings" come at a price: the Chosen is beholden to Tzeentch, and must constantly strive to earn his favor. For the Chosen of Tzeentch, this means more than mere slaughter and death. In order to earn the grace of the Changer of Ways, the Chosen must apply guile and trickery as much as brute force. Only through careful planning and deliberate carnage can a Chosen of Tzeentch find the true favor of his god.`]},[v.Magus]:{name:`Chaos, Magus`,image:`/images/tome/bestiary/magus.webp`,lore:[`Unlike the Wizards of the empire or the learned mages of the Elves, the spell-binders found amongst the barbarian hordes of the north are receive little in the way of traditional training in their art. Those selected by the Dark Gods to receive the ability to cast spells are held in high esteem by the tribesmen of the north, for they have been singled out and granted vast and terrible powers. For generations, these sorcerers have served as advisors to the tribes, interpreting the will of the gods as well as calling forth the daemonic allies from the Realm of Chaos. It is also not uncommon for especially powerful Magi to simply usurp control of a war host should they feel it would better facilitate their own ends and the ambitions of the gods.`]},[v.Marauder]:{name:`Chaos, Marauder`,image:`/images/tome/bestiary/marauder.webp`,lore:[`There are many considerations that a warrior must consider when he faces the vast hordes of Chaos' mortal followers. While a pious Witch Hunter must match wits with a cunning cultist that is adept at hiding within the folds of civilized society, a field commander that must do battle with a teeming force of savages from the north contends with warriors that have been fighting since they were able to stand. None can say how many of these barbarous warriors exist, for the tribes that they are gathered into constantly battle one another.`]},[v.Zealot]:{name:`Chaos, Zealot`,image:`/images/tome/bestiary/zealot.webp`,lore:[`The Ruinous Powers have many gifts to offer their mortal followers and enemies alike. Some of them are quite terrible, but some of them powerful. Zealots are among the most devout of the followers of the gods of Chaos, and it is they who are called upon to convey the will of Chaos to their minions. It is Zealots who mark the followers of their patron deity, and who are charged with spreading their faith to the vulnerable and needy masses. They are not subtle cultists, but zealous preachers, and they offer open obedience to their dark masters.`]},[v.WitchElf]:{name:`Dark Elf, Witch Elves`,image:`/images/tome/bestiary/witch-elf.webp`,lore:[`Which Elves can be found wherever the forces of the Witch King gather en masse for war. A warrior cult that is exclusively comprised of females, the Witch Elves eschew any form of armor. Instead, they rely on their natural litheness and celerity to avoid enemy attacks. To these vicious killers, the battlefield is a sanctified place for offering up the deaths of their foes to Khaine, the Elf god of war.`]},[v.DiscipleOfKhaine]:{name:`Dark Elf, Disciple of Khaine`,image:`/images/tome/bestiary/disciple-of-khaine.webp`,lore:[`The devotees of this unique cult can trace their origins to the Dark Elf city of Clar Karond. According to legend, the Noble houses of this decadent city would offer members of their own families to the blood-slicked alters of Khaine in hopes of garnering their war god's favor before setting out to sea on raids. Some of these would-be victims were set aside to learn the arts of assassination, while others were singled out for enigmatic purposes known only to the Hag Queens of the Witch Elf temples.`]},[v.BlackGuard]:{name:`Dark Elf, Blackguard`,image:`/images/tome/bestiary/black-guard.webp`,lore:[`To a race given to raiding and pillaging as an accepted and encouraged societal norm, the twisted Dark Elves that form the ranks of the Black Guard espouse yet another characteristic: hate. At his very core, every member of the Dark Elf warrior elite nurses a bitter hatred that borders on madness. No living thing is exempt from this loathing, and though fueled by such intense emotion, he is not found wanting in matters of discipline. To the contrary, the iron will of the Witch King, combined with countless years of training, has focused his deeply-rooted maliciousness, and molded this hard-bitten Elf and his cohorts into a cadre of fighters feared the world over.`]},[v.Sorcerer]:{name:`Dark Elf, Sorcerer`,image:`/images/tome/bestiary/sorcerer.webp`,lore:[`All Elves are attuned to the ebb and flow of magic. With training and patience, the High Elves have learned to weave the eight Winds of Magic into potent spells to serve various needs. The Dark Elves of Naggaroth see the mastery of magic quite differently. To these steel-willed arcanists, the ambient magic that exists in the world is to be dominated and manipulated as they see fit. Skill of magic gained through patience, subtlety, and discipline is considered a crutch for those without the will to hammer the Winds of Magic into servitude.`]},[v.Engineer]:{name:`Dwarf, Engineer`,image:`/images/tome/bestiary/engineer.webp`,lore:[`Dwarfs are consummate craftsmen. Their reverence for the past, combined with their innate sense of perfectionism, makes even the smallest change or innovation to these ancient processes a frightening prospect for most Dwarfs.`,`This is not the case for Engineers.`,`Engineers embrace the relatively "new" arts of gun-making and machinery. "New" is a relative term, of course, given that such contraptions have only been around for a few thousand years.`]},[v.Slayer]:{name:`Dwarf, Slayer`,image:`/images/tome/bestiary/slayer.webp`,lore:[`Grim, determined and fearless, the Slayers are Dwarfs who have given up their former lives in a doom-laden quest to seek a glorious death in battle against a worthy opponent. In this way, they seek to atone for some shameful act in the past and reclaim their lost honor.`]},[v.IronBreaker]:{name:`Dwarf, Ironbreaker`,image:`/images/tome/bestiary/iron-breaker.webp`,lore:[`The Ironbreaker is the quintessential Dwarf: gruff, quarrelsome, and taciturn. He is also your best friend on the field of battle, as any blow struck against his allies is a Grudge that is guaranteed to be repaid in kind. Covered from head to toe in famed gromril armor, and bearing a rune-forged axe, he is a steadfast defender. This Dwarf is proof against even the most powerful attacks, standing by his allies and ensuring their safety amidst the swirling chaos of battle. It is said that there are few warriors in the world who can boast they are as tough as an Ironbreaker and none that can prove it.`]},[v.RunePriest]:{name:`Dwarf, Runepriest`,image:`/images/tome/bestiary/rune-priest.webp`,lore:[`Dwarfs don't go in for magic. Unlike humans and their allies, Dwarfs are extremely resistant to magic, and they are prevented from feeling or manipulating its flow. Runes, on the other hand, are a whole different story.`,`Runes have an old power. Their carving is a ritual so refined that the results are as predictable as rocks rolling down hill. The keepers of this art are the Runepriests, adepts and sages who spend their lives learning the language and usage of runes. With their craft, they can create effects of stunning power, accosting their foes with the might of the earth itself. They can also harden their allies against the most damaging attacks, as well as heal their wounds.`]},[v.BrightWizard]:{name:`Empire, Bright Wizard`,image:`/images/tome/bestiary/bright-wizard.webp`,lore:[`The Bright Wizard is a master of destruction by magic, and a specialist in fire. Fire is at the heart of his every ability, and indeed at the heart of the Wizard himself. Using the power of Aqshy, the mystical Wind of fire, he can lay waste to swaths of enemies, or incinerate select foes with white hot energy. His magic feeds upon itself, upon the enemy, and upon the Wizard. Embracing the fires within his mind, the Bright Wizard himself is engulfed in flame. He directs this inferno against his foes, filling them with searing power until they burst, incinerated by arcane flames so hot they threaten to ignite the air itself.`]},[v.KnightOfTheBlazingSun]:{name:`Empire, Knight of the Blazing Sun`,image:`/images/tome/bestiary/knight-of-the-blazing-sun.webp`,lore:[`The Knights of the Blazing Sun are an order of templars devoted to the cult of Myrmidia, goddess of warfare and protector of civilization. While the order began in the southern portions of the Old World, its members have spread throughout the Empire in recent centuries. Each Knight has spent a lifetime in both physical and mental training, and it is the latter that differentiates them from other warriors in the Old World. Though they are fierce, the Knights of the Blazing Sun rarely travel in large units. In small groups and individually, the Knights of the Blazing Sun travel the Empire seeking opportunities to test their skills, serve as advisors and commanders, and prove themselves on the battlefield.`]},[v.WarriorPriest]:{name:`Empire, Warrior Priest`,image:`/images/tome/bestiary/warrior-priest.webp`,lore:[`A Warrior Priest of Sigmar is a fearsome master of battle and tireless defender of the faith. These holy warriors are the hammer of the church, serving to defend the Empire and further the goals of the church. A deadly melee fighter, the Warrior Priest relies on the blessings of his god to protect him in combat. His zeal for battle further reinforces his Righteous Fury, spreading that strength to his companions and allies. With the might of the divine strengthening his arm and protecting the faithful, the Warrior Priest is a lethal combatant and potent supporting character all at the same time.`]},[v.WitchHunter]:{name:`Empire, Witch Hunter`,image:`/images/tome/bestiary/witch-hunter.webp`,lore:[`The Witch Hunter is a tireless foe of Chaos, dark magic and witchery of all kinds. As the taint of Chaos continues to spread, and more people are drawn to the dark arts, the Witch Hunters' role has become increasingly important to the Empire. Fast, cunning, and deadly, they dispense merciless judgment upon any who serve Chaos. While the people of the Empire agree that the Witch Hunters' work is critically important, rare is the citizen who does not feel pangs of dread when they lay eyes upon one. It is understood that most Witch Hunters would sooner burn an entire village to the ground than see a single follower of Chaos go free.`]},[v.Shaman]:{name:`Goblin, Shaman`,image:`/images/tome/bestiary/shaman.webp`,lore:[`He's got Waaagh!, and he's not afraid to use it! What more can you say about a lad who gets the big Waaagh! going when the boyz roll out? The Shaman channels the primal bloodlust of the greenskins into effects both beneficial and baleful. He keeps the lads up and running far beyond their normal capabilities, and calls the wrath of the twin deities, Gork and Mork, down upon his enemies. One feeds the other, and around he goes, delivering a deadly combination of healing magic and stomping, pummeling power with nary a pause.`]},[v.SquigHerder]:{name:`Goblin, Squig Herder`,image:`/images/tome/bestiary/squig-herder.webp`,lore:[`One-on-one, a Squig is no match for the likes of a Slayer or Ironbreaker. The problem isn't the match, it's the numbers. The toothy embrace of a pack of Squigs has brought down many a hearty warrior, and a Squig pack is never more effective than in the hands of an expert Herder. Using tools ranging from pipes to goads to bits of giblets, the Squig Herder drives his minions into a killing frenzy while fighting safely behind the lines. The Herder's own ranged fire combines with the attacks of his minions, challenging any foe.`]},[v.BlackOrc]:{name:`Orc, Black Orc`,image:`/images/tome/bestiary/black-orc.webp`,lore:[`Armed and armored to fight in the thick of melee, the Black Orc matches physical hardiness with a brawler's fighting style that makes him the heart of any war band. With choppa and shield in hand, he can face down any foe, but it is his unique approach to fighting that makes him as deadly with his fists as with either of those tools. He'll knock you down so you can't fight back, and then kick you while you're down. There's no honor among greenskins, there's no such thing as a fair fight, and that's the way he likes it!`]},[v.Choppa]:{name:`Orc, Choppa`,image:`/images/tome/bestiary/choppa.webp`,lore:[`Even the most stable Orc is only a hair's breadth from coming unglued in the heat of battle. It is to the great relief of their opponents and allies alike that most of them manage to keep it together. There are some Orcs that can't be bothered with that sort of thing. These are simple creatures: simply violent, simply well-armed, simply a bloody nightmare to keep from running blindly into the fray. They are among the deadliest of opponents one will ever face in the heat of a melee. These are Choppas, named for their weapon, and their frenzy is to be feared.`]},[v.Archmage]:{name:`High Elf, Archmage`,image:`/images/tome/bestiary/archmage.webp`,lore:[`It is little wonder that the greatest reliquary of Elven magical knowledge also serves to warehouse the finest works of art and literature the world has ever seen. The White Tower of Saphery is not to be mistaken for a simple museum, for it serves as a place of higher learning for the most scholarly of pursuits. It is here that Elves deemed worthy to learn the ancient ways of magic are sent.`]},[v.WhiteLion]:{name:`High Elf, White Lion`,image:`/images/tome/bestiary/white-lion.webp`,lore:[`Given their slight build and inhuman grace, it easy to understand why a casual observer might think an Elf would be less capable in the arts of war compared to stout Dwarfs or robust Humans. The woodsmen of Chrace completely dispel such misconceptions. If their physical presence does not suffice, the monstrous predatory cats these Elves travel with tend to reinforce the point.`]},[v.ShadowWarrior]:{name:`High Elf, Shadow Warrior`,image:`/images/tome/bestiary/shadow-warrior.webp`,lore:[`When Malekith rose up in treacherous revolt against the Phoenix King and his servants, the majority of his followers came from the area of Ulthuan known as Nagarythe. Before the civil war that irrevocably divided the Elven people, Nagarythe is said to have been the greatest of all the kingdoms of Ulthuan. It was from Nagarythe that the first Phoenix King, Aenarion the Defender, held court. There were some Elves of Nagarythe that believed Malekith unfit to rule, and chose instead to support Bel-Shanaar as Aenarion's successor.`,`Though he was eventually defeated and forced to flee the lands of his birth, Malekith was not without resources. At the end of the civil war, the Sorceresses in the Witch King's service cast a spell that tore fragments of Ulthuan free, thereby forming the Black Arks. The resulting damage to the Island continent resulted in most of Nagarythe being swallowed by the sea, and the Elves that lived there became disinherited nomads.`]},[v.SwordMaster]:{name:`High Elf, Swordmaster`,image:`/images/tome/bestiary/sword-master.webp`,lore:[`It was under the Scholar-King Bel-Korhadris that the White Tower of Saphery was first designed and constructed. Gathering the foremost architects, artisans, and magicians of his age, Bel-Korhadris dedicated vast resources into building what he envisioned as a massive repository of Elven knowledge. His endeavor would take near a millennia to complete, but when finished it would stand as a gathering place for the greatest minds to share the most esoteric histories and lore. The completion of the White Tower ushered in what would later be known as the Second Golden age. It is from this glorious era that the Swordmasters can trace their origins.`]}},U=e=>new Intl.NumberFormat().format(Math.round(e)),_e=e=>e==null?`–`:U(e),W=e=>new Intl.NumberFormat(void 0,{notation:`compact`,maximumFractionDigits:1}).format(e),ve=(e,t)=>t>0?`${Math.round(e/t*100)}%`:`–`,ye=e=>e.length>=20?325:380,be=45,xe=(e,t)=>{let n=[],r=[],i=0;for(let a of e){if(r.length>0){r.push(a);continue}let e=a.split(` `),o=0,s=i===0?0:i+be;for(;o<e.length&&s+e[o].length<=t;)s+=e[o].length+1,o+=1;o>0&&n.push(e.slice(0,o).join(` `)),o<e.length&&r.push(e.slice(o).join(` `)),i=s}return[n,r]},Se=680,Ce=e=>e.reduce((e,t)=>e+t.length,0)+Math.max(0,e.length-1)*be,we=e=>{let[t,...n]=e;if(!t)return null;let r=ge[t.item],[i,a]=xe(r.lore,ye(r.name));return{top:t,species:r,under:i,after:a,others:n.slice(0,3)}},Te=({paragraphs:e})=>(0,B.jsx)(B.Fragment,{children:e.map(e=>(0,B.jsx)(`p`,{className:`tome-bestiary-lore`,children:e},e))}),Ee=({bestiary:{top:e,species:t,under:n},kind:r})=>{let{t:i}=s([`pages`,`enums`]),a=`pages:yearInReview.bestiary.${r}`;return(0,B.jsxs)(`article`,{className:`tome-bestiary`,children:[(0,B.jsx)(`p`,{className:`tome-bestiary-kicker`,children:i(`${a}.heading`)}),(0,B.jsx)(`h3`,{className:`tome-bestiary-name`,children:t.name}),(0,B.jsx)(`p`,{className:`tome-bestiary-kills`,children:i(`${a}.count`,{value:U(e.count)})}),(0,B.jsx)(`img`,{className:`tome-bestiary-portrait`,src:t.image,alt:i(`enums:career.${e.item}`),width:256,height:256}),(0,B.jsx)(Te,{paragraphs:n})]})},De=({others:e,kind:t})=>{let{t:n}=s([`pages`]),r=`pages:yearInReview.bestiary.${t}`;return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`img`,{className:`tome-diamonds`,src:`/images/tome/diamonds.png`,alt:``}),(0,B.jsxs)(`table`,{className:`year-in-review-table tome-bestiary-tasks`,children:[(0,B.jsx)(`thead`,{children:(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`th`,{children:n(`${r}.also`)}),(0,B.jsx)(`th`,{className:`has-text-right`,children:n(`${r}.countColumn`)})]})}),(0,B.jsx)(`tbody`,{children:e.map(e=>(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{children:(0,B.jsxs)(`span`,{className:`tome-bestiary-career`,children:[(0,B.jsx)(`img`,{src:g(e.item),alt:``,width:32,height:32}),ge[e.item].name]})}),(0,B.jsx)(`td`,{className:`has-text-right`,children:U(e.count)})]},e.item))})]})]})},Oe=(e,t,n=`hunted`)=>{let{after:r,others:i,species:a}=e,o=Ce(r)<=Se,s=[{id:n,title:t,content:(0,B.jsx)(Ee,{bestiary:e,kind:n})}];return(r.length>0||o&&i.length>0)&&s.push({id:`${n}-lore`,title:a.name,content:(0,B.jsxs)(`div`,{className:`tome-bestiary`,children:[(0,B.jsx)(Te,{paragraphs:r}),o&&i.length>0&&(0,B.jsx)(De,{others:i,kind:n})]})}),!o&&i.length>0&&s.push({id:`${n}-more`,title:a.name,content:(0,B.jsx)(`div`,{className:`tome-bestiary`,children:(0,B.jsx)(De,{others:i,kind:n})})}),s},ke=/^(\p{L}+?)(?=[0-9A-F]*\d)[0-9A-F]{8}$/u,G=e=>ke.exec(e)?.[1]??e,K=`pages:yearInReview.sieges`,Ae=({sieges:e,account:t})=>{let{t:n}=s([`pages`]),{finest:r}=e;return(0,B.jsxs)(h,{as:`article`,heading:n(`${K}.title`),headingLevel:`h3`,className:`year-in-review-card tome-sieges`,children:[(0,B.jsx)(`p`,{className:`year-in-review-big`,children:U(e.fought)}),(0,B.jsx)(`p`,{className:`year-in-review-big-caption`,children:n(`${K}.caption`,{count:e.fought})}),(0,B.jsxs)(`dl`,{className:`year-in-review-facts`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:n(`${K}.won`)}),(0,B.jsx)(`dd`,{children:U(e.won)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:n(`${K}.lost`)}),(0,B.jsx)(`dd`,{children:U(e.lost)})]}),e.cities.map(e=>(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:e.name}),(0,B.jsx)(`dd`,{children:U(e.count)})]},e.name))]}),r&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`h4`,{className:`year-in-review-subheading`,children:n(`${K}.finest`)}),(0,B.jsxs)(`p`,{className:`year-in-review-lead`,children:[(0,B.jsx)(u,{to:`/scenario/${r.id}`,children:n(`${K}.when`,{city:r.city,date:y(new Date(r.startTime),`d MMMM`)})}),` · `,n(r.won?`${K}.victory`:`${K}.defeat`)]}),(0,B.jsxs)(`dl`,{className:`year-in-review-facts`,children:[t&&(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:n(`${K}.character`)}),(0,B.jsxs)(`dd`,{className:`tome-sieges-character`,children:[(0,B.jsx)(`img`,{className:`year-in-review-career`,src:g(r.character.career),alt:``,width:24,height:24}),G(r.character.name)]})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:n(`pages:yearInReview.slain`)}),(0,B.jsx)(`dd`,{children:U(r.kills)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:n(`pages:yearInReview.deaths`)}),(0,B.jsx)(`dd`,{children:U(r.deaths)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:n(`${K}.deeds.${r.deed}`)}),(0,B.jsx)(`dd`,{children:W(r.value)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:n(`${K}.place.${r.deed}`)}),(0,B.jsx)(`dd`,{children:n(`${K}.placeOf`,{rank:r.rank,count:r.side})})]})]})]})]})},q=`pages:yearInReview.liveEvents`,je=(e,t)=>{let n=new Date(e),r=new Date(t);return y(n,`yyyyMMdd`)===y(r,`yyyyMMdd`)?y(n,`d MMM`):n.getMonth()===r.getMonth()?`${y(n,`d`)}–${y(r,`d MMM`)}`:`${y(n,`d MMM`)}–${y(r,`d MMM`)}`},Me=(e,t)=>{let n=e.filter(e=>e!=null);if(n.length===0)return`–`;let r=n.filter(e=>e.completed).length;return t(`${q}.completedOf`,{done:r,count:n.length})},Ne=(e,t)=>e==null?`–`:t(`${q}.stages`,{reached:e.reached,count:e.stages}),Pe=({events:e,account:t,now:n,t:r})=>(0,B.jsxs)(`table`,{className:`table is-fullwidth is-narrow year-in-review-table tome-live-events`,children:[(0,B.jsx)(`thead`,{children:(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`th`,{children:r(`${q}.event`)}),(0,B.jsx)(`th`,{children:r(`${q}.when`)}),(0,B.jsx)(`th`,{className:`has-text-right`,children:r(t?`${q}.completed`:`${q}.reached`)})]})}),(0,B.jsx)(`tbody`,{children:e.map(({event:e,progress:i})=>{let a=i.some(e=>e?.completed);return(0,B.jsxs)(`tr`,{className:a?`is-completed`:void 0,children:[(0,B.jsx)(`td`,{children:e.name}),(0,B.jsx)(`td`,{className:`tome-live-events-when`,children:je(e.startTime,e.endTime)}),(0,B.jsx)(`td`,{className:`tome-live-events-count`,children:Date.parse(e.startTime)>n?r(`${q}.toCome`):t?Me(i,r):Ne(i[0]??null,r)})]},e.id)})})]}),Fe=(e,{account:t,year:n,now:r=Date.now()},i)=>{let a=i(`${q}.title`),o=t?`account`:void 0,s=e.filter(({progress:e})=>e.some(e=>e?.completed)).length,c=[e.slice(0,13)];for(let t=13;t<e.length;t+=17)c.push(e.slice(t,t+17));return c.map((c,l)=>({id:l===0?`live-events`:`live-events-${l+1}`,title:a,content:l===0?(0,B.jsxs)(h,{as:`article`,heading:a,headingLevel:`h3`,className:`year-in-review-card`,children:[(0,B.jsx)(`p`,{className:`year-in-review-lead`,children:e.length===0?i(`${q}.none`,{year:n}):i(`${q}.lead`,{context:o,done:s,count:e.length})}),c.length>0&&(0,B.jsx)(Pe,{events:c,account:t,now:r,t:i})]}):(0,B.jsx)(Pe,{events:c,account:t,now:r,t:i})}))},Ie={2e3:`zone_030`,2001:`zone_031`,2002:`zone_008`,2003:`zone_036`,2004:`zone_009`,2005:`zone_005`,2006:`zone_005`,2007:`zone_037`,2008:`zone_004`,2011:`zone_002`,2012:`zone_162`,2014:`zone_045`,2016:`zone_047`,2051:`zone_031`,2052:`zone_031`,2053:`zone_008`,2054:`zone_008`,2100:`zone_106`,2101:`zone_101`,2102:`zone_132`,2103:`zone_102`,2104:`zone_103`,2106:`zone_105`,2107:`zone_137`,2108:`zone_138`,2109:`zone_109`,2110:`zone_161`,2111:`zone_162`,2122:`zone_141`,2136:`zone_411`,2152:`zone_103`,2153:`zone_103`,2154:`zone_109`,2155:`zone_109`,2200:`zone_230`,2202:`zone_232`,2203:`zone_236`,2204:`zone_234`,2205:`zone_235`,2207:`zone_237`,2251:`zone_237`,2252:`zone_237`,2400:`zone_274`,2401:`zone_414`},Le={1:`zone_001`,2:`zone_002`,3:`zone_003`,4:`zone_004`,5:`zone_005`,6:`zone_006`,7:`zone_007`,8:`zone_008`,9:`zone_009`,10:`zone_010`,11:`zone_011`,26:`zone_005`,27:`zone_005`,61:`zone_061`,62:`zone_062`,100:`zone_100`,101:`zone_101`,102:`zone_102`,103:`zone_103`,104:`zone_104`,105:`zone_105`,106:`zone_106`,107:`zone_107`,108:`zone_108`,109:`zone_109`,110:`zone_109`,120:`zone_105`,161:`zone_161`,162:`zone_162`,200:`zone_200`,201:`zone_201`,202:`zone_202`,203:`zone_203`,204:`zone_203`,205:`zone_205`,206:`zone_206`,207:`zone_207`,208:`zone_208`,209:`zone_209`,210:`zone_209`,220:`zone_220`},Re={36:`zone_036`,37:`zone_037`,50:`zone_050`,60:`zone_060`,63:`zone_060`,64:`zone_060`,65:`zone_060`,66:`zone_060`,152:`zone_169`,153:`zone_169`,155:`zone_155`,156:`zone_155`,160:`zone_160`,163:`zone_160`,164:`zone_160`,165:`zone_160`,166:`zone_160`,169:`zone_169`,173:`zone_155`,176:`zone_176`,196:`zone_196`,260:`zone_260`},ze={Ç:128,È:138,Ä:142,É:144,Ö:153,Ü:154,Á:160,Í:161,Ó:162,Ú:163,Ñ:165,"¿":168,"¡":173},Be=e=>{let t=e.toUpperCase(),n=/^[A-Z]$/.test(t)?t.charCodeAt(0):ze[t];return n==null?null:`/images/tome/initials/${2e4+n}.png`},Ve=({children:e})=>{let t=e.charAt(0),n=Be(t);return n==null?(0,B.jsx)(`p`,{children:e}):(0,B.jsxs)(`p`,{children:[(0,B.jsx)(`img`,{className:`tome-initial`,src:n,alt:``}),(0,B.jsx)(`span`,{className:`is-sr-only`,children:t}),e.slice(1)]})},J=`pages:yearInReview.warStory`,He=`/images/maps/icons/skull_red.png`,Ue=e=>b(e.career)===`order`?`/images/maps/icons/map/OrderPlayer.webp`:`/images/maps/icons/map/DestructionPlayer.webp`,We=({zoneId:e,label:t,pins:n})=>{let[r,i]=(0,z.useState)(!1);return r?null:(0,B.jsx)(`figure`,{className:`tome-map`,children:(0,B.jsxs)(`div`,{className:`tome-map-display`,children:[(0,B.jsx)(`img`,{src:`/images/maps/${e}.webp`,alt:t,onError:()=>i(!0)}),n.map(({point:e,icon:t},n)=>(0,B.jsx)(`img`,{className:`tome-map-pin`,src:t,alt:``,style:{left:`${e.left}%`,top:`${e.top}%`}},n))]})})},Ge=()=>{let{i18n:e}=s();return t=>new Intl.DateTimeFormat(e.language,{weekday:`long`,day:`numeric`,month:`long`,hour:`2-digit`,minute:`2-digit`}).format(t)},Ke=({character:e})=>(0,B.jsx)(u,{to:`/character/${e.id}`,children:G(e.name)}),qe=({character:e})=>{let{t}=s([`enums`]),n=t(`enums:career.${e.career}`);return(0,B.jsxs)(`span`,{className:`tome-story-name`,children:[(0,B.jsx)(Ke,{character:e}),(0,B.jsx)(`img`,{src:g(e.career),alt:n,title:n})]})},Je=({foe:e})=>{let{t}=s([`pages`,`enums`]),n=t(`enums:career.${e.character.career}`);return(0,B.jsx)(`div`,{className:`year-in-review-spotlight tome-story-foe`,children:(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`span`,{className:`tome-story-name`,children:[(0,B.jsx)(`img`,{src:g(e.character.career),alt:n,title:n}),(0,B.jsx)(u,{className:`year-in-review-spotlight-name`,to:`/character/${e.character.id}`,children:G(e.character.name)})]}),(0,B.jsx)(`span`,{className:`year-in-review-spotlight-count`,children:t(`pages:yearInReview.tome.characterLine`,{level:e.level,career:n,renown:e.renownRank})}),e.guild&&(0,B.jsx)(u,{className:`year-in-review-spotlight-count`,to:`/guild/${e.guild.id}`,children:e.guild.name})]})})},Ye=({title:e,children:t})=>(0,B.jsx)(h,{as:`article`,heading:e,headingLevel:`h3`,className:`year-in-review-card tome-story`,children:t}),Xe=({title:e,year:t,server:n})=>{let{t:r}=s([`pages`]),i=`${J}.prologue`;return(0,B.jsxs)(Ye,{title:e,children:[(0,B.jsx)(`div`,{className:`tome-story-prologue`,children:(0,B.jsx)(Ve,{children:r(`${i}.opening`,{year:t})})}),n&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`p`,{className:`tome-story-where`,children:r(`${i}.server`)}),(0,B.jsxs)(`dl`,{className:`year-in-review-facts tome-story-facts`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:r(`${i}.kills`)}),(0,B.jsx)(`dd`,{children:U(n.kills)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:r(`${i}.scenarios`)}),(0,B.jsx)(`dd`,{children:U(n.scenarios)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:r(`${i}.dungeonRuns`)}),(0,B.jsx)(`dd`,{children:U(n.dungeonRuns)})]})]})]})]})},Ze=({first:e,account:t})=>{let{t:n}=s([`pages`]),r=t?`account`:void 0;return(0,B.jsxs)(`div`,{className:`tome-story-prologue is-facing`,children:[(0,B.jsx)(Ve,{children:n(`${J}.prologue.yours`,{context:r})}),(0,B.jsx)(`p`,{children:n(`${J}.prologue.${e}`,{context:r})})]})},Qe=3,$e=({title:e,kill:t,side:n,account:r})=>{let{t:i}=s([`pages`]),a=Ge(),o=`${J}.${n}`,c=n===`kill`?t.victim:t.attacker,l=n===`kill`?t.attacker:t.victim,{place:d}=t,f=t.scenario?.name??d?.zoneName,p=t.others.slice(0,Qe),m=[...r&&l?[{label:i(`${o}.who`),value:(0,B.jsx)(qe,{character:l.character})}]:[],...c?[{label:i(`${J}.with`),value:t.ability?(0,B.jsxs)(`span`,{className:`tome-story-ability`,children:[t.ability.name,t.ability.iconUrl&&(0,B.jsx)(`img`,{src:t.ability.iconUrl,alt:``})]}):i(`${J}.auto`)}]:[],...p.length>0?[{label:i(`${o}.others`),value:p.map((e,t)=>(0,B.jsxs)(`span`,{children:[t>0&&`, `,(0,B.jsx)(Ke,{character:e})]},e.id))}]:[]];return(0,B.jsxs)(Ye,{title:e,children:[(0,B.jsx)(u,{className:`tome-story-when`,to:`/kill/${t.id}`,title:i(`${J}.readKill`),children:a(t.time)}),d&&(0,B.jsx)(We,{zoneId:d.zoneId,label:f??``,pins:d.point?[{point:d.point,icon:He}]:[]},d.zoneId),f&&(0,B.jsx)(`p`,{className:`tome-story-where`,children:f}),c?(0,B.jsx)(Je,{foe:c}):(0,B.jsx)(`p`,{className:`year-in-review-empty`,children:i(`${o}.noPlayer`)}),m.length>0&&(0,B.jsx)(`dl`,{className:`year-in-review-facts tome-story-facts`,children:m.map(({label:e,value:t})=>(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:e}),(0,B.jsx)(`dd`,{children:t})]},e))})]})},et=e=>e==null?`unknown`:e?`won`:`lost`,tt=({title:e,scenario:t,account:n})=>{let{t:r}=s([`pages`]),i=Ge(),a=`${J}.scenario`,{place:o}=t,c=o?[...o.deaths.map(e=>({point:e,icon:Ue(t.character)})),...o.kills.map(e=>({point:e,icon:He}))]:[],l=t.minutes==null?null:Math.max(1,Math.round(t.minutes)),d=[...n?[{label:r(`${a}.who`),value:(0,B.jsx)(qe,{character:t.character})}]:[],{label:r(`${a}.kills`),value:U(t.kills)},{label:r(`${a}.deaths`),value:U(t.deaths)},{label:r(`${a}.damage`),value:W(t.damage)},{label:r(`${a}.healing`),value:W(t.healing)}];return(0,B.jsxs)(Ye,{title:e,children:[(0,B.jsx)(u,{className:`tome-story-when`,to:`/scenario/${t.id}`,title:r(`${a}.read`),children:i(t.start)}),o&&(0,B.jsx)(We,{zoneId:o.zoneId,label:t.name,pins:c},o.zoneId),(0,B.jsx)(`p`,{className:`tome-story-where`,children:t.name}),(0,B.jsxs)(`p`,{className:`tome-story-result`,children:[l==null?r(`${a}.${et(t.won)}`):r(`${a}.${et(t.won)}In`,{count:l}),t.score&&(0,B.jsxs)(B.Fragment,{children:[` · `,(0,B.jsx)(`span`,{className:`tome-story-score`,children:r(`${a}.score`,{ours:U(t.score.ours),theirs:U(t.score.theirs)})})]})]}),c.length>0&&(0,B.jsxs)(`p`,{className:`tome-story-legend`,children:[o&&o.kills.length>0&&(0,B.jsxs)(`span`,{children:[(0,B.jsx)(`img`,{src:He,alt:``}),` `,r(`${a}.killedHere`)]}),o&&o.deaths.length>0&&(0,B.jsxs)(`span`,{children:[(0,B.jsx)(`img`,{src:Ue(t.character),alt:``}),` `,r(`${a}.fellHere`)]})]}),(0,B.jsx)(`dl`,{className:`year-in-review-facts tome-story-facts is-numbers`,children:d.map(({label:e,value:t})=>(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:e}),(0,B.jsx)(`dd`,{children:t})]},e))})]})},nt=(e,t,n)=>{let r=n&&Ie[n]||t&&(Le[t]??Re[t])||null;return r&&e?{src:`/images/tome/loading/${r}.webp`,caption:e}:null},rt=(e,{account:t,year:n,server:r},i)=>{let a=[e.firstKill&&{side:`kill`,kill:e.firstKill},e.firstDeath&&{side:`death`,kill:e.firstDeath}].filter(e=>e!=null).toSorted((e,t)=>e.kill.time.getTime()-t.kill.time.getTime()),o=a[0]?.side??(e.firstScenario?`scenario`:null),s=i(`${J}.prologue.title`);return[...o?[{id:`prologue`,title:s,content:(0,B.jsx)(Xe,{title:s,year:n,server:r})},{id:`prologue-yours`,title:s,content:(0,B.jsx)(Ze,{first:o,account:t})}]:[],...a.map(({side:e,kill:n})=>{let r=i(`${J}.${e}.title`);return{id:e===`kill`?`first-kill`:`first-death`,title:r,alone:!0,backdrop:nt(n.scenario?.name??n.place?.zoneName,n.place?.zoneId,n.scenario?.id),content:(0,B.jsx)($e,{title:r,kill:n,side:e,account:t})}}),...e.firstScenario?[{id:`first-scenario`,title:i(`${J}.scenario.title`),alone:!0,backdrop:nt(e.firstScenario.name,e.firstScenario.place?.zoneId,e.firstScenario.scenarioId),content:(0,B.jsx)(tt,{title:i(`${J}.scenario.title`),scenario:e.firstScenario,account:t})}]:[]]},it=(e,t)=>{let{career:n}=t.character;switch(e){case`healingOthers`:return D(n,t)===`healer`;case`protectionOthers`:return x[n]===`Tank`;case`damage`:return x[n]!==`Tank`&&D(n,t)===`damage`;default:return!0}},at=()=>({played:0,deeds:{damage:N(),healingOthers:N(),protectionOthers:N(),deathBlows:N()}}),ot=e=>{let t=at();for(let{entry:n,sides:r}of e){t.played+=1;for(let e of ct)it(e,n)&&k(t.deeds[e],r[e],n[e])}return t},st=e=>{let t=at();for(let n of e){t.played+=n.played;for(let e of ct){let r=t.deeds[e],i=n.deeds[e];r.played+=i.played,r.total+=i.total,r.teamTotal+=i.teamTotal,r.topOnTeam+=i.topOnTeam,r.contested+=i.contested,r.beatEnemyBest+=i.beatEnemyBest}}return t},ct=ne,lt=(e,t)=>e.flatMap(e=>e.battle?[{year:e,value:e.battle.rvr[t]+e.battle.scenarios[t]}]:[]).filter(({value:e})=>e>0).sort((e,t)=>t.value-e.value),ut=e=>e.filter(e=>e.battle==null),dt=e=>e.battle?e.battle.rvr.skirmishes+e.battle.scenarios.skirmishes:e.monthlyBattles?e.monthlyBattles.reduce((e,t)=>e+t,0):null,ft=e=>e.kills+e.deaths+e.scenarios>0||(dt(e)??0)>0,pt=(e,t,n)=>{let r=new Map;for(let n of e)for(let{item:e,count:i}of n){let n=r.get(t(e));n?n.count+=i:r.set(t(e),{item:e,count:i})}return[...r.values()].sort((e,t)=>t.count-e.count).slice(0,n)},mt=(e,t)=>pt(e,e=>e,t),ht=e=>{let t=t=>e.flatMap(e=>{let n=e.entry[t];return n>0?[{scenario:{id:e.id,name:e.name},value:n}]:[]}).sort((e,t)=>t.value-e.value).slice(0,8);return{sides:ot(e),best:{damage:t(`damage`),healingOthers:t(`healingOthers`),protectionOthers:t(`protectionOthers`),deathBlows:t(`deathBlows`)}}},gt=e=>{let t=e.flatMap(e=>e.scenarioGames?[{id:e.character.id,...e.scenarioGames}]:[]);if(t.length<e.length)return{scenarioSides:null,scenarioStats:null};let n=new Set(e.map(e=>e.character.id)),r=t.map(({games:e})=>R(e)),i=e=>r.reduce((t,n)=>t+e(n),0);return{scenarioSides:st(t.map(({games:e})=>ot(e))),scenarioStats:{played:i(e=>e.played),decided:i(e=>e.decided),won:i(e=>e.won),secondsPlayed:i(e=>e.secondsPlayed),medals:i(e=>e.medals),favourite:te(t.flatMap(({games:e})=>e.map(e=>({id:e.scenarioId,name:e.name}))),e=>e.name,3),topAllies:pt(t.map(({allies:e})=>e.filter(({item:e})=>!n.has(e.id))),e=>e.id,5)}}},_t=e=>{let t=e.flatMap(e=>e.dungeonRuns?[e.dungeonRuns]:[]);if(t.length<e.length)return null;let n=t.reduce((e,t)=>e+t.runs.length,0),r=t.reduce((e,t)=>e+t.totalRuns,0);return{...re(t.map(e=>e.runs)),runsFetched:n,totalRuns:r,sampled:n<r}},vt=(e,t,n=null)=>{let r=e.filter(ft).toSorted((e,t)=>(dt(t)??0)-(dt(e)??0)||t.kills-e.kills),i=r.flatMap(e=>e.battle?[e.battle]:[]),a=i.length>0?i.reduce((e,t)=>({rvr:M(e.rvr,t.rvr),scenarios:M(e.scenarios,t.scenarios)}),{rvr:C(),scenarios:C()}):null,o=r.map(dt),s=o.some(e=>e!=null)?o.reduce((e,t)=>e+(t??0),0):null,c=r.every(e=>e.monthlyBattles!=null)?Array.from({length:12},(e,t)=>r.reduce((e,n)=>e+(n.monthlyBattles?.[t]??0),0)):null,l=F(...r.map(e=>e.hourOfWeek)),u=e=>r.reduce((t,n)=>t+e(n),0);return{active:r,idle:e.length-r.length,kills:u(e=>e.kills),soloKills:u(e=>e.soloKills),deaths:u(e=>e.deaths),scenarios:u(e=>e.scenarios),battles:s,battle:a,monthlyBattles:c,victimCareers:mt(r.map(e=>e.victimCareers),4),battlefields:O(mt(r.map(e=>e.zones),1/0),mt(r.map(e=>e.deathZones),1/0)),...I(l,t),killerCareers:n?.killerCareers??null,prey:n?.victims??null,nemeses:n?.killers??null,dungeons:_t(e),...gt(e)}},yt={damage:`damage`,healingOthers:`healing`,protectionOthers:`protection`,deathBlows:`death-blows`},bt=e=>[e,...ct.filter(t=>t!==e)],xt=(e,t)=>e===`deathBlows`?U(t):W(t),St={damage:`pages:yearInReview.role.damage`,healingOthers:`pages:yearInReview.role.healer`,protectionOthers:`pages:yearInReview.role.tank`,deathBlows:`pages:yearInReview.account.deeds.deathBlows`},Ct=(e,t)=>{switch(e){case`healingOthers`:return[[`pages:yearInReview.role.resurrections`,U(t.resurrectionsDone)],[`pages:yearInReview.role.selfHealing`,W(t.healingSelf)]];case`protectionOthers`:return[[`pages:yearInReview.role.damageTaken`,W(t.damageReceived)],[`pages:yearInReview.role.damageTakenPerDeath`,t.deaths>0?W(t.damageReceived/t.deaths):`–`]];case`damage`:return[[`pages:yearInReview.role.scenarioKills`,U(t.kills)]];case`deathBlows`:return[[`pages:yearInReview.role.scenarioKills`,U(t.kills)],[`pages:yearInReview.deaths`,U(t.deaths)]]}},wt=({totals:e,split:t,sides:n,deed:r})=>{let{t:i}=s([`pages`]),[a]=d(),o=`pages:yearInReview.account.deeds`,c=St[r],l=n&&n.deeds[r].played>0?n.deeds[r]:null,f=[...t?[{label:i(`${o}.rvr`),value:xt(r,t.rvr[r])},{label:i(`${o}.scenarios`),value:xt(r,t.scenarios[r])}]:[],...l?[{label:i(`${c}.share`),value:ve(l.total,l.teamTotal)},{label:i(`${c}.beat`),value:ve(l.beatEnemyBest,l.contested)}]:[],...Ct(r,e).map(([e,t])=>({label:i(e),value:t}))],p=e=>{let t=new URLSearchParams(a);return t.set(oe,yt[e]),`?${t.toString()}`};return(0,B.jsxs)(`div`,{className:`tome-rewards`,children:[(0,B.jsx)(`ul`,{className:`tome-rewards-types`,children:ct.map(e=>(0,B.jsx)(`li`,{children:(0,B.jsxs)(u,{className:`tome-rewards-type`,to:p(e),"aria-current":e===r?`true`:void 0,children:[(0,B.jsx)(`img`,{src:`/images/tome/scroll-closed.png`,alt:``}),i(`${o}.${e}.name`)]})},e))}),(0,B.jsxs)(`div`,{className:`tome-rewards-scroll`,children:[(0,B.jsx)(`h3`,{className:`tome-rewards-name`,children:i(`${c}.title`)}),(0,B.jsx)(`img`,{className:`tome-diamonds`,src:`/images/tome/diamonds.png`,alt:``}),(0,B.jsx)(`p`,{className:`year-in-review-big`,children:xt(r,e[r])}),(0,B.jsx)(`p`,{className:`year-in-review-big-caption`,children:i(`${c}.caption`)}),l&&(0,B.jsx)(`p`,{className:`year-in-review-lead`,children:i(`${c}.top`,{top:U(l.topOnTeam),played:U(l.played)})}),(0,B.jsx)(`dl`,{className:`year-in-review-facts`,children:f.map(({label:e,value:t})=>(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:e}),(0,B.jsx)(`dd`,{children:t})]},e))})]})]})},Tt=({rows:e,deed:t,empty:n})=>e.length===0?(0,B.jsx)(`p`,{className:`tome-rewards-empty`,children:n}):(0,B.jsx)(`ol`,{className:`tome-rewards-list`,children:e.map(({key:e,name:n,value:r},i)=>(0,B.jsxs)(`li`,{children:[(0,B.jsxs)(`span`,{className:`tome-rewards-number`,children:[i+1,`:`]}),n,(0,B.jsx)(`span`,{className:`tome-rewards-value`,children:xt(t,r)})]},e))}),Et=(e,t)=>{let{totals:n,scenarios:r}=e,i=e.battle?M(e.battle.rvr,e.battle.scenarios):j(r),a=D(t,i),o=a!==`damage`,s=e.months.every(e=>e.skirmishes!=null),c=o?s&&(n.skirmishes??0)>0?`skirmishes`:`scenarios`:`kills`,l=e.months.map(e=>e[c]??0);return{focus:a,leadsWithRole:o,hasKills:n.kills>=10,monthMetric:c,monthValues:l,peakMonth:A(l),roleTotals:i,kdr:n.deaths>0?n.kills/n.deaths:null}},Dt=e=>e instanceof Error?e:Error(String(e)),Ot=e=>({loaders:e,parts:{},failed:{},progress:{done:0,total:0}}),kt=(e,t)=>{let[n,r]=(0,z.useState)(()=>Ot(e)),i=(0,z.useRef)(null),a=(0,z.useCallback)(t=>{let n=i.current;if(n==null||n.loaders!==e){n&&(n.active=!1);let t={loaders:e,active:!0,promises:new Map,done:0,total:0,context:{get:e=>s(e),expect:e=>{t.total+=e,o()},tick:()=>{t.done+=1,o()}}},a=n=>{t.active&&r(t=>t.loaders===e?n(t):t)},o=()=>a(e=>({...e,progress:{done:t.done,total:t.total}})),s=n=>{let r=t.promises.get(n);if(r)return r;let i=e[n](t.context);return t.promises.set(n,i),i.then(e=>a(t=>({...t,parts:{...t.parts,[n]:e}})),e=>a(t=>({...t,failed:{...t.failed,[n]:Dt(e)}}))),i};n=t,i.current=t,r(t=>t.loaders===e?t:Ot(e))}for(let e of t)n.context.get(e).catch(()=>void 0)},[e]),o=t.join(`,`);(0,z.useEffect)(()=>{a(o.split(`,`))},[a,o]),(0,z.useEffect)(()=>()=>{i.current&&(i.current.active=!1),i.current=null},[]);let s=n.loaders===e?n:Ot(e);return{parts:s.parts,failed:s.failed,progress:s.progress,request:a}},At=(e,t)=>{let[n,r]=(0,z.useState)([]),i=(0,z.useCallback)(e=>{r(t=>{let n=e.filter(e=>!t.includes(e));return n.length>0?[...t,...n]:t})},[]),a=[...new Set(n.flatMap(e))].join(`,`);return(0,z.useEffect)(()=>{a&&t(a.split(`,`))},[a,t]),i},jt=4,Mt=[`damage`,`healing`,`protection`],Nt=t`
  query GetYearInReviewCitySieges(
    $where: ScenarioRecordFilterInput!
    $after: String
  ) {
    scenarios(where: $where, first: 50, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        id
        startTime
        winner
        scenario {
          name
        }
        scoreboardEntries {
          team
          kills
          deaths
          damage
          healing
          protection
          character {
            id
            name
            career
          }
        }
      }
    }
  }
`,Pt=10,Ft=(e,t)=>{let n=new Set(t),r=0,i=new Map,a=null,o=0;for(let t of e){let e=t.scoreboardEntries.find(e=>n.has(e.character.id));if(!e)continue;o+=1;let s=t.winner===e.team;s&&(r+=1);let c=t.scenario.name;i.set(c,(i.get(c)??0)+1);let l=t.scoreboardEntries.filter(t=>t.team===e.team);for(let n of Mt){let r=e[n];if(r<=0)continue;let i=1+l.filter(e=>e[n]>r).length;(!a||s&&!a.won||s===a.won&&(i<a.rank||i===a.rank&&r>a.value))&&(a={id:t.id,startTime:t.startTime,city:c,won:s,character:e.character,kills:e.kills,deaths:e.deaths,deed:n,value:r,rank:i,side:l.length})}}return o===0?null:{fought:o,won:r,lost:o-r,cities:[...i].map(([e,t])=>({name:e,count:t})).toSorted((e,t)=>t.count-e.count||e.name.localeCompare(t.name)),finest:a}},It=async(e,t,n)=>{let r={queueType:{eq:jt},startTime:{gte:new Date(Date.UTC(t,0,1)).toISOString(),lt:new Date(Date.UTC(t+1,0,1)).toISOString()},scoreboardEntries:{some:{characterId:{in:[...n]}}}},i=[],a=null;for(let t=0;t<Pt;t+=1){let t=(await e.query({query:Nt,variables:{where:r,after:a}})).data?.scenarios;if(!t)throw Error(`The city sieges were not loaded`);if(i.push(...t.nodes??[]),!t.pageInfo.hasNextPage)break;a=t.pageInfo.endCursor??null}return Ft(i,n)},Lt=t`
  query GetYearInReviewLiveEvents($from: DateTime!, $to: DateTime!) {
    liveEvents(from: $from, to: $to) {
      id
      name
      startTime
      endTime
    }
  }
`,Rt=t`
  query GetYearInReviewCharacterLiveEvents($id: ID!) {
    me {
      character(id: $id) {
        liveEvents {
          liveEvent {
            id
          }
          lastProgressedAt
          stages {
            reached
          }
        }
      }
    }
  }
`,zt=100,Bt=new Set([4,5,6,8,9,10,11,12,13,14,15,16,17,18,19,20,21,24,25,29,32,33,43,45,46,47,48,49,51,52,58,60,61,62,64,66]),Y=e=>Date.parse(e),Vt=4,Ht=async(e,t,n)=>{let r=new Date(Date.UTC(t,0,1)).toISOString(),i=new Date(Date.UTC(t+1,0,1)).toISOString(),{data:a}=await e.query({query:Lt,variables:{from:r,to:i}});if(!a?.liveEvents)throw Error(`The live events were not loaded`);let o=a.liveEvents.filter(e=>Number(e.id)<zt&&!Bt.has(Number(e.id))&&Y(e.startTime)>=Y(r)&&Y(e.startTime)<Y(i)).toSorted((e,t)=>Y(e.startTime)-Y(t.startTime)),s=[];for(let t=0;t<n.length;t+=Vt)s.push(...await Promise.all(n.slice(t,t+Vt).map(async t=>{let{data:n}=await e.query({query:Rt,variables:{id:t},context:{auth:!0},fetchPolicy:`network-only`}),r=n?.me.character?.liveEvents;if(!r)throw Error(`A character was not loaded`);let a=new Map(o.map(e=>[e.id,e.startTime])),s=new Map;for(let e of r){let t=a.get(e.liveEvent.id),n=e.lastProgressedAt;if(t==null||n==null||Y(n)<Y(t)||Y(n)>=Y(i))continue;let r=e.stages.filter(e=>e.reached).length;s.set(e.liveEvent.id,{reached:r,stages:e.stages.length,completed:e.stages.length>0&&e.stages.at(-1)?.reached===!0})}return s})));return o.map(e=>({event:e,progress:s.map(t=>t.get(e.id)??null)}))},Ut=t`
  query GetYearInReviewServerKills($from: DateTime!, $to: DateTime!) {
    killsSeries(from: $from, to: $to) {
      total
    }
  }
`,Wt=t`
  query GetYearInReviewServerYear(
    $scenarios: ScenarioRecordFilterInput!
    $runs: InstanceRunFilterInput!
  ) {
    scenarios(where: $scenarios, first: 0) {
      totalCount
    }
    instanceRuns(where: $runs, first: 0) {
      totalCount
    }
  }
`,Gt=[`63`,`64`,`65`,`66`,`163`,`164`,`165`,`166`,`152`,`153`,`155`,`156`],Kt=4,qt=(e,t)=>({gte:e.toISOString(),lt:t.toISOString()}),Jt=async(e,t)=>{let n=Array.from({length:12},(e,n)=>qt(new Date(Date.UTC(t,n,1)),new Date(Date.UTC(t,n+1,1)))),r=qt(new Date(Date.UTC(t,0,1)),new Date(Date.UTC(t+1,0,1))),i=e.query({query:Wt,variables:{scenarios:{startTime:r},runs:{start:r,completed:{eq:!0},instanceId:{nin:Gt}}}}),a=0;for(let t=0;t<n.length;t+=Kt){let r=await Promise.all(n.slice(t,t+Kt).map(async t=>{let{data:n}=await e.query({query:Ut,variables:{from:t.gte,to:t.lt}}),r=n?.killsSeries;if(r==null)throw Error(`The kills were not counted`);return r.reduce((e,t)=>e+t.total,0)}));a+=r.reduce((e,t)=>e+t,0)}let{data:o}=await i,s=o?.scenarios?.totalCount,c=o?.instanceRuns?.totalCount;if(s==null||c==null)throw Error(`The scenarios and dungeon runs were not counted`);return{kills:a,scenarios:s,dungeonRuns:c}},Yt=t`
  fragment WarStoryKill on Kill {
    id
    time
    position {
      zoneId
      x
      y
      zone {
        name
      }
      mapSetup {
        nwCornerX
        nwCornerY
        seCornerX
        seCornerY
      }
    }
    scenario {
      id
      name
    }
    victim {
      level
      renownRank
      character {
        id
        name
        career
      }
      guild {
        id
        name
      }
    }
    attackers {
      damagePercent
      level
      renownRank
      character {
        id
        name
        career
      }
      guild {
        id
        name
      }
    }
    deathblow {
      id
    }
    damageSources {
      __typename
      ... on PlayerKillDamage {
        attacker {
          id
        }
        abilities {
          ability {
            name
            iconUrl
          }
          damageAmount
        }
      }
    }
  }
`,Xt=t`
  query GetYearInReviewWarStory(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
    $scenarios: ScenarioRecordFilterInput!
  ) {
    firstKill: kills(last: 1, where: $kills) {
      nodes {
        ...WarStoryKill
      }
    }
    firstDeath: kills(last: 1, where: $deaths) {
      nodes {
        ...WarStoryKill
      }
    }
    firstScenario: scenarios(last: 1, where: $scenarios) {
      nodes {
        id
        startTime
        endTime
        winner
        points
        scenario {
          id
          name
          zone {
            id
            name
          }
        }
        scoreboardEntries {
          team
          kills
          deaths
          deathBlows
          damage
          healing
          protection
          character {
            id
            name
            career
          }
        }
      }
    }
  }

  ${Yt}
`,Zt=t`
  fragment WarStorySpot on Kill {
    position {
      zoneId
      x
      y
      mapSetup {
        nwCornerX
        nwCornerY
        seCornerX
        seCornerY
      }
    }
  }
`,Qt=t`
  query GetYearInReviewScenarioSpots(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
  ) {
    kills(first: 50, where: $kills) {
      nodes {
        ...WarStorySpot
      }
    }
    deaths: kills(first: 50, where: $deaths) {
      nodes {
        ...WarStorySpot
      }
    }
  }

  ${Zt}
`,$t=(e,t,n)=>{let r=n.seCornerX-n.nwCornerX,i=n.seCornerY-n.nwCornerY;if(r<=0||i<=0)return null;let a=(e-n.nwCornerX)/r*100,o=(t-n.nwCornerY)/i*100;return a>=0&&a<=100&&o>=0&&o<=100?{left:a,top:o}:null},en=e=>({character:e.character,level:e.level,renownRank:e.renownRank,guild:e.guild??null}),tn=(e,t)=>{let[n]=e.damageSources.flatMap(e=>e.__typename===`PlayerKillDamage`&&e.attacker?.id===t?e.abilities:[]).toSorted((e,t)=>t.damageAmount-e.damageAmount);return n?.ability?.name?{name:n.ability.name,iconUrl:n.ability.iconUrl??null}:null},nn=(e,t,n)=>{let r=e.attackers.toSorted((e,t)=>t.damagePercent-e.damagePercent),i=n===`kill`?r.find(e=>t.includes(e.character.id)):r.find(t=>t.character.id===e.deathblow?.id)??r[0],{position:a}=e;return{id:e.id,time:new Date(e.time),place:a?{zoneId:a.zoneId,zoneName:a.zone?.name??null,point:a.mapSetup?$t(a.x,a.y,a.mapSetup):null}:null,scenario:e.scenario??null,victim:{character:e.victim.character,level:e.victim.level,renownRank:e.victim.renownRank,guild:e.victim.guild??null},attacker:i?en(i):null,ability:i?tn(e,i.character.id):null,others:r.filter(e=>e!==i).map(e=>e.character)}},rn=(e,t)=>{if(!Array.isArray(e)||e.length!==2)return null;let[n,r]=e.map(Number);return!Number.isFinite(n)||!Number.isFinite(r)?null:t===0?{ours:n,theirs:r}:t===1?{ours:r,theirs:n}:null},an=(e,t)=>e.scoreboardEntries.find(e=>t.includes(e.character.id)),on=(e,t,n)=>{let r=an(e,t);if(!r)return null;let i=new Date(e.startTime),a=e.endTime?new Date(e.endTime):null,o=e.scenario.zone,s=[...n?.kills??[],...n?.deaths??[]],c=s.find(e=>e.position?.mapSetup)?.position?.mapSetup,l=o?.id??s.find(e=>e.position)?.position?.zoneId,u=e=>c?e.flatMap(({position:e})=>{let t=e&&e.zoneId===l?$t(e.x,e.y,c):null;return t?[t]:[]}):[];return{id:e.id,scenarioId:e.scenario.id,name:e.scenario.name,start:i,minutes:a?(a.getTime()-i.getTime())/6e4:null,won:e.winner===0||e.winner===1?e.winner===r.team:null,score:rn(e.points,r.team),character:r.character,kills:r.kills,deaths:r.deaths,deathBlows:r.deathBlows,damage:r.damage,healing:r.healing,place:l?{zoneId:l,zoneName:o?.name??null,kills:u(n?.kills??[]),deaths:u(n?.deaths??[])}:null}},sn=e=>e.length===1?{eq:e[0]}:{in:[...e]},cn=async(e,t,n)=>{let r=new Date(t.startTime),i=t.endTime?new Date(t.endTime):new Date(r.getTime()+18e5),a={scenarioId:{eq:t.scenario.id},time:{gte:r.toISOString(),lte:i.toISOString()}},{data:o}=await e.query({query:Qt,variables:{kills:{...a,killerCharacterId:{eq:n}},deaths:{...a,victimCharacterId:{eq:n}}}});return{kills:o?.kills?.nodes??[],deaths:o?.deaths?.nodes??[]}},ln=async(e,t,n)=>{let r={gte:new Date(Date.UTC(n,0,1)).toISOString(),lt:new Date(Date.UTC(n+1,0,1)).toISOString()},i=sn(t),{data:a}=await e.query({query:Xt,variables:{kills:{killerCharacterId:i,time:r},deaths:{victimCharacterId:i,time:r},scenarios:{startTime:r,scoreboardEntries:{some:{characterId:i}}}}}),o=a?.firstKill?.nodes?.at(-1),s=a?.firstDeath?.nodes?.at(-1),c=a?.firstScenario?.nodes?.at(-1),l=c?an(c,t):void 0,u=c&&l?await cn(e,c,l.character.id).catch(()=>null):null;return{firstKill:o?nn(o,t,`kill`):null,firstDeath:s?nn(s,t,`death`):null,firstScenario:c?on(c,t,u):null}},un=2,dn=`killboard-year-in-review`,fn=`parts`,pn=e=>new Promise((t,n)=>{e.addEventListener(`success`,()=>t(e.result)),e.addEventListener(`error`,()=>n(e.error??Error(`Failed`)))}),mn=null,hn=()=>mn??=new Promise((e,t)=>{let n=indexedDB.open(dn,1);n.addEventListener(`upgradeneeded`,()=>{n.result.createObjectStore(fn)}),n.addEventListener(`success`,()=>e(n.result)),n.addEventListener(`error`,()=>t(n.error??Error(`The parts were not opened`))),n.addEventListener(`blocked`,()=>t(Error(`The parts were not opened`)))}).catch(e=>{throw mn=null,e}),gn={get:async e=>{if(typeof indexedDB<`u`)try{return await pn((await hn()).transaction(fn,`readonly`).objectStore(fn).get(e))}catch{return}},set:async(e,t)=>{if(typeof indexedDB<`u`)try{await pn((await hn()).transaction(fn,`readwrite`).objectStore(fn).put(t,e))}catch{}}},_n=e=>e!=null&&(!Array.isArray(e)||e.every(e=>e!=null)),vn=(e,{key:t,store:n=gn,complete:r={},now:i=Date.now})=>{let a={};for(let o of Object.keys(e)){let s=`v${un}:${t}:${o}`,c=r[o];a[o]=async t=>{let r=await n.get(s);if(r&&i()-r.savedAt<432e5)return r.value;let a=await e[o](t);return _n(a)&&(c?.(a)??!0)&&n.set(s,{savedAt:i(),value:a}),a}}return a},yn=t`
  query GetCharacterYearInReviewMonth(
    $kills: KillFilterInput!
    $soloKills: KillFilterInput!
    $deaths: KillFilterInput!
    $scenarios: ScenarioRecordFilterInput!
  ) {
    kills: kills(where: $kills, first: 0) {
      totalCount
    }
    soloKills: kills(where: $soloKills, first: 0) {
      totalCount
    }
    deaths: kills(where: $deaths, first: 0) {
      totalCount
    }
    scenarios: scenarios(where: $scenarios, first: 0) {
      totalCount
    }
  }
`,bn=t`
  query GetCharacterYearInReviewKillCounts(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
  ) {
    kills(where: $kills, first: 0) {
      topVictims(first: 10) {
        count
        character {
          id
          name
          career
        }
      }
      topVictimCareers(first: 4) {
        career
        count
      }
      topVictimGuilds(first: 3) {
        count
        guild {
          id
          name
        }
      }
      topZones(first: 50) {
        zoneId
        count
        zone {
          id
          name
        }
      }
      hourOfWeekHistogram
    }
    deaths: kills(where: $deaths, first: 0) {
      topZones(first: 50) {
        zoneId
        count
        zone {
          id
          name
        }
      }
      hourOfWeekHistogram
    }
  }
`,xn=t`
  query GetCharacterYearInReviewAttackers(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
  ) {
    kills(where: $kills, first: 0) {
      topAttackers(first: 6) {
        count
        character {
          id
          name
          career
        }
      }
    }
    deaths: kills(where: $deaths, first: 0) {
      topAttackers(first: 10) {
        count
        character {
          id
          name
          career
        }
      }
      topAttackerCareers(first: 4) {
        career
        count
      }
    }
  }
`,Sn=t`
  fragment YearInReviewScenarioSide on ScenarioSide {
    teamTotal
    teamBest
    enemyBest
  }
`,Cn=10,wn=t`
  ${Sn}
  query GetCharacterYearInReviewScenarioGames(
    $characterId: ID!
    $from: DateTime!
    $to: DateTime!
    $allies: Int!
  ) {
    character(id: $characterId) {
      id
      scenarioGames(from: $from, to: $to) {
        games {
          scenario {
            id
            startTime
            endTime
            winner
            scenario {
              id
              name
            }
          }
          entry {
            team
            kills
            deaths
            deathBlows
            damage
            healing
            healingOthers
            healingSelf
            protection
            protectionOthers
            damageReceived
            resurrectionsDone
            medals
            character {
              id
              name
              career
            }
          }
          damage {
            ...YearInReviewScenarioSide
          }
          healingOthers {
            ...YearInReviewScenarioSide
          }
          protectionOthers {
            ...YearInReviewScenarioSide
          }
          deathBlows {
            ...YearInReviewScenarioSide
          }
        }
        allies(first: $allies) {
          count
          character {
            id
            name
            career
          }
        }
      }
    }
  }
`,Tn=t`
  fragment YearInReviewBattleTotals on SkirmishScoreboardTotals {
    skirmishes
    kills
    deathBlows
    deaths
    damage
    healingSelf
    healingOthers
    protectionOthers
    damageReceived
    resurrectionsDone
  }
`,En=t`
  ${Tn}
  query GetCharacterYearInReviewBattleMonths(
    $characterId: ID!
    $from: DateTime!
    $to: DateTime!
  ) {
    character(id: $characterId) {
      id
      skirmishMonths(from: $from, to: $to) {
        month
        rvr {
          ...YearInReviewBattleTotals
        }
        scenarios {
          ...YearInReviewBattleTotals
        }
      }
    }
  }
`,Dn=t`
  query GetCharacterYearInReviewInstanceRunPage(
    $characterId: ID!
    $where: InstanceRunFilterInput!
    $after: String
  ) {
    instanceRuns(
      characterId: $characterId
      where: $where
      first: 50
      after: $after
      order: { start: ASC }
    ) {
      totalCount
      nodes {
        id
        instanceId
        start
        end
        completed
        instance {
          id
          name
        }
        encounters {
          encounterId
          completed
          encounter {
            name
          }
        }
        scoreboardEntries {
          character {
            id
          }
          deaths
        }
      }
    }
  }
`,On=t`
  query GetCharacterYearInReviewRunCount(
    $characterId: ID!
    $runs: InstanceRunFilterInput!
  ) {
    runs: instanceRuns(characterId: $characterId, where: $runs, first: 0) {
      totalCount
    }
  }
`,kn=4,An=35e3,X=async(e,t=2)=>{for(let n=1;;n+=1)try{return await e()}catch(e){if(n>=t)throw e}},Z=(e,t)=>new Promise(n=>{let r=setTimeout(()=>n(null),t);e.then(e=>{clearTimeout(r),n(e)},()=>{clearTimeout(r),n(null)})}),jn=async(e,t)=>{let n=Array.from({length:e.length}),r=0;return await Promise.all(Array.from({length:Math.min(kn,e.length)},async()=>{for(;r<e.length;){let i=r++;n[i]=await X(e[i]),t()}})),n},Mn=(e,t)=>{let n=new Date(Date.UTC(e,t??0,1)),r=new Date(Date.UTC(e,t==null?12:t+1,1));return{gte:n.toISOString(),lt:r.toISOString()}},Nn=(e,t)=>e.flatMap(({count:e,character:n})=>n&&n.id!==t?[{item:n,count:e}]:[]),Pn=({games:e,allies:t})=>({games:e.map(({scenario:e,entry:t,...n})=>({id:e.id,scenarioId:e.scenario?.id??null,name:e.scenario?.name??``,startTime:e.startTime,endTime:e.endTime??null,winner:e.winner??null,entry:{team:t.team,kills:t.kills,deaths:t.deaths,deathBlows:t.deathBlows,damage:t.damage,healing:t.healing,healingOthers:t.healingOthers,healingSelf:t.healingSelf,protection:t.protection,protectionOthers:t.protectionOthers,damageReceived:t.damageReceived,resurrectionsDone:t.resurrectionsDone,medals:t.medals,character:t.character},sides:{damage:n.damage,healingOthers:n.healingOthers,protectionOthers:n.protectionOthers,deathBlows:n.deathBlows}})),allies:Nn(t)}),Fn=async(e,t,n)=>{let{gte:r,lt:i}=Mn(n),{data:a}=await X(()=>e.query({query:wn,variables:{characterId:t,from:r,to:i,allies:Cn}})),o=a?.character?.scenarioGames;if(!o)throw Error(`Scenarios are not available`);return Pn(o)},In=async(e,t,n)=>{let{gte:r,lt:i}=Mn(n),{data:a}=await X(()=>e.query({query:En,variables:{characterId:t,from:r,to:i}})),o=a?.character;if(!o)throw Error(`Battles are not available`);let s=Array.from({length:12},()=>0),c=C(),l=C();for(let e of o.skirmishMonths){let t=new Date(e.month).getUTCMonth();s[t]+=e.rvr.skirmishes+e.scenarios.skirmishes,c=M(c,Rn(e.rvr)),l=M(l,Rn(e.scenarios))}return{battle:{rvr:c,scenarios:l},months:s}},Ln=(e,t)=>({id:e.id,instanceId:e.instanceId,instanceName:e.instance.name,start:e.start,end:e.end,completed:e.completed,encounters:e.encounters.map(e=>({encounterId:e.encounterId,name:e.encounter?.name??null,completed:e.completed})),deaths:e.scoreboardEntries.find(e=>e.character.id===t)?.deaths??0}),Rn=e=>({...C(),...e}),zn=e=>({topVictims:[],topVictimCareers:[],topVictimGuilds:[],topZones:[],deathZones:[],...I([],e)}),Bn=(e,t,n)=>{let r=Mn(n),i={killerCharacterId:{eq:t},time:r},a={victimCharacterId:{eq:t},time:r},o={some:{characterId:{eq:t}}},s=({tick:e,expect:t},n)=>(t(1),Z(n,An).then(t=>(e(),t))),c=async()=>{let{data:n}=await X(()=>e.query({query:On,errorPolicy:`all`,variables:{characterId:t,runs:{start:r}}}));return{dungeonRuns:n?.runs?.totalCount??null}},l=n=>e.query({query:Dn,variables:{characterId:t,where:{start:r},after:T(n)}}).then(({data:e})=>e?.instanceRuns);return{cover:async({tick:r,expect:i})=>{i(14);let a=c().then(e=>(r(),e)),s=In(e,t,n).then(e=>(r(),e.months),()=>(r(),null)),l=await jn(Array.from({length:12},(r,i)=>async()=>{let r=Mn(n,i),{data:a}=await e.query({query:yn,variables:{kills:{killerCharacterId:{eq:t},time:r},soloKills:{killerCharacterId:{eq:t},time:r,damagePercent:{eq:100}},deaths:{victimCharacterId:{eq:t},time:r},scenarios:{startTime:r,scoreboardEntries:o}}});return{kills:a?.kills?.totalCount??0,soloKills:a?.soloKills?.totalCount??0,deaths:a?.deaths?.totalCount??0,scenarios:a?.scenarios?.totalCount??0}}),r),u=await s,d=l.map((e,t)=>({...e,skirmishes:u?u[t]:null}));return{months:d,totals:d.reduce((e,t)=>({kills:e.kills+t.kills,soloKills:e.soloKills+t.soloKills,deaths:e.deaths+t.deaths,scenarios:e.scenarios+t.scenarios,skirmishes:e.skirmishes==null||t.skirmishes==null?null:e.skirmishes+t.skirmishes}),{kills:0,soloKills:0,deaths:0,scenarios:0,skirmishes:0}),...await a}},kills:async({tick:t,expect:r})=>{r(1);let{data:o}=await X(()=>e.query({query:bn,variables:{kills:i,deaths:a}}));t();let s=o?.kills,c=o?.deaths?.topZones??[],l={};for(let e of[...s?.topZones??[],...c])e.zone&&(l[e.zoneId]=e.zone.name);return{zoneNames:l,stats:{topVictims:Nn(s?.topVictims??[]),topVictimCareers:(s?.topVictimCareers??[]).map(e=>({item:e.career,count:e.count})),topVictimGuilds:(s?.topVictimGuilds??[]).flatMap(e=>e.guild?[{item:e.guild,count:e.count}]:[]),topZones:(s?.topZones??[]).map(e=>({item:Number(e.zoneId),count:e.count})),deathZones:c.map(e=>({item:Number(e.zoneId),count:e.count})),...I(F(s?.hourOfWeekHistogram??[],o?.deaths?.hourOfWeekHistogram??[]),n)}}},attackers:n=>s(n,e.query({query:xn,variables:{kills:i,deaths:a}}).then(({data:e})=>{if(!e?.kills?.topAttackers||!e.deaths?.topAttackers)throw Error(`Attackers were not counted`);return{companions:Nn(e.kills.topAttackers,t).slice(0,5),nemeses:Nn(e.deaths.topAttackers),topKillerCareers:(e.deaths.topAttackerCareers??[]).map(e=>({item:e.career,count:e.count}))}})),battle:r=>s(r,In(e,t,n).then(({battle:e})=>e)),scenarios:async({get:r,tick:i,expect:a})=>{let{totals:o}=await r(`cover`);if(o.scenarios===0)return{games:[],allies:[]};a(1);let s=await Fn(e,t,n);return i(),s},dungeons:e=>s(e,(async()=>{let n=await X(()=>l(0)),r=n?.totalCount??0,i=ee(r,20).filter(e=>e>0);e.expect(i.length);let a=[n,...await jn(i.map(e=>()=>l(e)),e.tick)].flatMap(e=>(e?.nodes??[]).map(e=>Ln(e,t)));return{...w(a),runsFetched:a.length,totalRuns:r,sampled:a.length<r}})()),warStory:r=>s(r,ln(e,[t],n)),server:t=>s(t,Jt(e,n)),liveEvents:r=>s(r,Ht(e,n,[t])),sieges:r=>s(r,It(e,n,[t]))}},Vn=(t,n)=>{let r=e(),{parts:i,failed:a,progress:o,request:s}=kt((0,z.useMemo)(()=>vn(Bn(r,t,n),{key:`character:${n}:${t}`}),[r,t,n]),[`cover`]);return{data:(0,z.useMemo)(()=>{if(!i.cover)return null;let e=i.scenarios?.games??[];return{...i.cover,year:n,kills:i.kills?.stats??zn(n),attackers:i.attackers??null,scenarios:R(e,i.scenarios?.allies),deeds:ht(e),battle:i.battle??null,dungeons:i.dungeons??null,warStory:i.warStory??null,server:i.server??null,liveEvents:i.liveEvents??null,sieges:i.sieges??null,zoneNames:i.kills?.zoneNames??{}}},[i,t,n]),failed:a,progress:o,request:s,settled:(0,z.useCallback)(e=>e in i||e in a,[i,a])}},Hn=(e,t)=>n=>e<t?`≈ ${U(S(n,e,t))}`:U(n),Q=({title:e,className:t=``,note:n,children:r})=>(0,B.jsxs)(h,{as:`article`,heading:e,headingLevel:`h3`,className:`year-in-review-card ${t}`.trim(),children:[r,n&&(0,B.jsx)(`p`,{className:`year-in-review-note`,children:n})]}),Un=({title:e,progress:t,failed:n=!1})=>{let{t:r}=s([`pages`]);return(0,B.jsx)(Q,{title:e,className:`year-in-review-waiting`,children:n?(0,B.jsx)(`p`,{className:`year-in-review-empty`,children:r(`pages:yearInReview.tome.failed`)}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`p`,{children:r(`pages:yearInReview.loading`)}),(0,B.jsx)(`progress`,{className:`progress is-warning`,value:t.done,max:Math.max(t.total,1)})]})})},Wn=({character:e,count:t,unit:n})=>(0,B.jsxs)(`li`,{className:`year-in-review-rank-row`,children:[(0,B.jsx)(`img`,{className:`year-in-review-career`,src:g(e.career),alt:``,width:24,height:24}),(0,B.jsx)(u,{to:`/character/${e.id}`,children:G(e.name)}),(0,B.jsxs)(`span`,{className:`year-in-review-rank-count`,children:[U(t),` `,n(t)]})]}),Gn=({ranked:e,unit:t,empty:n})=>{if(e.length===0)return(0,B.jsx)(`p`,{className:`year-in-review-empty`,children:n});let[r,...i]=e;return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`div`,{className:`year-in-review-spotlight`,children:[(0,B.jsx)(`img`,{src:g(r.item.career),alt:``,width:48,height:48}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(u,{className:`year-in-review-spotlight-name`,to:`/character/${r.item.id}`,children:G(r.item.name)}),(0,B.jsxs)(`span`,{className:`year-in-review-spotlight-count`,children:[U(r.count),` `,t(r.count)]})]})]}),i.length>0&&(0,B.jsx)(`ol`,{className:`year-in-review-rank-list`,start:2,children:i.map(e=>(0,B.jsx)(Wn,{character:e.item,count:e.count,unit:t},e.item.id))})]})},Kn=({values:e,labels:t,highlight:n})=>{let r=Math.max(1,...e);return(0,B.jsx)(`div`,{className:`year-in-review-bars`,role:`list`,children:e.map((e,i)=>(0,B.jsxs)(`div`,{role:`listitem`,className:`year-in-review-bar${i===n?` is-peak`:``}`,title:`${t[i]}: ${U(e)}`,children:[(0,B.jsx)(`span`,{className:`year-in-review-bar-fill`,style:{height:`${e/r*100}%`}}),(0,B.jsx)(`span`,{className:`year-in-review-bar-label`,children:t[i]})]},t[i]))})},qn={damage:`pages:yearInReview.damage`,healingOthers:`pages:yearInReview.healing`,protectionOthers:`pages:yearInReview.protection`},Jn=({battlefields:e,zoneNames:t,children:n})=>{let{t:r}=s([`pages`]),i=e=>t[e]??`#${e}`;return(0,B.jsxs)(Q,{title:r(`pages:yearInReview.battlefields`),children:[e[0]&&(0,B.jsx)(`p`,{className:`year-in-review-lead`,children:r(`pages:yearInReview.battlefieldLead`,{zone:i(e[0].zone)})}),(0,B.jsx)(`ol`,{className:`year-in-review-rank-list`,children:e.map(e=>(0,B.jsxs)(`li`,{className:`year-in-review-rank-row`,children:[(0,B.jsx)(u,{to:`/zone/${e.zone}`,children:i(e.zone)}),(0,B.jsxs)(`span`,{className:`year-in-review-rank-count`,children:[r(`pages:yearInReview.battlefieldKills`,{count:e.kills,value:U(e.kills)}),`, `,r(`pages:yearInReview.battlefieldDeaths`,{count:e.deaths,value:U(e.deaths)})]})]},e.zone))}),n]})},Yn=(e,t)=>{let n=e[0],r=n&&Le[n.zone];return n&&r?{src:`/images/tome/loading/${r}.webp`,caption:t[n.zone]??`#${n.zone}`}:null},Xn=e=>{let t=e?.id==null?void 0:Ie[e.id];return e&&t?{src:`/images/tome/loading/${t}.webp`,caption:e.name}:null},Zn=e=>{let t=e&&Re[ie(e.id)?.ids[0]??e.id];return e&&t?{src:`/images/tome/loading/${t}.webp`,caption:e.name}:null},Qn=({battle:e,focus:t,scenariosPlayed:n})=>{let{t:r}=s([`pages`]),{rvr:i,scenarios:a}=e,o=E[t],c=i[o]+a[o],l=P.filter(e=>i[e]+a[e]>0);return(0,B.jsxs)(Q,{title:r(`pages:yearInReview.split.title`),children:[c>0&&(0,B.jsx)(`p`,{className:`year-in-review-lead`,children:r(`pages:yearInReview.split.lead.${t}`,{share:ve(i[o],c)})}),(0,B.jsxs)(`div`,{className:`year-in-review-split`,role:`table`,children:[(0,B.jsxs)(`div`,{className:`year-in-review-split-row is-head`,role:`row`,children:[(0,B.jsx)(`span`,{role:`columnheader`}),(0,B.jsx)(`span`,{role:`columnheader`,children:r(`pages:yearInReview.split.rvr`)}),(0,B.jsx)(`span`,{role:`columnheader`,"aria-hidden":!0}),(0,B.jsx)(`span`,{role:`columnheader`,children:r(`pages:yearInReview.split.scenarios`)})]}),l.map(e=>{let t=i[e]+a[e];return(0,B.jsxs)(`div`,{className:`year-in-review-split-row${e===o?` is-lead`:``}`,role:`row`,children:[(0,B.jsx)(`span`,{role:`rowheader`,children:r(qn[e])}),(0,B.jsx)(`span`,{role:`cell`,children:W(i[e])}),(0,B.jsx)(`span`,{role:`cell`,className:`year-in-review-split-bar`,title:`${ve(i[e],t)} / ${ve(a[e],t)}`,children:(0,B.jsx)(`span`,{style:{width:`${i[e]/t*100}%`}})}),(0,B.jsx)(`span`,{role:`cell`,children:W(a[e])})]},e)}),(0,B.jsxs)(`div`,{className:`year-in-review-split-row is-count`,role:`row`,children:[(0,B.jsx)(`span`,{role:`rowheader`,children:r(`pages:yearInReview.split.fought`)}),(0,B.jsx)(`span`,{role:`cell`,children:U(i.skirmishes)}),(0,B.jsx)(`span`,{role:`cell`,"aria-hidden":!0}),(0,B.jsx)(`span`,{role:`cell`,children:U(n)})]}),(0,B.jsxs)(`div`,{className:`year-in-review-split-row is-count`,role:`row`,children:[(0,B.jsx)(`span`,{role:`rowheader`,children:r(`pages:yearInReview.deaths`)}),(0,B.jsx)(`span`,{role:`cell`,children:U(i.deaths)}),(0,B.jsx)(`span`,{role:`cell`,"aria-hidden":!0}),(0,B.jsx)(`span`,{role:`cell`,children:U(a.deaths)})]})]})]})},$n=({scenarios:e,total:t,children:n})=>{let{t:r}=s([`pages`]),i=e.decided>0?e.won/e.decided*100:null;return(0,B.jsxs)(Q,{title:r(`pages:yearInReview.scenarios`),className:`is-wide`,children:[e.favourite[0]&&(0,B.jsxs)(`p`,{className:`year-in-review-lead`,children:[r(`pages:yearInReview.favouriteScenario`),(0,B.jsx)(`br`,{}),r(`pages:yearInReview.favouriteScenarioName`,{name:e.favourite[0].item.name,count:e.favourite[0].count})]}),e.played===0?(0,B.jsx)(`p`,{className:`year-in-review-empty`,children:r(`pages:yearInReview.noScenarios`,{year:L})}):(0,B.jsxs)(`div`,{className:`year-in-review-scenarios`,children:[(0,B.jsxs)(`dl`,{className:`year-in-review-facts`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:r(`pages:yearInReview.played`)}),(0,B.jsx)(`dd`,{children:U(t)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:r(`pages:yearInReview.winRate`)}),(0,B.jsx)(`dd`,{children:i==null?`–`:`${i.toFixed(0)}%`})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:r(`pages:yearInReview.hoursPlayed`)}),(0,B.jsx)(`dd`,{children:U(e.secondsPlayed/3600)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:r(`pages:yearInReview.medals`)}),(0,B.jsx)(`dd`,{children:U(e.medals)})]})]}),(0,B.jsx)(`div`,{className:`year-in-review-scenario-side`,children:n}),(0,B.jsxs)(`div`,{className:`year-in-review-allies`,children:[(0,B.jsx)(`h4`,{className:`year-in-review-subheading`,children:r(`pages:yearInReview.warband`)}),(0,B.jsx)(Gn,{ranked:e.topAllies,unit:e=>r(`pages:yearInReview.scenariosUnit`,{count:e}),empty:r(`pages:yearInReview.none`)})]})]})]})},er=4,tr=e=>{let t=Math.round(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${String(r).padStart(2,`0`)}m`:`${r}m ${String(i).padStart(2,`0`)}s`},nr=({dungeons:e})=>{let{t}=s([`pages`]),n=e.favourite[0],r=e.topBosses[0],i=Hn(e.runsFetched,e.totalRuns),a=e.bossesDefeated>0;return(0,B.jsxs)(Q,{title:t(`pages:yearInReview.dungeons.title`),className:`is-wide`,note:e.sampled?t(`pages:yearInReview.dungeons.sampleNote`,{sampled:U(e.runsFetched),total:U(e.totalRuns)}):null,children:[n&&(0,B.jsxs)(`p`,{className:`year-in-review-lead`,children:[t(`pages:yearInReview.dungeons.favourite`),(0,B.jsx)(`br`,{}),t(`pages:yearInReview.dungeons.favouriteName`,{name:n.item.name,count:n.count,runs:i(n.count)})]}),e.totalRuns===0?(0,B.jsx)(`p`,{className:`year-in-review-empty`,children:t(`pages:yearInReview.dungeons.none`,{year:L})}):(0,B.jsxs)(`div`,{className:`year-in-review-scenarios`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`p`,{className:`year-in-review-big`,children:i(a?e.bossesDefeated:e.cleared)}),(0,B.jsx)(`p`,{className:`year-in-review-big-caption`,children:t(a?`pages:yearInReview.dungeons.bossesDefeated`:`pages:yearInReview.dungeons.clearedCaption`)}),(0,B.jsxs)(`dl`,{className:`year-in-review-facts`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:t(`pages:yearInReview.dungeons.runs`)}),(0,B.jsx)(`dd`,{children:i(e.runs)})]}),a&&(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:t(`pages:yearInReview.dungeons.cleared`)}),(0,B.jsx)(`dd`,{children:i(e.cleared)})]}),a&&(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:t(`pages:yearInReview.dungeons.distinctBosses`)}),(0,B.jsx)(`dd`,{children:U(e.distinctBosses)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:t(`pages:yearInReview.hoursPlayed`)}),(0,B.jsx)(`dd`,{children:i(e.secondsInside/3600)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:t(`pages:yearInReview.deaths`)}),(0,B.jsx)(`dd`,{children:i(e.deaths)})]})]})]}),(0,B.jsxs)(`div`,{className:`year-in-review-scenario-side`,children:[r&&(0,B.jsx)(`p`,{className:`year-in-review-aside`,children:t(`pages:yearInReview.dungeons.topBoss`,{name:r.item,count:r.count,times:i(r.count)})}),e.fastestClears.length>0&&(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`p`,{className:`year-in-review-aside`,children:t(`pages:yearInReview.dungeons.fastest`)}),(0,B.jsx)(`ol`,{className:`year-in-review-rank-list`,children:e.fastestClears.slice(0,er).map(e=>(0,B.jsxs)(`li`,{className:`year-in-review-rank-row`,children:[(0,B.jsx)(u,{to:{pathname:`/instance-run/${e.run.id}`,search:e.segments.length>1?`?runs=${encodeURIComponent(e.segments.map(e=>e.id).join(`,`))}`:``},children:e.dungeon.name}),(0,B.jsx)(`span`,{className:`year-in-review-rank-count`,children:tr(e.seconds)})]},e.dungeon.id))})]})]})]})]})},rr=e=>Array.from({length:12},(t,n)=>new Intl.DateTimeFormat(e,{month:`short`}).format(new Date(Date.UTC(2e3,n,15)))),ir=({skirmishes:e,caption:t,kills:n,deaths:r,soloKills:i,children:a})=>{let{t:o}=s([`pages`]),c=r>0?n/r:null;return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`p`,{className:`year-in-review-big`,children:_e(e)}),(0,B.jsx)(`p`,{className:`year-in-review-big-caption`,children:t}),(0,B.jsxs)(`dl`,{className:`year-in-review-facts`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:o(`pages:yearInReview.slain`)}),(0,B.jsx)(`dd`,{children:U(n)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:o(`pages:yearInReview.deaths`)}),(0,B.jsx)(`dd`,{children:U(r)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:o(`pages:yearInReview.ratio`)}),(0,B.jsx)(`dd`,{children:c==null?`–`:c.toFixed(2)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:o(`pages:yearInReview.soloKills`)}),(0,B.jsx)(`dd`,{children:U(i)})]})]}),a&&(0,B.jsx)(`p`,{className:`year-in-review-aside`,children:a})]})},ar=e=>{let{t}=s([`pages`]);return(0,B.jsx)(Q,{title:t(`pages:yearInReview.account.war`),className:`is-hero`,children:(0,B.jsx)(ir,{...e})})},or=({values:e,metric:t})=>{let{t:n,i18n:r}=s([`pages`]),i=A(e);return(0,B.jsxs)(Q,{title:n(`pages:yearInReview.months`),className:`is-wide`,children:[i!=null&&(0,B.jsx)(`p`,{className:`year-in-review-lead`,children:n(`pages:yearInReview.peakMonth.${t}`,{month:new Intl.DateTimeFormat(r.language,{month:`long`}).format(new Date(Date.UTC(2e3,i,15))),count:e[i],value:U(e[i])})}),(0,B.jsx)(Kn,{values:e,labels:rr(r.language),highlight:i})]})},sr=({hours:e,weekdays:t,fromScenarios:n=!1,note:r})=>{let{t:i,i18n:a}=s([`pages`]),o=A(e),c=A(t);return(0,B.jsxs)(Q,{title:i(`pages:yearInReview.hours`),className:`is-wide`,note:r,children:[o!=null&&(0,B.jsx)(`p`,{className:`year-in-review-lead`,children:i(n?`pages:yearInReview.peakHourScenarios`:`pages:yearInReview.peakHour`,{hour:String(o).padStart(2,`0`),day:c==null?``:new Intl.DateTimeFormat(a.language,{weekday:`long`}).format(new Date(Date.UTC(2e3,0,2+c)))})}),(0,B.jsx)(Kn,{values:e,labels:e.map((e,t)=>String(t).padStart(2,`0`)),highlight:o})]})},cr=({data:e,character:t,back:n,settled:r,failed:i,progress:a,request:o})=>{let{t:c}=s([`pages`,`enums`]),{totals:l,kills:d,attackers:f,scenarios:p}=e,m=r(`battle`)&&e.battle==null?[`battle`,`scenarios`]:[`battle`],g=e=>{switch(e){case`warStory`:return[`warStory`,`server`];case`hours`:return[`kills`,...m,...r(`kills`)&&!d.hours.some(e=>e>0)?[`scenarios`]:[]];case`deeds`:return[`battle`,`scenarios`];case`campaign`:return[`kills`,`sieges`,...m];case`foes`:return[`kills`,`attackers`];case`scenarios`:return[`scenarios`,`attackers`,...m];case`dungeons`:return[`dungeons`];case`liveEvents`:return[`liveEvents`];default:return[]}},_=At(g,o),v=e=>g(e).every(r),y=e.dungeonRuns??0;if(l.kills+l.deaths+l.scenarios+y===0)return(0,B.jsx)(h,{className:`year-in-review-quiet`,children:(0,B.jsx)(`p`,{children:c(`pages:yearInReview.quietYear`,{year:e.year})})});let{focus:b,hasKills:x,monthMetric:S,monthValues:C,roleTotals:w}=Et(e,t.career),T=bt(E[b]),D=d.hours.some(e=>e>0)||p.played===0,ee=D?d.hours:p.hours,k=c(`pages:yearInReview.role.source`,{count:p.played}),j=p.roles[E[b]].best,M=O(d.topZones,d.deathZones),N=Yn(M,e.zoneNames),P=[{id:`warStory`,bookmark:`chapters`,title:c(`${V}.warStory`)},{id:`hours`,bookmark:`lore`,title:c(`${V}.hours`)},{id:`deeds`,bookmark:`achievements`,title:c(`${V}.deeds`)},{id:`campaign`,bookmark:`keep`,title:c(`${V}.campaign`),backdrop:N},{id:`foes`,bookmark:`bestiary`,title:c(`${V}.foes`)},{id:`scenarios`,bookmark:`glyph`,title:c(`${V}.scenarios`),backdrop:Xn(p.favourite[0]?.item)},{id:`dungeons`,bookmark:`skull`,title:c(`${V}.dungeons`),backdrop:Zn(e.dungeons?.favourite[0]?.item)},{id:`liveEvents`,bookmark:`events`,title:c(`${V}.liveEvents`)}],F=ae(P),I=(e,...t)=>{v(e)&&F.add(e,...t)};for(let t of e.warStory?rt(e.warStory,{account:!1,year:e.year,server:e.server},c):[])I(`warStory`,t.id,t.title,t.content,t);for(let t of T)I(`deeds`,yt[t],c(`${V}.deeds`),(0,B.jsx)(wt,{totals:w,split:e.battle,sides:p.played>0?e.deeds.sides:null,deed:t})),I(`deeds`,`${yt[t]}-games`,c(`pages:yearInReview.account.deeds.games`,{deed:c(`pages:yearInReview.account.deeds.${t}.name`)}),(0,B.jsx)(Tt,{rows:e.deeds.best[t].map(({scenario:e,value:t})=>({key:e.id,name:(0,B.jsx)(u,{to:`/scenario/${e.id}`,children:e.name}),value:t})),deed:t,empty:c(`pages:yearInReview.account.deeds.noGames`)}));I(`hours`,`months`,c(`pages:yearInReview.months`),(0,B.jsx)(or,{values:C,metric:S})),A(ee)!=null&&I(`hours`,`hours`,c(`pages:yearInReview.hours`),(0,B.jsx)(sr,{hours:ee,weekdays:D?d.weekdays:p.weekdays,fromScenarios:!D,note:D?c(`pages:yearInReview.hoursNote`):k})),M.length>0&&I(`campaign`,`battlefields`,c(`pages:yearInReview.battlefields`),(0,B.jsx)(Jn,{battlefields:M,zoneNames:e.zoneNames,children:d.topVictimGuilds.length>0&&(0,B.jsxs)(`p`,{className:`year-in-review-aside`,children:[c(`pages:yearInReview.feud`),` `,(0,B.jsx)(u,{to:`/guild/${d.topVictimGuilds[0].item.id}`,children:d.topVictimGuilds[0].item.name})]})})),e.sieges&&I(`campaign`,`sieges`,c(`pages:yearInReview.sieges.title`),(0,B.jsx)(Ae,{sieges:e.sieges,account:!1})),e.battle&&I(`campaign`,`split`,c(`pages:yearInReview.split.title`),(0,B.jsx)(Qn,{battle:e.battle,focus:b,scenariosPlayed:l.scenarios}));let L=we(d.topVictimCareers);if(L)for(let e of Oe(L,c(`pages:yearInReview.account.hunted`)))I(`foes`,e.id,e.title,e.content);let te=f&&we(f.topKillerCareers);if(te)for(let e of Oe(te,c(`pages:yearInReview.account.nemesis`),`nemesis`))I(`foes`,e.id,e.title,e.content,{opens:e.id===`nemesis`});if(x&&I(`foes`,`prey`,c(`pages:yearInReview.prey`),(0,B.jsx)(Q,{title:c(`pages:yearInReview.prey`),children:(0,B.jsx)(Gn,{ranked:d.topVictims,unit:e=>c(`pages:yearInReview.killsUnit`,{count:e}),empty:c(`pages:yearInReview.none`)})}),{opens:!0}),f&&I(`foes`,`nemeses`,c(`pages:yearInReview.nemesis`),(0,B.jsx)(Q,{title:c(`pages:yearInReview.nemesis`),children:(0,B.jsx)(Gn,{ranked:f.nemeses,unit:e=>c(`pages:yearInReview.deathsUnit`,{count:e}),empty:c(`pages:yearInReview.none`)})}),{opens:!x}),I(`scenarios`,`scenarios`,c(`pages:yearInReview.scenarios`),(0,B.jsx)($n,{scenarios:p,total:l.scenarios,children:j&&(0,B.jsxs)(`p`,{className:`year-in-review-aside`,children:[c(`pages:yearInReview.role.${b}.best`,{value:W(j.value),name:j.scenario.name}),(0,B.jsx)(`br`,{}),(0,B.jsx)(u,{to:`/scenario/${j.scenario.id}`,children:c(`pages:yearInReview.viewScoreboard`)})]})})),x&&f&&I(`scenarios`,`companions`,c(`pages:yearInReview.companions`),(0,B.jsx)(Q,{title:c(`pages:yearInReview.companions`),children:(0,B.jsx)(Gn,{ranked:f.companions,unit:e=>c(`pages:yearInReview.sharedKillsUnit`,{count:e}),empty:c(`pages:yearInReview.soloWolf`)})})),e.dungeons&&I(`dungeons`,`dungeons`,c(`pages:yearInReview.dungeons.title`),(0,B.jsx)(nr,{dungeons:e.dungeons})),e.liveEvents)for(let t of Fe(e.liveEvents,{account:!1,year:e.year},c))I(`liveEvents`,t.id,t.title,t.content);for(let{id:e,title:t}of P)v(e)||F.waiting(e,(0,B.jsx)(Un,{title:t,progress:a,failed:g(e).some(e=>i[e])}));return(0,B.jsx)(de,{onOpen:_,runningHead:t.name,back:n==null?void 0:{to:n,label:c(`pages:yearInReview.account.back`)},cover:{year:e.year,kicker:c(`pages:yearInReview.tome.journalOf`),name:t.name,subtitle:c(`pages:yearInReview.tome.characterLine`,{level:t.level,career:c(`enums:career.${t.career}`),renown:t.renownRank}),career:t.career,facing:(0,B.jsxs)(ar,{skirmishes:l.skirmishes,caption:c(`pages:yearInReview.skirmishesJoined`),kills:l.kills,deaths:l.deaths,soloKills:l.soloKills,children:[(0,B.jsx)(u,{to:`/character/${t.id}`,children:c(`pages:yearInReview.account.characterPage`,{name:t.name})}),(0,B.jsx)(`br`,{}),(0,B.jsx)(u,{to:`/character/${t.id}/kills`,children:c(`pages:yearInReview.allKills`)})]})},sections:F.sections()})},lr=({character:e,back:t})=>{let{t:n}=s([`pages`]),{data:r,failed:i,progress:a,request:o,settled:c}=Vn(e.id,L),l=i.cover??null;return(0,B.jsxs)(`section`,{className:`character-year-in-review`,children:[l&&(0,B.jsx)(m,{name:l.name,message:l.message}),!l&&!r&&(0,B.jsxs)(h,{className:`year-in-review-loading`,children:[(0,B.jsx)(`p`,{children:n(`pages:yearInReview.loading`)}),(0,B.jsx)(`progress`,{className:`progress is-warning`,value:a.done,max:Math.max(a.total,1)})]}),r&&(0,B.jsx)(cr,{data:r,character:e,back:t,settled:c,failed:i,progress:a,request:o})]})},ur=t`
  query GetAccountYearInReviewCharacter(
    $kills: KillFilterInput!
    $soloKills: KillFilterInput!
    $deaths: KillFilterInput!
    $scenarios: ScenarioRecordFilterInput!
  ) {
    kills: kills(where: $kills, first: 0) {
      totalCount
      topVictimCareers(first: 50) {
        career
        count
      }
      topZones(first: 50) {
        zoneId
        count
        zone {
          id
          name
        }
      }
      hourOfWeekHistogram
    }
    soloKills: kills(where: $soloKills, first: 0) {
      totalCount
    }
    deaths: kills(where: $deaths, first: 0) {
      totalCount
      topZones(first: 50) {
        zoneId
        count
        zone {
          id
          name
        }
      }
      hourOfWeekHistogram
    }
    scenarios: scenarios(where: $scenarios, first: 0) {
      totalCount
    }
  }
`,dr=t`
  query GetAccountYearInReviewFoes(
    $kills: KillFilterInput!
    $deaths: KillFilterInput!
    $players: Int!
    $careers: Int!
  ) {
    kills: kills(where: $kills, first: 0) {
      topVictims(first: $players) {
        count
        character {
          id
          name
          career
        }
      }
    }
    deaths: kills(where: $deaths, first: 0) {
      topAttackerCareers(first: $careers) {
        career
        count
      }
      topAttackers(first: $players) {
        count
        character {
          id
          name
          career
        }
      }
    }
  }
`,fr=4,pr=4,$=9e4,mr=e=>{let t=0,n=[];return async r=>{t>=e&&await new Promise(e=>n.push(e)),t+=1;try{return await r()}finally{--t,n.shift()?.()}}},hr=35e3,gr=(e,t)=>{let n=new Date(Date.UTC(e,t??0,1)),r=new Date(Date.UTC(e,t==null?12:t+1,1));return{gte:n.toISOString(),lt:r.toISOString()}},_r=async(e,t)=>{let n=Array.from({length:e.length}),r=0;return await Promise.all(Array.from({length:Math.min(fr,e.length)},async()=>{for(;r<e.length;){let i=r++;n[i]=await t(e[i],i)}})),n},vr=e=>({some:{characterId:{eq:e}}}),yr=(e,t,n)=>{let r=gr(n),i=mr(pr),a=t=>In(e,t,n).then(({battle:e})=>e,()=>null),o=async t=>{let n=t.id,i=a(n),{data:o}=await X(()=>e.query({query:ur,variables:{kills:{killerCharacterId:{eq:n},time:r},soloKills:{killerCharacterId:{eq:n},time:r,damagePercent:{eq:100}},deaths:{victimCharacterId:{eq:n},time:r},scenarios:{startTime:r,scoreboardEntries:vr(n)}}}));if(o?.kills==null||o.deaths==null)throw Error(`The year of ${t.name} could not be counted`);let s={};for(let e of[...o.kills.topZones??[],...o.deaths.topZones??[]])e.zone&&(s[e.zoneId]=e.zone.name);return{character:t,zoneNames:s,kills:o.kills.totalCount,soloKills:o.soloKills?.totalCount??0,deaths:o.deaths.totalCount,scenarios:o.scenarios?.totalCount??0,battle:await i,victimCareers:(o.kills.topVictimCareers??[]).map(e=>({item:e.career,count:e.count})),zones:(o.kills.topZones??[]).map(e=>({item:Number(e.zoneId),count:e.count})),deathZones:(o.deaths.topZones??[]).map(e=>({item:Number(e.zoneId),count:e.count})),hourOfWeek:F(o.kills.hourOfWeekHistogram??[],o.deaths.hourOfWeekHistogram??[])}},s=async({expect:t,tick:r},a,o)=>{if(o===0)return{games:[],allies:[]};t(1);let s=await i(()=>Fn(e,a,n));return r(),s},c={start:r},l=async({expect:t,tick:n},r)=>{let a=t=>i(()=>X(()=>e.query({query:Dn,variables:{characterId:r,where:c,after:T(t)}}))).then(({data:e})=>(n(),e?.instanceRuns));t(1);let o=await a(0),s=o?.totalCount??0,l=ee(s,20).filter(e=>e>0);return t(l.length),{runs:[o,...await Promise.all(l.map(a))].flatMap(e=>(e?.nodes??[]).map(e=>Ln(e,r))),totalRuns:s}},u=async({expect:t,tick:n},i)=>{if(i.length===0)return{victims:[],killers:[],killerCareers:[]};t(1);let a={in:i},{data:o}=await e.query({query:dr,variables:{kills:{killerCharacterId:a,time:r},deaths:{victimCharacterId:a,time:r},players:10,careers:4}});n();let s=o?.kills?.topVictims,c=o?.deaths?.topAttackerCareers,l=o?.deaths?.topAttackers;if(!s||!c||!l)throw Error(`Foes were not counted`);return{victims:Nn(s),killers:Nn(l),killerCareers:c.map(e=>({item:e.career,count:e.count}))}};return{base:({expect:e,tick:n})=>(e(t.length),_r(t,e=>o(e).then(e=>(n(),e)))),months:({expect:r,tick:i})=>(r(t.length),_r(t,t=>Z(In(e,t.id,n).then(({months:e})=>e),hr).then(e=>(i(),e)))),scenarios:async e=>{let t=await e.get(`base`);return Promise.all(t.map(t=>Z(s(e,t.character.id,t.scenarios),$)))},foes:async e=>{let t=await e.get(`base`);return Z(u(e,t.filter(e=>e.kills+e.deaths>0).map(e=>e.character.id)),$)},dungeons:e=>Promise.all(t.map(t=>Z(l(e,t.id),$))),warStory:({expect:r,tick:i})=>(r(1),Z(ln(e,t.map(e=>e.id),n),$).then(e=>(i(),e))),server:({expect:t,tick:r})=>(t(1),Z(Jt(e,n),$).then(e=>(r(),e))),liveEvents:({expect:r,tick:i})=>(r(1),Z(Ht(e,n,t.map(e=>e.id)),$).then(e=>(i(),e))),sieges:({expect:r,tick:i})=>(r(1),Z(It(e,n,t.map(e=>e.id)),$).then(e=>(i(),e)))}},br=(t,n)=>{let r=e(),{parts:i,failed:a,progress:o,request:s}=kt((0,z.useMemo)(()=>vn(yr(r,t,n),{key:`account:${n}:${t.map(e=>e.id).join(`,`)}`,complete:{base:e=>e.every(e=>e.battle)}}),[r,t,n]),[`base`,`months`]);return{data:(0,z.useMemo)(()=>{let{base:e}=i;return e?{...vt(e.map(({zoneNames:e,...t},n)=>({...t,monthlyBattles:i.months?.[n]??null,scenarioGames:i.scenarios?.[n]??null,dungeonRuns:i.dungeons?.[n]??null})),n,i.foes??null),zoneNames:Object.assign({},...e.map(e=>e.zoneNames)),warStory:i.warStory??null,server:i.server??null,liveEvents:i.liveEvents??null,sieges:i.sieges??null}:null},[i,n]),failed:a,progress:o,request:s,settled:(0,z.useCallback)(e=>e in i||e in a,[i,a])}},xr=`/profile/year-in-review`,Sr=e=>`${xr}/${e}`,Cr=({character:e,paths:t})=>(0,B.jsxs)(`span`,{className:`year-in-review-character-name`,children:[(0,B.jsx)(`img`,{className:`year-in-review-career`,src:g(e.career),alt:``,width:24,height:24}),t.has(e.id)?(0,B.jsx)(u,{to:t.get(e.id)??``,children:G(e.name)}):G(e.name)]}),wr=e=>{let t=[e.active.slice(0,15)];for(let n=15;n<e.active.length;n+=15)t.push(e.active.slice(n,n+15));return t},Tr=({characters:e,idle:t,year:n,paths:r})=>{let{t:i}=s([`pages`]),a=`pages:yearInReview.account`;return(0,B.jsxs)(`div`,{className:`tome-characters`,children:[(0,B.jsxs)(`table`,{className:`table is-fullwidth is-narrow year-in-review-table`,children:[(0,B.jsx)(`thead`,{children:(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`th`,{children:i(`${a}.character`)}),(0,B.jsx)(`th`,{className:`has-text-right`,children:i(`pages:yearInReview.skirmishes`)}),(0,B.jsx)(`th`,{className:`has-text-right`,children:i(`${a}.kills`)}),(0,B.jsx)(`th`,{className:`has-text-right`,children:i(`pages:yearInReview.deaths`)})]})}),(0,B.jsx)(`tbody`,{children:e.map(e=>{let t=dt(e);return(0,B.jsxs)(`tr`,{children:[(0,B.jsx)(`td`,{children:(0,B.jsx)(Cr,{character:e.character,paths:r})}),(0,B.jsx)(`td`,{className:`has-text-right`,children:t==null?`–`:U(t)}),(0,B.jsx)(`td`,{className:`has-text-right`,children:U(e.kills)}),(0,B.jsx)(`td`,{className:`has-text-right`,children:U(e.deaths)})]},e.character.id)})})]}),t!=null&&t>0&&(0,B.jsx)(`p`,{className:`year-in-review-note`,children:i(`${a}.idle`,{count:t,year:n})})]})},Er=({summary:e,deed:t,paths:n})=>{let{t:r,i18n:i}=s([`pages`]),a=ut(e.active);return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Tt,{rows:lt(e.active,t).map(({year:e,value:t})=>({key:e.character.id,name:(0,B.jsx)(Cr,{character:e.character,paths:n}),value:t})),deed:t,empty:r(`pages:yearInReview.account.deeds.none`)}),a.length>0&&(0,B.jsx)(`p`,{className:`year-in-review-note`,children:r(`pages:yearInReview.account.deeds.uncounted`,{names:new Intl.ListFormat(i.language,{type:`conjunction`}).format(a.map(e=>G(e.character.name)))})})]})},Dr={warStory:[`warStory`,`server`],hours:[`months`],deeds:[`scenarios`],campaign:[`sieges`],foes:[`foes`],scenarios:[`scenarios`],dungeons:[`dungeons`],characters:[],liveEvents:[`liveEvents`]},Or=e=>Dr[e]??[],kr=({data:e,name:t,year:n,paths:r,settled:i,failed:a,progress:o,request:c})=>{let{t:l}=s([`pages`,`enums`]),u=`pages:yearInReview.account`,d=At(Or,c),f=e=>Or(e).every(i);if(e.active.length===0)return(0,B.jsx)(h,{className:`year-in-review-quiet`,children:(0,B.jsx)(`p`,{children:l(`${u}.quietYear`,{year:n})})});let p=e.monthlyBattles,m=[{id:`characters`,bookmark:`group`,title:l(`${V}.characters`)},{id:`warStory`,bookmark:`chapters`,title:l(`${V}.warStory`)},{id:`hours`,bookmark:`lore`,title:l(`${V}.hours`)},{id:`deeds`,bookmark:`achievements`,title:l(`${V}.deeds`)},{id:`campaign`,bookmark:`keep`,title:l(`${V}.campaign`),backdrop:Yn(e.battlefields,e.zoneNames)},{id:`foes`,bookmark:`bestiary`,title:l(`${V}.foes`)},{id:`scenarios`,bookmark:`glyph`,title:l(`${V}.scenarios`),backdrop:Xn(e.scenarioStats?.favourite[0]?.item)},{id:`dungeons`,bookmark:`skull`,title:l(`${V}.dungeons`),backdrop:Zn(e.dungeons?.favourite[0]?.item)},{id:`liveEvents`,bookmark:`events`,title:l(`${V}.liveEvents`)}],g=ae(m),_=(e,...t)=>{f(e)&&g.add(e,...t)};for(let t of e.warStory?rt(e.warStory,{account:!0,year:n,server:e.server},l):[])_(`warStory`,t.id,t.title,t.content,t);let v=(0,B.jsx)(ir,{skirmishes:e.battles,caption:l(`${u}.battlesCaption`,{count:e.active.length}),kills:e.kills,deaths:e.deaths,soloKills:e.soloKills}),[y=[],...b]=wr(e),x=t=>t?e.idle:null;if(b.forEach((e,t)=>{_(`characters`,t===0?`characters`:`characters-${t+1}`,l(`${u}.characters`),(0,B.jsx)(Tr,{characters:e,idle:x(t===b.length-1),year:n,paths:r}))}),e.battle){let t=M(e.battle.rvr,e.battle.scenarios);for(let n of ct)_(`deeds`,yt[n],l(`${V}.deeds`),(0,B.jsx)(wt,{totals:t,split:e.battle,sides:e.scenarioSides,deed:n})),_(`deeds`,`${yt[n]}-ranks`,l(`${u}.deeds.${n}.name`),(0,B.jsx)(Er,{summary:e,deed:n,paths:r}))}if(p&&_(`hours`,`months`,l(`pages:yearInReview.months`),(0,B.jsx)(or,{values:p,metric:`skirmishes`})),e.liveEvents)for(let t of Fe(e.liveEvents,{account:!0,year:n},l))_(`liveEvents`,t.id,t.title,t.content);let S=we(e.victimCareers);if(S)for(let e of Oe(S,l(`${u}.hunted`)))_(`foes`,e.id,e.title,e.content);let C=e.killerCareers&&we(e.killerCareers);if(C)for(let e of Oe(C,l(`${u}.nemesis`),`nemesis`))_(`foes`,e.id,e.title,e.content,{opens:e.id===`nemesis`});let w=e.prey!=null&&e.prey.length>0;e.prey&&w&&_(`foes`,`prey`,l(`pages:yearInReview.prey`),(0,B.jsx)(Q,{title:l(`pages:yearInReview.prey`),children:(0,B.jsx)(Gn,{ranked:e.prey,unit:e=>l(`pages:yearInReview.killsUnit`,{count:e}),empty:l(`pages:yearInReview.none`)})}),{opens:!0}),e.nemeses&&e.nemeses.length>0&&_(`foes`,`nemeses`,l(`pages:yearInReview.nemesis`),(0,B.jsx)(Q,{title:l(`pages:yearInReview.nemesis`),children:(0,B.jsx)(Gn,{ranked:e.nemeses,unit:e=>l(`pages:yearInReview.deathsUnit`,{count:e}),empty:l(`pages:yearInReview.none`)})}),{opens:!w}),e.scenarioStats&&_(`scenarios`,`scenarios`,l(`pages:yearInReview.scenarios`),(0,B.jsx)($n,{scenarios:e.scenarioStats,total:e.scenarios})),e.dungeons&&_(`dungeons`,`dungeons`,l(`pages:yearInReview.dungeons.title`),(0,B.jsx)(nr,{dungeons:e.dungeons})),e.battlefields.length>0&&_(`campaign`,`battlefields`,l(`pages:yearInReview.battlefields`),(0,B.jsx)(Jn,{battlefields:e.battlefields,zoneNames:e.zoneNames})),e.sieges&&_(`campaign`,`sieges`,l(`pages:yearInReview.sieges.title`),(0,B.jsx)(Ae,{sieges:e.sieges,account:!0})),e.battle&&_(`campaign`,`split`,l(`pages:yearInReview.split.title`),(0,B.jsx)(Qn,{battle:e.battle,focus:`damage`,scenariosPlayed:e.scenarios})),A(e.hours)!=null&&_(`hours`,`hours`,l(`pages:yearInReview.hours`),(0,B.jsx)(sr,{hours:e.hours,weekdays:e.weekdays,note:l(`pages:yearInReview.hoursNote`)}));for(let{id:e,title:t}of m)f(e)||g.waiting(e,(0,B.jsx)(Un,{title:t,progress:o,failed:Or(e).some(e=>a[e])}));return(0,B.jsx)(de,{onOpen:d,runningHead:l(`${u}.title`,{year:n}),cover:{year:n,kicker:l(`pages:yearInReview.tome.journalOf`),name:t,tally:v,facing:(0,B.jsx)(Tr,{characters:y,idle:x(b.length===0),year:n,paths:r})},sections:g.sections()})},Ar=({characters:e,name:t=null,year:n})=>{let{t:r}=s([`pages`]),{data:i,failed:a,progress:o,request:c,settled:l}=br(e,n),u=a.base??null,d=(0,z.useMemo)(()=>new Map(e.map((e,t)=>[e.id,Sr(t+1)])),[e]);return(0,B.jsxs)(`section`,{className:`account-year-in-review`,children:[u&&(0,B.jsx)(m,{name:u.name,message:u.message}),!u&&!i&&(0,B.jsxs)(h,{className:`year-in-review-loading`,children:[(0,B.jsx)(`p`,{children:r(`pages:yearInReview.loading`)}),(0,B.jsx)(`progress`,{className:`progress is-warning`,value:o.done,max:Math.max(o.total,1)})]}),i&&(0,B.jsx)(kr,{data:i,name:t,year:n,paths:d,settled:l,failed:a,progress:o,request:c})]})},jr=t`
  query GetMyYearInReviewCharacters {
    me {
      gameAccounts {
        name
      }
      characters {
        id
        name
        career
        level
        renownRank
      }
    }
  }
`,Mr=`all`,Nr=()=>{let{t:e,i18n:t}=s([`pages`]),{position:i}=n(),a=r(),o=L,{session:c,signIn:l,data:d,loading:g,error:v,code:y}=f(jr),b=(0,z.useMemo)(()=>d?.me.characters.toSorted((e,t)=>Number(e.id)-Number(t.id))??null,[d]);if(c==null)return(0,B.jsx)(`div`,{className:`container is-max-widescreen mt-4`,children:(0,B.jsxs)(h,{heading:e(`pages:yearInReview.account.title`,{year:o}),children:[(0,B.jsx)(`p`,{className:`mb-4`,children:e(`pages:yearInReview.account.signInPrompt`,{year:o})}),(0,B.jsx)(`button`,{type:`button`,className:`button`,onClick:l,children:e(`pages:myCharacters.signIn`)})]})});let x=d?.me.gameAccounts.flatMap(e=>e.name??[])??[],S=x.length>0?new Intl.ListFormat(t.language,{type:`conjunction`}).format(x):null,C=i==null||b==null||!/^[1-9]\d*$/.test(i)?null:b[Number(i)-1]??null,w=C?e(`pages:yearInReview.account.characterTitle`,{name:C.name,year:o}):e(`pages:yearInReview.account.title`,{year:o});return(0,B.jsxs)(`div`,{className:`container is-max-widescreen mt-4 character-year-in-review my-year-in-review`,children:[(0,B.jsxs)(`div`,{className:`year-in-review-header`,children:[(0,B.jsx)(`h2`,{className:`year-in-review-title`,children:w}),b!=null&&b.length>0&&(0,B.jsxs)(`div`,{className:`year-in-review-switcher`,children:[i!=null&&(0,B.jsx)(u,{to:`/profile/year-in-review`,children:e(`pages:yearInReview.account.back`)}),b.length>1&&(0,B.jsx)(_,{id:`year-in-review-character`,label:e(`pages:yearInReview.account.character`),hideLabel:!0,layout:`inline`,value:C?.id??Mr,options:[{value:Mr,label:e(`pages:yearInReview.account.all`)},...b.map(e=>({value:e.id,label:e.name}))],onChange:e=>a(e===Mr?`/profile/year-in-review`:Sr(b.findIndex(t=>t.id===e)+1))}),(0,B.jsx)(he,{caption:w,year:o})]})]}),g&&b==null&&(0,B.jsx)(`progress`,{className:`progress is-warning`}),v!=null&&!p(y)&&(0,B.jsx)(m,{name:v.name,message:v.message}),b!=null&&b.length===0&&(0,B.jsx)(h,{className:`year-in-review-quiet`,children:(0,B.jsx)(`p`,{children:e(`pages:myCharacters.noCharacters`)})}),b!=null&&i!=null&&C==null&&(0,B.jsxs)(h,{className:`year-in-review-quiet`,children:[(0,B.jsx)(`p`,{className:`mb-3`,children:e(`pages:yearInReview.account.notYours`)}),(0,B.jsx)(u,{to:`/profile/year-in-review`,children:e(`pages:yearInReview.account.back`)})]}),C&&(0,B.jsx)(lr,{character:C,back:`/profile/year-in-review`},C.id),b!=null&&b.length>0&&i==null&&(0,B.jsx)(Ar,{characters:b,name:S,year:o})]})};export{Nr as MyYearInReview};