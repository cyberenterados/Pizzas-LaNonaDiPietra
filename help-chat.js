(() => {
    const trigger = document.getElementById('helpChatTrigger');
    const chat = document.getElementById('helpChat');
    const badge = document.getElementById('helpChatBadge');
    const status = document.getElementById('helpChatStatus');

    if (typeof chat.showModal !== 'function') return;

    document.getElementById('helpChatWhatsApp').href = document.querySelector('.studio-cta').href;
    trigger.hidden = false;

    async function playGreeting() {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const audio = new AudioContext();
        try {
            await audio.resume();
            const start = audio.currentTime;
            const tone = audio.createOscillator();
            const volume = audio.createGain();
            tone.frequency.setValueAtTime(660, start);
            tone.frequency.setValueAtTime(880, start + .09);
            volume.gain.setValueAtTime(.09, start);
            volume.gain.exponentialRampToValueAtTime(.001, start + .26);
            tone.connect(volume).connect(audio.destination);
            tone.addEventListener('ended', () => audio.close().catch(() => {}), { once: true });
            tone.start(start);
            tone.stop(start + .27);
        } catch {
            await audio.close();
        }
    }

    trigger.addEventListener('click', () => {
        chat.showModal();
        trigger.setAttribute('aria-expanded', 'true');
        if (!badge.hidden) {
            badge.hidden = true;
            playGreeting().catch(() => {});
        }
    });

    chat.addEventListener('close', () => {
        trigger.setAttribute('aria-expanded', 'false');
        status.hidden = true;
    });

    document.getElementById('helpChatLocation').addEventListener('click', () => {
        chat.close();
        document.getElementById('location-title').focus();
    });

    document.getElementById('helpChatPdf').addEventListener('click', () => {
        status.hidden = true;
        try {
            generateFlyerPDF(typeof activeMode === 'undefined' ? 'mostrador' : activeMode);
        } catch {
            status.textContent = 'No pudimos descargar la carta. Probá recargar la página.';
            status.hidden = false;
        }
    });
})();
