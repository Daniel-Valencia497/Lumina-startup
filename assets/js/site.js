(() => {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const number = String(config.whatsappNumber || "").replace(/\D/g, "");
  const cartKey = "lamina-invitation-cart-v1";
  const cartModeKey = "lamina-invitation-multiple-mode-v1";
  const makeWhatsAppUrl = message =>
    `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  document.querySelectorAll("[data-brand-name]").forEach(el => {
    el.textContent = config.brandName || "L\u00DAMINA";
  });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const getCart = () => {
    try {
      const value = JSON.parse(localStorage.getItem(cartKey) || "[]");
      return Array.isArray(value) ? value.filter(item => item && item.name) : [];
    } catch {
      return [];
    }
  };
  let cart = getCart();
  let multiSelect = false;
  try { multiSelect = localStorage.getItem(cartModeKey) === "true"; } catch { /* Use single selection if storage is unavailable. */ }
  let pendingItem = null;

  const saveCart = () => {
    try { localStorage.setItem(cartKey, JSON.stringify(cart)); } catch { /* Cart stays available for this page view. */ }
  };

  const dialog = document.createElement("dialog");
  dialog.className = "shop-dialog";
  dialog.setAttribute("aria-labelledby", "shop-dialog-title");
  dialog.innerHTML = `
    <div class="shop-dialog-inner">
      <button class="shop-close" type="button" aria-label="Cerrar">×</button>
      <section class="shop-choice" hidden>
        <span class="eyebrow">Tu invitación</span>
        <h2 id="shop-dialog-title">¿Cómo deseas continuar?</h2>
        <p class="shop-pending-name"></p>
        <p>¿Quieres elegir varias plantillas o pedir solamente esta?</p>
        <div class="shop-actions">
          <button class="button button-ghost shop-single" type="button">Pedir solo esta</button>
          <button class="button shop-multiple" type="button">Elegir varias plantillas</button>
        </div>
      </section>
      <section class="shop-cart-view" hidden>
        <span class="eyebrow">Tu selección</span>
        <h2 id="shop-cart-title">Carrito de invitaciones</h2>
        <p class="shop-status" aria-live="polite"></p>
        <ul class="shop-items"></ul>
        <p class="shop-total"></p>
        <div class="shop-actions shop-cart-actions">
          <button class="button button-ghost shop-continue" type="button">Seguir eligiendo</button>
          <button class="button shop-checkout" type="button">Enviar pedido por WhatsApp</button>
        </div>
        <button class="shop-clear" type="button">Vaciar selección</button>
      </section>
    </div>`;
  document.body.append(dialog);

  const cartButton = document.createElement("button");
  cartButton.className = "shop-cart-button";
  cartButton.type = "button";
  cartButton.innerHTML = `Carrito <span class="shop-count" aria-live="polite">0</span>`;
  cartButton.setAttribute("aria-label", "Abrir carrito de invitaciones");
  document.body.append(cartButton);

  const choiceView = dialog.querySelector(".shop-choice");
  const cartView = dialog.querySelector(".shop-cart-view");
  const itemList = dialog.querySelector(".shop-items");
  const status = dialog.querySelector(".shop-status");
  const showDialog = view => {
    choiceView.hidden = view !== "choice";
    cartView.hidden = view !== "cart";
    if (!dialog.open) dialog.showModal();
  };
  const showConfigWarning = () => {
    const warning = document.getElementById("contact-config-warning");
    if (warning) {
      warning.hidden = false;
      warning.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.alert("El número de WhatsApp aún no está configurado. Edita assets/js/site-config.js.");
    }
  };
  const sendToWhatsApp = message => {
    if (!number) {
      dialog.close();
      showConfigWarning();
      return;
    }
    window.open(makeWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const readItem = link => {
    const raw = link.dataset.orderTemplate || "Invitación digital";
    const planMatch = raw.match(/\s*[·|]\s*Plan\s+(.+?)\s*\(\$(\d+(?:\.\d{1,2})?)\)\s*$/);
    const name = planMatch ? raw.replace(planMatch[0], "").trim() : raw;
    return {
      id: `${link.closest(".template-card")?.querySelector(".template-art")?.getAttribute("href") || raw}:${Date.now()}:${Math.random().toString(36).slice(2, 7)}`,
      name,
      eventType: link.dataset.orderType || "Por definir",
      plan: planMatch ? planMatch[1].trim() : "",
      price: planMatch ? Number(planMatch[2]) : null,
    };
  };

  const updateCart = message => {
    saveCart();
    cartButton.querySelector(".shop-count").textContent = String(cart.length);
    cartButton.classList.toggle("has-items", cart.length > 0);
    itemList.replaceChildren();
    let total = 0;
    let hasAllPrices = cart.length > 0;
    cart.forEach((item, index) => {
      const row = document.createElement("li");
      row.className = "shop-item";
      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = item.name;
      info.append(title);
      const detail = document.createElement("span");
      detail.textContent = [item.plan, item.eventType].filter(Boolean).join(" · ");
      info.append(detail);
      const price = document.createElement("span");
      if (Number.isFinite(item.price)) {
        price.className = "shop-item-price";
        price.textContent = `$${item.price}`;
        total += item.price;
      } else {
        hasAllPrices = false;
        price.className = "shop-item-price";
        price.textContent = "Precio por consultar";
      }
      const remove = document.createElement("button");
      remove.className = "shop-remove";
      remove.type = "button";
      remove.textContent = "Quitar";
      remove.setAttribute("aria-label", `Quitar ${item.name} del carrito`);
      remove.addEventListener("click", () => {
        cart.splice(index, 1);
        updateCart("Plantilla quitada de tu selección.");
      });
      row.append(info, price, remove);
      itemList.append(row);
    });
    dialog.querySelector(".shop-total").textContent = cart.length
      ? (hasAllPrices ? `Total: $${total}` : "El total se confirma al consultar.")
      : "Aún no has elegido plantillas.";
    status.textContent = message || "";
    dialog.querySelector(".shop-checkout").disabled = cart.length === 0;
    dialog.querySelector(".shop-clear").hidden = cart.length === 0;
  };

  dialog.querySelector(".shop-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".shop-single").addEventListener("click", () => {
    if (!pendingItem) return;
    const item = pendingItem;
    dialog.close();
    const priceLine = Number.isFinite(item.price) ? `\nPrecio del plan: $${item.price}` : "";
    const planLine = item.plan ? `\nPlan: ${item.plan}` : "";
    sendToWhatsApp(`Hola, quisiera solicitar una invitación digital.\nPlantilla: ${item.name}\nTipo de evento: ${item.eventType}${planLine}${priceLine}\nMe gustaría conocer el proceso y los detalles.`);
  });
  dialog.querySelector(".shop-multiple").addEventListener("click", () => {
    if (pendingItem) cart.push(pendingItem);
    multiSelect = true;
    try { localStorage.setItem(cartModeKey, "true"); } catch { /* Keep multi-select active for this page view. */ }
    updateCart("Plantilla agregada. Puedes seguir eligiendo diseños.");
    showDialog("cart");
  });
  dialog.querySelector(".shop-continue").addEventListener("click", () => dialog.close());
  dialog.querySelector(".shop-clear").addEventListener("click", () => {
    cart = [];
    multiSelect = false;
    try { localStorage.removeItem(cartModeKey); } catch { /* The selection is still cleared in memory. */ }
    updateCart("Selección vaciada.");
  });
  dialog.querySelector(".shop-checkout").addEventListener("click", () => {
    if (!cart.length) return;
    const lines = cart.map((item, index) => {
      const plan = item.plan ? ` · Plan ${item.plan}` : "";
      const price = Number.isFinite(item.price) ? ` · $${item.price}` : "";
      return `${index + 1}. ${item.name} · ${item.eventType}${plan}${price}`;
    });
    const total = cart.every(item => Number.isFinite(item.price))
      ? `\nTotal: $${cart.reduce((sum, item) => sum + item.price, 0)}`
      : "\nQuisiera confirmar el precio total.";
    sendToWhatsApp(`Hola, quisiera solicitar estas invitaciones digitales:\n${lines.join("\n")}${total}\nMe gustaría conocer el proceso y los detalles.`);
  });
  cartButton.addEventListener("click", () => {
    updateCart();
    showDialog("cart");
  });

  document.querySelectorAll("[data-whatsapp-general], [data-order-template]").forEach(link => {
    const isOrder = link.hasAttribute("data-order-template");
    const isTemplate = link.classList.contains("order-link");
    if (isTemplate) {
      link.href = "#contacto";
      link.addEventListener("click", event => {
        event.preventDefault();
        pendingItem = readItem(link);
        if (multiSelect) {
          cart.push(pendingItem);
          updateCart(`${pendingItem.name} agregada a tu selección.`);
          showDialog("cart");
        } else {
          dialog.querySelector(".shop-pending-name").textContent = pendingItem.name;
          showDialog("choice");
        }
      });
      return;
    }

    const message = isOrder
      ? `Hola, quisiera solicitar información sobre ${link.dataset.orderTemplate}. Me gustaría conocer el proceso y los detalles.`
      : (config.generalMessage || "Hola, quisiera información sobre una invitación digital personalizada.");
    if (number) {
      link.href = makeWhatsAppUrl(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.href = "#contacto";
      link.addEventListener("click", event => {
        event.preventDefault();
        showConfigWarning();
      });
    }
  });

  updateCart();
})();
