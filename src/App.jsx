import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { ArrowDownToLine, RefreshCw, Upload, Share2, Linkedin } from 'lucide-react';

const ROLES = ['Contributor', 'Mentor', 'Project Admin', 'Campus Ambassador', 'Core Team'];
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
  const [role, setRole] = useState('Contributor');
  const [photo, setPhoto] = useState('');
  const [avatar, setAvatar] = useState(() => Math.floor(Math.random() * AVATARS.length));
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const cardRef = useRef(null);
  const fileRef = useRef(null);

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
    setNotice('LinkedIn opened with your post. Download your ID card and attach it before publishing.');
  };

  const handlePhoto = event => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNotice('Please choose an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setNotice('Please choose a photo under 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(String(reader.result));
      setNotice('');
    };
    reader.readAsDataURL(file);
  };

  const useAvatar = () => {
    setPhoto('');
    setAvatar(current => (current + 1 + Math.floor(Math.random() * (AVATARS.length - 1))) % AVATARS.length);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="https://thecodesociety.in/"><img className="header-logo" src={SOCIETY_LOGO} alt="" /> <span>THE CODE SOCIETY</span></a>
        <span className="edition">WINTER OF CODE SOCIETY <b /> 2026—27</span>
      </header>

      <section className="intro">
        <p className="eyebrow">YOUR COMMUNITY. YOUR CONTRIBUTION. YOUR CARD.</p>
        <h1>Make it <em>official.</em></h1>
        <p className="intro-copy">Build your WoCS identity card, then share it with your network.</p>
      </section>

      <section className="workspace">
        <section className="form-panel">
          <div className="section-label">01 <span>PERSONALISE YOUR CARD</span></div>
          <h2>Make it yours.</h2>
          <label className="field-label" htmlFor="participant-name">FULL NAME</label>
          <input id="participant-name" className="text-input" value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" maxLength={34} autoComplete="name" />
          <label className="field-label" htmlFor="participant-role">SELECT YOUR ROLE</label>
          <select id="participant-role" className="text-input role-select" value={role} onChange={e => setRole(e.target.value)}>
            {ROLES.map(item => <option key={item} value={item}>{item}</option>)}
          </select>

          <div className="field-label photo-label">PROFILE PHOTO</div>
          <div className="photo-controls">
            <button className="photo-button" type="button" onClick={() => fileRef.current?.click()}><Upload size={15} /> UPLOAD PHOTO</button>
            <button className="avatar-button" type="button" onClick={useAvatar}><RefreshCw size={14} /> RANDOM AVATAR</button>
            <input ref={fileRef} className="hidden-file" type="file" accept="image/*" onChange={handlePhoto} />
          </div>
          <p className="helper-text">Choose a photo or use a randomly generated illustrated avatar. JPG, PNG or WEBP · Max 5 MB.</p>

          <button className="primary-button" type="button" onClick={downloadCard} disabled={!name.trim() || busy}>
            <ArrowDownToLine size={17} /> {busy ? 'PREPARING CARD…' : 'DOWNLOAD ID CARD'} <span>↗</span>
          </button>
          <p className="privacy-note">Your photo stays in this browser and is only included in the image you download.</p>
        </section>

        <section className="preview-panel">
          <div className="section-label">02 <span>LIVE PREVIEW</span></div>
          <div className="card-stage">
            <div className="badge-export" ref={cardRef}>
              <div className="workbench-tools tool-tweezers" />
              <div className="lanyard">
                <div className="strap" />
                <div className="strap-band" />
                <div className="clip-ring" />
                <div className="clip-hook" />
              </div>
              <article className="id-card">
                <div className="clear-shell">
                  <div className="pcb-strip">
                    <div className="pcb-chip chip-one" /><div className="pcb-chip chip-two" />
                    <div className="pcb-traces" /><div className="pcb-light" />
                  </div>
                  <div className="card-paper">
                    <div className="card-event">
                      <img className="society-logo" src={SOCIETY_LOGO} alt="The Code Society logo" />
                      <div><span>THE CODE SOCIETY PRESENTS</span><strong>WoCS <b>SEASON 1</b></strong><small>WINTER OF CODE SOCIETY</small></div>
                    </div>
                    <div className="portrait-frame">
                      {photo ? <img src={photo} alt="Participant portrait" /> : <Avatar variant={avatar} />}
                    </div>
                    <div className="participant-name">{name.trim() || 'YOUR NAME'}</div>
                    <div className="card-data">
                      <div><span>STATUS</span><strong>PARTICIPANT</strong></div>
                      <div><span>ROLE</span><strong>{role.toUpperCase()}</strong></div>
                      <div><span>SEASON</span><strong>01</strong></div>
                    </div>
                    <div className="yellow-band">
                      <div className="barcode" aria-hidden="true">{Array.from({length:42},(_,i)=><i key={i} />)}</div>
                      <span>THE CODE SOCIETY</span>
                      <strong>28.12</strong>
                    </div>
                  </div>
                  <div className="shell-glare" />
                </div>
              </article>
              <div className="workbench-tools tool-screw screw-one" />
              <div className="workbench-tools tool-screw screw-two" />
              <div className="workbench-tools tool-screw screw-three" />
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
