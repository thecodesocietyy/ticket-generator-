import { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { ArrowDownToLine, RotateCcw, Scissors, Ticket } from 'lucide-react';

const roles = ['Contributor', 'Project Admin', 'Mentor', 'Campus Advocate', 'Core Team'];
const confettiPieces = Array.from({ length: 54 }, (_, index) => ({
  left: (index * 37 + 11) % 100,
  delay: (index % 12) * 0.055,
  duration: 2.1 + (index % 9) * 0.22,
  drift: ((index * 19) % 150) - 75,
  rotate: (index * 47) % 360,
  size: 5 + (index % 5) * 2,
  shape: index % 3,
}));

export default function App() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Contributor');
  const [issued, setIssued] = useState(false);
  const [torn, setTorn] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const ticketRef = useRef(null);
  const confettiTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(confettiTimer.current), []);

  const issueTicket = (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    setIssued(true);
    setTorn(false);
    setConfetti(false);
    setNotice('Your Winter of Code Society ticket is ready.');
  };

  const tearTicket = () => {
    if (!issued || torn) return;
    setTorn(true);
    setConfetti(true);
    window.clearTimeout(confettiTimer.current);
    confettiTimer.current = window.setTimeout(() => setConfetti(false), 5000);
    setNotice('Ticket torn. Welcome to the Society.');
  };

  const restoreTicket = () => {
    setTorn(false);
    setConfetti(false);
    window.clearTimeout(confettiTimer.current);
  };

  const resetTicket = () => {
    restoreTicket();
    setIssued(false);
    setName('');
    setRole('Contributor');
    setNotice('');
  };

  const downloadTicket = async () => {
    if (!ticketRef.current || busy || torn) return;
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
            <span className="live"><i /> LIVE</span>
          </div>

          <div className={`ticket-wrap ${torn ? 'is-torn' : ''} ${issued ? 'is-issued' : ''}`}>
            <article className="ticket" ref={ticketRef}>
              <div className="ticket-inner">
                <div className="ticket-topline"><span>THE CODE SOCIETY</span><span>WINTER / 01</span></div>
                <div className="ticket-mark">✳</div>
                <p className="ticket-kicker">OFFICIAL PARTICIPANT PASS</p>
                <h3>WINTER OF<br /><em>CODE SOCIETY</em></h3>
                <div className="ticket-divider"><span>✳</span></div>
                <div className="ticket-details">
                  <div><small>NAME</small><strong>{issued ? name.trim() : 'YOUR NAME HERE'}</strong></div>
                  <div><small>ROLE</small><strong>{role.toUpperCase()}</strong></div>
                </div>
                <div className="ticket-bottomline"><span>COHORT 01 · 2026–27</span><span>ADMIT ONE</span></div>
              </div>
              <div className="ticket-notch left" /><div className="ticket-notch right" />
            </article>
            <div className="tear-half tear-top" aria-hidden="true"><div className="tear-stub">✳ <span>KEEP THIS SIDE</span></div></div>
            <div className="tear-half tear-bottom" aria-hidden="true"><div className="tear-stub">WINTER / 01 <span>THE CODE SOCIETY</span></div></div>
            {confetti && <div className="confetti-layer" aria-hidden="true">{confettiPieces.map((piece, index) => <i key={index} className={`confetti-piece shape-${piece.shape}`} style={{ left: `${piece.left}%`, '--delay': `${piece.delay}s`, '--duration': `${piece.duration}s`, '--drift': `${piece.drift}px`, '--rotate': `${piece.rotate}deg`, '--size': `${piece.size}px` }} />)}</div>}
          </div>

          <div className="actions">
            {!torn ? <button className="tear-button" type="button" onClick={tearTicket} disabled={!issued}><Scissors size={16} /> TEAR YOUR TICKET</button> : <button className="tear-button" type="button" onClick={restoreTicket}><RotateCcw size={16} /> PUT IT BACK</button>}
            <button className="download-button" type="button" onClick={downloadTicket} disabled={!issued || busy || torn}><ArrowDownToLine size={16} /> {torn ? 'RESTORE TO SAVE' : busy ? 'SAVING…' : 'SAVE PNG'}</button>
            <button className="reset-button" type="button" onClick={resetTicket} aria-label="Create another ticket"><RotateCcw size={16}/></button>
          </div>
          <p className="interaction-hint">{torn ? 'Your ticket has been torn. The controls remain available below.' : 'Generate your pass, then tear along the perforated edge.'}</p>
          {notice && <p className="notice" role="status">{notice}</p>}
        </section>
      </section>

      <footer><span>THE CODE SOCIETY</span><span>TURNING CONTRIBUTIONS INTO EXPERIENCE.</span></footer>
    </main>
  );
}
