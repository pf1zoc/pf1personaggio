const gestori = new WeakMap();

export function collegaSwipe(contenitore, riferimento) {
    let inizio = null;

    const inizia = evento => {
        if (evento.touches.length !== 1 ||
            evento.target.closest("input, textarea, select, button, [role='slider'], [contenteditable='true'], .dialogo")) {
            inizio = null;
            return;
        }

        const tocco = evento.touches[0];
        inizio = { x: tocco.clientX, y: tocco.clientY };
    };

    const termina = evento => {
        if (inizio === null || evento.changedTouches.length !== 1) {
            inizio = null;
            return;
        }

        const tocco = evento.changedTouches[0];
        const spostamentoX = tocco.clientX - inizio.x;
        const spostamentoY = tocco.clientY - inizio.y;
        inizio = null;

        if (Math.abs(spostamentoX) < 55 || Math.abs(spostamentoX) <= Math.abs(spostamentoY) * 1.25)
            return;

        riferimento.invokeMethodAsync("NavigaSwipe", spostamentoX < 0 ? 1 : -1);
    };

    const annulla = () => { inizio = null; };
    contenitore.addEventListener("touchstart", inizia, { passive: true });
    contenitore.addEventListener("touchend", termina, { passive: true });
    contenitore.addEventListener("touchcancel", annulla, { passive: true });
    gestori.set(contenitore, { inizia, termina, annulla });
}

export function scollegaSwipe(contenitore) {
    const gestore = gestori.get(contenitore);
    if (!gestore)
        return;

    contenitore.removeEventListener("touchstart", gestore.inizia);
    contenitore.removeEventListener("touchend", gestore.termina);
    contenitore.removeEventListener("touchcancel", gestore.annulla);
    gestori.delete(contenitore);
}
