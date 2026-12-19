(() => {
  "use strict";

  /* ==================== Work Catalog Metadata ==================== */
  const WORKS = [
    {
      key: "shengmo",
      videoId: "video-shengmo",
      sectionId: "work-shengmo",
      ambient: "ink",
      tag: "ARCHIVE 01 · AI 语音视觉志",
      spec: "1920×1080 · 30FPS · 03:54",
      title: "《声墨画卷》Breeze TTS 2 本地声音美学",
      shortDesc: "全片人声与五声和声均由 RTX 4060 本地开源语音大模型落墨而成。",
      poster: "assets/posters/shengmo-breeze-tts2.jpg",
      src: "assets/videos/shengmo-breeze-tts2.mp4",
      caption: "本卷人声由 Breeze TTS 2 本机 RTX 4060 本地生成，84 BPM 古筝与箫声由代码合成。",
      chapters: [
        { label: "00:02 声墨开卷", time: 2 },
        { label: "01:00 凭文造声·花旦掌柜", time: 60 },
        { label: "01:40 九秒声纹拓印", time: 100 },
        { label: "02:00 情绪三重反差", time: 120 },
        { label: "02:48 7.7G 显存本地实测", time: 168 },
        { label: "03:27 五声人声和声揭秘", time: 207 },
      ],
    },
    {
      key: "xuanyi",
      videoId: "video-xuanyi",
      sectionId: "work-xuanyi",
      ambient: "crt",
      tag: "ARCHIVE 02 · Screenlife 桌面悬疑",
      spec: "1440×1080 (4:3) · 60FPS · 05:00",
      title: "《2008年11月21日 23:29》隔街陌生人",
      shortDesc: "60fps 像素级复刻 Windows XP 与 QQ2008 深夜生态，在屏光下直面生死三分钟。",
      poster: "assets/posters/xuanyi-2008.jpg",
      src: "assets/videos/xuanyi-2008.mp4",
      caption: "隔着一条街的陌生人，救了那晚没回头的我。原生 1440×1080 4:3 画幅 60fps。",
      chapters: [
        { label: "00:07 XP 开机进入桌面", time: 7 },
        { label: "00:28 IE6 魔兽世界贴吧", time: 28 },
        { label: "01:18 陌生人发来窗外照", time: 78 },
        { label: "02:33 QQ 空间确认对面 401", time: 153 },
        { label: "02:58 放大特写·身后黑影", time: 178 },
        { label: "03:36 屏光下假装打字稳住歹徒", time: 216 },
      ],
    },
    {
      key: "shandong",
      videoId: "video-shandong",
      sectionId: "work-shandong",
      ambient: "amber",
      tag: "ARCHIVE 03 · 地域文化视觉短片",
      spec: "1920×1080 · 30FPS · 00:19",
      title: "《弧线里的山东》18 镜圆弧匹配剪辑",
      shortDesc: "一道圆弧、19 秒、18 组精准匹配转场，从黄河入海口串起齐鲁山海与非遗烟火。",
      poster: "assets/posters/shandong-arcs.jpg",
      src: "assets/videos/shandong-arcs.mp4",
      caption: "18 镜统一圆弧构图 Match-Cut，首尾回归黄河入海口，定格「这里是山东」。",
      chapters: [
        { label: "00:00 黄河入海口", time: 0 },
        { label: "00:03 烟台南山大佛", time: 3 },
        { label: "00:06 周村烧饼", time: 6 },
        { label: "00:09 鲁西麦收弧线", time: 9 },
        { label: "00:12 博山陶瓷", time: 12 },
        { label: "00:16 泰山朝阳 · 这里是山东", time: 16 },
      ],
    },
    {
      key: "dongbei",
      videoId: "video-dongbei",
      sectionId: "work-dongbei",
      ambient: "battle",
      tag: "ARCHIVE 04 · AI 热血战斗漫改",
      spec: "848×480 · 24FPS · 00:30",
      title: "《东北往事 · 热血漫改》刘海柱硬核激战",
      shortDesc: "草帽刘海柱手握巨型扳手、蓝焰觉醒硬刚武装色巨拳的跨次元热血战斗番。",
      poster: "assets/posters/dongbei-battle.jpg",
      src: "assets/videos/dongbei-battle.mp4",
      caption: "本土经典影视文化符号 × 日系少年漫战斗演出，30 秒完成起承转合高燃反杀。",
      chapters: [
        { label: "00:01 草帽发难·硬刚恶霸", time: 1 },
        { label: "00:10 红砖厂门·贴身激战", time: 10 },
        { label: "00:19 武装霸气·巨拳压顶", time: 19 },
        { label: "00:24 蓝焰觉醒·一扳破敌", time: 24 },
        { label: "00:27 戴帽离场·名台词收尾", time: 27 },
      ],
    },
    {
      key: "healing",
      videoId: "video-healing",
      sectionId: "work-healing",
      ambient: "morning",
      tag: "ARCHIVE 05 · 同剧本双画风实验 A",
      spec: "848×480 · 24FPS · 00:45",
      title: "《早八极限踩点 · 光影治愈篇》青春日漫",
      shortDesc: "柔和晨光校园电影质感演绎早八踩点极限狂奔，与 06 部构成双画风对照。",
      poster: "assets/posters/zaoba-healing.jpg",
      src: "assets/videos/zaoba-healing.mp4",
      caption: "同剧本双画风对照实验 A（治愈系写实青春日漫风）——可与 06 暴走颜艺篇对照品鉴。",
      chapters: [
        { label: "00:00 晨光惊醒·飞身下床", time: 0 },
        { label: "00:11 扶手滑降·偶遇宿管", time: 11 },
        { label: "00:23 单车疾驰·咬包狂奔", time: 23 },
        { label: "00:28 走廊偶遇保温杯教授", time: 28 },
        { label: "00:39 极限飞扑·踩点入座", time: 39 },
      ],
    },
    {
      key: "comic",
      videoId: "video-comic",
      sectionId: "work-comic",
      ambient: "comic",
      tag: "ARCHIVE 06 · 同剧本双画风实验 B",
      spec: "848×480 · 24FPS · 00:45",
      title: "《早八极限踩点 · 暴走颜艺篇》手绘喜剧",
      shortDesc: "蹬裂床板、扶手擦火、一口吞包唤白龙——同剧本 180° 暴走手绘颜艺重译。",
      poster: "assets/posters/zaoba-comic.jpg",
      src: "assets/videos/zaoba-comic.mp4",
      caption: "同剧本双画风对照实验 B（粗线条手绘颜艺暴走风）——可与 05 光影治愈篇对照品鉴。",
      chapters: [
        { label: "00:00 闪电呆毛·惊醒炸床", time: 0 },
        { label: "00:10 扶手擦火·暴走狂飙", time: 10 },
        { label: "00:17 一口吞包·白龙过境", time: 17 },
        { label: "00:25 偶遇教授·憋嘴鼓腮", time: 25 },
        { label: "00:40 火焰箭矢破门·端坐发光", time: 40 },
      ],
    },
    {
      key: "xiaban",
      videoId: "video-xiaban",
      sectionId: "work-xiaban",
      ambient: "neon",
      tag: "ARCHIVE 07 · 霓虹色彩叙事短片",
      spec: "848×480 · 24FPS · 00:45",
      title: "《18:00 · 准点下班逃亡》霓虹职场狂奔",
      shortDesc: "从青红刺眼的 DEADLINE 工位冲进暴雨霓虹，只为推开暖黄家门那一口冰饮自由。",
      poster: "assets/posters/xiaban-1800.jpg",
      src: "assets/videos/xiaban-1800.mp4",
      caption: "CMY 霓虹冷调 → 琥珀暖黄归家色彩叙事，广角鱼眼 × 三段式电音/留白/Lo-Fi 声景。",
      chapters: [
        { label: "00:00 18:00 准点逃离工位", time: 0 },
        { label: "00:10 鱼眼隧道·跃闸追地铁", time: 10 },
        { label: "00:15 静默车厢·霓虹空眸", time: 15 },
        { label: "00:25 便利店三色冰饮", time: 25 },
        { label: "00:36 暖黄归家·沙发畅饮", time: 36 },
      ],
    },
  ];

  const WORK_MAP = Object.fromEntries(WORKS.map((w) => [w.key, w]));

  /* ==================== Toast Utility ==================== */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }

  /* ==================== Copy Email Buttons ==================== */
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "2544476668@qq.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(`已复制邮箱：${email}`);
      } catch {
        const input = document.createElement("input");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        input.remove();
        showToast(`已复制邮箱：${email}`);
      }
    });
  });

  /* ==================== Hero Interactive Reel Switcher ==================== */
  let currentHeroIndex = 0;
  const heroReelFrame = document.getElementById("heroReelFrame");
  const heroPosterImg = document.getElementById("heroPosterImg");
  const heroPreviewVideo = document.getElementById("heroPreviewVideo");
  const heroBadge = document.getElementById("heroBadge");
  const heroSpec = document.getElementById("heroSpec");
  const heroReelTitle = document.getElementById("heroReelTitle");
  const heroReelDesc = document.getElementById("heroReelDesc");
  const heroJumpLink = document.getElementById("heroJumpLink");
  const switcherItems = Array.from(document.querySelectorAll(".switcher-item"));

  function setHeroWork(index) {
    const work = WORKS[index];
    if (!work) return;
    currentHeroIndex = index;

    document.body.setAttribute("data-ambient", work.ambient);
    heroPosterImg.src = work.poster;
    heroPosterImg.alt = `${work.title} 预览图`;
    heroBadge.textContent = work.tag;
    heroSpec.textContent = work.spec;
    heroReelTitle.textContent = work.title;
    heroReelDesc.textContent = work.shortDesc;
    heroJumpLink.href = `#${work.sectionId}`;

    // Stop any muted hover preview on switch
    stopHeroHoverPreview();

    switcherItems.forEach((btn, idx) => {
      const active = idx === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  let hoverPreviewTimeout = null;
  function startHeroHoverPreview() {
    const work = WORKS[currentHeroIndex];
    if (!work || !heroPreviewVideo) return;
    clearTimeout(hoverPreviewTimeout);
    hoverPreviewTimeout = setTimeout(() => {
      if (heroPreviewVideo.dataset.loadedSrc !== work.src) {
        heroPreviewVideo.src = work.src;
        heroPreviewVideo.dataset.loadedSrc = work.src;
      }
      const previewMap = {
        xuanyi: 176,
        shengmo: 5,
        shandong: 0,
        dongbei: 20,
        healing: 22,
        comic: 10,
        xiaban: 10,
      };
      heroPreviewVideo.currentTime = previewMap[work.key] ?? 0;
      heroPreviewVideo
        .play()
        .then(() => {
          heroReelFrame.classList.add("is-previewing");
        })
        .catch(() => {});
    }, 350);
  }

  function stopHeroHoverPreview() {
    clearTimeout(hoverPreviewTimeout);
    if (!heroPreviewVideo) return;
    heroReelFrame.classList.remove("is-previewing");
    heroPreviewVideo.pause();
  }

  switcherItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.heroIndex || 0);
      setHeroWork(idx);
    });
  });

  if (heroReelFrame) {
    const mediaWrap = heroReelFrame.querySelector(".reel-media-wrap");
    if (mediaWrap) {
      mediaWrap.addEventListener("mouseenter", startHeroHoverPreview);
      mediaWrap.addEventListener("mouseleave", stopHeroHoverPreview);
    }
  }

  /* ==================== Category Filter ==================== */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const workCards = Array.from(document.querySelectorAll(".work-showcase"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));

      workCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
        } else {
          const v = card.querySelector("video");
          if (v && !v.paused) v.pause();
        }
      });
    });
  });

  /* ==================== Inline Video Playback & Sync ==================== */
  const inlineVideos = Array.from(document.querySelectorAll(".work-video"));

  function pauseAllVideos(exceptVideo = null) {
    inlineVideos.forEach((v) => {
      if (v !== exceptVideo && !v.paused) {
        v.pause();
      }
    });
  }

  function revealAndPlayVideo(videoEl, seekSeconds = null) {
    if (!videoEl) return;
    const overlay = document.querySelector(`[data-overlay-for="${videoEl.id}"]`);
    if (overlay) overlay.classList.add("is-hidden");

    pauseAllVideos(videoEl);

    const doSeekAndPlay = () => {
      if (typeof seekSeconds === "number" && !Number.isNaN(seekSeconds)) {
        videoEl.currentTime = seekSeconds;
      }
      videoEl.play().catch(() => {});
    };

    if (seekSeconds !== null && videoEl.readyState < 1) {
      videoEl.addEventListener("loadedmetadata", doSeekAndPlay, { once: true });
      videoEl.load();
    } else {
      doSeekAndPlay();
    }
  }

  // Poster overlays trigger playback
  document.querySelectorAll(".video-poster-overlay").forEach((overlay) => {
    overlay.addEventListener("click", () => {
      const targetId = overlay.dataset.overlayFor;
      const videoEl = document.getElementById(targetId);
      revealAndPlayVideo(videoEl);
    });
  });

  // Track play/pause state & active chapter highlights
  inlineVideos.forEach((video) => {
    const indicator = document.querySelector(`[data-playing-for="${video.id}"]`);
    const overlay = document.querySelector(`[data-overlay-for="${video.id}"]`);
    const chapterBtns = Array.from(document.querySelectorAll(`.chapter-card[data-seek-video="${video.id}"]`));
    const arcPills = Array.from(document.querySelectorAll(`.arc-pill[data-seek-video="${video.id}"]`));

    video.addEventListener("play", () => {
      pauseAllVideos(video);
      stopHeroHoverPreview();
      if (overlay) overlay.classList.add("is-hidden");
      if (indicator) indicator.classList.add("is-active");
      const card = video.closest(".work-showcase");
      if (card && card.dataset.theme) {
        document.body.setAttribute("data-ambient", card.dataset.theme);
      }
    });

    video.addEventListener("pause", () => {
      if (indicator) indicator.classList.remove("is-active");
    });

    video.addEventListener("ended", () => {
      if (indicator) indicator.classList.remove("is-active");
    });

    video.addEventListener("timeupdate", () => {
      const t = video.currentTime;
      if (chapterBtns.length) {
        let activeBtn = null;
        chapterBtns.forEach((btn) => {
          const ct = Number(btn.dataset.time || 0);
          if (t >= ct) activeBtn = btn;
        });
        chapterBtns.forEach((btn) => btn.classList.toggle("is-current", btn === activeBtn));
      }

      if (arcPills.length) {
        let activePill = null;
        arcPills.forEach((pill) => {
          const pt = Number(pill.dataset.time || 0);
          if (t >= pt - 0.15) activePill = pill;
        });
        arcPills.forEach((pill) => pill.classList.toggle("is-current", pill === activePill));
      }
    });
  });

  // Chapter stills & Shandong 18-arc pills jump straight to timestamp
  document.querySelectorAll("[data-seek-video]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const videoId = btn.dataset.seekVideo;
      const targetTime = Number(btn.dataset.time || 0);
      const videoEl = document.getElementById(videoId);
      revealAndPlayVideo(videoEl, targetTime);
    });
  });

  /* ==================== Theater Lightbox Modal ==================== */
  const theaterModal = document.getElementById("theaterModal");
  const theaterBackdrop = document.getElementById("theaterBackdrop");
  const theaterClose = document.getElementById("theaterClose");
  const theaterVideo = document.getElementById("theaterVideo");
  const theaterTag = document.getElementById("theaterTag");
  const theaterTitle = document.getElementById("theaterTitle");
  const theaterChapters = document.getElementById("theaterChapters");
  const theaterCaption = document.getElementById("theaterCaption");

  function openTheater(workKey) {
    const work = WORK_MAP[workKey];
    if (!work || !theaterModal || !theaterVideo) return;

    stopHeroHoverPreview();

    // Hand off current timestamp if inline video was already playing
    let startTime = 0;
    const inlineEl = document.getElementById(work.videoId);
    if (inlineEl && inlineEl.currentTime > 0.5 && !inlineEl.ended) {
      startTime = inlineEl.currentTime;
    }
    pauseAllVideos();

    document.body.setAttribute("data-ambient", work.ambient);
    theaterTag.textContent = work.tag;
    theaterTitle.textContent = work.title;
    theaterCaption.textContent = work.caption;

    theaterChapters.innerHTML = "";
    work.chapters.forEach((ch) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theater-cue-btn mono";
      btn.textContent = ch.label;
      btn.addEventListener("click", () => {
        theaterVideo.currentTime = ch.time;
        theaterVideo.play().catch(() => {});
      });
      theaterChapters.appendChild(btn);
    });

    theaterVideo.poster = work.poster;
    if (theaterVideo.dataset.currentKey !== work.key) {
      theaterVideo.src = work.src;
      theaterVideo.dataset.currentKey = work.key;
    }

    theaterModal.hidden = false;
    document.body.style.overflow = "hidden";

    const startPlayback = () => {
      if (startTime > 0) theaterVideo.currentTime = startTime;
      theaterVideo.play().catch(() => {});
    };

    if (theaterVideo.readyState >= 1) {
      startPlayback();
    } else {
      theaterVideo.addEventListener("loadedmetadata", startPlayback, { once: true });
      theaterVideo.load();
    }
  }

  function closeTheater() {
    if (!theaterModal || theaterModal.hidden) return;
    theaterVideo.pause();
    theaterModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-theater-work]").forEach((btn) => {
    btn.addEventListener("click", () => openTheater(btn.dataset.theaterWork));
  });

  const heroPlayTrigger = document.getElementById("heroPlayTrigger");
  const heroOpenTheaterBtn = document.getElementById("heroOpenTheaterBtn");
  if (heroPlayTrigger) {
    heroPlayTrigger.addEventListener("click", () => openTheater(WORKS[currentHeroIndex].key));
  }
  if (heroOpenTheaterBtn) {
    heroOpenTheaterBtn.addEventListener("click", () => openTheater(WORKS[currentHeroIndex].key));
  }

  if (theaterClose) theaterClose.addEventListener("click", closeTheater);
  if (theaterBackdrop) theaterBackdrop.addEventListener("click", closeTheater);

  document.addEventListener("keydown", (e) => {
    if (!theaterModal || theaterModal.hidden) return;
    if (e.key === "Escape") {
      closeTheater();
    } else if (e.key === " " || e.code === "Space") {
      e.preventDefault();
      if (theaterVideo.paused) theaterVideo.play().catch(() => {});
      else theaterVideo.pause();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      theaterVideo.currentTime = Math.min(theaterVideo.duration || 0, theaterVideo.currentTime + 5);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      theaterVideo.currentTime = Math.max(0, theaterVideo.currentTime - 5);
    } else if (e.key.toLowerCase() === "m") {
      theaterVideo.muted = !theaterVideo.muted;
    }
  });

  /* ==================== Scroll Progress, Header & Reveal ==================== */
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = ["works", "craft", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const ratio = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${ratio}%`;
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);

    // Highlight active section in nav (including bottom-of-page Contact section)
    const marker = window.scrollY + 180;
    let activeId = "";
    sections.forEach((sec) => {
      if (marker >= sec.offsetTop) activeId = sec.id;
    });
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 48 && sections.length) {
      activeId = sections[sections.length - 1].id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Smooth scroll reveal (generous rootMargin so anchor jumps & filtered cards appear immediately)
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "140px 0px 140px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Ensure hash/anchor jumps immediately reveal target & surrounding sections
  window.addEventListener("hashchange", () => {
    const id = window.location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) {
      target.classList.add("is-visible");
      target.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  });
})();
