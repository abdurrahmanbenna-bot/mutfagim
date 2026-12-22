/* Mutfağım yemek fotoğrafları — mevcut tasarımı değiştirmeden fotoğraf ekler. */
(() => {
  "use strict";

  const PHOTO_BANK = {
    fish: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=82",
    salmon: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=82",
    chicken: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=1000&q=82",
    meat: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1000&q=82",
    pasta: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=82",
    noodle: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1000&q=82",
    soup: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=82",
    salad: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=82",
    breakfast: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1000&q=82",
    pastry: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=82",
    potato: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1000&q=82",
    vegetables: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=82",
    stew: "https://images.unsplash.com/photo-1476124369491-e7Addf5db371?auto=format&fit=crop&w=1000&q=82",
    generic: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=82"
  };

  const normalize = (s) => (s || "")
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");

  function photoFor(text) {
    const t = normalize(text);
    if (/somon|levrek|balik/.test(t)) return PHOTO_BANK.fish;
    if (/tavuk|baget/.test(t)) return PHOTO_BANK.chicken;
    if (/noodle/.test(t)) return PHOTO_BANK.noodle;
    if (/eriste|makarna/.test(t)) return PHOTO_BANK.pasta;
    if (/corba|tarhana/.test(t)) return PHOTO_BANK.soup;
    if (/salata|roka|lahana|cacik|yogurt/.test(t)) return PHOTO_BANK.salad;
    if (/kahvalti|menemen|omlet|gozleme|yumurta|peynir/.test(t)) return PHOTO_BANK.breakfast;
    if (/borek|pogaca|ekmek|hamur/.test(t)) return PHOTO_BANK.pastry;
    if (/patates|kumpir/.test(t)) return PHOTO_BANK.potato;
    if (/kereviz|kabak|ispanak|sebze|pancar|havuc/.test(t)) return PHOTO_BANK.vegetables;
    if (/kofte|kiyma|etli|et /.test(t)) return PHOTO_BANK.meat;
    if (/mercimek|nohut|fasulye|guvec|sulu/.test(t)) return PHOTO_BANK.stew;
    return PHOTO_BANK.generic;
  }

  function addImage(container, url, className, alt) {
    if (!container || container.dataset.photoReady === "1") return;
    container.dataset.photoReady = "1";
    const img = document.createElement("img");
    img.className = className;
    img.src = url;
    img.alt = alt || "Yemek fotoğrafı";
    img.loading = "lazy";
    img.decoding = "async";
    img.onerror = () => {
      img.remove();
      container.classList.add("photo-fallback");
    };
    container.appendChild(img);
  }

  const style = document.createElement("style");
  style.textContent = `
    .foodthumb, .mealart { position:relative; overflow:hidden; }
    .foodthumb { display:block !important; }
    .foodthumb .mutfagim-photo { width:100%; height:100%; object-fit:cover; display:block; border-radius:inherit; }
    .mealart { display:block !important; }
    .mealart .mutfagim-photo { width:100%; height:100%; object-fit:cover; display:block; }
    .dish-photo-wrap { width:100%; height:132px; overflow:hidden; background:#e4eee2; }
    .dish-photo-wrap img { width:100%; height:100%; object-fit:cover; display:block; }
    .photo-fallback { background:linear-gradient(135deg,#d9e6d4,#f0d9b9) !important; }
    @media(min-width:650px){ .dish-photo-wrap{height:170px;} }
  `;
  document.head.appendChild(style);

  function decorate(root = document) {
    root.querySelectorAll(".foodthumb").forEach(el => {
      const title = el.parentElement?.innerText || el.innerText || "";
      addImage(el, photoFor(title), "mutfagim-photo", title);
    });

    root.querySelectorAll(".mealhero").forEach(hero => {
      const art = hero.querySelector(".mealart");
      const title = hero.querySelector(".mealbody h2")?.textContent || hero.innerText;
      if (art) addImage(art, photoFor(title), "mutfagim-photo", title);
    });

    root.querySelectorAll(".dish").forEach(dish => {
      if (dish.dataset.photoReady === "1") return;
      const title = dish.querySelector(".dishhead b")?.textContent || dish.innerText || "";
      const head = dish.querySelector(".dishhead");
      if (!head) return;
      dish.dataset.photoReady = "1";
      const wrap = document.createElement("div");
      wrap.className = "dish-photo-wrap";
      const img = document.createElement("img");
      img.src = photoFor(title);
      img.alt = title;
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = () => { wrap.remove(); };
      wrap.appendChild(img);
      dish.insertBefore(wrap, head);
    });
  }

  function start() {
    decorate();
    const targets = [document.getElementById("todayCard"), document.getElementById("dayContent")].filter(Boolean);
    const observer = new MutationObserver(() => decorate());
    targets.forEach(target => observer.observe(target, { childList: true, subtree: true }));
    document.addEventListener("click", () => setTimeout(() => decorate(), 0));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();