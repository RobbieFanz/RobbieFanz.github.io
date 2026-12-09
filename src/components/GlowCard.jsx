import './GlowCard.css';

export function GlowCard({ children, className = '' }) {
  function handlePointerMove(event) {
    if (event.pointerType === 'touch') return;

    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`);
  }

  return (
    <section className={`glow-card ${className}`} onPointerMove={handlePointerMove}>
      {children}
    </section>
  );
}
