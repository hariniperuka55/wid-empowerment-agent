import Planner from './Planner'
import Schemes from './Schemes'
import mark from './mark.svg'
import {useState,useRef,useEffect} from 'react'
import {House,Landmark,Coins,ListChecks,MessageCircle,ShieldCheck,UserRound,LogOut,PanelLeft,Globe,Pencil,GraduationCap,Store,Sprout,ChevronRight,X,ArrowUpRight} from 'lucide-react'
import Start from './Start'
import Profile from './Profile'
import Ask from './Ask'
import ScamChecker from './ScamChecker'
import {describe} from './fields'
import {getCopy,languages} from '../../copy'
import './dashboard.css'

function Modal({children,exit,className,label,lang}) {
  const ref=useRef(null)
  useEffect(()=>{
    const node=ref.current
    const previous=document.body.style.overflow
    node.showModal()
    document.body.style.overflow='hidden'
    return ()=>{node.close(); document.body.style.overflow=previous}
  },[])
  return <dialog ref={ref} className={className} lang={lang} aria-label={label}
    onCancel={e=>{e.preventDefault();e.stopPropagation();exit()}}>{children}</dialog>
}

export default function Login({lang,close}) {
  const [profile,setProfile]=useState(null)
  if(!profile) return <Start lang={lang} close={close} finish={setProfile}/>
  return <Board initial={lang} profile={profile} update={setProfile} close={close}/>
}

function Board({initial,profile,update,close}) {
  const [lang,setLang]=useState(initial)
  const [category,setCategory]=useState(null)
  const [history,setHistory]=useState([])
  const [bookmarks,setBookmarks]=useState([])
  const [page,open]=useState(null)
  const [toggle,setToggle]=useState(false)
  const [budget,setBudget]=useState(['35000','23000','5000'])
  const [money,setMoney]=useState([20000,50000])
  const [tasks,setTasks]=useState([true,false,false])
  const [saved,target]=money
  const percent=saved>=target?100:Math.min(99,Math.round(saved/target*100))
  const t=getCopy(lang)
  const i=({en:0,te:1,hi:2})[lang]??0
  const L=(...labels)=>labels[i]
  const goal=describe(profile,'goal',i)
  const title=L('Dashboard','డాష్‌బోర్డ్','डैशबोर्ड')
  const logout=L('Log out','లాగ్ అవుట్','लॉग आउट')
  const me=L('My profile','నా వివరాలు','मेरी प्रोफ़ाइल')
  const checklist=L('My checklist','నా జాబితా','मेरी सूची')
  const savings=L('Savings goal','పొదుపు లక్ష్యం','बचत का लक्ष्य')
  const explore=L('Explore by interest','మీ ఆసక్తి ప్రకారం చూడండి','रुचि के अनुसार देखें')
  const ask=L('Ask Sakhi','సఖిని అడగండి','सखी से पूछें')
  const rows=[
    L('Set a savings goal','పొదుపు లక్ష్యం పెట్టుకోండి','बचत का लक्ष्य तय करें'),
    L('Review monthly expenses','నెల ఖర్చులు చూడండి','महीने के खर्च देखें'),
    L('Update savings progress','పొదుపు మొత్తం మార్చండి','बचत की राशि अपडेट करें')]
  const topics=[
    [GraduationCap,L('Education & skills','చదువు, నైపుణ్యాలు','शिक्षा और कौशल'),L('Compare course fees, scholarships and equipment costs.','కోర్సు ఫీజులు, స్కాలర్‌షిప్‌లు, పరికరాల ఖర్చులు పోల్చండి.','कोर्स की फीस, छात्रवृत्ति और उपकरण की लागत की तुलना करें।')],
    [Store,L('Business support','వ్యాపార సహాయం','व्यापार सहायता'),L('List setup costs and recurring expenses for your business.','వ్యాపారం మొదలుపెట్టడానికి, నడపడానికి అయ్యే ఖర్చులు రాయండి.','कारोबार शुरू करने और चलाने के खर्च लिखें।')],
    [Sprout,L('Agriculture','వ్యవసాయం','खेती'),L('Estimate seasonal costs for seeds, tools and transport.','విత్తనాలు, పనిముట్లు, రవాణా ఖర్చులు అంచనా వేయండి.','बीज, औज़ार और परिवहन का मौसमी खर्च जोड़ें।')]]
  const checker=L('Scam checker','మోసం తనిఖీ','धोखाधड़ी जाँच')
  const menu=[[House,title,'home'],[Landmark,t.schemes,'schemes'],[Coins,t.plan,'plan'],[ListChecks,checklist,'list'],[MessageCircle,ask,'chat'],[ShieldCheck,checker,'check'],[UserRound,me,'profile'],[LogOut,logout,'logout']]
  const go=key=>{
    if(window.matchMedia('(max-width: 800px)').matches)setToggle(false)
    if(key==='chat'||key==='check'||key==='plan'||key==='home'||key==='schemes'||typeof key==='number'){
      setCategory(['plan','check','chat'].includes(key)?key:key==='home'?null:typeof key==='number'?key+1:0)
      document.querySelector('.sd-main')?.scrollTo(0,0)
    }
    else open(key)
  }
  const dismiss=()=>open(null)
  const list=<div className="sd-tasks">{rows.map((row,n)=><label key={n}>
    <input type="checkbox" checked={tasks[n]} onChange={()=>setTasks(tasks.map((v,j)=>j===n?!v:v))}/>{row}
  </label>)}</div>
  const heading=category==='chat'?ask:category===null?title:category==='check'?checker:category==='plan'?t.plan:t.schemes
  const popup=({list:checklist,edit:savings,logout,profile:me})[page]
  return <>
    <Modal lang={lang} label={heading} className={'sd'+(toggle?' flipped':'')} exit={()=>toggle?setToggle(false):open('logout')}>
      <div className="sd-wrap">
        <aside className={category==='chat'?'ask-active':category==='check'?'risk-active':category===null?"":category==='plan'?'mp-active':"sc-active" }>
          <div className="sd-brand"><img alt="" src={mark}/>Sakhi</div>
          {menu.map(([Icon,label,key])=><button key={key} data-action={key} onClick={()=>go(key)}><Icon size={21}/>{label}</button>)}
        </aside>
        <div className="sd-main">
          <div className="sd-top">
            <button aria-label={t.menu} onClick={()=>setToggle(!toggle)}><PanelLeft size={22}/></button>
            <strong>{heading}</strong>
            <small>{L('Demo data','నమూనా','डेमो डेटा')}</small>
            <label><Globe size={16}/><select value={lang} onChange={e=>setLang(e.target.value)} aria-label={t.language}>
              {Object.entries(languages).map(([key,value])=><option key={key} value={key}>{value}</option>)}
            </select></label>
            <button aria-label={me} onClick={()=>go('profile')}>{profile.name[0].toUpperCase()}</button>
          </div>
          {category==='chat' ? <Ask {...{L,profile,history,setHistory,go,money,budget,t,checker,rows,tasks,checklist}}/> :
          category==='check' ? <ScamChecker L={L}/> :
          category==='plan' ? <Planner L={L} goal={goal} money={money} budget={budget} setBudget={setBudget} edit={()=>open('edit')}/> :
          category!==null ? <Schemes key={category} start={category} i={i} profile={profile}
            saved={bookmarks} setSaved={setBookmarks} Modal={Modal} lang={lang} closeText={t.close}/> : <>
          <div className="sd-banner">
            <div role="heading" aria-level="1">{L('Hello','నమస్తే','नमस्ते')}, {profile.name.split(' ')[0]}!</div>
            <p>{L('Your goal','మీ లక్ష్యం','आपका लक्ष्य')} · {goal}</p>
            <button className="solid" onClick={()=>go('chat')}><MessageCircle size={18}/>{ask}<ArrowUpRight size={18}/></button>
          </div>
          <div className="sd-pair">
            <section><div className="sd-title">{savings}<button aria-label={L('Edit','మార్చండి','बदलें')} onClick={()=>go('edit')}><Pencil size={18}/></button></div>
              <div className="sd-balance"><div style={{'--progress':percent+'%'}}><b>{percent}%</b></div>
              <div><b>{goal}</b><br/>₹{saved.toLocaleString('en-IN')} / ₹{target.toLocaleString('en-IN')}</div></div>
            </section>
            <section><div className="sd-title">{checklist}<small>{tasks.filter(Boolean).length} / 3</small></div>{list}</section>
          </div>
          <div className="sd-title">{explore}</div>
          <div className="sd-interests">{topics.map(([Icon,label],n)=><button key={n} onClick={()=>go(n)}><Icon size={34} strokeWidth={1.5}/>{label}<ChevronRight size={19}/></button>)}</div>
          </>}
        </div>
      </div>
    </Modal>
    {popup && <Modal lang={lang} label={popup} className={page==='profile'?'sakhi-login sd-profile':'sd-popup'} exit={dismiss}>
      <button className="dismiss" aria-label={t.close} onClick={dismiss}><X/></button>
      {page==='profile'?<div className="sl-body"><Profile initial={profile} lang={lang} close={dismiss} onAccept={v=>{update(v);dismiss()}}/></div>:<h2>{popup}</h2>}
      {page==='list'&&list}
      {page==='edit'&&<form onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);setMoney([+data.get('saved'),+data.get('target')]);dismiss()}}>
        <label>{L('Target','లక్ష్యం','लक्ष्य')} (₹)<input required name="target" type="number" min="1" max="999999999" defaultValue={target}/></label>
        <label>{L('Saved','పొదుపు','बचत')} (₹)<input required name="saved" type="number" min="0" max="999999999" defaultValue={saved}/></label>
        <button className="solid">{L('Save','సేవ్','सहेजें')}</button></form>}
      {page==='logout'&&<><p>{L('Logging out or refreshing clears this demo.','లాగ్ అవుట్ లేదా రిఫ్రెష్ చేస్తే వివరాలు తొలగిపోతాయి.','लॉग आउट या रिफ्रेश करने पर डेमो डेटा मिट जाएगा।')}</p><button className="solid" onClick={close}>{logout}</button></>}
    </Modal>}
  </>
}
