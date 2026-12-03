import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { ArrowDownToLine, RotateCcw, Share2, Ticket } from 'lucide-react';

const roles = ['Contributor', 'Project Admin', 'Mentor', 'Campus Advocate'];
export default function App() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Contributor');
  const [issued, setIssued] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const ticketRef = useRef(null);


  const issueTicket = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    setIssued(true);
    setNotice('Your Winter of Code Society ticket is ready.');
  };


  const resetTicket = () => {
    setIssued(false);
    setName('');
    setRole('Contributor');
    setNotice('');
  };

  const downloadTicket = async () => {
    if (!ticketRef.current || busy) return;
    setBusy(true);
    try {
      const image = await toPng(ticketRef.current, { pixelRatio: 3, cacheBust: true });
      const link = document.createElement('a');
      link.download = 'winter-of-code-society-ticket.png';
      link.href = image;
      link.click();
      setNotice('Ticket downloaded.');
    } catch (error) {
      console.error(error);
      setNotice('Could not download the ticket. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const shareTicket = async () => {
    if (!ticketRef.current || !issued || busy) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ticketRef.current, { pixelRatio: 3, cacheBust: true });
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      const file = new File([blob], 'winter-of-code-society-pass.png', { type: 'image/png' });

      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({
          title: 'My Winter of Code Society Pass',
          text: 'I’m part of Winter of Code Society — Cohort 01!',
          files: [file],
        });
        setNotice('Pass shared successfully.');
      } else if (navigator.share) {
        await navigator.share({
          title: 'My Winter of Code Society Pass',
          text: 'I’m part of Winter of Code Society — Cohort 01!',
          url: window.location.href,
        });
        setNotice('Share sheet opened.');
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        setNotice('Link copied. Share it with your pass PNG.');
      } else {
        setNotice('Save your PNG, then share it from your device.');
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error(error);
        setNotice('Could not share automatically. Save your PNG and share it manually.');
      }
    } finally {
      setBusy(false);
    }
  };

  const ticketName = issued ? name.trim() : 'YOUR NAME HERE';

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="https://thecodesociety.vercel.app/"><span>✳</span> THE CODE SOCIETY</a>
        <span className="edition">WINTER EDITION <i /> COHORT 01</span>
      </header>

      <section className="intro">
        <p className="eyebrow">YOUR ENTRY. YOUR STORY.</p>
        <h1>Make your <em>entrance.</em></h1>
        <p className="intro-copy">Create your Winter of Code Society ticket.<br />One name. One role. One community.</p>
      </section>

      <section className="workspace">
        <form className="form-panel" onSubmit={issueTicket}>
          <p className="step">01 <span> / CREATE YOUR TICKET</span></p>
          <h2>Who's joining us?</h2>
          <label>
            YOUR NAME
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your full name" maxLength={42} required />
          </label>
          <label>
            YOUR ROLE
            <select value={role} onChange={e => setRole(e.target.value)}>
              {roles.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>
          <button className="primary-button" type="submit"><Ticket size={17} /> GENERATE TICKET <span>↗</span></button>
          <p className="form-note">Your details appear on the ticket preview.</p>
        </form>

        <section className="preview-panel">
          <div className="preview-heading">
            <div><p className="step">02 <span> / YOUR ENTRY PASS</span></p><h2>Ticket preview</h2></div>
            
          </div>

          <div className={`ticket-wrap ${issued ? 'is-issued' : ''}`}>
            <article className="ticket" ref={ticketRef}>
              <div className="ticket-inner">
                <div className="ticket-topline"><span>✳ &nbsp; THE CODE SOCIETY</span><span>01 / 26—27</span></div>
                <div className="ticket-vertical">WINTER OF CODE SOCIETY</div>
                <img className="ticket-crest-image" src="/tcs-embossed-logo.webp" alt="The Code Society embossed CS monogram" />
                <p className="ticket-kicker">OFFICIAL COHORT PASS</p>
                <h3>WINTER<br /><em>OF CODE.</em></h3>
                <div className="ticket-rule"><span>✳</span></div>
                <div className="ticket-details">
                  <div><small>ISSUED TO</small><strong>{ticketName}</strong></div>
                  <div><small>ACCESS</small><strong>{role.toUpperCase()}</strong></div>
                </div>
                <div className="ticket-bottomline"><span>COHORT 01 · WINTER EDITION</span><span>ADMIT ONE</span></div>
                <div className="ticket-serial">TCS / WOCS / 001</div>
              </div>
            </article>

          </div>

          <div className="actions">
            <button className="download-button" type="button" onClick={downloadTicket} disabled={!issued || busy}><ArrowDownToLine size={16} /> {busy ? 'SAVING…' : 'SAVE PNG'}</button>
            <button className="share-button" type="button" onClick={shareTicket} disabled={!issued || busy}><Share2 size={16} /> SHARE</button>
            <button className="reset-button" type="button" onClick={resetTicket} aria-label="Create another ticket"><RotateCcw size={16}/></button>
          </div>
          <p className="interaction-hint">Generate your pass, then save it as a PNG. Share it after this.</p>
          {notice && <p className="notice" role="status">{notice}</p>}
        </section>
      </section>

      <footer><span>THE CODE SOCIETY</span><span>TURNING CONTRIBUTIONS INTO EXPERIENCE.</span></footer>
    </main>
  );
}
