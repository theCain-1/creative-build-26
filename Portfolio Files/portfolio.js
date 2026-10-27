(function () {
  "use strict";

  var playables = [
    ["Arrow Maze / Cat", "Arrow Paths", "arrow-cat.html", "01.png"],
    ["Arrow Maze / Green", "Arrow Paths", "arrow-green.html", "02.png"],
    ["Arrow Maze / Pink", "Arrow Paths", "arrow-pink.html", "03.png"],
    ["Color Solitaire / Furry", "Sorting", "color-furry.html", "04.png"],
    ["Color Solitaire / Hearts", "Sorting", "color-hearts.html", "05.png"],
    ["Math Cards", "Solitaire", "math-cards.html", "06.png"],
    ["Ink Jigsaw", "Jigsaw", "jigsaw-ink.html", "07.png"],
    ["Multi Jigsaw / Art", "Jigsaw", "jigsaw-multi-a.html", "08.png"],
    ["Jigsaw / Cards", "Jigsaw", "jigsaw-cards.html", "09.png"],
    ["Multi Jigsaw / Portrait", "Jigsaw", "jigsaw-multi-b.html", "10.png"],
    ["Hidden Animals", "Hidden Object", "hidden-animals.html", "11.png"],
    ["Hidden Hearts", "Hidden Object", "hidden-hearts.html", "12.png"]
  ];

  var tools = [
    ["CreativeLocalizer", "After Effects / Local AI", "Takes one English CTA and creates 26 editable AE comps, with local translation and the right fonts already in place.", "Tek bir İngilizce CTA’dan, çevirisi ve fontu hazır 26 düzenlenebilir AE comp üretir.", "1 source → 26 ready-to-edit comps", "1 kaynak → 26 düzenlenebilir comp", "mint"],
    ["JGS Studio", "After Effects / CEP", "Builds the full layer hierarchy for modular jigsaw scenes and brings AutoSolve timing into an editable AE timeline.", "Modüler jigsaw sahnelerinin layer düzenini kurar, AutoSolve akışını düzenlenebilir bir AE timeline’a taşır.", "Complex scenes, assembled in minutes", "Karmaşık sahneler dakikalar içinde hazır", "violet"],
    ["Playable Studio Suite", "HTML5 Production", "A family of browser-based makers for building, previewing and exporting Jigsaw, Color Solitaire, TMC and Arrow playables.", "Jigsaw, Color Solitaire, TMC ve Arrow playable’larını kurmak, denemek ve export almak için browser tabanlı maker ailesi.", "Build → test → export HTML5", "Kur → dene → HTML5 export al", "violet"],
    ["Endcard Maker", "After Effects / CEP", "Adds a complete animated endcard to the comp—layers, keyframes and audio included—without locking anything down.", "Layer, keyframe ve sesiyle birlikte animasyonlu bir endcard’ı comp’a ekler; her şey düzenlenebilir kalır.", "One click → editable endcard", "Tek tık → düzenlenebilir endcard", "amber"],
    ["LevelPicker", "Creative Scene Tool", "Uses the frame under the playhead to build a ready-to-direct level-selection scene in one click.", "İmlecin durduğu kareyi alır ve tek tıkla yönlendirmeye hazır bir level-selection sahnesi kurar.", "Current frame → ready scene", "Mevcut kare → hazır sahne", "mint"],
    ["Textimator", "After Effects / CEP", "Turns reusable type presets into styled, animated text layers that stay fully editable in AE.", "Hazır tipografi presetlerini stilli ve animasyonlu text layer’lara dönüştürür; sonuç AE içinde düzenlenebilir kalır.", "Preset → editable type animation", "Preset → düzenlenebilir tipografi animasyonu", "violet"],
    ["FX Library", "After Effects / CEP", "Lets me preview an effect on the current frame, place it and keep moving without leaving After Effects.", "Efekti aktif karede önizler, yerine koyar ve After Effects’ten çıkmadan çalışmaya devam etmemi sağlar.", "Preview → place → keep working", "Önizle → yerleştir → devam et", "mint"],
    ["Creative Studio", "Desktop Production App", "Brings my game scene makers, video editing and HTML5 playable exports into one workspace, with reusable layouts and batch rendering.", "Oyun sahnesi araçlarımı, video düzenlemeyi ve HTML5 playable çıktısını; hazır düzenler ve toplu render ile tek çalışma alanında birleştirir.", "Scene → edit → video or HTML5", "Sahne → düzenle → video veya HTML5", "mint", "#creative-studio"],
    ["TMC Creative Tool", "Game Creative Tool", "Gives me director controls, reusable assets and save/load for building hidden-object scenes without starting over.", "Hidden-object sahnelerini her seferinde baştan kurmadan yönetmem için director kontrolleri, hazır asset’ler ve save/load sunar.", "Reusable setup → directed scene", "Hazır kurulum → yönetilmiş sahne", "amber"],
    ["WordChain Tool", "Game Creative Tool", "Builds Word Chain scenarios, catches broken setups and prepares repeatable renders from the same structure.", "Word Chain senaryolarını kurar, bozuk akışları yakalar ve aynı yapıdan tekrar tekrar render almaya hazırlar.", "Words → checked scene → render", "Kelimeler → kontrol edilmiş sahne → render", "violet"],
    ["Render Engine", "Production Pipeline", "Reads a JSON scenario, captures the browser frame by frame and produces the same clean video output every time.", "JSON senaryosunu okur, browser’ı kare kare yakalar ve her seferinde aynı temiz video çıktısını üretir.", "JSON → frame capture → MP4", "JSON → kare kare capture → MP4", "amber"]
  ];

  var games = [
    ["triple-match-city.jpg", "Triple Match City", "Match 3D"],
    ["jigsaw-block-sort.jpg", "Jigsaw Block Sort", "Jigsaw"],
    ["word-chain-puzzle.jpg", "Word Chain Puzzle", "Word"],
    ["arrows-way-out.jpg", "Arrows: Way Out!", "Puzzle"],
    ["color-sort-solitaire.jpg", "Color Sort Solitaire", "Sorting"],
    ["braindom.jpg", "Braindom", "Brain Puzzle"],
    ["flashback.jpg", "Flashback", "Riddle"],
    ["find-it.jpg", "Find It", "Hidden Object"],
    ["art-story-puzzle.jpg", "Art Story Puzzle", "Displace"],
    ["food-match-3d.jpg", "Food Match 3D", "Match 3D"],
    ["cs-contract-sniper.jpg", "CS Contract Sniper", "Action"],
    ["wild-west-sniper.jpg", "Wild West Sniper", "Action"]
  ];

  var language = "en";
  var grid = document.getElementById("playable-grid");
  playables.forEach(function (item, index) {
    var card = document.createElement("button");
    card.type = "button";
    card.className = "playable-card playable-trigger";
    card.dataset.file = item[2];
    card.dataset.title = item[0];
    card.innerHTML =
      '<div class="playable-image"><img src="Portfolio Files/Playable Previews/' + item[3] + '" alt="" loading="lazy"><span>' +
      String(index + 1).padStart(2, "0") + '</span><i>↗</i></div><div class="playable-copy" lang="en"><small>' +
      item[1] + '</small><strong>' + item[0] + '</strong><em data-launch>Launch playable</em></div>';
    grid.appendChild(card);
  });

  var systemsGrid = document.getElementById("systems-grid");
  tools.forEach(function (item, index) {
    var card = document.createElement("article");
    card.className = "system-card accent-" + item[6];
    card.innerHTML =
      '<div class="system-topline"><span>' + String(index + 1).padStart(2, "0") + '</span><small lang="en">' + item[1] +
      '</small></div><h3 lang="en">' + item[0] + '</h3><p data-tool-summary data-en="' + escapeAttribute(item[2]) +
      '" data-tr="' + escapeAttribute(item[3]) + '">' + item[2] +
      '</p><div class="system-result"><span data-en="Production result" data-tr="Üretim sonucu">Production result</span><strong data-tool-result data-en="' +
      escapeAttribute(item[4]) + '" data-tr="' + escapeAttribute(item[5]) + '">' + item[4] + "</strong></div>";
    if (item[7]) {
      card.insertAdjacentHTML("beforeend", '<a class="system-walkthrough-link" href="' + escapeAttribute(item[7]) + '"><span data-en="Watch the workflow" data-tr="Kullanımını izle">Watch the workflow</span> <span aria-hidden="true">↗</span></a>');
    }
    systemsGrid.appendChild(card);
  });

  var gamesGrid = document.getElementById("games-grid");
  games.forEach(function (item, index) {
    var card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = '<img src="Portfolio Files/Game Icons/' + item[0] + '" alt="' + item[1] +
      ' app icon" loading="lazy"><div><span>' + String(index + 1).padStart(2, "0") + '</span><small lang="en">' +
      item[2] + '</small><strong lang="en">' + item[1] + "</strong></div>";
    gamesGrid.appendChild(card);
  });

  function escapeAttribute(value) {
    return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    document.querySelectorAll("[data-en][data-tr]").forEach(function (node) {
      node.textContent = node.getAttribute("data-" + next);
    });
    document.querySelectorAll("[data-language]").forEach(function (button) {
      button.classList.toggle("active", button.dataset.language === next);
    });
    document.querySelector(".hero-title-en").hidden = next !== "en";
    document.querySelector(".hero-title-tr").hidden = next !== "tr";
    document.querySelectorAll("[data-launch]").forEach(function (node) {
      node.textContent = "Launch playable";
    });
    document.querySelector(".pdf-link").href = "Portfolio Files/Documents/Hasip_Aksu_Portfolio_" + next.toUpperCase() + ".pdf";
    updateStudioLabel();
    updateStudioTracks();
  }

  var studioVideo = document.getElementById("studio-video");
  var studioCaption = document.getElementById("studio-video-caption");
  var studioChapters = document.querySelectorAll("[data-studio-video]");
  var studioTracks = document.querySelectorAll("[data-studio-track]");

  function updateStudioLabel() {
    if (!studioVideo) return;
    var active = document.querySelector(".studio-chapter.is-active strong");
    if (active) studioVideo.setAttribute("aria-label", "Creative Studio: " + active.textContent);
    var group = document.querySelector(".studio-chapters");
    if (group) group.setAttribute("aria-label", group.getAttribute("data-aria-label-" + language));
  }

  function updateStudioTracks() {
    studioTracks.forEach(function (captionTrack) {
      var selected = captionTrack.srclang === language;
      captionTrack.default = selected;
      captionTrack.track.mode = selected ? "showing" : "disabled";
    });
  }

  studioTracks.forEach(function (captionTrack) {
    captionTrack.addEventListener("load", updateStudioTracks);
  });
  if (studioVideo) studioVideo.addEventListener("loadedmetadata", updateStudioTracks);

  studioChapters.forEach(function (button) {
    button.addEventListener("click", function () {
      if (!studioVideo || button.classList.contains("is-active")) return;
      studioVideo.pause();
      studioVideo.poster = "Portfolio Files/Creative Studio/" + button.dataset.studioPoster;
      studioVideo.src = "Portfolio Files/Creative Studio/" + button.dataset.studioVideo;
      var chapterName = button.dataset.studioVideo.replace(/\.mp4$/, "");
      studioTracks.forEach(function (captionTrack) {
        captionTrack.src = "Portfolio Files/Creative Studio/" + chapterName + "." + captionTrack.srclang + ".vtt";
      });
      studioVideo.load();
      studioChapters.forEach(function (chapter) {
        var selected = chapter === button;
        chapter.classList.toggle("is-active", selected);
        chapter.setAttribute("aria-pressed", selected ? "true" : "false");
      });
      studioCaption.setAttribute("data-en", button.dataset.captionEn);
      studioCaption.setAttribute("data-tr", button.dataset.captionTr);
      studioCaption.textContent = studioCaption.getAttribute("data-" + language);
      updateStudioLabel();
      updateStudioTracks();
    });
  });
  updateStudioLabel();
  updateStudioTracks();

  document.querySelectorAll("[data-language]").forEach(function (button) {
    button.addEventListener("click", function () { setLanguage(button.dataset.language); });
  });

  var modal = document.getElementById("playable-modal");
  var frame = document.getElementById("playable-frame");
  var modalTitle = document.getElementById("modal-title");
  function openPlayable(file, title) {
    modalTitle.textContent = title;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(function () {
      frame.src = "Portfolio Files/Playables/" + file;
    });
  }
  frame.addEventListener("load", function () {
    try {
      frame.contentWindow.dispatchEvent(new Event("resize"));
    } catch (error) {
      // Local file security rules vary by browser; the CSS sizing still applies.
    }
  });
  function closePlayable() {
    modal.hidden = true;
    frame.removeAttribute("src");
    document.body.classList.remove("modal-open");
  }
  document.addEventListener("click", function (event) {
    var trigger = event.target.closest(".playable-trigger");
    if (trigger) openPlayable(trigger.dataset.file, trigger.dataset.title);
    if (event.target.closest("[data-close]")) closePlayable();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) closePlayable();
  });
})();
