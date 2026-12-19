import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { ArrowDownToLine, RotateCcw, Share2 } from 'lucide-react';

export default function App() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Contributor');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const ticketRef = useRef(null);

  const downloadTicket = async () => {
    if (!ticketRef.current || !name.trim() || !role.trim() || busy) return;
    setBusy(true);
    try {
      const image = await toPng(ticketRef.current, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: '#211a1b',
      });
      const link = document.createElement('a');
      link.download = `wocs-participant-card-${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
      link.href = image;
      link.click();
      setNotice('Your card has been downloaded. Share it on LinkedIn!');
    } catch (error) {
      console.error(error);
      setNotice('Could not download the card. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const shareTicket = async () => {
    if (!ticketRef.current || !name.trim() || !role.trim() || busy) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(ticketRef.current, { pixelRatio: 3, cacheBust: true });
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], 'wocs-participant-card.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({
          title: 'My Winter of Code Society participant card',
          text: 'I’m joining Winter of Code Society 2026–27!',
          files: [file],
        });
      } else if (navigator.share) {
        await navigator.share({
          title: 'Winter of Code Society 2026–27',
          text: 'I’m joining Winter of Code Society 2026–27!',
          url: window.location.href,
        });
      } else {
        setNotice('Download your card and attach it to your LinkedIn post.');
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error(error);
        setNotice('Sharing is unavailable here. Download the PNG and share it manually.');
      }
    } finally {
      setBusy(false);
    }
  };

  const resetCard = () => {
    setName('');
    setRole('Contributor');
    setNotice('');
  };

  const canDownload = Boolean(name.trim() && role.trim());

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="https://thecodesociety.in/">
          <span>✳</span> THE CODE SOCIETY
        </a>
        <span className="edition">WINTER EDITION <i /> 2026—27</span>
      </header>

      <section className="intro">
        <p className="eyebrow">YOUR JOURNEY STARTS HERE</p>
        <h1>Make your <em>mark.</em></h1>
        <p className="intro-copy">
          Create your Winter of Code Society participant card.<br />
          Add your details, download it, and share it with your network.
        </p>
      </section>

      <section className="workspace">
        <form className="form-panel" onSubmit={event => event.preventDefault()}>
          <p className="step">01 <span> / PERSONALISE YOUR CARD</span></p>
          <h2>Your details</h2>
          <label>
            YOUR NAME
            <input
              value={name}
              onChange={event => setName(event.target.value)}
              placeholder="Enter your full name"
              maxLength={42}
              autoComplete="name"
              required
            />
          </label>
          <label>
            YOUR ROLE
            <input
              value={role}
              onChange={event => setRole(event.target.value)}
              placeholder="e.g. Contributor, Mentor, Project Admin"
              maxLength={32}
              required
            />
          </label>
          <button className="primary-button" type="button" onClick={downloadTicket} disabled={!canDownload || busy}>
            <ArrowDownToLine size={17} /> {busy ? 'PREPARING…' : 'DOWNLOAD YOUR CARD'} <span>↗</span>
          </button>
          <p className="form-note">Your card updates as you type. No account or sign-in needed.</p>
        </form>

        <section className="preview-panel">
          <div className="preview-heading">
            <div>
              <p className="step">02 <span> / LIVE PREVIEW</span></p>
              <h2>Your participant card</h2>
            </div>
          </div>

          <div className="ticket-wrap">
            <article className="ticket" ref={ticketRef}>
              <div className="ticket-inner">
                <div className="ticket-topline">
                  <span>✳ &nbsp; THE CODE SOCIETY</span>
                  <span>2026—27</span>
                </div>
                <div className="ticket-vertical">WINTER OF CODE SOCIETY</div>
                <p className="ticket-kicker">WINTER COHORT · PARTICIPANT CARD</p>
                <h3 className="ticket-title">WoCS</h3>
                <div className="ticket-rule"><span>✳</span></div>
                <div className="ticket-details">
                  <div>
                    <small>NAME</small>
                    <strong>{name.trim() || 'YOUR NAME'}</strong>
                  </div>
                  <div>
                    <small>ROLE</small>
                    <strong>{role.trim() || 'YOUR ROLE'}</strong>
                  </div>
                </div>
                <div className="ticket-bottomline">
                  <span>60 DAYS · OPEN SOURCE · REAL PROJECTS</span>
                  <span>28 DEC 2026</span>
                </div>
                <div className="ticket-serial">THE CODE SOCIETY · WoCS 2026—27</div>
              </div>
            </article>
          </div>

          <div className="actions">
            <button className="download-button" type="button" onClick={downloadTicket} disabled={!canDownload || busy}>
              <ArrowDownToLine size={16} /> DOWNLOAD PNG
            </button>
            <button className="share-button" type="button" onClick={shareTicket} disabled={!canDownload || busy}>
              <Share2 size={16} /> SHARE
            </button>
            <button className="reset-button" type="button" onClick={resetCard} aria-label="Reset card">
              <RotateCcw size={16} />
            </button>
          </div>
          <p className="interaction-hint">Download the high-resolution PNG and post it on LinkedIn.</p>
          {notice && <p className="notice" role="status">{notice}</p>}
        </section>
      </section>

      <footer>
        <span>THE CODE SOCIETY</span>
        <span>TURNING STUDENTS INTO CONTRIBUTORS.</span>
      </footer>
    </main>
  );
}
