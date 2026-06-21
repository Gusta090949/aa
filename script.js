// =============================================
    // Nutri4Kids — vanilla JS (landing page)
    // =============================================
    const WHATSAPP = "5534993340676";


    const products = [
      { id: "kit",      name: "Kit Festa Decoração",          desc: "Biscoitinhos amanteigados, bicos de confeitar coloridos e granulados para a criançada decorar.", price: 28.00, img: "images/kit.jpg",      tag: "MAIS PEDIDO" },
      { id: "brownie",  name: "Brownie com Doce de Leite",    desc: "Brownie de chocolate intenso com cobertura cremosa de doce de leite artesanal.",                 price: 9.50,  img: "images/brownie.jpg",  tag: "NOVIDADE" },
      { id: "bolo",     name: "Bolo de Banana Caramelizada",  desc: "Bolinho fofinho de banana com calda caramelizada no topo. Sem açúcar refinado.",                  price: 7.00,  img: "images/bolo.jpg" },
      { id: "empada",   name: "Empada de Frango",             desc: "Massa dourada com sementes e recheio cremoso de frango desfiado.",                                 price: 8.00,  img: "images/empada.jpg" },
      { id: "pizza",    name: "Mini Pizza Caseira",           desc: "Massa macia, molho de tomate natural, mussarela e tomate fresco com orégano.",                     price: 10.00, img: "images/pizza.jpg" },
      { id: "bolachas", name: "Bolachas Bichinhos",           desc: "Biscoitos amanteigados decorados com carinhas de animais. Diversão garantida.",                   price: 18.00, img: "images/bolachas.jpg", tag: "INFANTIL" },
    ];


    const weekMenu = [
      { day: "SEGUNDA", items: ["Bolacha Trakinas Saudável", "Manga", "Suco de Uva"] },
      { day: "TERÇA",   items: ["Pão com carne moída", "Banana", "Suco de Morango"] },
      { day: "QUARTA",  items: ["Sanduíche natural", "Maçã", "Suco de Laranja"] },
      { day: "QUINTA",  items: ["Empada de Frango", "Mexerica", "Suco de Maracujá"] },
      { day: "SEXTA",   items: ["Brownie", "Salada de Fruta", "Suco de Uva"] },
    ];


    const cart = {};
    const fmt  = (n) => "R$ " + n.toFixed(2).replace(".", ",");


    // ============ SCROLL SEÇÃO ============
    function scrollToSection(id) {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }


    // ============ MENU MOBILE ============
    function toggleMobileMenu() {
      const menu = document.getElementById("mobileMenu");
      menu.classList.toggle("hidden");
    }


    // ============ PRODUTOS ============
    function renderProducts() {
      const el = document.getElementById("products");
      el.innerHTML = products.map(p => `
        <article class="product">
          <div class="product__img">
            <img src="${p.img}" alt="${p.name}" loading="lazy" />
            ${p.tag ? `<span class="product__tag">${p.tag}</span>` : ""}
          </div>
          <div class="product__body">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <div class="product__foot">
              <span class="price">${fmt(p.price)}</span>
              <div id="qty-${p.id}"></div>
            </div>
          </div>
        </article>
      `).join("");
      products.forEach(p => renderQty(p.id));
    }


    function renderQty(id) {
      const slot = document.getElementById("qty-" + id);
      const qty  = cart[id] || 0;
      if (qty === 0) {
        slot.innerHTML = `<button class="btn btn--primary btn--pill" onclick="add('${id}')">+ Adicionar</button>`;
      } else {
        slot.innerHTML = `
          <div class="qty">
            <button onclick="remove('${id}')">−</button>
            <span>${qty}</span>
            <button onclick="add('${id}')">+</button>
          </div>`;
      }
    }


    function add(id) { cart[id] = (cart[id] || 0) + 1; renderQty(id); updateCart(); }
    function remove(id) {
      cart[id] = (cart[id] || 0) - 1;
      if (cart[id] <= 0) delete cart[id];
      renderQty(id); updateCart();
    }


    function updateCart() {
      const count = Object.values(cart).reduce((a, b) => a + b, 0);
      const total = products.reduce((s, p) => s + (cart[p.id] || 0) * p.price, 0);
      const navBadge = document.getElementById("navCount");
      navBadge.textContent = count;
      navBadge.classList.toggle("hidden", count === 0);
      const bar = document.getElementById("cartBar");
      bar.classList.toggle("hidden", count === 0);
      document.getElementById("cartCount").textContent = count + (count === 1 ? " item" : " itens");
      document.getElementById("cartTotal").textContent = fmt(total);
    }


    // ============ WHATSAPP ============
    function sendWhatsApp() {
      const count = Object.values(cart).reduce((a, b) => a + b, 0);
      let text;
      if (count === 0) {
        text = "Olá! Gostaria de fazer um pedido na Nutri4Kids.";
      } else {
        const lines = ["*Pedido Nutri4Kids* 🥗", ""];
        let total = 0;
        products.forEach(p => {
          const q = cart[p.id];
          if (q) { lines.push(`• ${q}x ${p.name} — ${fmt(p.price * q)}`); total += p.price * q; }
        });
        lines.push("", `*Total: ${fmt(total)}*`);
        text = lines.join("\n");
      }
      window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
    }


    // ============ SEMANA ============
    function renderWeek() {
      document.getElementById("week").innerHTML = weekMenu.map(d => `
        <div class="day">
          <span class="day__name">${d.day}</span>
          <ul>${d.items.map(i => `<li>${i}</li>`).join("")}</ul>
        </div>
      `).join("");
    }


    // ============ HERO CAROUSEL ============
    let current    = 0;
    let slidesCount = 0;
    let autoTimer  = null;


    function goTo(i) {
      current = (i + slidesCount) % slidesCount;
      document.querySelector(".carousel__track").style.transform = `translateX(-${current * 100}%)`;
      document.querySelectorAll(".dot").forEach((d, idx) =>
        d.classList.toggle("is-active", idx === current)
      );
    }
    function nextSlide() { goTo(current + 1); resetAuto(); }
    function prevSlide() { goTo(current - 1); resetAuto(); }
    function resetAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goTo(current + 1), 6000);
    }


    function setupCarousel() {
      slidesCount = document.querySelectorAll(".slide").length;
      const dots  = document.getElementById("dots");
      dots.innerHTML = Array.from({ length: slidesCount },
        (_, i) => `<button class="dot${i === 0 ? " is-active" : ""}" onclick="goTo(${i});resetAuto()"></button>`
      ).join("");
      resetAuto();
    }


    // ============ INIT ============
    document.addEventListener("DOMContentLoaded", () => {
      renderProducts();
      renderWeek();
      setupCarousel();
      document.getElementById("year").textContent = new Date().getFullYear();
    });