/* ==========================================================================
   CUSTOMIZABLE BIRTHDAY SITE SETTINGS
   Edit the values below to personalize the recipient, sender, letter, or music.
   ========================================================================== */
const SITE_CONFIG = {
  recipientName: "Gwyneth",
  senderName: "Kriswald",
  signaturePrefix: "From ",
  heroGreetingPrefix: "Happy Birthday, ",
  heroGreetingSuffix: "!",
  letterDateLabel: "Happy Birthday",

  // Replace "[YOUR LETTER HERE]" with your personal message.
  // Use blank lines (double newline \n\n) to separate paragraphs.
  letterText:
    "Happy Birthday, Gwy! Nice one birthday mo na di mo na ko maaasar na mas matanda ako sayo, anw ayon " +
    "happy birthday sana lahat ng wish mo ngayong birthday mo is sana matupad yon lahat, deserve mo rin " +
    "yan lahat. Nakikita ko rin efforts mo sa NCLEX, and for sure papasa ka dyan and makakaalis na rin " +
    "agad agad. Good luck lang palagi and galingan mo." +
    "\n\n" +
    "Also, for sure naman alam mo na siguro but I think may feelings ako sayo and ayon I just really want " +
    "this to get off my chest and wala kong ineexpect na kung ano galing sayo I mean I'm fine with how our " +
    "setup is goods na rin masaya naman ako and alam ko naman situation mo but sabi ko nga I hate people na di kaya sabihin ano nafefeel " +
    "nila. Parang sumusuko na agad di pa start e no? haha sorry sorry. I just know na parang you're out of " +
    "my league, ewan. Ayon lang. Good luck and Happy Birthday. Enjoy!",

  // Optional: set a path like "assets/birthday-song.mp3" to play your own audio file.
  // Leave empty ("") to use the built-in gentle music-box melody.
  customAudioPath: "audio.mp3",

  // Countdown lock: site stays hidden until this moment (Philippines time = UTC+8)
  lockUntil: new Date("2026-12-07T00:00:00+08:00").getTime()
};

(() => {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const dom = {
    heroTitle: document.getElementById("hero-title"),
    heroLetters: document.getElementById("hero-letters"),
    heroPetals: document.getElementById("hero-petals"),
    bouquetCountText: document.getElementById("bouquet-count-text"),
    viewBouquetBtn: document.getElementById("view-bouquet-btn"),
    gardenStage: document.getElementById("garden-stage"),
    gardenParticles: document.getElementById("garden-particles"),
    gardenAnnouncer: document.getElementById("garden-announcer"),
    bouquetShowcase: document.getElementById("bouquet-showcase"),
    bouquetFlowersLayer: document.getElementById("bouquet-flowers-layer"),
    wishDismissBtn: document.getElementById("wish-dismiss-btn"),
    countdownOverlay: document.getElementById("countdown-overlay"),
    countdownTimer: document.getElementById("countdown-timer"),
    envelopeWrapper: document.getElementById("envelope-wrapper"),
    envelopeBtn: document.getElementById("envelope-btn"),
    envelopeHint: document.getElementById("envelope-hint"),
    letterPeekBtn: document.getElementById("letter-peek-btn"),
    peekTitle: document.querySelector(".peek-title"),
    letterBackdrop: document.getElementById("letter-backdrop"),
    letterModal: document.getElementById("letter-modal"),
    letterCloseBtn: document.getElementById("letter-close-btn"),
    letterDate: document.getElementById("letter-date"),
    letterGreeting: document.getElementById("letter-card-greeting"),
    letterBody: document.getElementById("letter-body"),
    letterClosing: document.getElementById("letter-closing"),
    signatureLine: document.getElementById("signature-line"),
    motionToggle: document.getElementById("motion-toggle"),
    musicToggle: document.getElementById("music-toggle")
  };

  function isMotionReduced() {
    return reducedMotionQuery.matches || document.body.classList.contains("motion-paused");
  }

  function createSvgUse(symbolId, className) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(svgNS, "use");
    use.setAttribute("href", `#${symbolId}`);
    svg.appendChild(use);
    return svg;
  }

  function announce(message) {
    if (!dom.gardenAnnouncer) return;
    dom.gardenAnnouncer.textContent = "";
    window.requestAnimationFrame(() => {
      dom.gardenAnnouncer.textContent = message;
    });
  }

  /* ------------------------------------------------------------------------
     Personalization & Hero Letter-by-Letter Entrance
     ------------------------------------------------------------------------ */
  function applyPersonalization() {
    const fullGreeting = `${SITE_CONFIG.heroGreetingPrefix}${SITE_CONFIG.recipientName}${SITE_CONFIG.heroGreetingSuffix}`;
    const signatureText = `${SITE_CONFIG.signaturePrefix}${SITE_CONFIG.senderName}`;

    document.title = `Happy Birthday, ${SITE_CONFIG.recipientName}`;
    dom.heroTitle.setAttribute("aria-label", fullGreeting);
    dom.peekTitle.textContent = `Dear ${SITE_CONFIG.recipientName},`;
    dom.letterDate.textContent = SITE_CONFIG.letterDateLabel;
    dom.letterGreeting.textContent = `Dear ${SITE_CONFIG.recipientName},`;
    dom.letterClosing.textContent = signatureText;
    dom.signatureLine.textContent = signatureText;

    buildHeroLetters(fullGreeting);
    renderLetterParagraphs(SITE_CONFIG.letterText);
  }

  function buildHeroLetters(text) {
    dom.heroLetters.textContent = "";
    const words = text.split(" ");
    let charIndex = 0;

    words.forEach((word, wordIdx) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "hero-word";

      for (const char of word) {
        const letterSpan = document.createElement("span");
        letterSpan.className = "hero-letter";
        letterSpan.style.setProperty("--letter-index", String(charIndex));
        letterSpan.textContent = char;
        wordSpan.appendChild(letterSpan);
        charIndex += 1;
      }

      dom.heroLetters.appendChild(wordSpan);
      if (wordIdx < words.length - 1) {
        dom.heroLetters.appendChild(document.createTextNode(" "));
        charIndex += 1;
      }
    });
  }

  function buildHeroPetals() {
    const petalColors = ["#9BB8EE", "#6C93D6", "#BDD2F6", "#9BB8EE"];
    const totalPetals = 10;

    for (let i = 0; i < totalPetals; i += 1) {
      const petal = createSvgUse("icon-petal", "drifting-petal");
      const leftPercent = 6 + ((i * 9.5) % 88);
      const sizePx = 16 + ((i * 5) % 14);
      const durationSec = 10 + (i % 5) * 2.2;
      const delaySec = -(i * 1.7);
      const driftX = (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 14);
      const driftRot = (i % 2 === 0 ? 1 : -1) * (90 + (i % 3) * 45);

      petal.style.left = `${leftPercent}%`;
      petal.style.setProperty("--petal-size", `${sizePx}px`);
      petal.style.setProperty("--petal-color", petalColors[i % petalColors.length]);
      petal.style.setProperty("--drift-duration", `${durationSec}s`);
      petal.style.setProperty("--drift-delay", `${delaySec}s`);
      petal.style.setProperty("--drift-x", `${driftX}px`);
      petal.style.setProperty("--drift-rot", `${driftRot}deg`);

      dom.heroPetals.appendChild(petal);
    }
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reducedMotionQuery.matches) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Flower Garden & Cute Pet Interactions
     ------------------------------------------------------------------------ */
  function initGarden() {
    const flowerButtons = Array.from(document.querySelectorAll(".flower-btn"));
    const petButtons = Array.from(document.querySelectorAll(".pet-btn"));
    const totalFlowers = flowerButtons.length;
    const pickedOrder = [];
    let bouquetUnlocked = false;
    let visitorCursor = 0;

    const visitors = [
      { id: "visitor-bee", label: "bee" },
      { id: "visitor-ladybug", label: "ladybug" },
      { id: "visitor-bluebird", label: "bluebird" }
    ];

    const bouquetSlots = [
      { stemX: 136, y: 24, rot: -20 },
      { stemX: 160, y: 14, rot: 0 },
      { stemX: 184, y: 24, rot: 20 },
      { stemX: 128, y: 50, rot: -26 },
      { stemX: 160, y: 44, rot: -3 },
      { stemX: 192, y: 50, rot: 26 },
      { stemX: 138, y: 74, rot: -14 },
      { stemX: 160, y: 70, rot: 3 },
      { stemX: 182, y: 74, rot: 14 }
    ];

    function updateBouquetDisplay() {
      dom.bouquetCountText.textContent = `Bouquet: ${pickedOrder.length} / ${totalFlowers}`;
    }

    function spawnPetalBurst(originEl, colorHex) {
      if (isMotionReduced()) return;

      const stageRect = dom.gardenStage.getBoundingClientRect();
      const itemRect = originEl.getBoundingClientRect();
      const originX = itemRect.left - stageRect.left + itemRect.width / 2;
      const originY = itemRect.top - stageRect.top + itemRect.height * 0.34;
      const particleCount = 7;

      for (let i = 0; i < particleCount; i += 1) {
        const particle = createSvgUse("icon-petal", "burst-particle");
        const angle = (-Math.PI * 0.9) + (i / (particleCount - 1)) * (Math.PI * 0.8);
        const distance = 36 + (i % 3) * 16;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance - 14;
        const rot = (i % 2 === 0 ? 1 : -1) * (100 + i * 24);

        particle.style.left = `${originX}px`;
        particle.style.top = `${originY}px`;
        particle.style.color = colorHex;
        particle.style.setProperty("--tx", `${tx.toFixed(1)}px`);
        particle.style.setProperty("--ty", `${ty.toFixed(1)}px`);
        particle.style.setProperty("--rot", `${rot}deg`);

        dom.gardenParticles.appendChild(particle);
        window.setTimeout(() => particle.remove(), 900);
      }
    }

    function spawnStemVisitor(stemBtn, flowerType) {
      const visitor = visitors[visitorCursor];
      visitorCursor = (visitorCursor + 1) % visitors.length;

      const sprite = createSvgUse(visitor.id, "visitor-sprite");
      const driftX = (visitorCursor % 2 === 0 ? 1 : -1) * 24;
      sprite.style.setProperty("--vx", `${driftX}px`);
      sprite.style.setProperty("--vrot", `${driftX > 0 ? 14 : -14}deg`);

      stemBtn.appendChild(sprite);
      window.setTimeout(() => sprite.remove(), 1600);
      announce(`A little ${visitor.label} visited the ${flowerType} stem.`);
    }

    function renderCompletedBouquet() {
      const svgNS = "http://www.w3.org/2000/svg";
      dom.bouquetFlowersLayer.textContent = "";

      // Each flower symbol draws its bloom at a different horizontal position,
      // so anchor by bloom center (fraction of the symbol's viewBox width) to
      // keep every bloom centered over its slot and inside the paper cone.
      const bloomCenterFrac = {
        tulip: 40 / 80,
        snowdrop: 26 / 80,
        lily: 45 / 90
      };

      pickedOrder.forEach((flowerType, idx) => {
        const slot = bouquetSlots[idx % bouquetSlots.length];
        const group = document.createElementNS(svgNS, "g");
        group.setAttribute("class", "bouquet-bloom-slot");
        group.style.setProperty("--slot-index", String(idx));

        const use = document.createElementNS(svgNS, "use");
        const w = 64;
        const h = 96;
        const frac = bloomCenterFrac[flowerType] ?? 0.5;
        const xPos = slot.stemX - w * frac;
        const cy = slot.y + h * 0.88;

        use.setAttribute("href", `#flower-${flowerType}`);
        use.setAttribute("x", String(xPos));
        use.setAttribute("y", String(slot.y));
        use.setAttribute("width", String(w));
        use.setAttribute("height", String(h));
        use.setAttribute("transform", `rotate(${slot.rot} ${slot.stemX} ${cy})`);

        group.appendChild(use);
        dom.bouquetFlowersLayer.appendChild(group);
      });
    }

    function revealCompletedBouquet() {
      bouquetUnlocked = true;
      renderCompletedBouquet();
      dom.bouquetShowcase.hidden = false;
      dom.viewBouquetBtn.hidden = false;
      announce("Make a wish! Your birthday bouquet with all 9 flowers is ready.");

      if (!isMotionReduced()) {
        const confettiColors = ["#F4C542", "#F291B0", "#6C93D6", "#FFFFFF"];
        const totalConfetti = 26;
        const stageWidth = dom.gardenStage.clientWidth || 360;

        for (let i = 0; i < totalConfetti; i += 1) {
          const piece = createSvgUse("icon-petal", "confetti-piece");
          const startX = (stageWidth * 0.08) + ((i / totalConfetti) * stageWidth * 0.84);
          const driftX = (i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 12);
          const dropY = 140 + (i % 4) * 38;

          piece.style.left = `${startX}px`;
          piece.style.top = "10px";
          piece.style.color = confettiColors[i % confettiColors.length];
          piece.style.setProperty("--cx", `${driftX}px`);
          piece.style.setProperty("--cy", `${dropY}px`);
          piece.style.setProperty("--crot", `${160 + i * 18}deg`);
          piece.style.animationDelay = `${(i % 6) * 60}ms`;

          dom.gardenParticles.appendChild(piece);
          window.setTimeout(() => piece.remove(), 2500);
        }
      }
    }

    flowerButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const flowerType = btn.dataset.type || "flower";
        const flowerColor = btn.dataset.color || "#F4C542";

        if (btn.classList.contains("is-picked")) {
          spawnStemVisitor(btn, flowerType);
          return;
        }

        btn.classList.add("is-picked");
        btn.setAttribute("aria-label", `Visit picked ${flowerType} stem`);

        pickedOrder.push(flowerType);
        updateBouquetDisplay();
        spawnPetalBurst(btn, flowerColor);
        announce(`Picked a ${flowerType}. ${pickedOrder.length} of ${totalFlowers} flowers gathered.`);

        if (pickedOrder.length === totalFlowers && !bouquetUnlocked) {
          revealCompletedBouquet();
        }
      });
    });

    if (dom.viewBouquetBtn) {
      dom.viewBouquetBtn.addEventListener("click", () => {
        if (!bouquetUnlocked) return;
        dom.bouquetShowcase.hidden = false;
        dom.bouquetShowcase.scrollIntoView({
          behavior: isMotionReduced() ? "auto" : "smooth",
          block: "nearest"
        });
      });
    }

    petButtons.forEach((btn) => {
      let happyTimer = null;

      btn.addEventListener("click", () => {
        const petType = btn.dataset.pet === "cat" ? "cat" : "puppy";
        const petSound = btn.dataset.sound || "woof!";

        btn.classList.remove("is-happy");
        // Force reflow so rapid clicks replay the hop cleanly.
        void btn.offsetWidth;
        btn.classList.add("is-happy");

        if (!isMotionReduced()) {
          const heart = createSvgUse("icon-heart", "pet-heart");
          heart.style.left = "50%";
          heart.style.top = "8px";
          btn.appendChild(heart);
          window.setTimeout(() => heart.remove(), 980);
        }

        announce(`The ${petType} says ${petSound}`);

        if (happyTimer) {
          window.clearTimeout(happyTimer);
        }
        happyTimer = window.setTimeout(() => {
          btn.classList.remove("is-happy");
        }, 1800);
      });
    });

    if (dom.wishDismissBtn) {
      dom.wishDismissBtn.addEventListener("click", () => {
        dom.bouquetShowcase.hidden = true;
      });
    }
  }

  /* ------------------------------------------------------------------------
     The Envelope & Readable Paper Letter Modal
     ------------------------------------------------------------------------ */
  function renderLetterParagraphs(rawText) {
    dom.letterBody.textContent = "";
    const paragraphs = String(rawText)
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const blocks = paragraphs.length > 0 ? paragraphs : ["[YOUR LETTER HERE]"];

    blocks.forEach((text, index) => {
      const p = document.createElement("p");
      p.className = "letter-paragraph";
      p.style.setProperty("--line-index", String(index));
      p.textContent = text;
      dom.letterBody.appendChild(p);
    });
  }

  function trapFocus(modal, onClose) {
    const focusable = modal.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function onKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || focusable.length === 0) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeydown);
    if (first) first.focus();

    return () => document.removeEventListener("keydown", onKeydown);
  }

  function initLetter() {
    let envelopeOpened = false;
    let releaseFocusTrap = null;
    let lastFocusTarget = dom.envelopeBtn;

    function openEnvelope() {
      if (envelopeOpened) {
        openLetterModal();
        return;
      }
      envelopeOpened = true;
      dom.envelopeWrapper.classList.add("is-open");
      dom.envelopeBtn.setAttribute("aria-expanded", "true");
      dom.envelopeBtn.setAttribute("aria-label", "Envelope opened. Activate the peeking letter to read.");
      dom.envelopeHint.textContent = "Tap the letter to read it";
      dom.letterPeekBtn.removeAttribute("aria-hidden");
      dom.letterPeekBtn.tabIndex = 0;

      window.setTimeout(() => {
        if (envelopeOpened && dom.letterBackdrop.hidden) {
          dom.letterPeekBtn.focus({ preventScroll: true });
        }
      }, 420);
    }

    function openLetterModal() {
      lastFocusTarget = document.activeElement || dom.letterPeekBtn;
      renderLetterParagraphs(SITE_CONFIG.letterText);
      dom.letterBackdrop.hidden = false;
      document.body.style.overflow = "hidden";
      releaseFocusTrap = trapFocus(dom.letterModal, closeLetterModal);
    }

    function closeLetterModal() {
      if (dom.letterBackdrop.hidden) return;
      dom.letterBackdrop.hidden = true;
      document.body.style.overflow = "";
      if (releaseFocusTrap) {
        releaseFocusTrap();
        releaseFocusTrap = null;
      }
      if (lastFocusTarget && typeof lastFocusTarget.focus === "function") {
        lastFocusTarget.focus();
      }
    }

    dom.envelopeBtn.addEventListener("click", openEnvelope);
    dom.letterPeekBtn.addEventListener("click", openLetterModal);
    dom.letterCloseBtn.addEventListener("click", closeLetterModal);

    dom.letterBackdrop.addEventListener("click", (event) => {
      if (event.target === dom.letterBackdrop) {
        closeLetterModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Motion Pause Toggle (R-39) & Soft Music Toggle
     ------------------------------------------------------------------------ */
  function initUtilityControls() {
    function syncMotionButton(paused) {
      document.body.classList.toggle("motion-paused", paused);
      dom.motionToggle.setAttribute("aria-pressed", String(paused));
      dom.motionToggle.setAttribute(
        "aria-label",
        paused ? "Resume ambient motion" : "Pause ambient motion"
      );
      const useEl = dom.motionToggle.querySelector("use");
      if (useEl) {
        useEl.setAttribute("href", paused ? "#icon-motion-play" : "#icon-motion-pause");
      }
    }

    syncMotionButton(reducedMotionQuery.matches);

    dom.motionToggle.addEventListener("click", () => {
      const nextPaused = !document.body.classList.contains("motion-paused");
      syncMotionButton(nextPaused);
    });

    // Music player: uses customAudioPath if provided, otherwise plays a gentle Web Audio music box.
    let isMusicPlaying = false;
    let customAudio = null;
    let audioCtx = null;
    let melodyTimer = null;

    // Gentle Happy Birthday melody in C major (frequency in Hz, beats)
    const melodyNotes = [
      [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [349.23, 1.0], [329.63, 2.0],
      [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [392.0, 1.0], [349.23, 2.0],
      [261.63, 0.75], [261.63, 0.25], [523.25, 1.0], [440.0, 1.0], [349.23, 1.0], [329.63, 1.0], [293.66, 1.8],
      [466.16, 0.75], [466.16, 0.25], [440.0, 1.0], [349.23, 1.0], [392.0, 1.0], [349.23, 2.4]
    ];
    let noteCursor = 0;

    function updateMusicButton(playing) {
      isMusicPlaying = playing;
      dom.musicToggle.setAttribute("aria-pressed", String(playing));
      dom.musicToggle.setAttribute(
        "aria-label",
        playing ? "Pause gentle birthday music" : "Play gentle birthday music"
      );
      const useEl = dom.musicToggle.querySelector("use");
      if (useEl) {
        useEl.setAttribute("href", playing ? "#icon-sound-on" : "#icon-sound-off");
      }
    }

    function playMusicBoxStep() {
      if (!isMusicPlaying || !audioCtx) return;
      const [freq, beats] = melodyNotes[noteCursor];
      const now = audioCtx.currentTime;
      const duration = beats * 0.48;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.04);

      noteCursor = (noteCursor + 1) % melodyNotes.length;
      melodyTimer = window.setTimeout(playMusicBoxStep, beats * 480);
    }

    function startMusicBox() {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) {
        audioCtx = new AudioContextCtor();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      noteCursor = 0;
      playMusicBoxStep();
    }

    function stopMusic() {
      if (melodyTimer) {
        window.clearTimeout(melodyTimer);
        melodyTimer = null;
      }
      if (customAudio) {
        customAudio.pause();
      }
      updateMusicButton(false);
    }

    dom.musicToggle.addEventListener("click", () => {
      if (isMusicPlaying) {
        stopMusic();
        return;
      }

      updateMusicButton(true);

      if (SITE_CONFIG.customAudioPath) {
        if (!customAudio) {
          customAudio = new Audio(SITE_CONFIG.customAudioPath);
          customAudio.loop = true;
          customAudio.volume = 0.45;
          customAudio.addEventListener("error", () => {
            customAudio = null;
            if (isMusicPlaying) startMusicBox();
          });
        }
        customAudio.play().catch(() => {
          if (isMusicPlaying) startMusicBox();
        });
      } else {
        startMusicBox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Countdown Lock (R-40): hides the whole site until the target moment,
     then reveals it with a gentle fade-in.
     ------------------------------------------------------------------------ */
  function initCountdownLock() {
    if (!dom.countdownOverlay || !dom.countdownTimer || SITE_CONFIG.lockUntil == null) return;

    const targetMs = SITE_CONFIG.lockUntil;

    function tick() {
      const remaining = targetMs - Date.now();

      if (remaining <= 0) {
        dom.countdownOverlay.remove();
        document.body.classList.remove("locked");
        document.body.style.overflow = "";
        announce("Your birthday surprise is ready!");
        return;
      }

      const totalSeconds = Math.floor(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      dom.countdownTimer.textContent = [
        String(days).padStart(2, "0") + "d",
        String(hours).padStart(2, "0") + "h",
        String(minutes).padStart(2, "0") + "m",
        String(seconds).padStart(2, "0") + "s"
      ].join(" ");

      requestAnimationFrame(tick);
    }

    tick();
  }

  /* ------------------------------------------------------------------------
     Initialize Page
     ------------------------------------------------------------------------ */
  applyPersonalization();
  buildHeroPetals();
  initScrollReveal();
  initGarden();
  initLetter();
  initUtilityControls();
  initCountdownLock();
})();
