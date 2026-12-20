// Resolve search links from the project root on both root and case-study pages.
const portfolioScriptURL = document.currentScript.src;
const toggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");
const body = document.body;

const openSearch = document.getElementById("openSearch");
const openSearchDesktop = document.getElementById("openSearchDesktop");
const closeSearch = document.getElementById("closeSearch");

const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const quickLinks = document.querySelector(".quick-links");


function initLoadingScreen() {

  const loader = document.getElementById("loadingScreen");

  if (!loader) return;

  let hasLoaded = false;
  try {
    hasLoaded = sessionStorage.getItem("indexLoaderShown");
  } catch (error) {
    // Storage restrictions must not stop page initialization.
  }

  if (hasLoaded) {
    loader.remove();
    return;
  }

  try {
    sessionStorage.setItem("indexLoaderShown", "true");
  } catch (error) {
    // Continue with the existing loading animation.
  }

  setTimeout(() => {

    loader.classList.add("is-done");

    setTimeout(() => {
      loader.remove();
    }, 900);

  }, 1000);
}

function closeMenu() {

  if (!menu || !toggle) return;

  menu.classList.remove("active");
  body.classList.remove("menu-open");
  toggle.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");

  const menuImageLayer = document.getElementById("menuImageLayer");

  if (menuImageLayer) {
    menuImageLayer.classList.remove("menu-image-visible");
  }
}


function closeSearchOverlay() {

  if (!searchOverlay) return;

  searchOverlay.classList.remove("active");
  [openSearch, openSearchDesktop].forEach(button => button?.setAttribute("aria-expanded", "false"));
  body.classList.remove("search-open");

  if (searchInput) {
    searchInput.blur();
  }
}


function openMenu() {

  if (!menu || !toggle) return;

  closeSearchOverlay();

  menu.classList.add("active");
  body.classList.add("menu-open");
  toggle.classList.add("open");
  toggle.setAttribute("aria-expanded", "true");
}


function openSearchOverlay() {

  if (!searchOverlay) return;

  if (searchOverlay.classList.contains("active")) {
    closeSearchOverlay();
    return;
  }

  closeMenu();

  if (searchInput) {
    searchInput.value = "";
  }

  if (searchResults) {
    searchResults.innerHTML = "";
  }

  if (quickLinks) {
    quickLinks.style.display = "grid";
  }

  searchOverlay.classList.add("active");
  [openSearch, openSearchDesktop].forEach(button => button?.setAttribute("aria-expanded", "true"));
  body.classList.add("search-open");

  setTimeout(() => {

    if (searchInput) {
      searchInput.focus();
    }

  }, 350);
}


if (toggle && menu) {

  toggle.addEventListener("click", () => {

    if (menu.classList.contains("active")) {
      closeMenu();
    } else {
      openMenu();
    }

  });

  // Retain the original icon while enabling keyboard activation.
  toggle.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggle.click();
    }
  });

}

if (openSearch) {
  openSearch.addEventListener("click", openSearchOverlay);
}

if (openSearchDesktop) {
  openSearchDesktop.addEventListener("click", openSearchOverlay);
}


if (closeSearch) {
  closeSearch.addEventListener("click", () => {
    closeSearchOverlay();
    (openSearchDesktop || openSearch)?.focus();
  });
}


document.addEventListener("pointerdown", (e) => {

  const clickedNav = e.target.closest("nav");

  if (
    menu
    && menu.classList.contains("active")
    && (
      e.target === menu
      || (!menu.contains(e.target) && !clickedNav)
    )
  ) {
    closeMenu();
  }

  if (
    searchOverlay
    && searchOverlay.classList.contains("active")
    && !searchOverlay.contains(e.target)
    && !clickedNav
  ) {
    closeSearchOverlay();
  }

});


document.addEventListener("keydown", (e) => {

  if (e.key === "Escape") {
    const menuWasOpen = menu?.classList.contains("active");
    const searchWasOpen = searchOverlay?.classList.contains("active");
    closeMenu();
    closeSearchOverlay();
    if (menuWasOpen) toggle?.focus();
    if (searchWasOpen) (openSearchDesktop || openSearch)?.focus();
  }

});


const pages = [

  {
    title: "Adults Are Definitely Very Weird [M,S]", i18n: "quickAdults",
    url: "featured-work/tc-adults-are-definitely-very-weird.html"
  },
  {
    title: "Resume [O]", i18n: "quickResume",
    url: "resume.html"
  },
  {
    title: "Discography [M,S,D]", i18n: "searchDiscography",
    url: "full-discography.html"
  },
  {
    title: "Contact [O]", i18n: "quickContact",
    url: "contact.html"
  },

  {
    title: "Graphic Design [D]", i18n: "quickGraphicDesign",
    url: "design.html"
  },
  {
    title: "Web Design [D]", i18n: "searchWebDesign", aliases: ["UI/UX design", "UI/UX dizajn"],
    url: "web-design.html"
  },
  {
    title: "Raster Design [D]", i18n: "searchRasterDesign",
    url: "raster-design.html"
  },
  {
    title: "Video Design [D]", i18n: "searchVideoDesign",
    url: "video-design.html"
  },
  {
    title: "Vector Design [D]", i18n: "searchVectorDesign",
    url: "vector-design.html"
  },

  {
    title: "Personal Portfolio [D]", i18n: "searchPersonalPortfolio",
    url: "featured-work/gd-personal-portfolio.html"
  },

  {
    title: "Event Promotion [P,D]", i18n: "searchEventPromotion",
    url: "event-promotion.html"
  },
  {
    title: "Na Skle Maľované [P,D]", i18n: "searchNaSkleMaOvan",
    url: "featured-work/ep-na-skle-malovane.html"
  },
	
	  {
    title: "Samsung Solve for Tomorrow [D]", i18n: "searchSamsungSolveForTomorrow",
    url: "featured-work/ep-gd-ssft.html"
  },
	
	{
    title: "Wedding Invitation [D]", i18n: "searchWeddingInvitation",
    url: "featured-work/gd-wedding-invitation.html"
  },
	
		{
    title: "Stredneba Records [D]", i18n: "searchStrednebaRecords",
    url: "featured-work/gd-stredneba-records.html"
  },
	
  {
    title: "Animated Birthday Invitation [D]", i18n: "searchAnimatedBirthdayInvitation",
    url: "featured-work/gd-invitation.html"
  },
	
	 {
    title: "Christmas Campaign [D]", i18n: "searchChristmasCampaign",
    url: "featured-work/gd-christmas-campaign.html"
  },


  {
    title: "Contents [O]", i18n: "searchContents",
    url: "legend.html"
  },
  {
    title: "Theatre Compositions [M,S]", i18n: "searchTheatreCompositions",
    url: "theatre-compositions.html"
  },
  {
    title: "Home [O]", i18n: "searchHome",
    url: "index.html"
  },
  {
    title: "About me [O]", i18n: "searchAboutMe",
    url: "aboutme.html"
  },
  {
    title: "Databases [O]", i18n: "searchDatabases",
    url: "databases.html"
  },
  {
    title: "Cigáni idú do neba [P,D]", i18n: "searchCigani",
    url: "featured-work/ep-cigani-idu-do-neba.html"
  },
  {
    title: "Dolné Skaly information board [D]", i18n: "searchInformationBoard",
    url: "featured-work/gd-information-board.html"
  },
  {
    title: "Little Thomas [M,S,D]", i18n: "searchLittleThomas",
    url: "featured-work/m-little-thomas.html"
  },
  {
    title: "Detective [M,S]", i18n: "searchDetective",
    url: "featured-work/tc-detective.html"
  }

];


if (searchInput && searchResults) {

  function renderSearchResults() {

    const normalizeSearch = text => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    const value = normalizeSearch(searchInput.value);
    const language = document.documentElement.lang || "en";
    const titleFor = page => translations[language]?.[page.i18n] || page.title;

    searchResults.innerHTML = "";

    if (value.length === 0) {

      if (quickLinks) {
        quickLinks.style.display = "grid";
      }

      return;
    }

    if (quickLinks) {
      quickLinks.style.display = "none";
    }

    const matches = pages.filter(page =>
      [page.title, titleFor(page), translations.sk[page.i18n], ...(page.aliases || [])].some(title => title && normalizeSearch(title).includes(value))
    );

    if (matches.length === 0) {
      const empty = document.createElement("p");
      empty.className = "search-result";
      empty.textContent = translations[language]?.noSearchResults || translations.en.noSearchResults;
      searchResults.appendChild(empty);
      return;
    }

    matches.forEach(page => {

      const link = document.createElement("a");

      link.className = "search-result";
      link.href = new URL(page.url, new URL("../", portfolioScriptURL)).href;
      link.textContent = titleFor(page);

      searchResults.appendChild(link);

    });

  }

  searchInput.addEventListener("input", renderSearchResults);
  document.addEventListener("portfolio-language-change", renderSearchResults);

}


if (typeof Lenis !== "undefined") {

  const lenis = new Lenis({
    duration: 2,
    smoothWheel: true,
    touchMultiplier: 2
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

}


function initRevealAnimations() {

  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(

    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");
          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    }

  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

}


// Use local project artwork only if a remote thumbnail is unavailable.
document.querySelectorAll("img[data-fallback-src]").forEach(img => {
  function fallback() {
    if (img.dataset.fallbackSrc) {
      img.src = img.dataset.fallbackSrc;
      img.removeAttribute("data-fallback-src");
    }
  }
  img.addEventListener("error", fallback, { once: true });
  if (img.complete && img.naturalWidth === 0) fallback();
});

document.querySelectorAll(".video-item").forEach(video => {

  video.addEventListener("click", () => {

    const videoId = video.dataset.videoId;

    if (!videoId) return;

    video.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0"
        title="${document.documentElement.lang === "sk" ? "Video na YouTube" : "YouTube video"}"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowfullscreen>
      </iframe>
    `;

  }, {
    once: true
  });

});


const audio = document.getElementById("portfolioAudio");
const playButton = document.getElementById("audioPlay");
const audioIcon = document.getElementById("audioIcon");
const progress = document.getElementById("audioProgress");
const currentTime = document.getElementById("audioCurrent");
const duration = document.getElementById("audioDuration");


if (audio && playButton) {

  function formatTime(time) {

    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;

  }


  playButton.addEventListener("click", () => {

    if (audio.paused) {
      audio.play().catch(error => console.warn("Audio playback could not start:", error));
    } else {
      audio.pause();
    }

  });


  audio.addEventListener("play", () => {

    if (audioIcon) {
      audioIcon.innerHTML =
        '<path d="M7 5H10V19H7Z M14 5H17V19H14Z" fill="currentColor"/>';
    }

    playButton.setAttribute("aria-label", document.documentElement.lang === "sk" ? "Pozastaviť" : "Pause");

  });


  audio.addEventListener("pause", () => {

    if (audioIcon) {
      audioIcon.innerHTML =
        '<path d="M8 5L19 12L8 19V5Z" fill="currentColor"/>';
    }

    playButton.setAttribute("aria-label", document.documentElement.lang === "sk" ? "Prehrať" : "Play");

  });


  function updateDuration() {
    if (duration) {
      duration.textContent = formatTime(audio.duration);
    }
  }

  audio.addEventListener("loadedmetadata", updateDuration);
  audio.addEventListener("durationchange", updateDuration);
  updateDuration();


  audio.addEventListener("timeupdate", () => {

    if (currentTime) {
      currentTime.textContent = formatTime(audio.currentTime);
    }

    if (progress && Number.isFinite(audio.duration)) {
      progress.value = (audio.currentTime / audio.duration) * 100;
    }

  });


  if (progress) {

    progress.addEventListener("input", () => {

      if (Number.isFinite(audio.duration)) {
        audio.currentTime = (progress.value / 100) * audio.duration;
      }

    });

  }


  audio.addEventListener("ended", () => {

    if (progress) {
      progress.value = 0;
    }

    if (currentTime) {
      currentTime.textContent = "0:00";
    }

  });

}


if (
  window.matchMedia(
    "(min-width: 1200px) and (hover: hover) and (pointer: fine)"
  ).matches
) {

  const heroTags = document.querySelectorAll(".hero-tags a");
  const cursorPreview = document.getElementById("cursorPreview");
const previewImage = cursorPreview?.querySelector("img");

  if (cursorPreview && previewImage) {

    heroTags.forEach(tag => {

      tag.addEventListener("mouseenter", () => {

        const image = tag.dataset.preview;

        if (image) {
          previewImage.src = image;
          cursorPreview.classList.add("active");
        }

      });


      tag.addEventListener("mousemove", (e) => {

        const offset = 150;

        const previewWidth = cursorPreview.offsetWidth;
        const previewHeight = cursorPreview.offsetHeight;

        let x = e.clientX + offset;
        let y = e.clientY + offset;

        if (x + previewWidth > window.innerWidth) {
          x = e.clientX - previewWidth - offset;
        }

        if (y + previewHeight > window.innerHeight) {
          y = e.clientY - previewHeight - offset;
        }

        cursorPreview.style.left = `${x}px`;
        cursorPreview.style.top = `${y}px`;

      });


      tag.addEventListener("mouseleave", () => {
        cursorPreview.classList.remove("active");
      });

    });

  }

}


/* =========================================
   MENU - FLOATING IMAGE PREVIEW
========================================= */

function initMenuImagePreview() {

  if (
    !window.matchMedia(
      "(min-width: 1200px) and (hover: hover) and (pointer: fine)"
    ).matches
  ) {
    return;
  }

  const menuImageLayer = document.getElementById("menuImageLayer");
  const menuImageElement = document.getElementById("menuImageElement");

  const menuImageLinks = document.querySelectorAll(
    ".menu-content a[data-menu-image]"
  );

  if (!menuImageLayer || !menuImageElement) return;


  menuImageLinks.forEach(link => {

    link.addEventListener("mouseenter", event => {

      const imagePath = link.getAttribute("data-menu-image");

      if (!imagePath) return;

      menuImageElement.src = imagePath;
      menuImageLayer.classList.add("menu-image-visible");

      updateMenuImagePosition(event);

    });


    link.addEventListener("mousemove", updateMenuImagePosition);


    link.addEventListener("mouseleave", () => {

      menuImageLayer.classList.remove("menu-image-visible");

    });

  });


  function updateMenuImagePosition(event) {

    const gap = 20;

    const imageWidth = menuImageLayer.offsetWidth;
    const imageHeight = menuImageLayer.offsetHeight;

    let left = event.clientX + gap;
    let top = event.clientY + gap;

    if (left + imageWidth > window.innerWidth - 15) {
      left = event.clientX - imageWidth - gap;
    }

    if (top + imageHeight > window.innerHeight - 15) {
      top = event.clientY - imageHeight - gap;
    }

    left = Math.max(15, left);
    top = Math.max(15, top);

    menuImageLayer.style.left = `${left}px`;
    menuImageLayer.style.top = `${top}px`;

  }

}


function initialisePortfolio() {

  initLoadingScreen();
  initRevealAnimations();
  initMenuImagePreview();

}

if (document.readyState === "loading") {

  document.addEventListener("DOMContentLoaded", initialisePortfolio);

} else {

  initialisePortfolio();

}


