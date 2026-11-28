import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [prompt, setPrompt] = React.useState('');
  const [mode, setMode] = React.useState('Text to animation');
  const [notice, setNotice] = React.useState('');
  const [history, setHistory] = React.useState([]);
  function create() {
    if (!prompt.trim()) { setNotice('Describe the animation you want first.'); return; }
    setHistory([{prompt, mode, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}, ...history]);
    setNotice('Prompt saved in this demo workspace. AI generation is not connected yet.');
  }
  return <div className="app">
    <aside className="sidebar">
      <div className="brand"><div className="brand-icon">✦</div><span>Animate <b>AI</b></span></div>
      <div className="side-label">WORKSPACE</div>
      <button className="nav active">◈ <span>Dashboard</span></button>
      <button className="nav" onClick={()=>setNotice('Your creations will appear here.')}>▣ <span>My creations</span></button>
      <button className="nav" onClick={()=>setNotice('Templates are coming soon.')}>▦ <span>Templates</span></button>
      <button className="nav" onClick={()=>setNotice('Settings are coming soon.')}>⚙ <span>Settings</span></button>
      <div className="side-bottom"><div className="avatar">P</div><div><strong>My workspace</strong><small>Free plan</small></div></div>
    </aside>
    <main>
      <header><div className="mobile-brand">✦ Animate AI</div><span className="status"><i/> Workspace ready</span><button className="help" onClick={()=>setNotice('Welcome to Animate AI! Describe what you want to animate and choose a tool.')}>Help</button></header>
      <section className="hero">
        <div className="eyebrow">YOUR CREATIVE WORKSPACE</div>
        <h1>Bring your ideas<br/><span>to life.</span></h1>
        <p>Turn your imagination into animation. Start with a simple prompt and create something amazing.</p>
      </section>
      <section className="create-card">
        <div className="card-top"><h2>Create something new</h2><span className="spark">✦ AI STUDIO</span></div>
        <div className="modes">{['Text to animation','Image to animation','Idea generator'].map(m=><button className={mode===m?'mode selected':'mode'} key={m} onClick={()=>setMode(m)}>{m}</button>)}</div>
        <label className="prompt-label">YOUR PROMPT</label>
        <textarea value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Describe your animation... e.g. A glowing blue butterfly flying through a magical forest at night."/>
        <div className="prompt-foot"><span>{prompt.length}/500</span><button className="create-btn" onClick={create}>✦ Create animation</button></div>
        {notice && <div className="notice">{notice}</div>}
      </section>
      <section className="quick">
        <h2>Quick start</h2><div className="quick-grid">
          <button className="quick-card" onClick={()=>{setMode('Text to animation');setPrompt('A cute cartoon character waving hello');setNotice('Prompt filled in—edit it and press Create animation.')}}><div className="qicon blue">✎</div><strong>Animate a text prompt</strong><small>Describe your scene</small></button>
          <button className="quick-card" onClick={()=>{setMode('Image to animation');setNotice('Image animation upload feature is not connected yet.')}}><div className="qicon purple">▧</div><strong>Animate an image</strong><small>Bring a still image to life</small></button>
          <button className="quick-card" onClick={()=>{setMode('Idea generator');setPrompt('Give me a creative animation idea about space exploration');setNotice('Try this idea prompt!')}}><div className="qicon pink">✦</div><strong>Explore an idea</strong><small>Get creative inspiration</small></button>
        </div>
      </section>
      <section className="recent"><h2>Recent activity</h2>{history.length===0?<div className="empty"><div className="empty-icon">◷</div><strong>No creations yet</strong><p>Your animation projects will show up here.</p></div>:history.map((h,i)=><div className="history" key={i}><span className="history-icon">✦</span><div><b>{h.prompt}</b><small>{h.mode} · {h.time}</small></div></div>)}</section>
      <footer>Animate AI <span>Made for your imagination ✦</span></footer>
    </main>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
         
