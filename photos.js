(() => {
  "use strict";

  const PHOTO_BANK = [
    {
      keys: ["somon", "balik", "fish"],
      image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["tavuk", "baget", "chicken"],
      image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["kofte", "izmir kofte", "meatball"],
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["patates", "potato"],
      image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["pilav", "pirinc", "bulgur", "rice"],
      image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["salata", "roka", "coban"],
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["corba", "soup"],
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["makarna", "eriste", "noodle"],
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["kabak", "dolma", "sebze", "kereviz"],
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["menemen", "yumurta", "kahvalti", "gozleme"],
      image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["peynir", "yogurt", "cacik"],
      image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=1000&q=82"
    },
    {
      keys: ["tatli", "revani", "kek"],
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=82"
    }
  ];

  function normalize(value) {
    return String(value || "")
      .toLocaleLowerCase("tr-TR")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/ı/g, "i")
      .replace(/[^a-z0-9 ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function photoFor(value) {
    const text = normalize(value);

    for (const item of PHOTO_BANK) {
      if (item.keys.some(key => text.includes(normalize(key)))) {
        return item.image;
      }
    }

    return "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=82";
  }

  function addImage(container, title) {
    if (!container || container.dataset.photoAdded === "yes") return;

    const image = document.createElement("img");
    image.src = photoFor(title);
    image.alt = title || "Yemek fotoğrafı";
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";

    image.style.cssText = `
      width:100%;
      height:100%;
      object-fit:cover;
      display:block;
      border-radius:inherit;
    `;

    image.onerror = () => {
      image.style.display = "none";
    };

    container.style.position = "relative";
    container.style.overflow = "hidden";
    container.appendChild(image);
    container.dataset.photoAdded = "yes";
  }

  function findTitle(element) {
    const text = element.innerText || element.textContent || "";
    return text.trim().slice(0, 300);
  }

  function decorate() {
    // Ana yemek fotoğraf alanları
    document.querySelectorAll(
      "#todayCard .foodthumb, .foodthumb, .mealhero .mealart, .mealart"
    ).forEach(element => {
      addImage(element, findTitle(element.parentElement || element));
    });

    // Yemek kartları
    document.querySelectorAll(".dish").forEach(card => {
      if (card.dataset.photoCard === "yes") return;

      const title = findTitle(card);
      if (!title) return;

      const image = document.createElement("img");
      image.src = photoFor(title);
      image.alt = title;
      image.loading = "lazy";
      image.referrerPolicy = "no-referrer";

      image.style.cssText = `
        width:100%;
        height:150px;
        object-fit:cover;
        display:block;
        border-radius:12px;
        margin-bottom:10px;
      `;

      image.onerror = () => {
        image.style.display = "none";
      };

      card.insertBefore(image, card.firstChild);
      card.dataset.photoCard = "yes";
    });
  }

  function start() {
    decorate();

    const observer = new MutationObserver(() => {
      decorate();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Uygulama açıldıktan sonra tekrar kontrol et
    setTimeout(decorate, 500);
    setTimeout(decorate, 1500);
    setTimeout(decorate, 3000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
