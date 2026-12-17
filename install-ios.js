(function () {
  "use strict";

  var BTCA_BASE = "/btca-8-1/";
  var INSTALL_CACHE = "btca-web-8.1.326:static-install";
  var MEDIA_CACHE = "btca-web-8.1.326:static-media";
  var MEDIA_PROBE_RE = /offline-unpacked\/level1\/exercises\/[^/]+\.(jpe?g|png|webp|gif)$/i;
  var MEDIA_STATE_KEY = "btca-web:static-media-state";
  var APP_READY_KEY = "btca-web:app-ready";
  var INSTALL_SESSION_KEY = "btca-web:install-session";
  var OFFLINE_PREP_SESSION_KEY = "btca-web:offline-prep-active";
  var META_RELOAD_SESSION_KEY = "btca-web:meta-reload";
  var APPLIED_SHELL_KEY = "btca-web:applied-shell";
  var offlinePreparationActive = false;
  var IOS_TYPO_BASE_PX = 17;
  var IOS_TYPO_PHONE_BODY_PX = 17;
  var IOS_TYPO_IPHONE_MIN = 390;
  // Reference tablet short side (744 CSS px = 1488 design grid @2x).
  var IOS_TYPO_TABLET_REF = 744;
  var IOS_TYPO_TABLET_BODY_PX = 21;
  var IMAGE_RE = /\.(jpe?g|png|gif|webp|bmp|avif)$/i;
  var OFFLINE_PREPARE_URL = "https://alintual.github.io/btca-8-1/";
  var ABOUT_HEADING = "Проект BTCA-mobile v.8.1";
  var ABOUT_MAIN_TEXT =
    "Приложения проекта разработаны для локальной установки на мобильных устройствах, типа смартфон или планшет с операционными системами Android или iOS/iPadOS и рассчитаны для обучения и тренировки учеников по Системе тренировок БТКА с уровнями подготовки «Уровень 1 — Начальный» и «Уровень 2 — Базовый» (Комплект 1 комплекса БТКА).";
  var ABOUT_POST_TEXT =
    "*****\n" +
    "БТКА (Бильярдный Тренировочный Комплекс Абриколь) — это учебно-тренировочный программный комплекс, предназначенный для комплексного обучения игре на русском бильярде, выработки и закрепления практических навыков ведения бильярдной игры в Пирамиду, как самостоятельно, так и с тренером, с применением современных методик и технологий.\n" +
    "Тренировочный комплекс БТКА в сочетании с уникальной Методологией обучения составляют общую Систему тренировок БТКА школы русского бильярда «Абриколь» г. Красноярск.\n" +
    '<a href="https://cloud.mail.ru/public/sujN/mpE8mr6aW">Методика обучения</a> (pdf).\n' +
    "*****\n" +
    "В состав проекта входят два Приложения — BTCA-Android 8.1 (дистрибутив .apk) и BTCA-iOS 8.1 (пакет оффлайн PWA).\n" +
    'Установка Приложений осуществляется через web-страницу <a href="https://clc.li/btca-8-1">Загрузчик БТКА 8.1</a> . Все Приложения функционируют без использования сети Интернет, в режиме оффлайн.\n' +
    "\n" +
    "Каждое Приложение:\n" +
    "•  Содержит специфический (соответствующий уровню подготовки) набор упражнений, задач и тестов (в графическом виде), ранжированных по принципу - \"от простого к сложному\", и сгруппированных в тематические разделы по видам тренировок;\n" +
    "•  Включает необходимые инструкции, методическую и справочную информацию;\n" +
    "•  Обеспечивает возможность ввода, хранения и обработки результатов прогресса выполнения учеником практических заданий для последующего статистического анализа с использованием локальной Базы данных (БД);\n" +
    "•  Имеет весь необходимый функционал и автоматизацию, а также интуитивно-понятный интерфейс, что способствует осуществлению полноценного, эффективного тренировочного процесса в комфортных условиях.\n" +
    "\n" +
    "Основные характеристики:\n" +
    "•  «Уровень 1 — Начальный».\n" +
    "Упражнений – 15, Задач – 59, Полезностей – 9.\n" +
    "•  «Уровень 2 — Базовый».\n" +
    "Упражнений – 40, Задач – 263, Полезностей – 15.\n" +
    "\n" +
    '<a href="https://vk.com/@kras_school_bill-bilyardnyi-trenirovochnyi-compleks-abrikol-btca">Бильярдный Тренировочный Комплекс Абриколь</a> (Полное описание Приложений Комплекта 1).\n' +
    "\n" +
    "Copyright © Юрий Алинт (Андрей Юрьев) 2026";
  var installedHomeSnapshot = "";
  var LEVEL1_MODULE_VERSION = "8.1.212";
  var LEVEL2_MODULE_VERSION = "8.1.212";

  var CORE_REL_PATHS = [
    "",
    "icons/btca-apple-touch-icon.png",
    "icons/btca-icon-192.png",
    "icons/btca-icon-512.png",
    "branding/up.png",
    "branding/baza.png",
    "branding/cross.png",
    "branding/gal.png",
    "branding/del.png",
    "branding/splash.gif",
    "offline/app-shell.json",
    "offline/media/manifest.json",
    "vendor/zip.min.js",
    "btca-data-guard.js?v=" + LEVEL1_MODULE_VERSION,
    "btca-baza-diagram.js?v=" + LEVEL1_MODULE_VERSION,
    "btca-baza-dialogs.js?v=" + LEVEL1_MODULE_VERSION,
    "btca-baza-screenshot.js?v=" + LEVEL1_MODULE_VERSION,
    "btca-baza-sqlite.js?v=" + LEVEL1_MODULE_VERSION,
    "vendor/sql-wasm.js",
    "vendor/sql-wasm.wasm",
    "btca-slide-menu.js?v=" + LEVEL1_MODULE_VERSION,
    "level1/level1-db.js?v=" + LEVEL1_MODULE_VERSION,
    "level1/level1-app.js?v=" + LEVEL1_MODULE_VERSION,
    "level1/data/forma_exercise_list.json",
    "level1/data/polezCatalog.json",
    "level1/data/polezLinks.json",
    "level1/data/polezDescriptions.json",
    "level2/level2-db.js?v=" + LEVEL2_MODULE_VERSION,
    "level2/level2-baza.js?v=" + LEVEL2_MODULE_VERSION,
    "level2/level2-app.js?v=" + LEVEL2_MODULE_VERSION,
    "level2/data/forma_exercise_list.json",
    "level2/data/polezCatalog.json",
    "level2/data/polezLinks.json",
    "level2/data/polezDescriptions.json",
  ];

  window.__BTCA_BASE__ = BTCA_BASE;

  function assetPath(relativePath) {
    var rel = String(relativePath || "").replace(/^\//, "");
    if (!rel) return BTCA_BASE.replace(/\/?$/, "/");
    return BTCA_BASE.replace(/\/?$/, "/") + rel;
  }

  function splashDisplayPct(percent) {
    return Math.max(0, Math.min(100, Math.round(percent)));
  }

  function buildSplashIndicatorHtml(percent) {
    var disp = splashDisplayPct(percent);
    var gifSrc = assetPath("branding/splash.gif");
    return '<div class="btca-boot-splash__gif-wrap">' +
      '<img class="btca-boot-splash__gif" src="' + escapeHtml(gifSrc) + '" alt="" decoding="async">' +
      '<div class="btca-boot-splash__pct" aria-live="polite">' +
      '<span class="btca-boot-splash__pct-num" data-btca-splash-pct-num>' + disp + "</span>" +
      '<span class="btca-boot-splash__pct-sym">%</span></div></div>';
  }

  function renderHomeSplashIndicator(percent) {
    var panel = getEls().panel;
    if (!panel) return;
    var disp = splashDisplayPct(percent);
    var num = panel.querySelector("[data-btca-splash-pct-num]");
    if (num && panel.classList.contains("btca-home-splash-panel")) {
      num.textContent = String(disp);
      var wrap = panel.querySelector(".btca-ios-splash-panel");
      if (wrap) wrap.setAttribute("aria-label", "Прогресс " + disp + "%");
      return;
    }
    panel.className = "ios-panel ios-panel--open btca-home-splash-panel";
    panel.innerHTML =
      '<div class="btca-ios-splash-panel" aria-label="Прогресс ' + disp + '%">' +
      buildSplashIndicatorHtml(disp) +
      "</div>";
  }

  function hideHomeSplashIndicator() {
    var panel = getEls().panel;
    if (!panel) return;
    panel.className = "ios-panel";
    panel.innerHTML = "";
  }

  function mapBootProgress(localPct, startPct, endPct) {
    var span = endPct - startPct;
    if (span <= 0) return splashDisplayPct(endPct);
    return splashDisplayPct(startPct + (localPct / 100) * span);
  }

  function preloadAppModulesForHome(options) {
    options = options || {};
    var startPct = options.startPct != null ? options.startPct : 0;
    var endPct = options.endPct != null ? options.endPct : 100;

    if (!isStandalone()) {
      discardStaleRuntimeModules();
      preloadLevel1ModuleSilently();
      preloadLevel2ModuleSilently();
      return Promise.resolve();
    }
    discardStaleRuntimeModules();
    if (level1ModuleFresh() && level2ModuleFresh() && slideMenuReady()) {
      hideHomeSplashIndicator();
      return Promise.resolve();
    }

    var v1 = LEVEL1_MODULE_VERSION;
    var v2 = LEVEL2_MODULE_VERSION;
    var steps = [];

    if (!slideMenuReady()) {
      steps.push({ run: function () { return loadSlideMenuScript(); } });
    }

    if (!level1ModuleReady()) {
      steps.push(
        { run: function () { return loadDataGuardScript(); } },
        { run: function () { return loadBazaDiagramScript(); } },
        { run: function () { return loadBazaDialogsScript(); } },
        { run: function () { return loadBazaScreenshotScript(); } },
        { run: function () { return loadSlideMenuScript(); } },
        { run: function () { return loadLevel1Script(assetPath("level1/level1-db.js?v=" + v1)); } },
        { run: function () { return loadLevel1Script(assetPath("level1/level1-app.js?v=" + v1)); } },
        {
          run: function () {
            if (!level1ModuleReady()) throw new Error("Модуль Уровня 1 не инициализирован");
            return window.BTCA_LEVEL1.boot();
          }
        }
      );
    }
    if (!level2ModuleReady()) {
      steps.push(
        { run: function () { return loadDataGuardScript(); } },
        { run: function () { return loadBazaDiagramScript(); } },
        { run: function () { return loadBazaDialogsScript(); } },
        { run: function () { return loadBazaScreenshotScript(); } },
        { run: function () { return loadBazaSqliteScript(); } },
        { run: function () { return loadSlideMenuScript(); } },
        { run: function () { return loadLevel2Script(assetPath("level2/level2-db.js?v=" + v2)); } },
        { run: function () { return loadLevel2Script(assetPath("level2/level2-baza.js?v=" + v2)); } },
        { run: function () { return loadLevel2Script(assetPath("level2/level2-app.js?v=" + v2)); } },
        {
          run: function () {
            if (!level2ModuleReady()) throw new Error("Модуль Уровня 2 не инициализирован");
            return window.BTCA_LEVEL2.boot();
          }
        }
      );
    }

    if (!steps.length) {
      hideHomeSplashIndicator();
      return Promise.resolve();
    }

    function report(localPct) {
      renderHomeSplashIndicator(mapBootProgress(localPct, startPct, endPct));
    }

    report(0);
    var total = steps.length;
    return steps.reduce(function (chain, step, index) {
      return chain.then(function () {
        report((index / total) * 100);
        return withTimeout(
          step.run(),
          45000,
          "Таймаут загрузки модулей БТКА"
        );
      });
    }, Promise.resolve()).then(function () {
      report(100);
    }).catch(function (error) {
      console.warn("BTCA module preload failed", error);
    }).then(function () {
      hideHomeSplashIndicator();
    });
  }

  function resolvePackZipUrl(pack) {
    if (!pack || !pack.zipUrl) return "";
    if (/^https?:\/\//i.test(pack.zipUrl)) return pack.zipUrl;
    return assetPath(pack.zipUrl.replace(/^\//, ""));
  }

  function getEls() {
    return {
      button: document.getElementById("btca-static-ios"),
      panel: document.getElementById("btca-static-ios-panel"),
    };
  }

  function isAppleMobile() {
    var ua = navigator.userAgent || "";
    var iPadDesktopMode = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    return /iPhone|iPad|iPod/.test(ua) || iPadDesktopMode;
  }

  function isDebugAppleMode() {
    return new URLSearchParams(window.location.search).get("debugApple") === "1";
  }

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || Boolean(navigator.standalone);
  }

  function getCacheGeneration() {
    return MEDIA_CACHE.split(":")[0];
  }

  function readMetaCacheVersion() {
    var meta = document.querySelector('meta[name="btca-cache-version"]');
    return meta ? String(meta.getAttribute("content") || "").trim() : "";
  }

  function readAppliedShellVersion() {
    try {
      return String(localStorage.getItem(APPLIED_SHELL_KEY) || "").trim();
    } catch (_) {
      return "";
    }
  }

  function writeAppliedShellVersion(version) {
    try {
      if (version) localStorage.setItem(APPLIED_SHELL_KEY, String(version));
    } catch (_) { }
  }

  function slideMenuReady() {
    return Boolean(window.BTCA_SLIDE_MENU && window.BTCA_SLIDE_MENU.hostHtml);
  }

  function isOfflinePreparationActive() {
    if (offlinePreparationActive) return true;
    try {
      return sessionStorage.getItem(OFFLINE_PREP_SESSION_KEY) === "1";
    } catch (_) {
      return false;
    }
  }

  function setOfflinePreparationActive(active) {
    offlinePreparationActive = Boolean(active);
    try {
      if (active) sessionStorage.setItem(OFFLINE_PREP_SESSION_KEY, "1");
      else sessionStorage.removeItem(OFFLINE_PREP_SESSION_KEY);
    } catch (_) { }
  }

  function shouldRunShellUpdateCheck() {
    if (isOfflinePreparationActive()) return false;
    if (isStandalone()) return true;
    return isAppPreparedSync();
  }

  function readPreparedModuleVersions(state) {
    if (!state) return { level1: "", level2: "" };
    return {
      level1: String(state.level1ModuleVersion || ""),
      level2: String(state.level2ModuleVersion || ""),
    };
  }

  function isPreparedStateCurrent(state) {
    return Boolean(state && state.preparedAt);
  }

  function clearInjectedDataGuardScript() {
    document.querySelectorAll("script[data-btca-data-guard-src]").forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
    delete window.BTCA_DATA_GUARD;
  }

  function clearInjectedBazaDiagramScript() {
    document.querySelectorAll("script[data-btca-baza-diagram-src]").forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
    delete window.BTCA_BAZA_DIAGRAM;
  }

  function clearInjectedBazaDialogsScript() {
    document.querySelectorAll("script[data-btca-baza-dialogs-src]").forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
    delete window.BTCA_BAZA_DIALOGS;
  }

  function clearInjectedSlideMenuScript() {
    document.querySelectorAll("script[data-btca-slide-menu-src]").forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
    delete window.BTCA_SLIDE_MENU;
  }

  function clearInjectedBazaSqliteScript() {
    document.querySelectorAll("script[data-btca-baza-sqlite-src]").forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
    document.querySelectorAll("script[data-btca-sqlwasm-src]").forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
    delete window.BTCA_BAZA_SQLITE;
  }

  function clearInjectedLevel1Scripts() {
    clearInjectedDataGuardScript();
    clearInjectedBazaDiagramScript();
    clearInjectedBazaDialogsScript();
    clearInjectedSlideMenuScript();
    document.querySelectorAll("script[data-btca-level1-src]").forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
    delete window.BTCA_LEVEL1;
    delete window.BTCA_LEVEL1_DB;
  }

  function clearInjectedLevel2Scripts() {
    clearInjectedDataGuardScript();
    clearInjectedBazaDiagramScript();
    clearInjectedBazaDialogsScript();
    clearInjectedBazaSqliteScript();
    clearInjectedSlideMenuScript();
    document.querySelectorAll("script[data-btca-level2-src]").forEach(function (node) {
      if (node.parentNode) node.parentNode.removeChild(node);
    });
    delete window.BTCA_LEVEL2;
    delete window.BTCA_LEVEL2_DB;
    delete window.BTCA_LEVEL2_BAZA;
  }

  function discardStaleRuntimeModules() {
    if (level1ModuleReady() && !level1ModuleFresh()) {
      clearInjectedLevel1Scripts();
    }
    if (level2ModuleReady() && !level2ModuleFresh()) {
      clearInjectedLevel2Scripts();
    }
    if (!slideMenuReady()) {
      clearInjectedSlideMenuScript();
    }
  }

  function migratePreparedClientMarkers() {
    var generation = getCacheGeneration();
    try {
      var readyState = readAppPreparedState();
      if (readyState && readyState.preparedAt) {
        readyState.cacheGeneration = generation;
        readyState.level1ModuleVersion = LEVEL1_MODULE_VERSION;
        readyState.level2ModuleVersion = LEVEL2_MODULE_VERSION;
        localStorage.setItem(APP_READY_KEY, JSON.stringify(readyState));
      }
      var mediaRaw = localStorage.getItem(MEDIA_STATE_KEY);
      if (mediaRaw) {
        var mediaState = JSON.parse(mediaRaw);
        if (mediaState && mediaState.files) {
          mediaState.cacheGeneration = generation;
          localStorage.setItem(MEDIA_STATE_KEY, JSON.stringify(mediaState));
        }
      }
    } catch (_) { }
  }

  function invalidatePreparedClientState() {
    try {
      localStorage.removeItem(APP_READY_KEY);
      localStorage.removeItem(MEDIA_STATE_KEY);
    } catch (_) { }
    window.__BTCA_APP_BOOT_READY__ = false;
  }

  function purgeGenerationRuntimeCache() {
    if (!("caches" in window)) return Promise.resolve();
    return caches.delete(getCacheGeneration() + ":runtime").catch(function () { });
  }

  function readInstallSession() {
    try {
      return String(localStorage.getItem(INSTALL_SESSION_KEY) || "").trim();
    } catch (_) {
      return "";
    }
  }

  function recordInstallSession() {
    if (!isStandalone() || readInstallSession()) return;
    try {
      localStorage.setItem(
        INSTALL_SESSION_KEY,
        String(Date.now()) + "-" + Math.random().toString(36).slice(2, 10)
      );
    } catch (_) { }
  }

  function resolvePwaShortcutName() {
    var meta = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (meta) {
      var title = String(meta.getAttribute("content") || "").trim();
      if (title) return title;
    }
    var manifestLink = document.querySelector('link[rel="manifest"]');
    if (manifestLink && manifestLink.href) {
      var manifestName = String(manifestLink.getAttribute("data-short-name") || "").trim();
      if (manifestName) return manifestName;
    }
    return "BTCA-iOS 8.1";
  }

  function clearBrowserPrepMarkers() {
    try {
      localStorage.removeItem(APP_READY_KEY);
      localStorage.removeItem(MEDIA_STATE_KEY);
    } catch (_) { }
  }

  function clearInstallSessionMarker() {
    try {
      localStorage.removeItem(INSTALL_SESSION_KEY);
    } catch (_) { }
  }

  function clearAllInstallMarkers() {
    clearInstallSessionMarker();
    clearBrowserPrepMarkers();
  }

  function wipeTrainingDatabasesInBrowser() {
    if (isStandalone()) {
      return Promise.resolve();
    }
    if (!window.BTCA_DATA_GUARD || !window.BTCA_DATA_GUARD.trainingWipePermitted()) {
      console.warn("BTCA: skipped training DB wipe — Safari prep token missing");
      return Promise.resolve();
    }
    return ensureLevel1Module().then(function () {
      var tasks = [];
      if (window.BTCA_LEVEL1_DB && window.BTCA_LEVEL1_DB.wipeTrainingDatabase) {
        tasks.push(window.BTCA_LEVEL1_DB.wipeTrainingDatabase());
      }
      return ensureLevel2Module().then(function () {
        if (window.BTCA_LEVEL2_DB && window.BTCA_LEVEL2_DB.wipeTrainingDatabase) {
          tasks.push(window.BTCA_LEVEL2_DB.wipeTrainingDatabase());
        }
        return Promise.all(tasks);
      });
    }).catch(function (error) {
      console.warn("BTCA Safari training DB wipe failed", error);
    });
  }

  function readAppPreparedState() {
    try {
      var raw = localStorage.getItem(APP_READY_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function markAppPrepared() {
    try {
      localStorage.setItem(APP_READY_KEY, JSON.stringify({
        cacheGeneration: getCacheGeneration(),
        level1ModuleVersion: LEVEL1_MODULE_VERSION,
        level2ModuleVersion: LEVEL2_MODULE_VERSION,
        preparedAt: new Date().toISOString(),
      }));
    } catch (_) { }
    window.__BTCA_APP_BOOT_READY__ = true;
  }

  function isAppPreparedSync() {
    if (!isPreparedStateCurrent(readAppPreparedState())) return false;
    if (!hasPreparedMediaState()) return false;
    return true;
  }

  function hasPreparedMediaState() {
    try {
      var raw = localStorage.getItem(MEDIA_STATE_KEY);
      if (!raw) return false;
      var state = JSON.parse(raw);
      if (!state || !state.files) return false;
      return Object.keys(state.files).some(function (key) {
        return (state.files[key] || 0) > 0;
      });
    } catch (_) {
      return false;
    }
  }

  function migrateMediaCacheFromPreviousGeneration() {
    if (!("caches" in window)) return Promise.resolve(false);
    return caches.keys().then(function (names) {
      var candidates = names.filter(function (name) {
        return name.indexOf("btca-web-") === 0 && name.endsWith(":static-media") && name !== MEDIA_CACHE;
      });
      if (!candidates.length) return false;
      candidates.sort();
      var sourceName = candidates[candidates.length - 1];
      return caches.open(sourceName).then(function (src) {
        return caches.open(MEDIA_CACHE).then(function (dst) {
          return src.keys().then(function (keys) {
            if (!keys.length) return false;
            return Promise.all(keys.map(function (req) {
              return src.match(req).then(function (res) {
                if (res) return dst.put(req, res);
              });
            })).then(function () { return true; });
          });
        });
      });
    }).catch(function () {
      return false;
    });
  }

  function ensureMediaCacheReady() {
    return verifyMediaCacheReady().then(function (ready) {
      if (ready) return true;
      return migrateMediaCacheFromPreviousGeneration().then(function (migrated) {
        if (!migrated) return false;
        return verifyMediaCacheReady();
      });
    });
  }

  function purgeObsoleteMediaCaches() {
    if (!("caches" in window)) return Promise.resolve();
    var generation = getCacheGeneration();
    return caches.keys().then(function (names) {
      return Promise.all(names.filter(function (name) {
        return name.indexOf("btca-web-") === 0 &&
          name.endsWith(":static-media") &&
          name.indexOf(generation) !== 0;
      }).map(function (name) {
        return caches.delete(name);
      }));
    }).catch(function () { });
  }

  function flushClientDataBeforeReload() {
    var tasks = [];
    try {
      if (window.BTCA_LEVEL1_DB && window.BTCA_LEVEL1_DB.flushUiState) {
        tasks.push(window.BTCA_LEVEL1_DB.flushUiState());
      }
      if (window.BTCA_LEVEL2_DB && window.BTCA_LEVEL2_DB.flushUiState) {
        tasks.push(window.BTCA_LEVEL2_DB.flushUiState());
      }
    } catch (_) { }
    return Promise.all(tasks).catch(function () { });
  }

  function purgeAllShellCachesExceptMedia() {
    if (!("caches" in window)) return Promise.resolve();
    return caches.keys().then(function (names) {
      return Promise.all(names.filter(function (name) {
        return name.indexOf("btca-web-") === 0 && !name.endsWith(":static-media");
      }).map(function (name) {
        return caches.delete(name);
      }));
    }).catch(function () { });
  }

  function purgeAllInstallCaches() {
    if (!("caches" in window)) return Promise.resolve();
    return caches.keys().then(function (names) {
      return Promise.all(names.filter(function (name) {
        return name.indexOf("btca-web-") === 0 && name.endsWith(":static-install");
      }).map(function (name) {
        return caches.delete(name);
      }));
    }).catch(function () { });
  }

  function purgeShellServiceWorkerCaches() {
    if (!("caches" in window)) return Promise.resolve();
    var generation = getCacheGeneration();
    return Promise.all([
      caches.delete(generation + ":app").catch(function () { }),
      caches.delete(generation + ":runtime").catch(function () { }),
    ]);
  }

  function shellRefreshAttemptKey(remote) {
    return META_RELOAD_SESSION_KEY + ":" + remote;
  }

  function reloadShellForRemoteVersion(remote) {
    discardStaleRuntimeModules();
    return purgeAllShellCachesExceptMedia()
      .then(function () {
        if (!("serviceWorker" in navigator)) return;
        return navigator.serviceWorker.getRegistration(BTCA_BASE).then(function (registration) {
          if (!registration) return;
          if (registration.waiting) {
            registration.waiting.postMessage({ type: "SKIP_WAITING" });
          }
          return registration.update().catch(function () { });
        });
      })
      .then(function () {
        return flushClientDataBeforeReload();
      })
      .then(function () {
        var url = new URL(window.location.href);
        url.searchParams.set("btca-shell", remote);
        url.searchParams.set("btca-refresh", String(Date.now()));
        window.location.replace(url.toString());
        return true;
      });
  }

  function refreshShellCacheQuietly() {
    if (!("caches" in window)) return Promise.resolve();
    return cacheCoreAssets(function () { }, 0, 0).catch(function () { });
  }

  function clearStaleClientState() {
    var generation = getCacheGeneration();
    var metaGen = readMetaCacheVersion();
    if (metaGen && metaGen !== generation) {
      reloadShellForRemoteVersion(generation);
      return false;
    }

    try {
      var shellParam = new URLSearchParams(window.location.search).get("btca-shell");
      if (shellParam && shellParam === metaGen) {
        sessionStorage.removeItem(shellRefreshAttemptKey(shellParam));
        writeAppliedShellVersion(shellParam);
      }
    } catch (_) { }

    if (metaGen && !readAppliedShellVersion()) {
      writeAppliedShellVersion(metaGen);
    }

    try {
      migratePreparedClientMarkers();
    } catch (_) {
      invalidatePreparedClientState();
    }
    discardStaleRuntimeModules();
    return true;
  }

  function purgeObsoleteInstallCaches() {
    if (!("caches" in window)) return Promise.resolve();
    var generation = getCacheGeneration();
    return caches.keys().then(function (names) {
      return Promise.all(names.filter(function (name) {
        if (name.indexOf("btca-web-") !== 0) return false;
        if (name.indexOf(generation) === 0) return false;
        if (name.endsWith(":static-media")) return false;
        return true;
      }).map(function (name) {
        return caches.delete(name);
      }));
    }).catch(function () { });
  }

  function purgeShellInstallCache() {
    if (!("caches" in window)) return Promise.resolve();
    return caches.delete(INSTALL_CACHE).catch(function () { });
  }

  function unregisterOfflineServiceWorker() {
    if (!("serviceWorker" in navigator)) return Promise.resolve();
    return navigator.serviceWorker.getRegistration(BTCA_BASE).then(function (registration) {
      if (!registration) return;
      return registration.unregister();
    }).catch(function () { });
  }

  function deleteAllBtcaCaches() {
    if (!("caches" in window)) return Promise.resolve();
    return caches.keys().then(function (names) {
      return Promise.all(names.filter(function (name) {
        return name.indexOf("btca-web-") === 0;
      }).map(function (name) {
        return caches.delete(name);
      }));
    }).catch(function () { });
  }

  function resetSafariInstallEnvironment() {
    if (isStandalone()) return Promise.resolve();
    invalidatePreparedClientState();
    clearAllInstallMarkers();
    window.__BTCA_APP_BOOT_READY__ = false;
    return unregisterOfflineServiceWorker().then(deleteAllBtcaCaches);
  }

  function cachePutAsset(cache, assetUrl) {
    return fetch(assetUrl, { cache: "no-store" })
      .then(function (response) {
        if (!response || !response.ok) return;
        return cache.put(assetUrl, response);
      })
      .catch(function () { });
  }

  function ensureFreshShellAfterDeploy() {
    if (!("serviceWorker" in navigator)) return;
    if (!shouldRunShellUpdateCheck()) return;

    navigator.serviceWorker.getRegistration(BTCA_BASE).then(function (registration) {
      if (!registration || !shouldRunShellUpdateCheck()) return;
      registration.update().catch(function () { });
      if (registration.waiting) {
        registration.waiting.postMessage({ type: "SKIP_WAITING" });
      }
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (window.__BTCA_SHELL_RELOADED__) return;
        if (isOfflinePreparationActive()) return;
        window.__BTCA_SHELL_RELOADED__ = true;
        flushClientDataBeforeReload().then(function () {
          window.location.reload();
        });
      });
    }).catch(function () { });
  }

  function ensureShellUpToDate() {
    if (!shouldRunShellUpdateCheck()) return Promise.resolve(false);
    var swPromise = Promise.resolve();
    if ("serviceWorker" in navigator) {
      swPromise = navigator.serviceWorker.getRegistration(BTCA_BASE).then(function (registration) {
        if (!registration) return;
        return registration.update().catch(function () { }).then(function () {
          if (registration.waiting) {
            registration.waiting.postMessage({ type: "SKIP_WAITING" });
          }
        });
      });
    }
    return swPromise.then(function () {
      return probeRemoteShellVersion();
    });
  }

  function fetchRemoteAppShellPayload(attempt) {
    attempt = attempt || 0;
    return fetch(assetPath("offline/app-shell.json?t=" + Date.now()), { cache: "no-store" })
      .then(function (response) {
        if (!response || !response.ok) return null;
        return response.json();
      })
      .then(function (payload) {
        if (payload) return payload;
        if (attempt >= 2) return null;
        return new Promise(function (resolve) {
          window.setTimeout(resolve, 350 * (attempt + 1));
        }).then(function () {
          return fetchRemoteAppShellPayload(attempt + 1);
        });
      })
      .catch(function () {
        if (attempt >= 2) return null;
        return new Promise(function (resolve) {
          window.setTimeout(resolve, 350 * (attempt + 1));
        }).then(function () {
          return fetchRemoteAppShellPayload(attempt + 1);
        });
      });
  }

  function probeRemoteShellVersion() {
    if (!shouldRunShellUpdateCheck()) return Promise.resolve(false);
    var currentMeta = readMetaCacheVersion();
    if (!currentMeta) return Promise.resolve(false);
    return fetchRemoteAppShellPayload().then(function (payload) {
      if (!payload) return false;
      var remote = String(payload.cacheVersion || "").trim();
      var remoteL1 = String(payload.level1ModuleVersion || "").trim();
      var remoteL2 = String(payload.level2ModuleVersion || "").trim();
      var applied = readAppliedShellVersion();
      var shellStale = remote && (remote !== currentMeta || (applied && remote !== applied));
      var remoteModuleStale =
        (remoteL1 && remoteL1 !== LEVEL1_MODULE_VERSION) ||
        (remoteL2 && remoteL2 !== LEVEL2_MODULE_VERSION);
      var runtimeModuleStale =
        (level1ModuleReady() && !level1ModuleFresh()) ||
        (level2ModuleReady() && !level2ModuleFresh());
      if (!shellStale && !remoteModuleStale) {
        if (runtimeModuleStale) discardStaleRuntimeModules();
        if (!slideMenuReady()) {
          return loadSlideMenuScript().then(function () {
            return false;
          });
        }
        try {
          if (remote) sessionStorage.removeItem(shellRefreshAttemptKey(remote));
        } catch (_) { }
        if (remote) writeAppliedShellVersion(remote);
        return false;
      }
      var target = remote || currentMeta;
      return reloadShellForRemoteVersion(target);
    }).catch(function () {
      return false;
    });
  }

  function activateRegisteredServiceWorker() {
    if (!("serviceWorker" in navigator)) return Promise.resolve();
    return navigator.serviceWorker.getRegistration(BTCA_BASE).then(function (registration) {
      if (!registration) return;
      var worker = registration.waiting || registration.installing;
      if (!worker) return;
      worker.postMessage({ type: "SKIP_WAITING" });
      return new Promise(function (resolve) {
        if (navigator.serviceWorker.controller) {
          resolve();
          return;
        }
        var timeoutId = window.setTimeout(resolve, 4000);
        function onControllerChange() {
          navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
          window.clearTimeout(timeoutId);
          resolve();
        }
        navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);
      });
    }).catch(function () { });
  }

  function cacheHasUnpackedLevel1Media(cache) {
    return cache.keys().then(function (keys) {
      for (var i = 0; i < keys.length; i += 1) {
        if (MEDIA_PROBE_RE.test(keys[i].url || "")) return true;
      }
      return false;
    });
  }

  function verifyMediaCacheReady() {
    if (!("caches" in window)) return Promise.resolve(false);
    return caches.open(MEDIA_CACHE).then(cacheHasUnpackedLevel1Media).catch(function () {
      return false;
    });
  }

  function isDesktopBrowser() {
    return !isStandalone() && !isAppleMobile();
  }

  function shouldForcePortraitLayout() {
    return isStandalone() || isAppleMobile();
  }

  function applyBrowserLayoutMode() {
    document.body.classList.toggle("btca-desktop-browser", isDesktopBrowser());
  }

  function clearLandscapeWindowLayout() {
    document.body.classList.remove("btca-landscape-mode", "btca-force-portrait");
    var root = document.getElementById("root");
    if (!root) return;
    root.style.top = "";
    root.style.left = "";
    root.style.transform = "";
  }

  function updateLandscapeWindowLayout() {
    if (!shouldForcePortraitLayout()) {
      clearLandscapeWindowLayout();
      return;
    }

    var viewport = window.visualViewport;
    var width = Math.round((viewport && viewport.width) || window.innerWidth || document.documentElement.clientWidth || 0);
    var height = Math.round((viewport && viewport.height) || window.innerHeight || document.documentElement.clientHeight || 0);
    if (!width || !height) return;

    document.documentElement.style.setProperty("--btca-viewport-width", width + "px");
    document.documentElement.style.setProperty("--btca-viewport-height", height + "px");
    document.body.classList.toggle("btca-landscape-mode", width > height);
    document.body.classList.remove("btca-force-portrait");

    var root = document.getElementById("root");
    if (!root) return;
    root.style.top = "";
    root.style.left = "";
    root.style.transform = "";
  }

  function getTypographyLayoutWidth() {
    var viewport = window.visualViewport;
    var width = Math.round((viewport && viewport.width) || window.innerWidth || document.documentElement.clientWidth || 0);
    var height = Math.round((viewport && viewport.height) || window.innerHeight || document.documentElement.clientHeight || 0);
    if (!width || !height) return IOS_TYPO_IPHONE_MIN;
    return Math.min(width, height);
  }

  function getEffectiveTypographyWidth() {
    return getTypographyLayoutWidth();
  }

  function isBrowserLoadingHomePage() {
    return !document.body.classList.contains("btca-installed-mode") &&
      !document.body.classList.contains("btca-level1-mode") &&
      !document.body.classList.contains("btca-level2-mode") &&
      !document.body.classList.contains("btca-screen-mode");
  }

  function layoutScaleForWidth(layoutWidth) {
    if (!layoutWidth || layoutWidth >= IOS_TYPO_TABLET_REF) return 1;
    return layoutWidth / IOS_TYPO_TABLET_REF;
  }

  function comfortBodyFont(layoutWidth) {
    var proportional = IOS_TYPO_TABLET_BODY_PX * layoutScaleForWidth(layoutWidth);
    return Math.max(IOS_TYPO_PHONE_BODY_PX, proportional);
  }

  function resetHomePhraseInlineLayout() {
    document.querySelectorAll(".home__phrase--one, .home__phrase--two").forEach(function (el) {
      el.style.top = "";
      el.style.left = "";
      el.style.right = "";
      el.style.transform = "";
      el.style.width = "";
    });
  }

  function resetLoadingHomePhraseLayout() {
    if (!isBrowserLoadingHomePage()) return;
    resetHomePhraseInlineLayout();
  }

  function updateHomePhrasesTabletClass() {
    if (!document.body.classList.contains("btca-installed-mode")) {
      document.body.classList.remove("btca-home-phrases-tablet");
      return;
    }
    var layoutWidth = getTypographyLayoutWidth();
    var useTabletPhrases = layoutWidth >= IOS_TYPO_TABLET_REF;
    document.body.classList.toggle("btca-home-phrases-tablet", useTabletPhrases);
  }

  function syncHomeTaglineLayout() {
    if (!document.body.classList.contains("btca-installed-mode")) {
      resetLoadingHomePhraseLayout();
      return;
    }
    resetHomePhraseInlineLayout();
  }

  function clearComfortTypography() {
    document.body.classList.remove("btca-apple-comfort");
    document.body.classList.remove("btca-home-phrases-tablet");
    document.documentElement.style.fontSize = "";
    document.documentElement.style.removeProperty("--btca-comfort-scale");
    document.documentElement.style.removeProperty("--btca-layout-scale");
    document.documentElement.style.removeProperty("--btca-layout-min");
    document.documentElement.style.removeProperty("--btca-layout-actual");
    document.documentElement.style.removeProperty("--btca-body-font");
    resetLoadingHomePhraseLayout();
  }

  function updateComfortTypography() {
    if (!shouldForcePortraitLayout()) {
      clearComfortTypography();
      return;
    }
    var layoutWidth = getEffectiveTypographyWidth();
    var actualWidth = getTypographyLayoutWidth();
    if (isBrowserLoadingHomePage()) {
      document.body.classList.add("btca-apple-comfort");
      document.documentElement.style.fontSize = "";
      document.documentElement.style.setProperty("--btca-comfort-scale", "1");
      document.documentElement.style.setProperty("--btca-layout-scale", "1");
      document.documentElement.style.setProperty("--btca-layout-min", layoutWidth + "px");
      document.documentElement.style.setProperty("--btca-layout-actual", actualWidth + "px");
      document.documentElement.style.setProperty("--btca-body-font", IOS_TYPO_BASE_PX + "px");
      resetLoadingHomePhraseLayout();
      updateHomePhrasesTabletClass();
      return;
    }
    var layoutScale = layoutScaleForWidth(layoutWidth);
    var bodyFont = Math.round(comfortBodyFont(layoutWidth) * 10) / 10;
    var scale = bodyFont / IOS_TYPO_BASE_PX;
    document.body.classList.add("btca-apple-comfort");
    document.documentElement.style.fontSize = bodyFont + "px";
    document.documentElement.style.setProperty("--btca-comfort-scale", String(scale));
    document.documentElement.style.setProperty("--btca-layout-scale", String(Math.round(layoutScale * 1000) / 1000));
    document.documentElement.style.setProperty("--btca-layout-min", layoutWidth + "px");
    document.documentElement.style.setProperty("--btca-layout-actual", actualWidth + "px");
    document.documentElement.style.setProperty("--btca-body-font", bodyFont + "px");
    updateHomePhrasesTabletClass();
    window.requestAnimationFrame(syncHomeTaglineLayout);
  }

  function syncPortraitModeImmediate() {
    applyBrowserLayoutMode();
    updateComfortTypography();
    updateLandscapeWindowLayout();
    if (!isBrowserLoadingHomePage()) {
      syncHomeTaglineLayout();
    }
  }

  function syncPortraitMode() {
    syncPortraitModeImmediate();
    if (isBrowserLoadingHomePage()) return;
    window.setTimeout(function () {
      syncPortraitModeImmediate();
    }, 80);
    window.setTimeout(function () {
      syncPortraitModeImmediate();
    }, 260);
  }

  function setPanel(html) {
    var panel = getEls().panel;
    if (!panel) return;
    panel.className = "ios-panel ios-panel--open";
    panel.innerHTML = html;
    if (panel.scrollIntoView) {
      panel.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var DATE_PICKER_MONTHS = [
    "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
    "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь",
  ];
  var DATE_PICKER_WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  function dateIsoParts(iso) {
    var match = String(iso || "").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return null;
    return { y: Number(match[1]), m: Number(match[2]), d: Number(match[3]) };
  }

  function dateIsoFromParts(y, m, d) {
    return String(y) + "-" + (m < 10 ? "0" : "") + m + "-" + (d < 10 ? "0" : "") + d;
  }

  function openCenteredDatePicker(currentIso, onPick, title) {
    var existing = document.getElementById("btca-date-picker-layer");
    if (existing && existing.parentNode) existing.parentNode.removeChild(existing);

    var today = new Date();
    var todayIso = dateIsoFromParts(today.getFullYear(), today.getMonth() + 1, today.getDate());
    var selected = dateIsoParts(currentIso) || dateIsoParts(todayIso);
    var viewYear = selected.y;
    var viewMonth = selected.m;
    var selectedIso = dateIsoFromParts(selected.y, selected.m, selected.d);

    var layer = document.createElement("div");
    layer.id = "btca-date-picker-layer";
    layer.className = "btca-date-picker-layer";
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-modal", "true");
    layer.setAttribute("aria-label", title || "Выбор даты");
    layer.innerHTML =
      '<button type="button" class="btca-date-picker-layer__backdrop" data-btca-date-close aria-label="Закрыть"></button>' +
      '<div class="btca-date-picker-panel">' +
      '<div class="btca-date-picker-panel__title">' + escapeHtml(title || "Дата") + "</div>" +
      '<div class="btca-date-picker-panel__nav">' +
      '<button type="button" class="btca-date-picker-panel__nav-btn" data-btca-date-prev aria-label="Предыдущий месяц">‹</button>' +
      '<div class="btca-date-picker-panel__month" data-btca-date-month></div>' +
      '<button type="button" class="btca-date-picker-panel__nav-btn" data-btca-date-next aria-label="Следующий месяц">›</button>' +
      "</div>" +
      '<div class="btca-date-picker-panel__week" aria-hidden="true">' +
      DATE_PICKER_WEEKDAYS.map(function (day) { return "<span>" + day + "</span>"; }).join("") +
      "</div>" +
      '<div class="btca-date-picker-panel__grid" data-btca-date-grid></div>' +
      '<button type="button" class="btca-l1-picker-done btca-date-picker-panel__done" data-btca-date-done>Готово</button>' +
      "</div>";
    document.body.appendChild(layer);

    var monthEl = layer.querySelector("[data-btca-date-month]");
    var gridEl = layer.querySelector("[data-btca-date-grid]");
    var closed = false;

    function close() {
      if (closed) return;
      closed = true;
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }

    function confirm() {
      close();
      if (selectedIso) onPick(selectedIso);
    }

    function renderMonth() {
      monthEl.textContent = DATE_PICKER_MONTHS[viewMonth - 1] + " " + viewYear;
      var first = new Date(viewYear, viewMonth - 1, 1);
      var offset = (first.getDay() + 6) % 7;
      var daysInMonth = new Date(viewYear, viewMonth, 0).getDate();
      var cells = [];
      var i;
      for (i = 0; i < offset; i += 1) {
        cells.push('<span class="btca-date-picker-day btca-date-picker-day--empty"></span>');
      }
      for (i = 1; i <= daysInMonth; i += 1) {
        var iso = dateIsoFromParts(viewYear, viewMonth, i);
        var cls = "btca-date-picker-day";
        if (iso === selectedIso) cls += " btca-date-picker-day--selected";
        if (iso === todayIso) cls += " btca-date-picker-day--today";
        cells.push('<button type="button" class="' + cls + '" data-btca-date-day="' + iso + '">' + i + "</button>");
      }
      gridEl.innerHTML = cells.join("");
      gridEl.querySelectorAll("[data-btca-date-day]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          selectedIso = btn.getAttribute("data-btca-date-day");
          renderMonth();
        });
      });
    }

    layer.querySelector("[data-btca-date-prev]").addEventListener("click", function () {
      viewMonth -= 1;
      if (viewMonth < 1) {
        viewMonth = 12;
        viewYear -= 1;
      }
      renderMonth();
    });
    layer.querySelector("[data-btca-date-next]").addEventListener("click", function () {
      viewMonth += 1;
      if (viewMonth > 12) {
        viewMonth = 1;
        viewYear += 1;
      }
      renderMonth();
    });
    layer.querySelector("[data-btca-date-close]").addEventListener("click", close);
    layer.querySelector("[data-btca-date-done]").addEventListener("click", confirm);
    renderMonth();
  }

  function renderRichText(value) {
    return escapeHtml(value)
      .replace(/&lt;a href=&quot;([^&]+)&quot;&gt;([\s\S]*?)&lt;\/a&gt;/g, '<a href="$1" target="_blank" rel="noopener">$2</a>')
      .replace(/\*([^*\n]+)\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  function iosInstallGuidanceHtml() {
    var name = resolvePwaShortcutName();
    return (
      '<p class="hint">Offline-пакет подготовлен, далее нужно установить ярлык приложения ' +
      escapeHtml(name) +
      ' - Поделиться → Добавить на экран &quot;Домой&quot;.</p>' +
      '<p class="prepare-status prepare-status--warning">ВНИМАНИЕ. Если ярлык уже установлен, то для корректной работы следует удалить ярлык, а затем перезагрузить страницу и повторить загрузку.</p>'
    );
  }

  function renderProgress(title, percent, message) {
    var pct = Math.max(0, Math.min(100, Math.round(percent)));
    if (isStandalone()) {
      renderHomeSplashIndicator(pct);
      return;
    }
    // Подсказки про ярлык — только при 100% (и в renderReady), не во время загрузки.
    setPanel(
      '<div class="ios-panel__header"><span>' + escapeHtml(title) + "</span><span>" + pct + "%</span></div>" +
      '<div class="progress" aria-label="Прогресс offline-подготовки"><div class="progress__bar" style="width:' + pct + '%"></div></div>' +
      '<p class="prepare-status prepare-status--running">' + escapeHtml(message) + "</p>" +
      (pct >= 100 ? iosInstallGuidanceHtml() : "")
    );
  }

  function renderInfo(title, message) {
    setPanel(
      '<div class="ios-panel__header"><span>' + escapeHtml(title) + "</span></div>" +
      '<p class="hint">' + escapeHtml(message) + "</p>"
    );
  }

  var PLATFORM_DOWNLOAD_DEFAULTS = {
    android: "https://github.com/Alintual/btca-8-1/releases/download/v8.1-2026-12-16/BTCA-Android-8.1.apk",
    windows: "https://github.com/Alintual/btca-8-1/releases/download/v8.1-2026-12-16/BTCA-Windows-8.1-Setup.exe",
  };

  function isAndroidDevice() {
    return /Android/i.test(navigator.userAgent || "");
  }

  function isDebugAndroidMode() {
    try {
      return new URLSearchParams(window.location.search).get("debugAndroid") === "1";
    } catch (e) {
      return false;
    }
  }

  function isWindowsDevice() {
    var ua = navigator.userAgent || "";
    var platform = navigator.platform || "";
    return /Windows/i.test(ua) || /^Win/i.test(platform);
  }

  function isDebugWindowsMode() {
    try {
      return new URLSearchParams(window.location.search).get("debugWindows") === "1";
    } catch (e) {
      return false;
    }
  }

  function replaceWithPlatformButton(el) {
    if (!el || el.tagName === "BUTTON") return el;
    var button = document.createElement("button");
    button.type = "button";
    button.id = el.id;
    button.className = el.className;
    button.innerHTML = el.innerHTML;
    var href = el.getAttribute("data-btca-href") || el.getAttribute("href") || "";
    var platform = el.getAttribute("data-btca-platform") || "";
    if (href && href !== "#") button.setAttribute("data-btca-href", href);
    if (platform) button.setAttribute("data-btca-platform", platform);
    if (el.parentNode) el.parentNode.replaceChild(button, el);
    return button;
  }

  function markPlatformButtonSelected(btn) {
    var menu = document.querySelector(".platform-menu");
    if (!menu || !btn) return;
    menu.querySelectorAll(".platform-button").forEach(function (el) {
      if (el.classList.contains("btca-work-menu__item")) return;
      el.classList.toggle("platform-button--selected", el === btn);
    });
  }

  function androidInstallGuidanceHtml() {
    return (
      '<p class="hint">Запустите скачанный файл в «Загрузки» на устройстве и установите приложение BTCA-Android 8.1.</p>' +
      '<p class="prepare-status prepare-status--warning">ВНИМАНИЕ. Если на устройстве уже установлена предыдущая версия 8.1 приложения, то перед установкой удалите её. Иначе возможны сбой запуска и конфликт данных.</p>'
    );
  }

  function windowsInstallGuidanceHtml() {
    return (
      '<p class="hint">Запустите скачанный файл BTCA-Windows-8.1-Setup.exe и установите приложение по шагам мастера (папка, ярлык).</p>' +
      '<p class="prepare-status prepare-status--warning">ВНИМАНИЕ. Если на ПК уже установлена предыдущая версия 8.1, перед установкой новой закройте старое приложение.</p>'
    );
  }

  function renderAndroidDownloadProgress(percent, message, done) {
    var pct = Math.max(0, Math.min(100, Math.round(percent)));
    setPanel(
      '<div class="ios-panel__header"><span>Android</span><span>' + pct + "%</span></div>" +
      '<div class="progress" aria-label="Прогресс загрузки APK"><div class="progress__bar" style="width:' + pct + '%"></div></div>' +
      '<p class="prepare-status prepare-status--running">' + escapeHtml(message) + "</p>" +
      (done ? androidInstallGuidanceHtml() : "")
    );
  }

  function renderWindowsDownloadProgress(percent, message, done) {
    var pct = Math.max(0, Math.min(100, Math.round(percent)));
    setPanel(
      '<div class="ios-panel__header"><span>Windows</span><span>' + pct + "%</span></div>" +
      '<div class="progress" aria-label="Прогресс загрузки EXE"><div class="progress__bar" style="width:' + pct + '%"></div></div>' +
      '<p class="prepare-status prepare-status--running">' + escapeHtml(message) + "</p>" +
      (done ? windowsInstallGuidanceHtml() : "")
    );
  }

  function filenameFromContentDisposition(header, fallback) {
    var raw = String(header || "");
    var star = raw.match(/filename\*\s*=\s*UTF-8''([^;]+)/i);
    if (star && star[1]) {
      try {
        return decodeURIComponent(star[1].trim().replace(/^["']|["']$/g, ""));
      } catch (e) { }
    }
    var plain = raw.match(/filename\s*=\s*("([^"]+)"|([^;]+))/i);
    if (plain) {
      return String(plain[2] || plain[3] || "").trim().replace(/^["']|["']$/g, "");
    }
    return fallback || "BTCA-Android-8.1.apk";
  }

  function saveBlobToDevice(blob, filename) {
    var objectUrl = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = objectUrl;
    a.download = filename || "BTCA-Android-8.1.apk";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () {
      try {
        URL.revokeObjectURL(objectUrl);
      } catch (e) { }
      try {
        a.remove();
      } catch (e2) { }
    }, 2500);
  }

  function triggerBrowserFileDownload(url, filename) {
    var a = document.createElement("a");
    a.href = url;
    if (filename) a.download = filename;
    a.rel = "noopener";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    window.setTimeout(function () {
      try {
        a.remove();
      } catch (e) { }
    }, 1500);
  }

  function downloadBinaryWithRealProgress(url, fallbackName, label, onProgress) {
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open("GET", url, true);
      xhr.responseType = "blob";
      xhr.withCredentials = false;
      xhr.onprogress = function (ev) {
        if (!onProgress) return;
        if (ev.lengthComputable && ev.total > 0) {
          onProgress(Math.round((ev.loaded / ev.total) * 100), ev.loaded, ev.total);
        } else if (ev.loaded > 0) {
          onProgress(Math.min(90, Math.round(ev.loaded / (1024 * 1024))), ev.loaded, 0);
        }
      };
      xhr.onload = function () {
        var type = String(xhr.getResponseHeader("Content-Type") || "").toLowerCase();
        if (xhr.status < 200 || xhr.status >= 300) {
          reject(new Error("Ошибка скачивания " + label + " (" + xhr.status + ")."));
          return;
        }
        if (type.indexOf("text/html") >= 0) {
          reject(new Error("Ссылка на " + label + " недоступна. Обновите страницу и повторите."));
          return;
        }
        var name = filenameFromContentDisposition(
          xhr.getResponseHeader("Content-Disposition"),
          fallbackName
        );
        resolve({ blob: xhr.response, filename: name });
      };
      xhr.onerror = function () {
        reject(new Error("cors_or_network"));
      };
      xhr.onabort = function () {
        reject(new Error("Скачивание " + label + " прервано."));
      };
      xhr.send();
    });
  }

  function animateFallbackProgress(renderProgress, onDone) {
    var pct = 8;
    renderProgress(pct, "Идёт подготовка к загрузке...", false);
    var timer = window.setInterval(function () {
      pct = Math.min(92, pct + 7);
      renderProgress(pct, "Идёт подготовка к загрузке...", false);
      if (pct >= 92) {
        window.clearInterval(timer);
        window.setTimeout(function () {
          renderProgress(100, "Дистрибутив готов для загрузки на устройство.", true);
          if (typeof onDone === "function") onDone();
        }, 400);
      }
    }, 180);
  }

  function startPlatformBinaryDownload(opts) {
    var btn = opts.btn;
    var href = opts.href;
    var fallbackName = opts.fallbackName;
    var label = opts.label;
    var defaultSmall = opts.defaultSmall;
    var renderProgress = opts.renderProgress;
    var small = btn.querySelector("small");
    btn.disabled = true;
    btn.classList.add("platform-button--pending");
    if (small) small.textContent = "Подготовка скачивания...";
    renderProgress(0, "Идёт подготовка к загрузке...", false);

    downloadBinaryWithRealProgress(href, fallbackName, label, function (pct) {
      renderProgress(pct, "Идёт подготовка к загрузке...", false);
      if (small) small.textContent = "Скачивание....";
    })
      .then(function (result) {
        saveBlobToDevice(result.blob, result.filename || fallbackName);
        renderProgress(100, "Дистрибутив готов для загрузки на устройство.", true);
        if (small) small.textContent = "Скачано";
        btn.disabled = false;
        btn.classList.remove("platform-button--pending");
      })
      .catch(function (error) {
        var msg = error && error.message ? String(error.message) : "";
        if (msg === "cors_or_network" || /Failed|Network|cors/i.test(msg)) {
          if (small) small.textContent = "Скачивание....";
          triggerBrowserFileDownload(href, fallbackName);
          animateFallbackProgress(renderProgress, function () {
            if (small) small.textContent = "Скачано";
            btn.disabled = false;
            btn.classList.remove("platform-button--pending");
          });
          return;
        }
        btn.disabled = false;
        btn.classList.remove("platform-button--pending");
        if (small) small.textContent = defaultSmall;
        renderInfo(label, msg || ("Не удалось скачать " + label + ". Повторите попытку."));
      });
  }

  function wirePlatformDownloads() {
    if (document.body.classList.contains("btca-installed-mode")) return;
    var menu = document.querySelector(".platform-menu");
    if (!menu || menu.classList.contains("btca-work-menu")) return;

    var androidEl = menu.querySelector(".platform-button--android");
    var windowsEl = menu.querySelector(".platform-button--windows");

    function bindPlatform(el, platform) {
      if (!el || el.getAttribute("data-btca-wired") === "1") return;
      var href =
        el.getAttribute("data-btca-href") ||
        (el.getAttribute("href") && el.getAttribute("href") !== "#" ? el.getAttribute("href") : "") ||
        PLATFORM_DOWNLOAD_DEFAULTS[platform] ||
        "";
      if (!href) return;
      var btn = replaceWithPlatformButton(el);
      if (!btn) return;
      btn.setAttribute("data-btca-href", href);
      btn.setAttribute("data-btca-platform", platform);
      btn.setAttribute("data-btca-wired", "1");
      var defaultSmall =
        platform === "android" ? "Скачать дистрибутив APK" : "Скачать дистрибутив EXE";
      var small = btn.querySelector("small");
      if (small && !String(small.textContent || "").trim()) small.textContent = defaultSmall;

      btn.addEventListener("click", function (event) {
        if (event) event.preventDefault();
        markPlatformButtonSelected(btn);
        if (platform === "android") {
          if (!isAndroidDevice() && !isDebugAndroidMode()) {
            renderInfo(
              "Android",
              "Вы открыли страницу не на устройстве Android. Для скачивания APK откройте эту ссылку в браузере на телефоне или планшете Android."
            );
            return;
          }
          startPlatformBinaryDownload({
            btn: btn,
            href: href,
            fallbackName: "BTCA-Android-8.1.apk",
            label: "Android",
            defaultSmall: defaultSmall,
            renderProgress: renderAndroidDownloadProgress,
          });
          return;
        }
        if (platform === "windows") {
          if (!isWindowsDevice() && !isDebugWindowsMode()) {
            renderInfo(
              "Windows",
              "Вы открыли страницу не на Windows. Для скачивания EXE откройте эту ссылку в браузере на ПК с Windows."
            );
            return;
          }
          startPlatformBinaryDownload({
            btn: btn,
            href: href,
            fallbackName: "BTCA-Windows-8.1-Setup.exe",
            label: "Windows",
            defaultSmall: defaultSmall,
            renderProgress: renderWindowsDownloadProgress,
          });
        }
      });
    }

    bindPlatform(androidEl, "android");
    bindPlatform(windowsEl, "windows");
  }

  function renderReady() {
    markAppPrepared();
    if (isStandalone()) {
      renderInstalledHome();
      return;
    }
    setPanel(
      '<div class="ios-panel__header"><span>iOS/iPadOS</span><span>100%</span></div>' +
      '<div class="progress" aria-label="Прогресс offline-подготовки"><div class="progress__bar" style="width:100%"></div></div>' +
      '<p class="prepare-status prepare-status--ready">Готово для offline.</p>' +
      iosInstallGuidanceHtml()
    );
  }

  function renderAboutScreen() {
    var root = document.getElementById("root");
    if (!root) return;
    installedHomeSnapshot = installedHomeSnapshot || root.innerHTML;
    document.body.classList.add("btca-screen-mode");
    document.body.classList.remove("btca-installed-mode");
    root.innerHTML =
      '<main class="btca-about-screen">' +
      '<header class="btca-screen-header">' +
      '<button class="btca-back-button" type="button" data-btca-back aria-label="Назад">←</button>' +
      '<strong>О проекте</strong>' +
      '<span aria-hidden="true"></span>' +
      "</header>" +
      '<section class="btca-about-content">' +
      '<h1>' + escapeHtml(ABOUT_HEADING) + "</h1>" +
      '<p>' + renderRichText(ABOUT_MAIN_TEXT.trim()) + "</p>" +
      '<div class="btca-about-spacer"></div>' +
      '<p>' + renderRichText(ABOUT_POST_TEXT.trim()) + "</p>" +
      "</section>" +
      "</main>";
    var back = document.querySelector("[data-btca-back]");
    if (back) {
      back.addEventListener("click", function () {
        root.innerHTML = installedHomeSnapshot;
        installedHomeSnapshot = "";
        renderInstalledHome();
      });
    }
  }

  function level1ModuleReady() {
    return Boolean(
      window.BTCA_LEVEL1_DB &&
      window.BTCA_LEVEL1 &&
      window.BTCA_LEVEL1.boot
    );
  }

  function level1ModuleFresh() {
    return level1ModuleReady() && window.BTCA_LEVEL1.VERSION === LEVEL1_MODULE_VERSION;
  }

  function removeInjectedScript(attr, src) {
    var old = document.querySelector('script[' + attr + '="' + src + '"]');
    if (old && old.parentNode) old.parentNode.removeChild(old);
  }

  /** Проверка, что fetch вернул JS-модуль, а не HTML-страницу (404 и т.п.). */
  function isInjectableModuleSource(code) {
    var text = String(code || "").trim();
    if (!text) return false;
    if (/^<!DOCTYPE/i.test(text) || /^<html/i.test(text)) return false;
    return /\(function\s*\(/.test(text);
  }

  function loadDataGuardScript() {
    return new Promise(function (resolve, reject) {
      var src = assetPath("btca-data-guard.js?v=" + LEVEL1_MODULE_VERSION);
      if (window.BTCA_DATA_GUARD && document.querySelector('script[data-btca-data-guard-src="' + src + '"]')) {
        resolve();
        return;
      }
      delete window.BTCA_DATA_GUARD;
      fetch(src, { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) throw new Error("Не удалось загрузить " + src + ": " + response.status);
          return response.text();
        })
        .then(function (code) {
          if (!isInjectableModuleSource(code)) {
            throw new Error("Неверный ответ для " + src);
          }
          removeInjectedScript("data-btca-data-guard-src", src);
          var script = document.createElement("script");
          script.setAttribute("data-btca-data-guard-src", src);
          script.textContent = code;
          document.head.appendChild(script);
          if (!window.BTCA_DATA_GUARD) {
            throw new Error("btca-data-guard.js выполнен, но BTCA_DATA_GUARD не найден");
          }
          resolve();
        })
        .catch(reject);
    });
  }

  function loadBazaDiagramScript() {
    return new Promise(function (resolve, reject) {
      var src = assetPath("btca-baza-diagram.js?v=" + LEVEL1_MODULE_VERSION);
      if (window.BTCA_BAZA_DIAGRAM && document.querySelector('script[data-btca-baza-diagram-src="' + src + '"]')) {
        resolve();
        return;
      }
      delete window.BTCA_BAZA_DIAGRAM;
      fetch(src, { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) throw new Error("Не удалось загрузить " + src + ": " + response.status);
          return response.text();
        })
        .then(function (code) {
          if (!isInjectableModuleSource(code)) {
            throw new Error("Неверный ответ для " + src);
          }
          removeInjectedScript("data-btca-baza-diagram-src", src);
          var script = document.createElement("script");
          script.setAttribute("data-btca-baza-diagram-src", src);
          script.textContent = code;
          document.head.appendChild(script);
          if (!window.BTCA_BAZA_DIAGRAM) {
            throw new Error("btca-baza-diagram.js выполнен, но BTCA_BAZA_DIAGRAM не найден");
          }
          resolve();
        })
        .catch(reject);
    });
  }

  function loadBazaDialogsScript() {
    return new Promise(function (resolve, reject) {
      var src = assetPath("btca-baza-dialogs.js?v=" + LEVEL1_MODULE_VERSION);
      if (window.BTCA_BAZA_DIALOGS && document.querySelector('script[data-btca-baza-dialogs-src="' + src + '"]')) {
        resolve();
        return;
      }
      delete window.BTCA_BAZA_DIALOGS;
      fetch(src, { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) throw new Error("Не удалось загрузить " + src + ": " + response.status);
          return response.text();
        })
        .then(function (code) {
          if (!isInjectableModuleSource(code)) {
            throw new Error("Неверный ответ для " + src);
          }
          removeInjectedScript("data-btca-baza-dialogs-src", src);
          var script = document.createElement("script");
          script.setAttribute("data-btca-baza-dialogs-src", src);
          script.textContent = code;
          document.head.appendChild(script);
          if (!window.BTCA_BAZA_DIALOGS) {
            throw new Error("btca-baza-dialogs.js выполнен, но BTCA_BAZA_DIALOGS не найден");
          }
          resolve();
        })
        .catch(reject);
    });
  }

  function loadBazaScreenshotScript() {
    return new Promise(function (resolve, reject) {
      var src = assetPath("btca-baza-screenshot.js?v=" + LEVEL1_MODULE_VERSION);
      if (window.BTCA_BAZA_SCREENSHOT && document.querySelector('script[data-btca-baza-screenshot-src="' + src + '"]')) {
        resolve();
        return;
      }
      delete window.BTCA_BAZA_SCREENSHOT;
      fetch(src, { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) throw new Error("Не удалось загрузить " + src + ": " + response.status);
          return response.text();
        })
        .then(function (code) {
          if (!isInjectableModuleSource(code)) {
            throw new Error("Неверный ответ для " + src);
          }
          removeInjectedScript("data-btca-baza-screenshot-src", src);
          var script = document.createElement("script");
          script.setAttribute("data-btca-baza-screenshot-src", src);
          script.textContent = code;
          document.head.appendChild(script);
          if (!window.BTCA_BAZA_SCREENSHOT) {
            throw new Error("btca-baza-screenshot.js выполнен, но BTCA_BAZA_SCREENSHOT не найден");
          }
          resolve();
        })
        .catch(reject);
    });
  }

  function loadBazaSqliteScript() {
    return new Promise(function (resolve, reject) {
      var src = assetPath("btca-baza-sqlite.js?v=" + LEVEL1_MODULE_VERSION);
      if (window.BTCA_BAZA_SQLITE && document.querySelector('script[data-btca-baza-sqlite-src="' + src + '"]')) {
        var preload = window.BTCA_BAZA_SQLITE.ensureSqlJs;
        if (typeof preload === "function") preload().then(resolve).catch(reject);
        else resolve();
        return;
      }
      delete window.BTCA_BAZA_SQLITE;
      fetch(src, { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) throw new Error("Не удалось загрузить " + src + ": " + response.status);
          return response.text();
        })
        .then(function (code) {
          if (!isInjectableModuleSource(code)) {
            throw new Error("Неверный ответ для " + src);
          }
          removeInjectedScript("data-btca-baza-sqlite-src", src);
          var script = document.createElement("script");
          script.setAttribute("data-btca-baza-sqlite-src", src);
          script.textContent = code;
          document.head.appendChild(script);
          if (!window.BTCA_BAZA_SQLITE) {
            throw new Error("btca-baza-sqlite.js выполнен, но BTCA_BAZA_SQLITE не найден");
          }
          return window.BTCA_BAZA_SQLITE.ensureSqlJs();
        })
        .then(resolve)
        .catch(reject);
    });
  }

  function loadSlideMenuScript() {
    if (slideMenuReady()) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      var src = assetPath("btca-slide-menu.js?v=" + LEVEL1_MODULE_VERSION);
      if (window.BTCA_SLIDE_MENU && document.querySelector('script[data-btca-slide-menu-src="' + src + '"]')) {
        resolve();
        return;
      }
      delete window.BTCA_SLIDE_MENU;
      fetch(src, { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) throw new Error("Не удалось загрузить " + src + ": " + response.status);
          return response.text();
        })
        .then(function (code) {
          if (!isInjectableModuleSource(code)) {
            throw new Error("Неверный ответ для " + src);
          }
          removeInjectedScript("data-btca-slide-menu-src", src);
          var script = document.createElement("script");
          script.setAttribute("data-btca-slide-menu-src", src);
          script.textContent = code;
          document.head.appendChild(script);
          if (!window.BTCA_SLIDE_MENU) {
            throw new Error("btca-slide-menu.js выполнен, но BTCA_SLIDE_MENU не найден");
          }
          resolve();
        })
        .catch(reject);
    });
  }

  function loadLevel1Script(src) {
    return new Promise(function (resolve, reject) {
      var isDb = src.indexOf("level1-db") >= 0;
      var isApp = src.indexOf("level1-app") >= 0;

      if (isDb && window.BTCA_LEVEL1_DB && document.querySelector('script[data-btca-level1-src="' + src + '"]')) {
        resolve();
        return;
      }
      if (isApp && level1ModuleFresh() &&
        document.querySelector('script[data-btca-level1-src="' + src + '"]')) {
        resolve();
        return;
      }

      if (isDb) delete window.BTCA_LEVEL1_DB;
      if (isApp) delete window.BTCA_LEVEL1;

      fetch(src, { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) throw new Error("Не удалось загрузить " + src + ": " + response.status);
          return response.text();
        })
        .then(function (code) {
          if (!isInjectableModuleSource(code)) {
            throw new Error("Неверный ответ для " + src);
          }
          removeInjectedScript("data-btca-level1-src", src);
          var script = document.createElement("script");
          script.setAttribute("data-btca-level1-src", src);
          script.textContent = code;
          document.head.appendChild(script);
          if (isDb && !window.BTCA_LEVEL1_DB) {
            throw new Error("level1-db.js выполнен, но BTCA_LEVEL1_DB не найден");
          }
          if (isApp && (!window.BTCA_LEVEL1 || !window.BTCA_LEVEL1.boot)) {
            throw new Error("level1-app.js выполнен, но BTCA_LEVEL1.boot не найден");
          }
          resolve();
        })
        .catch(reject);
    });
  }

  function ensureLevel1Module() {
    if (level1ModuleFresh() && slideMenuReady()) return Promise.resolve();
    if (level1ModuleFresh() && !slideMenuReady()) {
      return loadSlideMenuScript();
    }
    if (level1ModuleReady() && !level1ModuleFresh()) {
      clearInjectedLevel1Scripts();
    }
    var v = LEVEL1_MODULE_VERSION;
    return loadDataGuardScript().then(function () {
      return loadBazaDiagramScript();
    }).then(function () {
      return loadBazaDialogsScript();
    }).then(function () {
      return loadBazaScreenshotScript();
    }).then(function () {
      return loadSlideMenuScript();
    }).then(function () {
      return loadLevel1Script(assetPath("level1/level1-db.js?v=" + v));
    }).then(function () {
      return loadLevel1Script(assetPath("level1/level1-app.js?v=" + v));
    }).then(function () {
      if (!level1ModuleReady()) {
        throw new Error("Модуль Уровня 1 не инициализирован");
      }
    });
  }

  function bootLevel1Module() {
    return ensureLevel1Module().then(function () {
      return window.BTCA_LEVEL1.boot();
    });
  }

  function preloadLevel1ModuleSilently() {
    return ensureLevel1Module().then(function () {
      return window.BTCA_LEVEL1.boot();
    }).catch(function (error) {
      console.warn("BTCA Level 1 preload failed", error);
    });
  }

  function level2ModuleReady() {
    return Boolean(
      window.BTCA_LEVEL2_DB &&
      window.BTCA_LEVEL2_BAZA &&
      window.BTCA_LEVEL2 &&
      window.BTCA_LEVEL2.boot
    );
  }

  function level2ModuleFresh() {
    return level2ModuleReady() && window.BTCA_LEVEL2.VERSION === LEVEL2_MODULE_VERSION;
  }

  function loadLevel2Script(src) {
    return new Promise(function (resolve, reject) {
      var isDb = src.indexOf("level2-db") >= 0;
      var isBaza = src.indexOf("level2-baza") >= 0;
      var isApp = src.indexOf("level2-app") >= 0;

      if (isDb && window.BTCA_LEVEL2_DB && document.querySelector('script[data-btca-level2-src="' + src + '"]')) {
        resolve();
        return;
      }
      if (isBaza && window.BTCA_LEVEL2_BAZA && document.querySelector('script[data-btca-level2-src="' + src + '"]')) {
        resolve();
        return;
      }
      if (isApp && level2ModuleFresh() &&
        document.querySelector('script[data-btca-level2-src="' + src + '"]')) {
        resolve();
        return;
      }

      if (isDb) delete window.BTCA_LEVEL2_DB;
      if (isBaza) delete window.BTCA_LEVEL2_BAZA;
      if (isApp) delete window.BTCA_LEVEL2;

      fetch(src, { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) throw new Error("Не удалось загрузить " + src + ": " + response.status);
          return response.text();
        })
        .then(function (code) {
          if (!isInjectableModuleSource(code)) {
            throw new Error("Неверный ответ для " + src);
          }
          removeInjectedScript("data-btca-level2-src", src);
          var script = document.createElement("script");
          script.setAttribute("data-btca-level2-src", src);
          script.textContent = code;
          document.head.appendChild(script);
          if (isDb && !window.BTCA_LEVEL2_DB) {
            throw new Error("level2-db.js выполнен, но BTCA_LEVEL2_DB не найден");
          }
          if (isBaza && !window.BTCA_LEVEL2_BAZA) {
            throw new Error("level2-baza.js выполнен, но BTCA_LEVEL2_BAZA не найден");
          }
          if (isApp && (!window.BTCA_LEVEL2 || !window.BTCA_LEVEL2.boot)) {
            throw new Error("level2-app.js выполнен, но BTCA_LEVEL2.boot не найден");
          }
          resolve();
        })
        .catch(reject);
    });
  }

  function ensureLevel2Module() {
    if (level2ModuleFresh() && slideMenuReady()) return Promise.resolve();
    if (level2ModuleFresh() && !slideMenuReady()) {
      return loadSlideMenuScript();
    }
    if (level2ModuleReady() && !level2ModuleFresh()) {
      clearInjectedLevel2Scripts();
    }
    var v = LEVEL2_MODULE_VERSION;
    return loadDataGuardScript().then(function () {
      return loadBazaDiagramScript();
    }).then(function () {
      return loadBazaDialogsScript();
    }).then(function () {
      return loadBazaScreenshotScript();
    }).then(function () {
      return loadBazaSqliteScript();
    }).then(function () {
      return loadSlideMenuScript();
    }).then(function () {
      return loadLevel2Script(assetPath("level2/level2-db.js?v=" + v));
    }).then(function () {
      return loadLevel2Script(assetPath("level2/level2-baza.js?v=" + v));
    }).then(function () {
      return loadLevel2Script(assetPath("level2/level2-app.js?v=" + v));
    }).then(function () {
      if (!level2ModuleReady()) {
        throw new Error("Модуль Уровня 2 не инициализирован");
      }
    });
  }

  function bootLevel2Module() {
    return ensureLevel2Module().then(function () {
      return window.BTCA_LEVEL2.boot();
    });
  }

  function preloadLevel2ModuleSilently() {
    return ensureLevel2Module().then(function () {
      return window.BTCA_LEVEL2.boot();
    }).catch(function (error) {
      console.warn("BTCA Level 2 preload failed", error);
    });
  }

  function renderLevel1Screen() {
    var root = document.getElementById("root");
    if (!root) return;

    function openLevel1Screen() {
      installedHomeSnapshot = installedHomeSnapshot || root.innerHTML;
      document.body.classList.add("btca-level1-mode");
      document.body.classList.remove("btca-installed-mode", "btca-screen-mode", "btca-level2-mode");
      root.innerHTML =
        '<main class="btca-level1-screen">' +
        '<header class="btca-level1-nav">' +
        '<button class="btca-back-button" type="button" data-btca-level1-back aria-label="Назад">←</button>' +
        '<strong class="btca-level1-nav__title">Уровень 1 — Начальный</strong>' +
        '<button class="btca-level1-menu-button" type="button" data-btca-level1-menu aria-label="Меню листов"><span></span><span></span><span></span></button>' +
        "</header>" +
        '<section class="btca-level1-titlebar" data-btca-level1-titlebar></section>' +
        '<section class="btca-level1-content" data-btca-level1-content></section>' +
        '<div class="btca-level1-menu-layer" data-btca-level1-menu-layer hidden></div>' +
        '<div class="btca-level1-menu-layer" data-btca-level1-picker hidden></div>' +
        '<div class="btca-level1-menu-layer" data-btca-level1-baza-menu-layer hidden></div>' +
        '<div class="btca-level1-menu-layer" data-btca-level1-baza-id-layer hidden></div>' +
        '<div class="btca-level1-menu-layer" data-btca-level1-baza-delete-layer hidden></div>' +
        '<div class="btca-l2-baza-toast-host" data-btca-level1-baza-toast hidden></div>' +
        "</main>";

      var back = document.querySelector("[data-btca-level1-back]");
      if (back) {
        back.addEventListener("click", function () {
          if (window.BTCA_LEVEL1 && window.BTCA_LEVEL1.unmount) window.BTCA_LEVEL1.unmount();
          root.innerHTML = installedHomeSnapshot;
          installedHomeSnapshot = "";
          document.body.classList.remove("btca-level1-mode", "btca-level2-mode", "btca-allow-landscape");
          renderInstalledHome();
        });
      }

      var main = root.querySelector(".btca-level1-screen");
      if (!main) return;

      var content = root.querySelector("[data-btca-level1-content]");
      if (content) {
        content.innerHTML = '<p class="prepare-status prepare-status--running">Загрузка Уровня 1…</p>';
      }

      bootLevel1Module().then(function () {
        return window.BTCA_LEVEL1.mount(main);
      }).catch(function (error) {
        if (content) {
          content.innerHTML = '<p class="btca-l1-error">' + escapeHtml(error && (error.message || error)) + "</p>";
        }
      }).then(function () {
        syncPortraitMode();
      });
    }

    if (isAppPreparedSync()) {
      openLevel1Screen();
      return;
    }

    verifyMediaCacheReady().then(function (ready) {
      if (ready && isPreparedStateCurrent(readAppPreparedState())) markAppPrepared();
      openLevel1Screen();
    }).catch(function () {
      openLevel1Screen();
    });
  }

  function renderLevel2Screen() {
    var root = document.getElementById("root");
    if (!root) return;

    function openLevel2Screen() {
      installedHomeSnapshot = installedHomeSnapshot || root.innerHTML;
      document.body.classList.add("btca-level1-mode", "btca-level2-mode");
      document.body.classList.remove("btca-installed-mode", "btca-screen-mode");
      root.innerHTML =
        '<main class="btca-level1-screen">' +
        '<header class="btca-level1-nav">' +
        '<button class="btca-back-button" type="button" data-btca-level2-back aria-label="Назад">←</button>' +
        '<strong class="btca-level1-nav__title">Уровень 2 — Базовый</strong>' +
        '<button class="btca-level1-menu-button" type="button" data-btca-level2-menu aria-label="Меню листов"><span></span><span></span><span></span></button>' +
        "</header>" +
        '<section class="btca-level1-titlebar" data-btca-level2-titlebar></section>' +
        '<section class="btca-level1-content" data-btca-level2-content></section>' +
        '<div class="btca-level1-menu-layer" data-btca-level2-menu-layer hidden></div>' +
        '<div class="btca-level1-menu-layer" data-btca-level2-picker hidden></div>' +
        '<div class="btca-level1-menu-layer" data-btca-level2-baza-menu-layer hidden></div>' +
        '<div class="btca-level1-menu-layer" data-btca-level2-baza-id-layer hidden></div>' +
        '<div class="btca-level1-menu-layer" data-btca-level2-baza-delete-layer hidden></div>' +
        '<div class="btca-l2-baza-toast-host" data-btca-level2-baza-toast hidden></div>' +
        "</main>";

      var back = document.querySelector("[data-btca-level2-back]");
      if (back) {
        back.addEventListener("click", function () {
          if (window.BTCA_LEVEL2 && window.BTCA_LEVEL2.unmount) window.BTCA_LEVEL2.unmount();
          root.innerHTML = installedHomeSnapshot;
          installedHomeSnapshot = "";
          document.body.classList.remove("btca-level1-mode", "btca-level2-mode", "btca-allow-landscape");
          renderInstalledHome();
        });
      }

      var main = root.querySelector(".btca-level1-screen");
      if (!main) return;

      var content = root.querySelector("[data-btca-level2-content]");
      if (content) {
        content.innerHTML = '<p class="prepare-status prepare-status--running">Загрузка Уровня 2…</p>';
      }

      bootLevel2Module().then(function () {
        return window.BTCA_LEVEL2.mount(main);
      }).catch(function (error) {
        if (content) {
          content.innerHTML = '<p class="btca-l1-error">' + escapeHtml(error && (error.message || error)) + "</p>";
        }
      }).then(function () {
        syncPortraitMode();
      });
    }

    if (isAppPreparedSync()) {
      openLevel2Screen();
      return;
    }

    verifyMediaCacheReady().then(function (ready) {
      if (ready && isPreparedStateCurrent(readAppPreparedState())) markAppPrepared();
      openLevel2Screen();
    }).catch(function () {
      openLevel2Screen();
    });
  }

  function handleAppNavigation(event) {
    var target = event.target && event.target.closest ? event.target.closest("[data-btca-route]") : null;
    if (!target || !document.body.classList.contains("btca-installed-mode")) return;
    event.preventDefault();
    var route = target.getAttribute("data-btca-route");
    if (route === "level1") {
      try {
        renderLevel1Screen();
      } catch (error) {
        console.error("BTCA Level 1 open failed", error);
      }
      return;
    }
    if (route === "level2") {
      try {
        renderLevel2Screen();
      } catch (error) {
        console.error("BTCA Level 2 open failed", error);
      }
      return;
    }
    if (route === "about") renderAboutScreen();
  }

  var PHRASE_ONE_TABLET_HTML =
    '<span class="home__phrase1-line1">  Бильярдный</span>' +
    '<span class="home__phrase1-line2"> Тренировочный</span>';
  var PHRASE_TWO_LINE2_BASE = "            Абриколь";
  var PHRASE_TWO_LINE2_TABLET = "              Абриколь";
  var PHRASE_TWO_TABLET_HTML =
    '<span class="home__phrase2-line1">Комплекс</span>' +
    '<span class="home__phrase2-line2">' + PHRASE_TWO_LINE2_TABLET + '</span>';

  function cleanupOrphanHomePhraseMarkup() {
    if (document.body.classList.contains("btca-installed-mode")) return;
    var slot = document.querySelector(".home__tagline-slot");
    if (!slot) return;

    var phraseTwoAll = slot.querySelectorAll(".home__phrase--two");
    if (phraseTwoAll.length > 1) {
      var keeper = slot.querySelector(".home__phrase--two:not(.home__phrase--two-tablet)") || phraseTwoAll[0];
      phraseTwoAll.forEach(function (el) {
        if (el !== keeper && el.parentNode) el.parentNode.removeChild(el);
      });
    }

    var phraseTwo = slot.querySelector(".home__phrase--two:not(.home__phrase--two-tablet)");
    if (phraseTwo) {
      phraseTwo.classList.remove("home__phrase--two-default", "home__phrase--two-tablet");
      if (!document.body.classList.contains("btca-installed-mode")) {
        var line2 = phraseTwo.querySelector(".home__phrase2-line2");
        if (line2) line2.textContent = PHRASE_TWO_LINE2_BASE;
      }
    }

    slot.querySelectorAll(".home__phrase--two-tablet").forEach(function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
  }

  function ensurePhraseTwoTabletMarkup() {
    if (!document.body.classList.contains("btca-installed-mode")) return;
    var slot = document.querySelector(".home__tagline-slot");
    if (!slot) return;
    var defaultPhrase = slot.querySelector(".home__phrase--two:not(.home__phrase--two-tablet)");
    var tablet = slot.querySelector(".home__phrase--two-tablet");
    if (!tablet) {
      tablet = document.createElement("div");
      tablet.className = "home__phrase home__phrase--two home__phrase--two-tablet";
      tablet.innerHTML = PHRASE_TWO_TABLET_HTML;
      if (defaultPhrase && defaultPhrase.parentNode) {
        defaultPhrase.parentNode.insertBefore(tablet, defaultPhrase.nextSibling);
      } else {
        slot.appendChild(tablet);
      }
      return;
    }
    var line2 = tablet.querySelector(".home__phrase2-line2");
    if (!line2 || line2.textContent !== PHRASE_TWO_LINE2_TABLET) {
      tablet.innerHTML = PHRASE_TWO_TABLET_HTML;
    }
  }

  function ensurePhraseOneTabletMarkup() {
    var slot = document.querySelector(".home__tagline-slot");
    if (!slot) return;
    var defaultPhrase = slot.querySelector(".home__phrase--one-default");
    if (!defaultPhrase) {
      var legacy = slot.querySelector(".home__phrase--one:not(.home__phrase--one-tablet)");
      if (legacy) {
        legacy.classList.add("home__phrase--one-default");
        defaultPhrase = legacy;
      }
    }
    var tablet = slot.querySelector(".home__phrase--one-tablet");
    if (!tablet) {
      tablet = document.createElement("p");
      tablet.className = "home__phrase home__phrase--one home__phrase--one-tablet";
      tablet.innerHTML = PHRASE_ONE_TABLET_HTML;
      if (defaultPhrase && defaultPhrase.parentNode) {
        defaultPhrase.parentNode.insertBefore(tablet, defaultPhrase.nextSibling);
      } else {
        slot.appendChild(tablet);
      }
      return;
    }
    if (!tablet.querySelector(".home__phrase1-line1")) {
      tablet.innerHTML = PHRASE_ONE_TABLET_HTML;
    }
  }

  function markStandaloneShellReady() {
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.classList.add("btca-shell-ready");
    }
  }

  function renderInstalledHome(options) {
    options = options || {};
    var preserveSplash = Boolean(options.preserveSplash);
    var intro = document.querySelector(".home__intro");
    var menu = document.querySelector(".platform-menu");
    var panel = getEls().panel;
    var footer = document.querySelector(".footer");
    var home = document.querySelector(".home");

    document.body.classList.add("btca-installed-mode");
    document.body.classList.remove("btca-screen-mode", "btca-level1-mode", "btca-level2-mode");

    // Стартовый экран PWA: заголовок + дата версии над логотипом (как в 10.1).
    if (intro) {
      intro.removeAttribute("hidden");
      var titleEl = intro.querySelector(".eyebrow:not(.eyebrow--release):not(.eyebrow--levels)");
      if (titleEl) {
        titleEl.textContent = "СИСТЕМА ТРЕНИРОВОК БТКА 8.1";
        titleEl.removeAttribute("hidden");
      }
      var releaseEl = intro.querySelector(".eyebrow--release");
      if (releaseEl) {
        // 8.1: дата всегда с загрузочной страницы (ручная), не из динамического claim.
        releaseEl.removeAttribute("hidden");
      }
      var levelsEl = intro.querySelector(".eyebrow--levels");
      if (levelsEl) levelsEl.setAttribute("hidden", "hidden");
      var appTitle = intro.querySelector("#app-title");
      if (appTitle) appTitle.setAttribute("hidden", "hidden");
      Array.prototype.forEach.call(intro.querySelectorAll("p:not(.eyebrow)"), function (p) {
        p.setAttribute("hidden", "hidden");
      });
    }
    if (home) home.setAttribute("aria-labelledby", "btca-installed-header");
    if (panel && !preserveSplash) {
      panel.className = "ios-panel";
      panel.innerHTML = "";
    }
    if (menu) {
      menu.className = "platform-menu btca-work-menu";
      menu.setAttribute("aria-label", "Главное меню БТКА");
      menu.innerHTML =
        '<button class="platform-button btca-work-menu__item btca-work-menu__item--level1" type="button" data-btca-route="level1"><span>Уровень 1 — Начальный</span></button>' +
        '<button class="platform-button btca-work-menu__item btca-work-menu__item--level2" type="button" data-btca-route="level2"><span>Уровень 2 — Базовый</span></button>' +
        '<button class="platform-button btca-work-menu__item btca-work-menu__item--about" type="button" data-btca-route="about"><span>О проекте</span></button>';
    }
    if (footer) {
      footer.innerHTML = "<span>BTCA-mobile v.8.1 © 2026 Alint&apos;s R.lab</span>";
    }
    ensurePhraseOneTabletMarkup();
    ensurePhraseTwoTabletMarkup();
    cleanupOrphanHomePhraseMarkup();
    installedHomeSnapshot = "";
    syncPortraitMode();
    markStandaloneShellReady();
  }

  function renderError(error) {
    setPanel(
      '<div class="ios-panel__header"><span>Ошибка iOS/iPadOS</span></div>' +
      '<p class="prepare-status prepare-status--error">' + escapeHtml(error && (error.message || error)) + "</p>"
    );
  }

  function setButtonState(isRunning, label) {
    var button = getEls().button;
    if (!button) return;
    // Не сбрасывать --selected: иначе контур снова сиреневый, а не серый/белый как у Android/Windows (как в 10.1).
    button.disabled = isRunning;
    button.classList.add("platform-button", "platform-button--ios");
    button.classList.toggle("platform-button--pending", !!isRunning);
    if (!button.classList.contains("platform-button--selected")) {
      button.classList.add("platform-button--selected");
    }

    var small = button.querySelector("small");
    if (small) small.textContent = label;
  }

  function withTimeout(promise, ms, message) {
    var timeoutId;
    var timeout = new Promise(function (_, reject) {
      timeoutId = window.setTimeout(function () {
        reject(new Error(message));
      }, ms);
    });

    return Promise.race([promise, timeout]).then(function (result) {
      window.clearTimeout(timeoutId);
      return result;
    }, function (error) {
      window.clearTimeout(timeoutId);
      throw error;
    });
  }

  function loadZipLibrary() {
    if (window.zip && window.zip.ZipReader) return Promise.resolve();

    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = assetPath("vendor/zip.min.js");
      script.onload = function () {
        if (window.zip && window.zip.ZipReader) {
          if (window.zip.configure) window.zip.configure({ useWebWorkers: false });
          resolve();
        }
        else reject(new Error("zip.js загрузился, но API недоступен"));
      };
      script.onerror = function () {
        reject(new Error("Не удалось загрузить zip.js"));
      };
      document.head.appendChild(script);
    });
  }

  function resolveProgressCallback(onProgress) {
    if (typeof onProgress === "function") return onProgress;
    return function (percent, message) {
      renderProgress("Подготовка iOS/iPadOS", percent, message);
    };
  }

  function registerOfflineServiceWorker() {
    return withTimeout(
      navigator.serviceWorker.register(assetPath("sw.js"), { scope: BTCA_BASE }),
      12000,
      "Safari не завершил регистрацию offline-службы. Обновите страницу и попробуйте ещё раз."
    );
  }

  function cacheCoreAssets(onProgress, pctStart, pctEnd) {
    var start = pctStart == null ? 3 : pctStart;
    var end = pctEnd == null ? 15 : pctEnd;
    var emitProgress = typeof onProgress === "function"
      ? onProgress
      : (start !== end ? resolveProgressCallback(onProgress) : function () { });
    return caches.open(INSTALL_CACHE).then(function (cache) {
      var documentAssets = Array.prototype.slice
        .call(document.querySelectorAll("script[src], link[rel='stylesheet'][href], link[rel='modulepreload'][href]"))
        .map(function (element) {
          return element.src || element.href;
        })
        .filter(Boolean)
        .map(function (assetUrl) {
          var url = new URL(assetUrl, window.location.origin);
          return url.origin === window.location.origin ? url.pathname + url.search : null;
        })
        .filter(Boolean);
      var coreAssets = CORE_REL_PATHS.map(assetPath);
      var allAssets = Array.from(new Set(coreAssets.concat(documentAssets)));

      return allAssets.reduce(function (promise, asset, index) {
        return promise.then(function () {
          var pct = start + ((index + 1) / allAssets.length) * (end - start);
          emitProgress(pct, "Загрузка оболочки: " + asset);
          return cachePutAsset(cache, asset);
        });
      }, Promise.resolve());
    });
  }

  function contentTypeFor(path) {
    var lower = path.toLowerCase();
    if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
    if (lower.endsWith(".png")) return "image/png";
    if (lower.endsWith(".gif")) return "image/gif";
    if (lower.endsWith(".webp")) return "image/webp";
    if (lower.endsWith(".avif")) return "image/avif";
    if (lower.endsWith(".json")) return "application/json; charset=utf-8";
    return "application/octet-stream";
  }

  function safeEntryPath(filename) {
    var entryPath = String(filename || "").replace(/\\/g, "/");
    if (!entryPath || entryPath.indexOf("..") >= 0 || entryPath.charAt(0) === "/") return null;
    return entryPath.split("/").filter(Boolean).join("/");
  }

  function unpackZipToCache(blob, pack, password, cache, progressBase, progressShare, onProgress) {
    var emitProgress = resolveProgressCallback(onProgress);
    var reader = new window.zip.ZipReader(new window.zip.BlobReader(blob), password ? { password: password } : {});
    return reader.getEntries().then(function (entries) {
      var files = entries.filter(function (entry) { return !entry.directory; });
      var images = files.filter(function (entry) { return IMAGE_RE.test(safeEntryPath(entry.filename) || ""); });
      var imageCount = 0;

      return files.reduce(function (promise, entry) {
        return promise.then(function () {
          var entryPath = safeEntryPath(entry.filename);
          if (!entryPath) return;

          return entry.getData(new window.zip.BlobWriter(contentTypeFor(entryPath)), password ? { password: password } : {}).then(function (output) {
            return cache.put(
              assetPath("offline-unpacked/" + pack.id + "/" + entryPath),
              new Response(output, { headers: { "Content-Type": contentTypeFor(entryPath) } })
            ).then(function () {
              if (IMAGE_RE.test(entryPath)) {
                imageCount += 1;
                emitProgress(
                  progressBase + Math.min(0.95, imageCount / Math.max(1, images.length)) * progressShare,
                  "Распаковка " + pack.id + ": " + imageCount + "/" + images.length
                );
              }
            });
          });
        });
      }, Promise.resolve()).then(function () {
        return reader.close().then(function () {
          return { files: files.length, images: imageCount };
        });
      });
    }).catch(function (error) {
      return reader.close().catch(function () { }).then(function () {
        throw error;
      });
    });
  }

  function prepareMediaArchives(onProgress, pctStart, pctEnd) {
    var start = pctStart == null ? 15 : pctStart;
    var end = pctEnd == null ? 92 : pctEnd;
    var emitProgress = resolveProgressCallback(onProgress);
    return fetch(assetPath("offline/media/manifest.json"), { cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("Не найден media manifest: " + response.status);
        return response.json();
      })
      .then(function (manifest) {
        if (!manifest.packs || !manifest.packs.length) return;

        return loadZipLibrary().then(function () {
          return caches.open(MEDIA_CACHE).then(function (cache) {
            var preparedFiles = {};
            var packShare = (end - start) / manifest.packs.length;

            return manifest.packs.reduce(function (promise, pack, index) {
              return promise.then(function () {
                var zipUrl = resolvePackZipUrl(pack);
                var base = start + index * packShare;
                emitProgress(base, "Загрузка " + pack.id + "/media.btca.zip");
                return fetch(zipUrl, { cache: "no-store" }).then(function (response) {
                  if (!response.ok) throw new Error("Не удалось загрузить " + zipUrl + ": " + response.status);
                  return response.blob();
                }).then(function (blob) {
                  return cache.put(zipUrl, new Response(blob.slice(0, blob.size), {
                    headers: { "Content-Type": "application/zip" },
                  })).then(function () {
                    return unpackZipToCache(blob, pack, manifest.password, cache, base, packShare, emitProgress);
                  });
                }).then(function (result) {
                  preparedFiles[pack.id] = result.images;
                });
              });
            }, Promise.resolve()).then(function () {
              localStorage.setItem(MEDIA_STATE_KEY, JSON.stringify({
                version: manifest.version,
                cacheGeneration: getCacheGeneration(),
                preparedAt: new Date().toISOString(),
                files: preparedFiles,
              }));
            });
          });
        });
      });
  }

  function prepareOffline() {
    markPlatformButtonSelected(getEls().button);
    if (!isAppleMobile() && !isDebugAppleMode()) {
      renderInfo("iOS/iPadOS", "Вы открыли страницу не на устройстве Apple. Для iOS/iPadOS откройте эту ссылку в Safari на iPhone или iPad.");
      return;
    }

    if (!window.isSecureContext) {
      renderInfo("iOS/iPadOS", "Для подготовки offline-пакета откройте страницу через HTTPS.");
      return;
    }

    if (!("serviceWorker" in navigator) || !("caches" in window)) {
      renderInfo("iOS/iPadOS", "Этот браузер не поддерживает PWA offline-кэш.");
      return;
    }

    if (isStandalone()) {
      repairStandaloneShell();
      return;
    }

    setButtonState(true, "Подготовка offline...");
    beginOfflinePreparation();
  }

  function repairStandaloneShell() {
    if (!isStandalone()) return Promise.resolve();
    if (!("serviceWorker" in navigator) || !("caches" in window)) {
      return Promise.resolve();
    }

    setOfflinePreparationActive(true);
    var report = function (pct, msg) {
      renderProgress("Обновление offline", pct, msg);
    };

    report(0, "Проверка offline-кэша...");
    return migrateMediaCacheFromPreviousGeneration()
      .then(function () {
        report(6, "Регистрация offline-службы...");
        return registerOfflineServiceWorker();
      })
      .then(function () {
        report(10, "Обновление оболочки...");
        return cacheCoreAssets(report, 10, 22);
      })
      .then(function () {
        return verifyMediaCacheReady();
      })
      .then(function (ready) {
        if (ready) {
          report(100, "Готово");
          markAppPrepared();
          migratePreparedClientMarkers();
          return activateRegisteredServiceWorker();
        }
        report(22, "Восстановление медиа...");
        return prepareMediaArchives(report, 22, 95).then(function () {
          return activateRegisteredServiceWorker();
        }).then(function () {
          markAppPrepared();
          migratePreparedClientMarkers();
        });
      })
      .catch(function (error) {
        console.warn("BTCA standalone repair failed", error);
        migratePreparedClientMarkers();
      })
      .then(function () {
        setOfflinePreparationActive(false);
        hideHomeSplashIndicator();
        renderInstalledHome();
      });
  }

  function beginOfflinePreparation() {
    if (isStandalone()) {
      repairStandaloneShell();
      return;
    }

    setOfflinePreparationActive(true);
    setButtonState(true, "Подготовка offline...");

    var report = function (pct, msg) {
      renderProgress("Подготовка iOS/iPadOS", pct, msg);
    };

    function revokePrepToken() {
      var prepGuard = window.BTCA_DATA_GUARD;
      if (prepGuard && prepGuard.revokeSafariPrepWipeToken) prepGuard.revokeSafariPrepWipeToken();
    }

    loadDataGuardScript().then(function () {
      var prepGuard = window.BTCA_DATA_GUARD;
      if (prepGuard && prepGuard.grantSafariPrepWipeToken) prepGuard.grantSafariPrepWipeToken();

      report(0, "Очистка данных предыдущей установки в Safari...");
      return resetSafariInstallEnvironment()
        .then(function () {
          report(3, "Очистка баз тренировок...");
          return wipeTrainingDatabasesInBrowser();
        })
        .then(function () {
          report(6, "Регистрация offline-службы...");
          return registerOfflineServiceWorker();
        })
        .then(function () {
          report(8, "Очистка устаревшей оболочки...");
          return purgeShellInstallCache().then(function () {
            return purgeGenerationRuntimeCache();
          });
        })
        .then(function () {
          report(10, "Загрузка оболочки приложения...");
          return cacheCoreAssets(report, 10, 22);
        })
        .then(function () {
          report(22, "Загрузка и распаковка ZIP-архивов...");
          return prepareMediaArchives(report, 22, 95);
        })
        .then(function () {
          return activateRegisteredServiceWorker();
        })
        .then(function () {
          report(100, "Готово");
          renderReady();
          preloadLevel1ModuleSilently();
          preloadLevel2ModuleSilently();
        });
    })
      .catch(renderError)
      .then(function () {
        setOfflinePreparationActive(false);
        setButtonState(false, "Загрузить все данные для offline");
        revokePrepToken();
      });
  }

  function bootstrapStandaloneShell(mediaReady) {
    function showHome() {
      discardStaleRuntimeModules();
      renderInstalledHome();
      return preloadAppModulesForHome();
    }

    if (!mediaReady) {
      renderInstalledHome();
      return repairStandaloneShell().then(function () {
        return preloadAppModulesForHome();
      });
    }

    if (!readAppPreparedState()) {
      markAppPrepared();
    }

    showHome().then(function () {
      refreshShellCacheQuietly();
    });
  }

  function init() {
    var els = getEls();
    window.__BTCA_IOS_INSTALLER_READY__ = true;
    window.__BTCA_OPEN_DATE_INPUT__ = openCenteredDatePicker;
    if (!clearStaleClientState()) return;

    cleanupOrphanHomePhraseMarkup();
    syncPortraitModeImmediate();

    ensureMediaCacheReady()
      .then(function (mediaReady) {
        return purgeObsoleteInstallCaches().then(function () {
          if (!mediaReady) return false;
          return purgeObsoleteMediaCaches().then(function () { return true; });
        });
      })
      .then(function (mediaReady) {
        return ensureShellUpToDate().then(function (reloading) {
          return { mediaReady: mediaReady, reloading: reloading };
        });
      })
      .then(function (ctx) {
        if (ctx.reloading) return;
        if (isStandalone()) {
          renderInstalledHome();
        }
        ensureFreshShellAfterDeploy();
        if (!isStandalone()) {
          cleanupOrphanHomePhraseMarkup();
          syncPortraitModeImmediate();
        } else {
          syncPortraitMode();
        }
        window.addEventListener("orientationchange", syncPortraitMode);
        window.addEventListener("resize", syncPortraitMode);
        window.addEventListener("pageshow", function (event) {
          if (event.persisted) window.location.reload();
        });
        if (window.visualViewport) {
          window.visualViewport.addEventListener("resize", syncPortraitMode);
        }
        document.addEventListener("click", handleAppNavigation, true);
        if (els.button) {
          els.button.addEventListener("click", prepareOffline);
        }
        wirePlatformDownloads();
        if (isStandalone()) {
          document.addEventListener("visibilitychange", function () {
            if (document.visibilityState !== "visible") return;
            ensureShellUpToDate();
          });
        }
        if (isStandalone()) {
          recordInstallSession();
          return bootstrapStandaloneShell(ctx.mediaReady);
        }
        if (isOfflinePreparationActive() && !isAppPreparedSync()) {
          window.setTimeout(function () {
            prepareOffline();
          }, 0);
        }
      })
      .catch(function (error) {
        console.warn("BTCA bootstrap failed", error);
        ensureFreshShellAfterDeploy();
        if (!isStandalone()) {
          cleanupOrphanHomePhraseMarkup();
          syncPortraitModeImmediate();
        } else {
          cleanupOrphanHomePhraseMarkup();
          syncPortraitMode();
        }
        document.addEventListener("click", handleAppNavigation, true);
        if (els.button) {
          els.button.addEventListener("click", prepareOffline);
        }
        wirePlatformDownloads();
        if (isStandalone()) {
          recordInstallSession();
          return repairStandaloneShell().then(function () {
            return preloadAppModulesForHome();
          });
        }
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
// @btca-slide-menu-embed
(function (global) {
  var TRANSITION_MS = 260;

  function hostHtml(modifierClass, panelClass, panelAttrs, innerHtml) {
    var mod = modifierClass ? " " + modifierClass : "";
    return (
      '<div class="btca-level1-slide-menu-host' + mod + '">' +
      '<div class="btca-level1-slide-menu-panel ' + panelClass + '"' + (panelAttrs || "") + ">" +
      innerHtml +
      "</div></div>"
    );
  }

  function openHost(layer) {
    var host = layer && layer.querySelector(".btca-level1-slide-menu-host");
    if (!host) return;
    var panel = host.querySelector(".btca-level1-slide-menu-panel");
    host.classList.remove("btca-level1-slide-menu-host--open");
    if (panel) {
      panel.style.transform = "translate3d(100%, 0, 0)";
    }
    void host.offsetWidth;
    global.setTimeout(function () {
      if (panel) panel.style.transform = "";
      host.classList.add("btca-level1-slide-menu-host--open");
    }, 20);
  }

  function closeLayer(layer, done) {
    if (!layer) {
      if (done) done();
      return;
    }
    var host = layer.querySelector(".btca-level1-slide-menu-host");
    if (!host || !host.classList.contains("btca-level1-slide-menu-host--open")) {
      layer.setAttribute("hidden", "hidden");
      layer.innerHTML = "";
      if (done) done();
      return;
    }
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      layer.setAttribute("hidden", "hidden");
      layer.innerHTML = "";
      if (done) done();
    }
    host.classList.remove("btca-level1-slide-menu-host--open");
    var panel = host.querySelector(".btca-level1-slide-menu-panel");
    if (panel) {
      panel.addEventListener("transitionend", function onEnd(e) {
        if (e.propertyName !== "transform") return;
        panel.removeEventListener("transitionend", onEnd);
        finish();
      });
    }
    global.setTimeout(finish, TRANSITION_MS + 50);
  }

  function positionHostBelow(root, triggerSelector, layer) {
    var btn = root && root.querySelector(triggerSelector);
    var host = layer && layer.querySelector(".btca-level1-slide-menu-host");
    if (!btn || !host) return;
    var gap = 6;
    host.style.top = Math.round(btn.getBoundingClientRect().bottom + gap) + "px";
  }

  global.BTCA_SLIDE_MENU = {
    hostHtml: hostHtml,
    openLayer: function (layer) {
      openHost(layer);
    },
    closeLayer: closeLayer,
    positionHostBelow: positionHostBelow,
  };
})(typeof window !== "undefined" ? window : globalThis);
