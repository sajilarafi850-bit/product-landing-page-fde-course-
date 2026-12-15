// Flowing cyan/teal musical notes wave animation for the landing page background

const notes = [
  { id: 1, type: 'eighth', top: '18%', size: 46, duration: 18, delay: -2, opacity: 0.48, blur: 'blur-[0.5px]' },
  { id: 2, type: 'beamed', top: '26%', size: 62, duration: 22, delay: -9, opacity: 0.62, blur: '' },
  { id: 3, type: 'treble', top: '34%', size: 68, duration: 24, delay: -5, opacity: 0.58, blur: '' },
  { id: 4, type: 'doubleEighth', top: '42%', size: 58, duration: 19, delay: -14, opacity: 0.65, blur: '' },
  { id: 5, type: 'eighth', top: '50%', size: 40, duration: 16, delay: -7, opacity: 0.42, blur: 'blur-[1px]' },
  { id: 6, type: 'beamed', top: '30%', size: 54, duration: 21, delay: -17, opacity: 0.55, blur: '' },
  { id: 7, type: 'treble', top: '58%', size: 50, duration: 25, delay: -11, opacity: 0.45, blur: 'blur-[0.5px]' },
  { id: 8, type: 'eighth', top: '66%', size: 60, duration: 20, delay: -3, opacity: 0.52, blur: '' },
  { id: 9, type: 'beamed', top: '46%', size: 66, duration: 23, delay: -19, opacity: 0.6, blur: '' },
  { id: 10, type: 'doubleEighth', top: '74%', size: 48, duration: 17, delay: -12, opacity: 0.38, blur: 'blur-[1.5px]' },
  { id: 11, type: 'eighth', top: '22%', size: 36, duration: 26, delay: -21, opacity: 0.34, blur: 'blur-[1.5px]' },
  { id: 12, type: 'treble', top: '40%', size: 44, duration: 20, delay: -15, opacity: 0.46, blur: 'blur-[0.5px]' },
  { id: 13, type: 'beamed', top: '56%', size: 56, duration: 18, delay: -6, opacity: 0.54, blur: '' },
  { id: 14, type: 'eighth', top: '82%', size: 44, duration: 22, delay: -10, opacity: 0.36, blur: 'blur-[1px]' },
  { id: 15, type: 'doubleEighth', top: '12%', size: 42, duration: 24, delay: -16, opacity: 0.35, blur: 'blur-[1px]' },
  { id: 16, type: 'beamed', top: '68%', size: 52, duration: 19, delay: -1, opacity: 0.48, blur: 'blur-[0.5px]' },
];

function NoteSvg({ type, size }) {
  switch (type) {
    case 'beamed':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
          <path d="M22 44.5c0 4.1-3.9 7.5-8.5 7.5S5 48.6 5 44.5 8.9 37 13.5 37c1.6 0 3.1.4 4.5 1.1V15.5L55 9v29.5c0 4.1-3.9 7.5-8.5 7.5S38 42.6 38 38.5s3.9-7.5 8.5-7.5c1.6 0 3.1.4 4.5 1.1V18.2L22 23.4v21.1z" />
        </svg>
      );
    case 'doubleEighth':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
          <path d="M23 45c0 4.1-3.8 7.5-8.5 7.5S6 49.1 6 45s3.8-7.5 8.5-7.5c1.6 0 3.2.4 4.5 1.1V12h4c2 6 8.5 8.5 11.5 14 2.3 4.2 1.8 9.2-1.5 13.5 1.4-4.2 1.2-7.8-1-10.6-2.4-3-6.4-4.4-9-5.2V45z" />
          <path d="M46 41c0 3.6-3.3 6.5-7.5 6.5S31 44.6 31 41s3.3-6.5 7.5-6.5c1.5 0 2.8.4 4 .9V16h3.5c1.7 5.2 7.2 7.4 9.8 12.1 2 3.6 1.5 7.9-1.2 11.6 1.2-3.6 1-6.7-.9-9.1-2-2.6-5.5-3.8-7.7-4.5V41z" opacity="0.82" />
        </svg>
      );
    case 'treble':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M35 55c-4.5 0-7.5-2.5-7.5-5.8 0-2.6 2-4.4 4.3-4.4 2.1 0 3.7 1.6 3.7 3.6 0 1.8-1.3 3.2-3 3.4" />
          <path d="M35 55V12.5c0-3.5-2.2-6-4.8-6-2.7 0-5.2 3.2-5.2 7.5 0 6.5 11 11.5 11 21 0 5.5-4.3 9.5-9.8 9.5-5.8 0-10.2-4.6-10.2-10.5 0-7.8 8-12.2 15.2-17.5" />
          <path d="M33.5 29.5c-4.5 0-8 3.2-8 7.2 0 3.2 2.4 5.5 5.6 5.5 3.8 0 6.8-3 6.8-7 0-3.6-2-5.7-4.4-5.7z" />
        </svg>
      );
    case 'eighth':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
          <path d="M31 45.5c0 4.4-4 8-9 8s-9-3.6-9-8 4-8 9-8c1.8 0 3.4.5 4.8 1.3V11h4.2c2.2 6.5 9.2 9.2 12.6 15.2 2.6 4.6 2 10.2-1.6 15 1.5-4.6 1.3-8.6-1.1-11.8-2.6-3.4-7-4.9-9.9-5.8v21.9z" />
        </svg>
      );
  }
}

function MusicNotesBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {notes.map((note) => (
        <div
          key={note.id}
          className={`music-note-flow absolute left-0 text-[#72c7d4] drop-shadow-[0_0_14px_rgba(0,229,255,0.42)] ${note.blur}`}
          style={{
            top: note.top,
            animationDuration: `${note.duration}s`,
            animationDelay: `${note.delay}s`,
            '--note-opacity': note.opacity,
          }}
        >
          <NoteSvg type={note.type} size={note.size} />
        </div>
      ))}
    </div>
  );
}

export default MusicNotesBackground;
