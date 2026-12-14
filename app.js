(() => {
  'use strict';

  /* =========================================================
     DATA
     ========================================================= */
  const YT_VIDEO_ID = 'rnYsg2a5_xQ'; // Rey Vaqueiro - Super Herói (Ao Vivo)
  const SLIDE_TRACKS = {
    opening: {
      videoId: 'YVY-80RKA6E',
      start: 104, // 1:44
      end: 120,   // 2:00
      label: '🎵 Trilha de Abertura (1:44 – 2:00)'
    },
    stats: {
      videoId: 'A53-HLvi1lQ',
      start: 60, // 1:00
      end: 85,   // 1:25
      label: '🎵 Trilha Os Números do Ano (1:00 – 1:25)'
    },
    qg: {
      videoId: 'iO_EfwZO8O0',
      start: 47, // 0:47
      end: 67,   // 1:07
      label: '🎵 Trilha QG • Villa & Resenha (0:47 – 1:07)'
    },
    vaquejada: {
      videoId: '1Y8CqaMjQwY',
      start: 188, // 3:08
      end: 207,   // 3:27
      label: '🎵 Trilha Vaquejada de Garanhuns (3:08 – 3:27)'
    },
    dominguinhos: {
      videoId: 'vAM1xXdRnH0',
      start: 72, // 1:12
      end: 89,   // 1:29
      label: '🎵 Trilha Viva Dominguinhos (1:12 – 1:29)'
    },
    fig: {
      videoId: 'BUQG_KMT3PM',
      start: 71, // 1:11
      end: 84,   // 1:24
      label: '🎵 Trilha FIG • Felipe Amorim (1:11 – 1:24)'
    },
    carnaval: {
      videoId: 'hUEtlUxhXu0',
      start: 49, // 0:49
      end: 75,   // 1:15
      label: '🎵 Trilha Carnaval 2026 (0:49 – 1:15)'
    },
    spotlight: {
      videoId: 'eo8iUBYphGg',
      start: 50, // 0:50
      end: 76,   // 1:16
      label: '🎵 Trilha Noite Clássica (0:50 – 1:16)'
    },
    phrases: {
      videoId: 'WC7KkwYUdC8',
      start: 46, // 0:46
      end: 70,   // 1:10
      label: '🎵 Trilha Top 5 Frases (0:46 – 1:10)'
    },
    gallery: {
      videoId: 'Yr_aXbQDz_o',
      start: 34, // 0:34
      end: 55,   // 0:55
      label: '🎵 Trilha 27 Registros (0:34 – 0:55)'
    },
    finale: {
      videoId: '6IEjcMDUVq0',
      start: 13, // 0:13
      end: 40,   // 0:40
      label: '🎵 Trilha Encerramento (0:13 – 0:40)'
    }
  };

  const MEMBERS = [
    { id: 'euclides', name: 'Euclides', short: 'Euclides (CEO)', badge: 'CEO', ig: 'euclides.laurindo', note: 'CEO • Comandante supremo dos uz🅱️oyzinhos', avatar: 'assets/avatars/euclides.jpg', isCeo: true },
    { id: 'joca', name: 'Joaci (Joca) 🅱️', short: 'Joaci (Joca)', badge: 'Diretor Financeiro e Marketing', ig: 'joaci.laurindo', note: 'Diretor Financeiro e Marketing • Gerenciou os +106k de gastos 💼', avatar: 'assets/avatars/joca.jpg' },
    { id: 'jp', name: 'Jp do Milho 🅱️', short: 'Jp do Milho', badge: 'Diretor do Networking', ig: 'jpgaama', note: 'Diretor do Networking • Conectando rolês e 0 drone no Carnaval 🌽', avatar: 'assets/avatars/jp.jpg' },
    { id: 'caxa', name: 'Caxa do Bolo 🅱️', short: 'Caxa do Bolo', badge: 'Diretor de Eventos', ig: 'gustavocaixa', note: 'Diretor de Eventos • Responsável pelos 43 rolês do ano 🎂', avatar: 'assets/avatars/caxa.jpg' },
    { id: 'natan', name: 'Natan dos Cavalos 🅱️', short: 'Natan dos Cavalos', badge: 'Diretor de Relações Pessoais', ig: 'natanvinicius_t', note: 'Diretor de Relações Pessoais • Diplomacia oficial na Vaquejada 🐎', avatar: 'assets/avatars/natan.jpg' },
    { id: 'pamonha', name: 'Caba da Pamonha 🅱️', short: 'Caba da Pamonha', badge: 'Diretor da Resenha', ig: 'andrelinsl', note: 'Diretor da Resenha • Chefe oficial do departamento de pérolas 🌽', avatar: 'assets/avatars/pamonha.jpg' },
    { id: 'heitor', name: 'Heitor da Tomate 🅱️', short: 'Heitor da Tomate', badge: 'Diretor dos Miseráveis', ig: '_heitorcalado_', note: 'Diretor dos Miseráveis • Modo blessed 🍅 (faltou no Xand 👀)', avatar: 'assets/avatars/heitor.jpg' },
    { id: 'pazzin', name: 'Pazzin das Encomendas 🅱️', short: 'Pazzin', badge: 'Sênior dos Miseráveis', ig: 'joao.pazzin', note: 'Sênior dos Miseráveis • Braço direito da diretoria ✝️', avatar: 'assets/avatars/pazzin.jpg' },
    { id: 'vina', name: 'Vina da Banana 🅱️', short: 'Vina da Banana', badge: 'Gerente de Vendas e Sênior da Resenha', ig: 'viniciuswandell', note: 'Gerente de Vendas e Sênior da Resenha • Presente em quase tudo 🎰', avatar: 'assets/avatars/vina.jpg' },
    { id: 'victor', name: 'Victor da Melancia 🅱️', short: 'Victor da Melancia', badge: 'Sênior da Resenha', ig: 'victorjfc7', note: 'Sênior da Resenha • Veterano de confiança do grupo 🍉', avatar: 'assets/avatars/victor.jpg' },
    { id: 'roger', name: 'Róger do Lavajato 🅱️', short: 'Róger do Lavajato', badge: 'Diretor de Empreendimento', ig: 'roginhow', note: 'Diretor de Empreendimento • Visão de negócios no Lavajato 🚿', avatar: 'assets/avatars/roger.jpg' }
  ];

  const PHOTOS = [
    { src: 'assets/photos/foto-01.jpg', cat: 'villa', caption: 'Noite de resenha na mesa' },
    { src: 'assets/photos/foto-02.jpg', cat: 'villa', caption: 'Villa Sertaneja & Resenha Bar • Mesa cheia' },
    { src: 'assets/photos/foto-03.jpg', cat: 'villa', caption: 'Noite clássica dos uz🅱️oyzinhos • Destaque' },
    { src: 'assets/photos/foto-04.jpg', cat: 'shows', caption: 'Vaquejada de Garanhuns 2026 • A tropa reunida' },
    { src: 'assets/photos/foto-05.jpg', cat: 'resenha', caption: 'Futsal dos uz🅱️oyzinhos 2026' },
    { src: 'assets/photos/foto-06.jpg', cat: 'villa', caption: 'Mais uma das 15 aparições no QG' },
    { src: 'assets/photos/foto-07.jpg', cat: 'shows', caption: 'Vaquejada de Garanhuns 2026 • Foto principal' },
    { src: 'assets/photos/foto-08.jpg', cat: 'shows', caption: 'FIG 2026 • Noite de Felipe Amorim' },
    { src: 'assets/photos/foto-09.jpg', cat: 'shows', caption: 'Viva Dominguinhos • A noite rendeu' },
    { src: 'assets/photos/foto-10.jpg', cat: 'shows', caption: 'Frio de Garanhuns no Festival' },
    { src: 'assets/photos/foto-11.jpg', cat: 'villa', caption: 'Resenha noturna' },
    { src: 'assets/photos/foto-12.jpg', cat: 'villa', caption: 'Mesa clássica com a galera' },
    { src: 'assets/photos/foto-13.jpg', cat: 'shows', caption: 'Vaquejada de Garanhuns 2026 • Polaroid oficial' },
    { src: 'assets/photos/foto-14.jpg', cat: 'villa', caption: 'Dia de jogo no QG' },
    { src: 'assets/photos/foto-15.jpg', cat: 'villa', caption: 'Villa Sertaneja & Resenha Bar • Presença confirmada' },
    { src: 'assets/photos/foto-16.jpg', cat: 'shows', caption: 'Festival de Inverno • Felipe Amorim' },
    { src: 'assets/photos/foto-17.jpg', cat: 'shows', caption: 'Viva Dominguinhos • Viva Garanhuns 2026' },
    { src: 'assets/photos/foto-18.jpg', cat: 'villa', caption: 'Mais uma mesa das 15 aparições' },
    { src: 'assets/photos/foto-19.jpg', cat: 'resenha', caption: 'Pose oficial no espelho' },
    { src: 'assets/photos/foto-20.jpg', cat: 'villa', caption: 'Camisa da Seleção e resenha' },
    { src: 'assets/photos/foto-21.jpg', cat: 'resenha', caption: 'Carnaval 2026 • A tropa na folia' },
    { src: 'assets/photos/foto-22.jpg', cat: 'resenha', caption: 'Carnaval 2026 • A resenha foi feita e ngm rodou no drone' },
    { src: 'assets/photos/foto-23.jpg', cat: 'resenha', caption: 'Quarteto do futsal' },
    { src: 'assets/photos/foto-24.jpg', cat: 'villa', caption: 'Mesa cheia no Villa & Resenha • Balde na mesa' },
    { src: 'assets/photos/foto-25.jpg', cat: 'resenha', caption: 'Pós-futsal com o manto da tropa' },
    { src: 'assets/photos/foto-26.jpg', cat: 'resenha', caption: 'A bandeira oficial dos uz🅱️oyzinhos 🅱️' },
    { src: 'assets/photos/foto-27.jpg', cat: 'resenha', caption: 'Churrasco e resenha em casa com a tropa' }
  ];

  const SALVES = [
    { src: 'assets/salves/salve-01.mp4', title: 'SALVE #01 • uz🅱️oyzinhos' },
    { src: 'assets/salves/salve-02.mp4', title: 'SALVE #02 • uz🅱️oyzinhos' },
    { src: 'assets/salves/salve-03.mp4', title: 'SALVE #03 • uz🅱️oyzinhos' },
    { src: 'assets/salves/salve-04.mp4', title: 'SALVE #04 • uz🅱️oyzinhos' },
    { src: 'assets/salves/salve-05.mp4', title: 'SALVE #05 • uz🅱️oyzinhos' },
    { src: 'assets/salves/salve-06.mp4', title: 'SALVE #06 • uz🅱️oyzinhos' },
    { src: 'assets/salves/salve-07.mp4', title: 'SALVE #07 • uz🅱️oyzinhos' },
    { src: 'assets/salves/salve-08.mp4', title: 'SALVE #08 • uz🅱️oyzinhos' },
    { src: 'assets/salves/salve-09.mp4', title: 'SALVE #09 • uz🅱️oyzinhos' },
    { src: 'assets/salves/salve-10.mp4', title: 'SALVE #10 • uz🅱️oyzinhos' }
  ];

  const SLIDE_NAMES = [
    'Capa 2026',
    'Diretoria Executiva 🅱️',
    'Os Números de 2026',
    'QG: Villa & Resenha (15x)',
    'Rolê #1: Vaquejada',
    'Rolê #2: Viva Dominguinhos',
    'Rolê #3: FIG (Felipe Amorim)',
    'Rolê #4: Carnaval 2026',
    'Destaque: Noite Clássica',
    'Top 5 Frases do Ano',
    'Mural: 27 Fotos',
    'Salves (10 Vídeos) 📼',
    'Vídeo do Ano: JP 🎬',
    'Card Final 🅱️'
  ];

  const POLL_CATEGORIES = [
    {
      id: 'mvp',
      icon: '🏆',
      short: 'MVP',
      title: 'MVP do Ano 2026',
      desc: 'Quem carregou o grupo e a resenha nas costas o ano inteiro?'
    },
    {
      id: 'bolo',
      icon: '👻',
      short: 'Sumido',
      title: 'Rei do Bolo / Mais Sumido',
      desc: 'Fala que vai, some do nada ou falta na chamada do rolê.'
    },
    {
      id: 'resenha',
      icon: '🗣️',
      short: 'Pérolas',
      title: 'Mais Sem Filtro / Resenheiro',
      desc: 'O principal responsável pelas frases do Top 5 do ano.'
    },
    {
      id: 'villa',
      icon: '🍺',
      short: 'QG',
      title: 'Sócio Vitalício do QG',
      desc: 'Cadeira cativa nas 15 aparições no Villa Sertaneja & Resenha Bar.'
    },
    {
      id: 'apulso',
      icon: '💘',
      short: 'Apulso',
      title: 'Líder da Tropa do Apulso',
      desc: 'O maior atacante (ou mais iludido) de 2026.'
    }
  ];

  /* =========================================================
     ELEMENTS & STATE
     ========================================================= */
  const slides = Array.from(document.querySelectorAll('.slide'));
  const progressTrack = document.getElementById('progressTrack');
  const slideCounter = document.getElementById('slideCounter');
  const navLabel = document.getElementById('navLabel');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const pauseIcon = document.getElementById('pauseIcon');
  const playIcon = document.getElementById('playIcon');
  const menuBtn = document.getElementById('menuBtn');
  const indexDrawer = document.getElementById('indexDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawerList = document.getElementById('drawerList');
  const globalToast = document.getElementById('globalToast');
  const burstLayer = document.getElementById('burstLayer');

  // Audio / Music UI
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const soundOnIcon = document.getElementById('soundOnIcon');
  const soundOffIcon = document.getElementById('soundOffIcon');
  const vinylDisc = document.getElementById('vinylDisc');
  const eqBars = document.getElementById('eqBars');
  const scrubberFill = document.getElementById('scrubberFill');
  const trackCurrentTime = document.getElementById('trackCurrentTime');
  const trackDurationTime = document.getElementById('trackDurationTime');
  const trackStatusLabel = document.getElementById('trackStatusLabel');
  const mainPlayTrackBtn = document.getElementById('mainPlayTrackBtn');
  const mainPlayBtnText = document.getElementById('mainPlayBtnText');

  let currentIndex = 0;
  let isPaused = false;
  let rafId = null;
  let elapsed = 0;
  let lastTick = 0;
  let toastTimer = null;

  const progressFills = [];

  /* =========================================================
     CONTINUOUS SOUNDTRACK (YOUTUBE IFRAME API + LOCAL MP3 FALLBACK)
     ========================================================= */
  let ytPlayer = null;
  let ytReady = false;
  let pendingPlay = false;
  let isMusicPlaying = false;
  let userWantsSound = false;
  let activeTrackKey = 'main'; // 'main' | key of SLIDE_TRACKS
  let savedMainTime = 0;

  function getSlideTrackKey(idx = currentIndex) {
    const theme = slides[idx] && slides[idx].dataset.theme;
    if (theme === 'intro' || theme === 'roster') return 'opening';
    return theme && SLIDE_TRACKS[theme] ? theme : 'main';
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function syncMusicUI(playing) {
    isMusicPlaying = playing;
    musicToggleBtn.classList.toggle('is-playing', playing);
    soundOnIcon.style.display = playing ? 'block' : 'none';
    soundOffIcon.style.display = playing ? 'none' : 'block';

    if (vinylDisc) vinylDisc.classList.toggle('is-spinning', playing);
    if (eqBars) eqBars.classList.toggle('is-idle', !playing);
    if (trackStatusLabel) trackStatusLabel.textContent = playing ? 'TOCANDO AGORA 🔊' : 'PAUSADO • TOQUE PARA OUVIR';
    if (mainPlayBtnText) mainPlayBtnText.textContent = playing ? '⏸ Pausar música' : '▶ Tocar agora nos Stories';
  }

  function initYouTubePlayer() {
    window.onYouTubeIframeAPIReady = () => {
      ytPlayer = new window.YT.Player('ytPlayerMount', {
        height: '200',
        width: '200',
        videoId: YT_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: YT_VIDEO_ID,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          origin: window.location.origin.startsWith('http') ? window.location.origin : undefined
        },
        events: {
          onReady: () => {
            ytReady = true;
            try {
              ytPlayer.setVolume(85);
            } catch {}
            if (pendingPlay) {
              pendingPlay = false;
              playSoundtrack(true);
            }
          },
          onStateChange: (ev) => {
            const YTState = window.YT.PlayerState;
            const customTrack = SLIDE_TRACKS[activeTrackKey];
            if (ev.data === YTState.PLAYING) {
              syncMusicUI(true);
            } else if (ev.data === YTState.PAUSED) {
              // Ignore transient pause right at custom clip end while looping
              if (customTrack && userWantsSound) {
                try {
                  const t = ytPlayer.getCurrentTime() || 0;
                  if (t >= customTrack.end - 0.6) {
                    ytPlayer.seekTo(customTrack.start, true);
                    ytPlayer.playVideo();
                    return;
                  }
                } catch {}
              }
              syncMusicUI(false);
            } else if (ev.data === YTState.ENDED) {
              try {
                if (customTrack) {
                  ytPlayer.seekTo(customTrack.start, true);
                  ytPlayer.playVideo();
                } else {
                  ytPlayer.seekTo(0, true);
                  ytPlayer.playVideo();
                }
              } catch {}
            }
          },
          onError: () => {
            syncMusicUI(false);
            if (trackStatusLabel) trackStatusLabel.textContent = 'ABRIR NO YOUTUBE / SPOTIFY';
          }
        }
      });
    };

    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  }

  function isVideoSlide(idx = currentIndex) {
    const theme = slides[idx] && slides[idx].dataset.theme;
    return theme === 'salves' || theme === 'video-ano';
  }

  function isSalvesSlide(idx = currentIndex) {
    return slides[idx] && slides[idx].dataset.theme === 'salves';
  }

  function syncTrackForSlide(idx) {
    // Pause any local MP4 videos that aren't on the active slide
    const sv = document.getElementById('salveVideo');
    const jv = document.getElementById('jpVideo');
    const activeTheme = slides[idx] && slides[idx].dataset.theme;
    if (sv && !sv.paused && activeTheme !== 'salves') sv.pause();
    if (jv && !jv.paused && activeTheme !== 'video-ano') jv.pause();

    // On video slides (Salves or Vídeo do Ano), duck/pause background YouTube soundtrack
    if (isVideoSlide(idx)) {
      if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
        try {
          if (activeTrackKey === 'main') {
            const cur = ytPlayer.getCurrentTime();
            if (Number.isFinite(cur) && cur > 0) savedMainTime = cur;
          }
          ytPlayer.pauseVideo();
        } catch {}
      }
      syncMusicUI(false);
      return;
    }

    const targetKey = getSlideTrackKey(idx);
    if (!ytReady || !ytPlayer) return;

    // If returning from a video slide to the same track while sound is enabled, resume playback
    if (targetKey === activeTrackKey) {
      if (userWantsSound && !isMusicPlaying) {
        try {
          ytPlayer.unMute();
          ytPlayer.playVideo();
          syncMusicUI(true);
        } catch {}
      }
      return;
    }

    // Save main track position only when leaving 'main'
    if (activeTrackKey === 'main') {
      try {
        const cur = ytPlayer.getCurrentTime();
        if (Number.isFinite(cur) && cur > 0) savedMainTime = cur;
      } catch {}
    }

    activeTrackKey = targetKey;
    const custom = SLIDE_TRACKS[targetKey];

    if (custom) {
      if (userWantsSound) {
        try {
          ytPlayer.unMute();
          ytPlayer.setVolume(88);
          ytPlayer.loadVideoById({
            videoId: custom.videoId,
            startSeconds: custom.start,
            endSeconds: custom.end
          });
          syncMusicUI(true);
          showToast(custom.label);
        } catch {}
      } else {
        try {
          ytPlayer.cueVideoById({
            videoId: custom.videoId,
            startSeconds: custom.start,
            endSeconds: custom.end
          });
        } catch {}
      }
    } else {
      if (userWantsSound) {
        try {
          ytPlayer.unMute();
          ytPlayer.setVolume(85);
          ytPlayer.loadVideoById({
            videoId: YT_VIDEO_ID,
            startSeconds: Math.floor(savedMainTime)
          });
          syncMusicUI(true);
        } catch {}
      } else {
        try {
          ytPlayer.cueVideoById({
            videoId: YT_VIDEO_ID,
            startSeconds: Math.floor(savedMainTime)
          });
        } catch {}
      }
    }
  }

  function playSoundtrack(silentToast = false) {
    userWantsSound = true;
    if (ytReady && ytPlayer && typeof ytPlayer.playVideo === 'function') {
      try {
        ytPlayer.unMute();
        ytPlayer.setVolume(85);
        const targetKey = getSlideTrackKey();
        const custom = SLIDE_TRACKS[targetKey];

        if (custom) {
          if (activeTrackKey !== targetKey) {
            activeTrackKey = targetKey;
            ytPlayer.loadVideoById({
              videoId: custom.videoId,
              startSeconds: custom.start,
              endSeconds: custom.end
            });
          } else {
            const t = ytPlayer.getCurrentTime() || 0;
            if (t < custom.start || t >= custom.end) {
              ytPlayer.seekTo(custom.start, true);
            }
            ytPlayer.playVideo();
          }
          syncMusicUI(true);
          if (!silentToast) showToast(custom.label);
        } else {
          if (activeTrackKey !== 'main') {
            activeTrackKey = 'main';
            ytPlayer.loadVideoById({
              videoId: YT_VIDEO_ID,
              startSeconds: Math.floor(savedMainTime)
            });
          } else {
            ytPlayer.playVideo();
          }
          syncMusicUI(true);
          if (!silentToast) showToast('🎵 Tocando: Super-Herói — Rey Vaqueiro');
        }
      } catch {
        showToast('Toque no botão 🔊 para iniciar a música');
      }
    } else {
      pendingPlay = true;
      if (!silentToast) showToast('🎵 Carregando trilha sonora...');
    }
  }

  function pauseSoundtrack() {
    userWantsSound = false;
    pendingPlay = false;
    if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
      try {
        ytPlayer.pauseVideo();
      } catch {}
    }
    syncMusicUI(false);
    showToast('🔇 Música pausada');
  }

  function toggleSoundtrack() {
    if (isMusicPlaying) {
      pauseSoundtrack();
    } else {
      playSoundtrack(false);
    }
  }

  // Sync live track progress bar & enforce strict segment loop on custom event tracks
  setInterval(() => {
    let cur = 0;
    let dur = 198;
    const custom = SLIDE_TRACKS[activeTrackKey];
    if (ytReady && ytPlayer && typeof ytPlayer.getCurrentTime === 'function') {
      try {
        cur = ytPlayer.getCurrentTime() || 0;
        dur = ytPlayer.getDuration() || 198;
        if (custom && userWantsSound && isMusicPlaying) {
          if (cur >= custom.end || cur < custom.start - 1) {
            ytPlayer.seekTo(custom.start, true);
            ytPlayer.playVideo();
          }
        }
      } catch {}
    }
    if (activeTrackKey === 'main') {
      if (trackCurrentTime) trackCurrentTime.textContent = formatTime(cur);
      if (trackDurationTime && dur > 0) trackDurationTime.textContent = formatTime(dur);
      if (scrubberFill && dur > 0) {
        scrubberFill.style.width = `${Math.min(100, (cur / dur) * 100)}%`;
      }
    }
  }, 300);

  /* =========================================================
     HELPERS
     ========================================================= */
  const memberById = (id) => MEMBERS.find((m) => m.id === id);

  function showToast(msg) {
    globalToast.textContent = msg;
    globalToast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => globalToast.classList.remove('is-visible'), 2500);
  }

  function spawnBurst(x, y, emoji) {
    const count = 8;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'burst-particle';
      el.textContent = i % 2 === 0 ? emoji : '🅱️';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 48 + Math.random() * 54;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--ty', `${Math.sin(angle) * dist - 20}px`);
      el.style.setProperty('--rot', `${(Math.random() - 0.5) * 70}deg`);
      burstLayer.appendChild(el);
      setTimeout(() => el.remove(), 950);
    }
  }

  /* =========================================================
     BUILD PROGRESS BAR & DRAWER
     ========================================================= */
  function buildChrome() {
    progressTrack.innerHTML = '';
    drawerList.innerHTML = '';

    slides.forEach((_, idx) => {
      const seg = document.createElement('button');
      seg.type = 'button';
      seg.className = 'progress-seg';
      seg.setAttribute('aria-label', `Ir para slide ${idx + 1}: ${SLIDE_NAMES[idx]}`);
      const fill = document.createElement('span');
      fill.className = 'progress-fill';
      seg.appendChild(fill);
      seg.addEventListener('click', () => goToSlide(idx));
      progressTrack.appendChild(seg);
      progressFills.push(fill);

      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'drawer-item';
      item.innerHTML = `<span class="drawer-num">${String(idx + 1).padStart(2, '0')}</span><span>${SLIDE_NAMES[idx]}</span>`;
      item.addEventListener('click', () => {
        closeDrawer();
        goToSlide(idx);
      });
      drawerList.appendChild(item);
    });
  }

  /* =========================================================
     SLIDE NAVIGATION & AUTO-PLAY
     ========================================================= */
  function updatePauseUI() {
    pauseIcon.style.display = isPaused ? 'none' : 'block';
    playIcon.style.display = isPaused ? 'block' : 'none';
  }

  function stopTimer() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function startTimerForSlide(idx) {
    stopTimer();
    elapsed = 0;
    lastTick = performance.now();

    const duration = Number(slides[idx].dataset.duration || 0);
    progressFills.forEach((fill, i) => {
      const seg = fill.parentElement;
      seg.classList.toggle('is-done', i < idx);
      if (i < idx) {
        fill.style.width = '100%';
      } else if (i === idx) {
        fill.style.width = duration === 0 ? '100%' : '0%';
      } else {
        fill.style.width = '0%';
      }
    });

    if (duration === 0) return;

    const tick = (now) => {
      const dt = now - lastTick;
      lastTick = now;

      if (!isPaused && !lightbox.classList.contains('is-open') && !indexDrawer.classList.contains('is-open')) {
        elapsed += dt;
        const pct = Math.min(100, (elapsed / duration) * 100);
        progressFills[idx].style.width = `${pct}%`;
        if (elapsed >= duration) {
          if (currentIndex < slides.length - 1) {
            goToSlide(currentIndex + 1);
          }
          return;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const dur = 1100;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${prefix}${Math.round(eased * target)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function goToSlide(idx) {
    const nextIdx = Math.max(0, Math.min(slides.length - 1, idx));
    slides.forEach((s, i) => s.classList.toggle('is-active', i === nextIdx));
    currentIndex = nextIdx;

    slideCounter.textContent = `${currentIndex + 1} / ${slides.length}`;
    navLabel.textContent = SLIDE_NAMES[currentIndex];
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === slides.length - 1;

    Array.from(drawerList.children).forEach((btn, i) => {
      btn.classList.toggle('is-current', i === currentIndex);
    });

    const inner = slides[currentIndex].querySelector('.slide-inner');
    if (inner) inner.scrollTop = 0;

    slides[currentIndex].querySelectorAll('.count-up').forEach((el) => animateCounter(el));

    syncTrackForSlide(currentIndex);
    startTimerForSlide(currentIndex);
  }

  /* =========================================================
     BUILD SLIDE CONTENT (ROSTER, LINEUPS, GALLERY)
     ========================================================= */
  function buildRoster() {
    const grid = document.getElementById('rosterGrid');
    const toast = document.getElementById('rosterToast');
    grid.innerHTML = '';

    MEMBERS.forEach((m, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `member-card anim-up${m.isCeo ? ' is-ceo' : ''}`;
      btn.style.setProperty('--d', `${0.16 + i * 0.035}s`);
      btn.innerHTML = `
        <img class="member-avatar" src="${m.avatar}" alt="${m.short}" />
        <div class="member-info">
          <div class="member-name">${m.name}</div>
          <div class="member-sub">${m.badge}</div>
        </div>
        ${m.isCeo ? '<span class="ceo-pill">CEO</span>' : ''}
      `;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        grid.querySelectorAll('.member-card').forEach((c) => c.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        toast.innerHTML = `
          <span class="rt-text">${m.short}: ${m.note}</span>
          <a class="rt-ig-btn" href="https://www.instagram.com/${m.ig}/" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            <span>@${m.ig} ↗</span>
          </a>
        `;
      });
      grid.appendChild(btn);
    });
  }

  function renderMiniLineup(containerId, memberIds) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = memberIds
      .map((id) => {
        const m = memberById(id);
        return `
          <span class="mini-person">
            <img src="${m.avatar}" alt="${m.short}" />
            <span>${m.short}</span>
          </span>
        `;
      })
      .join('');
  }

  function buildLineups() {
    renderMiniLineup('lineupVaquejada', ['euclides', 'natan', 'caxa', 'vina']);
    renderMiniLineup('lineupDominguinhos', ['euclides', 'pamonha', 'caxa', 'joca', 'jp', 'natan', 'victor', 'vina']);
    renderMiniLineup('lineupFig', ['euclides', 'joca', 'pamonha', 'vina', 'jp']);
    renderMiniLineup('lineupCarnaval', ['euclides', 'joca', 'jp']);
  }

  /* =========================================================
     TOP 5 PHRASES INTERACTION
     ========================================================= */
  function setupPhrases() {
    document.querySelectorAll('.phrase-item').forEach((item) => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        item.classList.add('is-stamped');
        const rect = item.getBoundingClientRect();
        spawnBurst(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + 20, item.dataset.emoji || '🔥');
      });
    });
  }

  /* =========================================================
     MUSIC CONTROLS
     ========================================================= */
  function setupMusicControls() {
    musicToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSoundtrack();
    });

    if (vinylDisc) {
      vinylDisc.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSoundtrack();
      });
    }

    if (mainPlayTrackBtn) {
      mainPlayTrackBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSoundtrack();
      });
    }
  }

  /* =========================================================
     GALLERY & LIGHTBOX (ALL 23 PHOTOS)
     ========================================================= */
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let activeGalleryPhotos = [...PHOTOS];
  let lbIndex = 0;

  function openLightbox(photoSrc, customCaption) {
    const foundIdx = activeGalleryPhotos.findIndex((p) => p.src === photoSrc);
    if (foundIdx >= 0) {
      lbIndex = foundIdx;
    } else {
      activeGalleryPhotos = [...PHOTOS];
      lbIndex = Math.max(0, PHOTOS.findIndex((p) => p.src === photoSrc));
    }
    renderLightbox(customCaption);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function renderLightbox(overrideCaption) {
    const item = activeGalleryPhotos[lbIndex] || PHOTOS[0];
    lbImg.src = item.src;
    lbCaption.textContent = `${overrideCaption || item.caption}  •  ${lbIndex + 1} / ${activeGalleryPhotos.length}`;
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  function renderGalleryGrid(filter) {
    const grid = document.getElementById('photoGrid');
    activeGalleryPhotos = filter === 'all' ? [...PHOTOS] : PHOTOS.filter((p) => p.cat === filter);
    grid.innerHTML = '';

    activeGalleryPhotos.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'grid-thumb';
      btn.innerHTML = `<img src="${p.src}" alt="${p.caption}" loading="lazy" /><span class="grid-num">${String(idx + 1).padStart(2, '0')}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(p.src, p.caption);
      });
      grid.appendChild(btn);
    });
  }

  function setupGalleryAndPhotoClicks() {
    renderGalleryGrid('all');

    document.getElementById('galleryFilters').addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (!chip) return;
      e.stopPropagation();
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      renderGalleryGrid(chip.dataset.filter);
    });

    document.querySelectorAll('[data-photo]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        activeGalleryPhotos = [...PHOTOS];
        openLightbox(el.dataset.photo, el.dataset.caption);
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    lbPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      lbIndex = (lbIndex - 1 + activeGalleryPhotos.length) % activeGalleryPhotos.length;
      renderLightbox();
    });
    lbNext.addEventListener('click', (e) => {
      e.stopPropagation();
      lbIndex = (lbIndex + 1) % activeGalleryPhotos.length;
      renderLightbox();
    });
  }

  /* =========================================================
     SALVES CAROUSEL (9 VÍDEOS)
     ========================================================= */
  let currentSalveIdx = 0;
  const watchedSalves = new Set();

  function setupSalves() {
    const videoEl = document.getElementById('salveVideo');
    const playOverlay = document.getElementById('salvePlayOverlay');
    const counterBadge = document.getElementById('salveCounterBadge');
    const titleTxt = document.getElementById('salveTitleTxt');
    const prevSalveBtn = document.getElementById('salvePrevBtn');
    const nextSalveBtn = document.getElementById('salveNextBtn');
    const pillsEl = document.getElementById('salvePills');
    const deckEl = document.getElementById('salveDeck');
    if (!videoEl || !pillsEl) return;

    function renderSalvePills() {
      pillsEl.innerHTML = '';
      SALVES.forEach((_, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `salve-pill${idx === currentSalveIdx ? ' is-active' : ''}${watchedSalves.has(idx) ? ' is-watched' : ''}`;
        btn.textContent = String(idx + 1).padStart(2, '0');
        btn.setAttribute('aria-label', `Ver Salve ${idx + 1}`);
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          loadSalve(idx, true);
        });
        pillsEl.appendChild(btn);
      });
    }

    function loadSalve(idx, autoPlay = false) {
      currentSalveIdx = (idx + SALVES.length) % SALVES.length;
      const item = SALVES[currentSalveIdx];
      watchedSalves.add(currentSalveIdx);
      videoEl.pause();
      videoEl.src = item.src;
      videoEl.load();
      counterBadge.textContent = `${String(currentSalveIdx + 1).padStart(2, '0')} / ${String(SALVES.length).padStart(2, '0')}`;
      titleTxt.textContent = item.title;
      renderSalvePills();

      if (autoPlay) {
        // Ensure background soundtrack stays paused when playing a Salve
        if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
          try { ytPlayer.pauseVideo(); } catch {}
        }
        syncMusicUI(false);
        videoEl.play().then(() => {
          playOverlay.classList.add('is-hidden');
        }).catch(() => {
          playOverlay.classList.remove('is-hidden');
        });
      } else {
        playOverlay.classList.remove('is-hidden');
      }
    }

    playOverlay.addEventListener('click', (e) => {
      e.stopPropagation();
      if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
        try { ytPlayer.pauseVideo(); } catch {}
      }
      syncMusicUI(false);
      watchedSalves.add(currentSalveIdx);
      renderSalvePills();
      videoEl.play().then(() => {
        playOverlay.classList.add('is-hidden');
      }).catch(() => {});
    });

    videoEl.addEventListener('play', () => {
      playOverlay.classList.add('is-hidden');
      watchedSalves.add(currentSalveIdx);
      renderSalvePills();
      if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
        try { ytPlayer.pauseVideo(); } catch {}
      }
      syncMusicUI(false);
    });

    videoEl.addEventListener('pause', () => {
      if (videoEl.currentTime === 0 || videoEl.ended) {
        playOverlay.classList.remove('is-hidden');
      }
    });

    videoEl.addEventListener('ended', () => {
      if (currentSalveIdx < SALVES.length - 1) {
        showToast(`Próximo: Salve #${String(currentSalveIdx + 2).padStart(2, '0')} 📼`);
        setTimeout(() => {
          if (isSalvesSlide()) loadSalve(currentSalveIdx + 1, true);
        }, 450);
      } else {
        playOverlay.classList.remove('is-hidden');
        showToast('Todos os 10 Salves assistidos! 🔥');
      }
    });

    prevSalveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      loadSalve(currentSalveIdx - 1, true);
    });

    nextSalveBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      loadSalve(currentSalveIdx + 1, true);
    });

    // Swipe inside the Salves deck switches videos instead of leaving the slide
    let sx = 0;
    let sy = 0;
    deckEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });

    deckEl.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        e.stopPropagation();
        if (dx < 0) loadSalve(currentSalveIdx + 1, true);
        if (dx > 0) loadSalve(currentSalveIdx - 1, true);
      }
    }, { passive: true });

    renderSalvePills();
  }

  /* =========================================================
     VÍDEO DO ANO — PROTAGONIZADO POR JP
     ========================================================= */
  function setupVideoDoAno() {
    const videoEl = document.getElementById('jpVideo');
    const playOverlay = document.getElementById('jpPlayOverlay');
    if (!videoEl || !playOverlay) return;

    const pauseBg = () => {
      if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === 'function') {
        try { ytPlayer.pauseVideo(); } catch {}
      }
      syncMusicUI(false);
    };

    playOverlay.addEventListener('click', (e) => {
      e.stopPropagation();
      pauseBg();
      videoEl.play().then(() => {
        playOverlay.classList.add('is-hidden');
      }).catch(() => {});
    });

    videoEl.addEventListener('play', () => {
      playOverlay.classList.add('is-hidden');
      pauseBg();
    });

    videoEl.addEventListener('ended', () => {
      playOverlay.classList.remove('is-hidden');
    });
  }

  /* =========================================================
     INTERACTIVE POLL — PRÊMIOS uz🅱️oyzinhos 2026
     ========================================================= */
  const POLL_STORAGE_KEY = 'uzboyzinhos_poll_2026_v1';
  let pollVotes = {};
  let activePollCat = 0;

  try {
    pollVotes = JSON.parse(localStorage.getItem(POLL_STORAGE_KEY) || '{}') || {};
  } catch {
    pollVotes = {};
  }

  function savePollVotes() {
    try {
      localStorage.setItem(POLL_STORAGE_KEY, JSON.stringify(pollVotes));
    } catch {}
  }

  function renderPoll() {
    const tabsEl = document.getElementById('pollTabs');
    const qBadge = document.getElementById('pollQBadge');
    const qTitle = document.getElementById('pollQuestion');
    const qDesc = document.getElementById('pollDesc');
    const optsEl = document.getElementById('pollOptions');
    const progressText = document.getElementById('pollProgressText');

    tabsEl.innerHTML = '';
    POLL_CATEGORIES.forEach((cat, idx) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = `poll-tab${idx === activePollCat ? ' is-active' : ''}${pollVotes[cat.id] ? ' is-voted' : ''}`;
      tab.innerHTML = `<span>${cat.icon}</span><span>${cat.short}</span>`;
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        activePollCat = idx;
        renderPoll();
      });
      tabsEl.appendChild(tab);
    });

    const cat = POLL_CATEGORIES[activePollCat];
    qBadge.textContent = `CATEGORIA ${activePollCat + 1} DE ${POLL_CATEGORIES.length}`;
    qTitle.textContent = `${cat.icon} ${cat.title}`;
    qDesc.textContent = cat.desc;

    optsEl.innerHTML = '';
    MEMBERS.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const picked = pollVotes[cat.id] === m.id;
      btn.className = `poll-opt${picked ? ' is-picked' : ''}`;
      btn.innerHTML = `<img src="${m.avatar}" alt="${m.short}" /><span>${m.short}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        pollVotes[cat.id] = m.id;
        savePollVotes();
        const rect = btn.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + 10, cat.icon);

        if (activePollCat < POLL_CATEGORIES.length - 1) {
          setTimeout(() => {
            activePollCat += 1;
            renderPoll();
          }, 260);
        } else {
          renderPoll();
          showToast('Cédula pronta! Mande no Zap dos uz🅱️oyzinhos 📲');
        }
      });
      optsEl.appendChild(btn);
    });

    const votedCount = POLL_CATEGORIES.filter((c) => Boolean(pollVotes[c.id])).length;
    progressText.textContent =
      votedCount === POLL_CATEGORIES.length
        ? '✅ Todos os 5 votos preenchidos! Só mandar no grupo!'
        : `${votedCount} de ${POLL_CATEGORIES.length} votos preenchidos`;
  }

  function setupPollActions() {
    if (!document.getElementById('pollTabs')) return;
    renderPoll();

    document.getElementById('pollResetBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      pollVotes = {};
      savePollVotes();
      activePollCat = 0;
      renderPoll();
      showToast('Votos limpos!');
    });

    document.getElementById('pollShareBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const lines = ['🏆 *PRÊMIOS uz🅱️oyzinhos 2026 — MEUS VOTOS*', ''];
      let count = 0;
      POLL_CATEGORIES.forEach((cat) => {
        const mid = pollVotes[cat.id];
        if (mid) {
          const m = memberById(mid);
          lines.push(`${cat.icon} *${cat.title}:* ${m.name}`);
          count += 1;
        } else {
          lines.push(`${cat.icon} *${cat.title}:* _(ainda não votou)_`);
        }
      });

      if (count === 0) {
        showToast('Vote em pelo menos 1 categoria antes de enviar!');
        return;
      }

      lines.push('', '🙏 _Deus blinda uz🅱️oyzinhos_ 🅱️');
      const text = lines.join('\n');
      const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Abrindo WhatsApp com seus votos! 📲');
    });
  }

  /* =========================================================
     FINALE CARD DOWNLOAD (CANVAS 1080x1920 STORIES PNG)
     ========================================================= */
  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Falha ao carregar ${src}`));
      img.src = src;
    });
  }

  function drawCoverImage(ctx, img, x, y, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    ctx.restore();
  }

  let lastCardBlobUrl = null;
  let lastCardFile = null;

  function triggerBlobDownload(blobUrl, filename) {
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => a.remove(), 200);
  }

  async function downloadStoriesCard() {
    const btn = document.getElementById('downloadCardBtn');
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<span>⏳ Gerando imagem Stories...</span>';

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const canvas = document.createElement('canvas');
      canvas.width = 1080;
      canvas.height = 1920;
      const ctx = canvas.getContext('2d');

      // Flat jet-ink background + halftone dot grid
      ctx.fillStyle = '#111111';
      ctx.fillRect(0, 0, 1080, 1920);

      ctx.fillStyle = 'rgba(30, 215, 96, 0.22)';
      for (let gx = 20; gx < 1080; gx += 32) {
        for (let gy = 20; gy < 1920; gy += 32) {
          ctx.beginPath();
          ctx.arc(gx, gy, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Top & bottom stripes
      ctx.fillStyle = '#ffe81f';
      ctx.fillRect(0, 0, 1080, 26);
      ctx.fillStyle = '#1ed760';
      ctx.fillRect(0, 1894, 1080, 26);

      // Hard offset shadow + crisp cream zine poster card
      ctx.fillStyle = '#1ed760';
      ctx.fillRect(92, 132, 932, 1668);

      ctx.fillStyle = '#fbf9f4';
      ctx.fillRect(72, 112, 932, 1668);
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#111111';
      ctx.strokeRect(72, 112, 932, 1668);

      // Header rule
      ctx.fillStyle = '#111111';
      ctx.fillRect(118, 162, 286, 54);
      ctx.fillStyle = '#ffe81f';
      ctx.font = '700 26px "Space Mono", monospace';
      ctx.fillText('WRAPPED ’26', 148, 198, 230);

      ctx.fillStyle = '#f22b29';
      ctx.font = '700 24px "Space Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('SIDE A // GARANHUNS', 956, 198, 420);
      ctx.textAlign = 'left';

      ctx.fillStyle = '#111111';
      ctx.font = '400 70px "Archivo Black", Impact, sans-serif';
      ctx.fillText('UZ🅱️OYZINHOS', 118, 304, 840);

      ctx.fillRect(118, 330, 840, 5);

      const imgs = await Promise.all([
        loadImage('assets/photos/foto-07.jpg'),
        loadImage('assets/photos/foto-17.jpg'),
        loadImage('assets/photos/foto-16.jpg'),
        loadImage('assets/photos/foto-22.jpg')
      ]);

      const photoW = 198;
      const gap = 16;
      imgs.forEach((im, i) => {
        const px = 118 + i * (photoW + gap);
        ctx.fillStyle = '#111111';
        ctx.fillRect(px + 6, 368, photoW, 224);
        drawCoverImage(ctx, im, px, 362, photoW, 224);
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#111111';
        ctx.strokeRect(px, 362, photoW, 224);
      });

      // Top Rolês
      ctx.fillStyle = '#f22b29';
      ctx.font = '700 24px "Space Mono", monospace';
      ctx.fillText('TOP ROLÊS DE 2026', 118, 656, 840);

      ctx.fillStyle = '#111111';
      ctx.font = '700 33px "Space Grotesk", sans-serif';
      ctx.fillText('01. Vaquejada de Garanhuns', 118, 708, 840);
      ctx.fillText('02. Viva Dominguinhos (Xand Avião)', 118, 760, 840);
      ctx.fillText('03. FIG (Noite de Felipe Amorim)', 118, 812, 840);
      ctx.fillText('04. Carnaval 2026 (0 drone 🚁)', 118, 864, 840);

      // QG + Vídeo do Ano brutalist boxes
      ctx.fillStyle = '#111111';
      ctx.fillRect(126, 918, 405, 200);
      ctx.fillStyle = '#ff5a1f';
      ctx.fillRect(118, 910, 405, 200);
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#111111';
      ctx.strokeRect(118, 910, 405, 200);

      ctx.fillStyle = '#111111';
      ctx.font = '700 20px "Space Mono", monospace';
      ctx.fillText('📍 QG OFICIAL', 144, 956, 355);
      ctx.font = '400 30px "Archivo Black", sans-serif';
      ctx.fillText('VILLA & RESENHA', 144, 1010, 355);
      ctx.fillStyle = '#fbf9f4';
      ctx.font = '700 25px "Space Grotesk", sans-serif';
      ctx.fillText('15 aparições no ano', 144, 1064, 355);

      ctx.fillStyle = '#111111';
      ctx.fillRect(561, 918, 405, 200);
      ctx.fillStyle = '#1ed760';
      ctx.fillRect(553, 910, 405, 200);
      ctx.strokeRect(553, 910, 405, 200);

      ctx.fillStyle = '#111111';
      ctx.font = '700 20px "Space Mono", monospace';
      ctx.fillText('🎬 VÍDEO DO ANO', 579, 956, 355);
      ctx.font = '400 30px "Archivo Black", sans-serif';
      ctx.fillText('JP DO MILHO 🅱️', 579, 1010, 355);
      ctx.font = '700 24px "Space Grotesk", sans-serif';
      ctx.fillText('Mais vestiu a camisa', 579, 1064, 355);

      // Balanço 2026 bar
      ctx.fillStyle = '#111111';
      ctx.fillRect(118, 1154, 840, 112);
      ctx.fillStyle = '#ffe81f';
      ctx.font = '700 21px "Space Mono", monospace';
      ctx.fillText('BALANÇO 2026', 144, 1194, 790);
      ctx.fillStyle = '#fbf9f4';
      ctx.font = '700 27px "Space Grotesk", sans-serif';
      ctx.fillText('43 rolês • +106k gastos • 3 batidas • 121 fofocas • 0 mulheres', 144, 1240, 790);

      // Bordões
      ctx.fillStyle = '#f22b29';
      ctx.font = '700 22px "Space Mono", monospace';
      ctx.fillText('💬 TOP BORDÕES', 118, 1322, 840);
      ctx.fillStyle = '#111111';
      ctx.font = '700 25px "Space Grotesk", sans-serif';
      ctx.fillText('“ohhhhmds não é safada não, qm é sou eu” • “hoje é casa”', 118, 1368, 840);
      ctx.fillText('“xupaobagui” • “esse cara é louco” • “fexabocaxum”', 118, 1408, 840);

      // Final Blessing sticker box
      ctx.fillStyle = '#111111';
      ctx.fillRect(128, 1464, 840, 166);
      ctx.fillStyle = '#ffe81f';
      ctx.fillRect(118, 1454, 840, 166);
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#111111';
      ctx.strokeRect(118, 1454, 840, 166);

      ctx.fillStyle = '#111111';
      ctx.font = '400 44px "Archivo Black", Impact, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🙏 DEUS BLINDA UZ🅱️OYZINHOS', 538, 1554, 790);

      ctx.font = '700 21px "Space Mono", monospace';
      ctx.fillStyle = '#555555';
      ctx.fillText('RETROSPECTIVA 2026 • 11 DIRETORES • 27 REGISTROS', 538, 1716, 840);

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Falha ao gerar PNG');

      if (lastCardBlobUrl) URL.revokeObjectURL(lastCardBlobUrl);
      lastCardBlobUrl = URL.createObjectURL(blob);
      try {
        lastCardFile = new File([blob], 'uzboyzinhos-wrapped-2026.png', { type: 'image/png' });
      } catch {
        lastCardFile = null;
      }

      // Open preview modal so it ALWAYS works on iOS, Android, WhatsApp in-app browser & Desktop
      const modal = document.getElementById('cardModal');
      const previewImg = document.getElementById('cmPreviewImg');
      const dlLink = document.getElementById('cmDownloadLink');
      const nativeShareBtn = document.getElementById('cmNativeShareBtn');

      previewImg.src = lastCardBlobUrl;
      dlLink.href = lastCardBlobUrl;
      dlLink.download = 'uzboyzinhos-wrapped-2026.png';

      if (lastCardFile && navigator.canShare && navigator.canShare({ files: [lastCardFile] })) {
        nativeShareBtn.style.display = 'block';
      } else {
        nativeShareBtn.style.display = 'none';
      }

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');

      // Also kick off immediate download for desktop/Android browsers
      triggerBlobDownload(lastCardBlobUrl, 'uzboyzinhos-wrapped-2026.png');
      showToast('Card gerado! Confira ou baixe agora 📸');
    } catch (err) {
      console.error('Erro ao gerar card:', err);
      showToast('Tire um print desta tela para postar nos Stories 📸');
    } finally {
      btn.disabled = false;
      btn.innerHTML = orig;
    }
  }

  function setupFinale() {
    const modal = document.getElementById('cardModal');
    const closeBtn = document.getElementById('cmClose');
    const nativeShareBtn = document.getElementById('cmNativeShareBtn');

    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    if (nativeShareBtn) {
      nativeShareBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        if (lastCardFile && navigator.share) {
          try {
            await navigator.share({
              files: [lastCardFile],
              title: 'Retrospectiva uz🅱️oyzinhos 2026',
              text: '🙏 Deus blinda uz🅱️oyzinhos'
            });
          } catch {}
        }
      });
    }

    document.getElementById('downloadCardBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      downloadStoriesCard();
    });

    document.getElementById('copyIgBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const mentions = MEMBERS.map((m) => `@${m.ig}`).join(' ');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(mentions).then(() => {
          showToast('11 @ copiados! Só colar nos Stories 📷');
        }).catch(() => {
          showToast(mentions);
        });
      } else {
        showToast('Copie os @ na Diretoria (Slide 2) 📷');
      }
    });

    document.getElementById('shareWaBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const msg = [
        '🔥 *RETROSPECTIVA uz🅱️oyzinhos 2026*',
        '',
        '📊 Balanço: 43 rolês • +106k em gastos • 3 carros batidos • 121 fofocas',
        '🐎 Top Rolês: Vaquejada de Garanhuns, Viva Dominguinhos (Xand Avião), FIG (Felipe Amorim) e Carnaval 2026 (ngm rodou no drone 🚁🚫)',
        '📍 QG Oficial: Villa Sertaneja & Resenha Bar (15 aparições)',
        '🎬 Vídeo do Ano: Jp do Milho (o Boyzin que mais vestiu a camisa)',
        '💬 Top Bordões: "ohhhhmds não é safada não, qm é sou eu" • "hoje é casa" • "xupaobagui" • "esse cara é louco" • "fexabocaxum"',
        '',
        '🙏 *Deus blinda uz🅱️oyzinhos* 🅱️'
      ].join('\n');
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });

    document.getElementById('restartBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      goToSlide(0);
    });
  }

  /* =========================================================
     DRAWER, TAP ZONES, TOUCH SWIPE & KEYBOARD
     ========================================================= */
  function openDrawer() {
    indexDrawer.classList.add('is-open');
    indexDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    indexDrawer.classList.remove('is-open');
    indexDrawer.setAttribute('aria-hidden', 'true');
  }

  function setupNavigation() {
    document.getElementById('startBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      const alreadyOpening = activeTrackKey === 'opening';
      userWantsSound = true;
      if (!ytReady) pendingPlay = true;
      goToSlide(1);
      if (alreadyOpening) playSoundtrack(false);
    });

    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    const stageEl = document.getElementById('slidesStage');
    stageEl.addEventListener('click', (e) => {
      if (e.target.closest('button, a, video, .phrase-item, .fan-card, .vinyl-disc, .poll-card, .poll-tabs, .gallery-filters, .photo-grid, .wrapped-card, .salve-deck, .salve-controls, .salve-pills, .va-deck')) {
        return;
      }
      const rect = stageEl.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (relX < 0.28 && currentIndex > 0) {
        goToSlide(currentIndex - 1);
      } else if (relX > 0.72 && currentIndex < slides.length - 1) {
        goToSlide(currentIndex + 1);
      }
    });

    pauseBtn.addEventListener('click', () => {
      isPaused = !isPaused;
      updatePauseUI();
      showToast(isPaused ? '⏸ Retrospectiva pausada' : '▶ Avanço retomado');
    });

    menuBtn.addEventListener('click', openDrawer);
    drawerBackdrop.addEventListener('click', closeDrawer);
    closeDrawerBtn.addEventListener('click', closeDrawer);

    window.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('is-open')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lbPrev.click();
        if (e.key === 'ArrowRight') lbNext.click();
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        if (e.key === ' ' && document.activeElement.tagName === 'BUTTON') return;
        goToSlide(currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goToSlide(currentIndex - 1);
      } else if (e.key === 'Escape' && indexDrawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    stageEl.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    stageEl.addEventListener(
      'touchend',
      (e) => {
        if (e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0 && currentIndex < slides.length - 1) goToSlide(currentIndex + 1);
          if (dx > 0 && currentIndex > 0) goToSlide(currentIndex - 1);
        }
      },
      { passive: true }
    );
  }

  /* =========================================================
     INIT
     ========================================================= */
  initYouTubePlayer();
  buildChrome();
  buildRoster();
  buildLineups();
  setupPhrases();
  setupMusicControls();
  setupGalleryAndPhotoClicks();
  setupSalves();
  setupVideoDoAno();
  setupPollActions();
  setupFinale();
  setupNavigation();
  updatePauseUI();
  syncMusicUI(false);
  goToSlide(0);
})();
