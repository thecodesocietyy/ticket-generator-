import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { ArrowDownToLine, Share2, Linkedin } from 'lucide-react';

const CARD_IMAGE = 'data:image/webp;base64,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';
const SOCIETY_LOGO = 'data:image/webp;base64,UklGRmQFAABXRUJQVlA4IFgFAACwHwCdASq0ALQAPsFgqlAnpaOioZSZwPAYCWdu4Pvpuqiug36Bz/jca6M8uU07ldJkIi28AnD9YmFRfjipIC8dn+lEiMCvVOJT4+5nvWANvpCUatAP5YecwwkThgh4VmonPFM3I5H9/h6utB3HTK/S/iQt9H4cFK22Rjf33MQsnf7QtGA1l2905XYMTJajCL5Z0EKczOiQ5i01oOvE2D9csY08GBWXzzpc7eLW37rzWhwoyqd98TyFMR8YKOH98dNWHzyGD7nr1Yfbv0zR4bQ9nTqUo0JLdXw9/C5Mdl3De1ecrNxw1HM6+PIUBrdHwvgo4LUSOnDjs8TpZdg26qPRd6SNAMTwAP7PDGXJ+l7/I7frolTK5MZnbT9le/FQCT5E9bvQ8g+8vQlqQvpZQE54qTUV7BEKfbHDvekpCsE2r0Xqq7UfTYUz4/X8CUL/91V4opTYzAL6x7tenayYMeMYEv/PUiCFqe+pT/v2fxIP4NsfpWOz11lnD2+ru1Mqv5KPhiV97CzA6YZ41n4LAgyxNixWOT4YesbmYbNvJ0hBdmXnzNL7ccltNsysM6jGCtwSTH/D73eLstyFxXSVeEBLAvCxqGe37vmXMEhu6VhCi1R+zB0SZg2039IAQqmbtOuuL697gD5TM/pUAGYFNqoZIOmr4gKbflafHkBdjY6cOD9bRm/VnPkd1uoBLsoW6lJYLup+dkzoFFlyWIjq1hqh94alK75CruBl0qEmn44vyuY0+Pzq83EHIkBJfHzrYF2H9DMo+sD6sK51qtosJGXCMFTfL/kbcPSHqI2gRz05HQyLPSh+P0kkNRkgkSz0eY2xLrHwGm6owWx3xvVv2A5fXV1bwRBSTaGMcO8/ilwylrKTT8dQVlCI2CvleMf3h7MNpIqCCfqT+8v4pbGuJxGTIGxj97EkWqr2mZtoHlHRBqtqLx/VLb5e4YoZbOPANgrxxvyWwq6/x2PmPwKHya+4r8T3dQDDL8OgVpfSvexpD8o+87x4hFdXAI5gVdo08ZWzcSCGFewHUu3vVffyRRRq83EoNVuaFBT3ypLgom04apmeSNBMyxUF58hHqzuWqZ8kEhZ7QmK0lkAQp5+yPNZu6SbKD+qcP1TP2Hgn+YJmQ24CUj7DGMoBSri8dfhTx3svKC9Txy9Ae1PgLxKsGUuMw0/I1eETiEJwv58Eu/C0b/m4j68odKZOWduXHrf76PrURJ4g1xGTnFCut5sOtxt9uMs0X/XoQRQdBo6kucVzAW2J6fRQZZUzbxvstCQGCfieXH2iaOxfy6iK3dIEu6j4C39jTWCSwVa7VEOkzlG47+Sa426rJd5OQY3jlfvtjX2m6I9joDwtfug2UyYbyYNQQSu+f+oGKkq5z1oPl2y8EnetVrwkBP+1ao8L8MAwSHbu5OqRnCoGR57WTiYsBPwGxBcNHSw54hd3tQI8a29Ee/8FU8m4i5NPpBd4WXDjycfBb8HfcUcT9A43mL4sFpchPI6YSmb8sHPVmvW49I36iWjXxI4n7bQq7WMCKpAPHFElQWQOJC/hQPNi2ZPUYeKklXvJZlQ5v/s7PdYp+1gu3BEu3K6PuhwlLF36PL8r5wxtEfZV6oMYTyDOfMRiK4bvmiYCRd91sExuPlbsNVrnF+psWKvjccrpCFJhSmDCfIo31JP4idf6atk0+arwHa53kb6vEErFi1lb6AZTHLPhkOtxlBdIknFGpBjqdHCVZIb1Twcmm9Ej18NSPoGXA4OXXWt7mCqk46MfRsvcFiKo0RYKp9SbYGXlYDDjY/g3SCydJK0ZecB2DlwSU0AzdC3LEV40NZJAAAA=';

const AVATARS = [
  { bg: '#e8c5b2', skin: '#a96545', hair: '#201817', shirt: '#252a42', hairPath: 'M39 65 Q35 24 76 23 Q115 25 111 67 Q99 45 80 46 Q57 44 39 65Z' },
  { bg: '#c8d6d1', skin: '#e0a77e', hair: '#3b2923', shirt: '#315b56', hairPath: 'M37 68 Q30 20 76 20 Q122 20 115 70 L105 54 Q88 39 75 43 Q55 39 44 57Z' },
  { bg: '#d8c8e8', skin: '#70432f', hair: '#17151a', shirt: '#563b69', hairPath: 'M38 68 Q28 18 77 19 Q125 20 114 70 L108 40 Q87 30 74 39 Q53 33 42 52Z' },
  { bg: '#e5d8b8', skin: '#c9855f', hair: '#5a3426', shirt: '#8b3f4a', hairPath: 'M37 64 Q34 22 77 20 Q119 20 115 66 Q106 47 95 43 Q76 55 52 43Z' },
  { bg: '#c5d4e7', skin: '#8b543d', hair: '#25202b', shirt: '#344d70', hairPath: 'M36 68 Q30 18 77 18 Q124 19 116 68 Q104 44 91 43 Q65 32 43 54Z' },
  { bg: '#e6c9cb', skin: '#efbd98', hair: '#6a3e2c', shirt: '#684c57', hairPath: 'M36 69 Q32 20 77 20 Q122 20 116 69 L107 48 Q94 38 81 41 Q57 37 43 56Z' },
];

function Avatar({ variant }) {
  const a = AVATARS[variant % AVATARS.length];
  return (
    <svg className="avatar-art" viewBox="0 0 152 152" role="img" aria-label="Random illustrated avatar">
      <rect width="152" height="152" rx="18" fill={a.bg} />
      <circle cx="76" cy="75" r="48" fill="#ffffff" opacity=".13" />
      <path d="M18 152 Q24 112 52 108 L100 108 Q128 115 134 152Z" fill={a.shirt} />
      <path d="M61 98 L61 117 Q76 132 91 117 L91 98Z" fill={a.skin} />
      <ellipse cx="76" cy="75" rx="36" ry="43" fill={a.skin} />
      <path d={a.hairPath} fill={a.hair} />
      <path d="M40 72 Q33 85 43 96 L48 76Z M112 72 Q120 84 109 97 L105 76Z" fill={a.skin} />
      <ellipse cx="62" cy="76" rx="3" ry="4" fill="#2b1b18" />
      <ellipse cx="90" cy="76" rx="3" ry="4" fill="#2b1b18" />
      <path d="M68 96 Q76 102 84 96" fill="none" stroke="#7e3e38" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M55 65 Q62 61 68 65 M84 65 Q91 61 97 65" fill="none" stroke={a.hair} strokeWidth="3" strokeLinecap="round" />
      <path d="M76 78 L72 88 L79 89" fill="none" stroke="#8d5343" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function App() {
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const cardRef = useRef(null);

  const downloadCard = async () => {
    if (!cardRef.current || !name.trim() || busy) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: '#4b0d19',
      });
      const anchor = document.createElement('a');
      anchor.download = `wocs-season-1-${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
      anchor.href = dataUrl;
      anchor.click();
      setNotice('Card downloaded. Add it to your LinkedIn post.');
    } catch (error) {
      console.error(error);
      setNotice('Could not download the card. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const shareCard = async () => {
    if (!cardRef.current || !name.trim() || busy) return;
    setBusy(true);
    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 3, cacheBust: true });
      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], 'wocs-participant-card.png', { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ title: 'My WoCS participant card', text: 'I’m joining Winter of Code Society — Season 1!', files: [file] });
      } else {
        setNotice('Download your card and attach it to your LinkedIn post.');
      }
    } catch (error) {
      if (error.name !== 'AbortError') setNotice('Sharing is unavailable here. Download the PNG and share it manually.');
    } finally {
      setBusy(false);
    }
  };

  const shareOnLinkedIn = () => {
    if (!name.trim()) return;
    const post = `I'm excited to share that I'm participating in Winter of Code Society (WoCS) Season 1 by The Code Society!

I'll be contributing to real-world open-source projects, learning from the community, and building practical experience along the way. Looking forward to collaborating, learning, and making meaningful contributions!

Learn more: https://thecodesociety.in/

#WoCSSeason1 #WinterOfCodeSociety #TheCodeSociety #OpenSource #OpenSourceContribution #GitHub #DeveloperCommunity #StudentDevelopers #LearnByBuilding #BuildInPublic #TechCommunity #CodingJourney #SoftwareDevelopment #OpenSourceCommunity`;
    const url = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(post)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setNotice('LinkedIn opened with your post. Download your card and attach it before publishing.');
  };



  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="https://thecodesociety.in/"><img className="header-logo" src={SOCIETY_LOGO} alt="" /> <span>THE CODE SOCIETY</span></a>
        <span className="edition">WINTER OF CODE SOCIETY <b /> 2026—27</span>
      </header>

      <section className="intro">
        <p className="eyebrow">WINTER OF CODE SOCIETY · SEASON 1</p>
        <h1>Your contribution. <em>Your story.</em></h1>
        <p className="intro-copy">Create your WoCS card, then share it with your network.</p>
      </section>

      <section className="workspace">
        <section className="form-panel">
          <div className="section-label">01 <span>PERSONALISE YOUR CARD</span></div>
          <h2>Create your card.</h2>
          <label className="field-label" htmlFor="participant-name">FULL NAME</label>
          <input id="participant-name" className="text-input" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" maxLength={34} autoComplete="name" />

          <button className="primary-button" type="button" onClick={downloadCard} disabled={!name.trim() || busy}>
            <ArrowDownToLine size={17} /> {busy ? 'PREPARING CARD…' : 'DOWNLOAD CARD'} <span>↗</span>
          </button>
        </section>

        <section className="preview-panel">
          <div className="section-label">02 <span>LIVE PREVIEW</span></div>
          <div className="card-stage">
            <div className="scene-export" ref={cardRef}>
              <div className="scene-laptop" />
              <div className="scene-cable" />
              <div className="scene-keyboard"><div className="key-grid">{Array.from({length:20},(_,i)=><i key={i} />)}</div></div>
              <div className="scene-chip"><i /><i /><i /><i /><b /></div>
              <div className="badge-lanyard"><span /></div>
              <div className="badge-clip"><i /></div>
              <div className="physical-badge reference-badge">
                <img className="reference-card-image" src={CARD_IMAGE} alt="Winter of Code Society Season 1 participant card" />
                <div className="badge-name-overlay">{name.trim() || 'YOUR NAME'}</div>
              </div>
v>
            </div>
          </div>
          <div className="preview-actions">
            <button type="button" className="download-button" onClick={downloadCard} disabled={!name.trim() || busy}><ArrowDownToLine size={16} /> DOWNLOAD PNG</button>
            <button type="button" className="share-button" onClick={shareCard} disabled={!name.trim() || busy}><Share2 size={16} /> SHARE</button>
            <button type="button" className="linkedin-button" onClick={shareOnLinkedIn} disabled={!name.trim()}><Linkedin size={16} /> SHARE ON LINKEDIN</button>
          </div>
          <p className="preview-hint">Your card updates instantly. Use Share on LinkedIn to open a pre-written post, then attach your downloaded card.</p>
          {notice && <p className="notice" role="status">{notice}</p>}
        </section>
      </section>

      <footer><span>THE CODE SOCIETY</span><span>TURNING STUDENTS INTO CONTRIBUTORS.</span></footer>
    </main>
  );
}
