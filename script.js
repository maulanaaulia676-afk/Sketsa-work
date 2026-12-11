
/* =========================================
   SKETSA.WORK
   SHARED JAVASCRIPT - ALL PAGES
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    initNavigation();
   
    initHomePage();
    initAboutPage();
    initGalleryPage();
    initCustomPage();
    initOrdersPage();
    initConsultationPage();

});


/* =========================================
   1. NAVIGATION
========================================= */

function initNavigation() {

    const navLinks = document.querySelectorAll(
        'header nav[aria-label="Navigasi utama"] a.nav-glow-link'
    );

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const navigation = link.closest("nav");

            navigation.querySelectorAll(
                "a.nav-glow-link"
            ).forEach(function (item) {

                item.classList.remove(
                    "is-active",
                    "text-light-primary",
                    "font-semibold"
                );

                item.classList.add(
                    "text-light-on-surface-variant"
                );

                item.removeAttribute("aria-current");

            });

            link.classList.add(
                "is-active",
                "text-light-primary",
                "font-semibold"
            );

            link.classList.remove(
                "text-light-on-surface-variant"
            );

            link.setAttribute("aria-current", "page");

        });

    });

}


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

function initMobileMenu() {

    const btn = document.getElementById("mobileMenuBtn");
    const menu = document.getElementById("mobileMenu");

    if (!btn || !menu) return;

    btn.addEventListener("click", function () {

        menu.classList.toggle("hidden");
        menu.classList.toggle("flex");

        const isOpen = !menu.classList.contains("hidden");

        btn.setAttribute("aria-expanded", String(isOpen));

    });

}


/* =========================================
   3. HOME PAGE
========================================= */

function initHomePage() {

    const specs = {

        tray: {
            meta: "Pesanan Kak Rara • Banda Aceh",
            title: "Tray Cincin Rim Denim",
            img: "https://lh3.googleusercontent.com/aida/ALJJyrCwhOvHpMPbRE452YxgfepUQA4zKv0cLd_xQ_m0whoobQ_K3eM_escTYZufX5kBBdfmPu5s5qb_lSVChiP03jEMbWrcj2pIPQzyL_fT7VO_TK3_kSNPE5ULhXXom3AdK3s1IBJ_85r_piNR6vciAHICvIEAxsPbfkMrQVUGechyUnLAqeJhFZt4d-8NRMJ3CqixptX7L4wiYD4-U-3a8XBW9MhIBtRfqc0Fh3ibkvEvdlWUAkIZKg",
            price: "Rp 120.000",
            material: "Air-dry clay premium + varnish matte",
            size: "Diameter 11 cm × tinggi 1,8 cm",
            color: "Putih alabaster & biru denim",
            detail: "Ukiran inisial nama & tepi lukis tangan",
            estimate: "5 hari kerja"
        },

        keychain: {
            meta: "Pesanan Mas Dito • Aceh Besar",
            title: "Gantungan Awan Denim",
            img: "https://lh3.googleusercontent.com/aida/ALJJyrDe5NttO9NkXvHc8szAcaOd-NmJq0exk3ejC2ktrzqUO7mRMK-2SZ374DUvSoCtZfZX-FkkVtS1Fben-xtgp1qGMQLEvXD9f481thp3Uj57-lzLYpikVy4LssCKylOYSMl1N5UhCEpHrelDXucm7Ap8y1nogKPSpWgDTMyHn8O5y-5i7tDt3KHee8yfJBb9n8mywYGqaCkcnYr5AtaISG3Pp8pQ_-hwbTr_repINHKIg_lhVZOC9MTC0FZ8",
            price: "Rp 65.000",
            material: "Polymer clay ringan + ring stainless",
            size: "5,5 cm × 4 cm (tebal 0,8 cm)",
            color: "Biru denim & putih",
            detail: "Charm bunga daisy putih + huruf inisial",
            estimate: "3 hari kerja"
        },

        earrings: {
            meta: "Pesanan Kak Nadia • Banda Aceh",
            title: "Anting Kelopak Indigo",
            img: "https://lh3.googleusercontent.com/aida/ALJJyrD16dOmziJhtZXcnNwNAb2aKrFpVli7dfKfoPmv4sb4JKz5ELu1cFhDDk6tdk22zYTb6HjlHtBzj_IbY7nqPfUnfBd56a8U-ovt6MqEPDbS8fH6devKfrY-9riyQOP3kaJaLduMutGWJhcNDt1Q94GkhSOJYGA-lIvum-4FjGc9FDtxUnSHQBI79d3fxGjbFaXaD4jY_95FwuwusF0BnQI-dOYs34X7EZ75mJJMtN7J6yfib1tZTzteC10RFA",
            price: "Rp 85.000",
            material: "Polymer clay hypoallergenic + kait titanium",
            size: "Panjang 3,2 cm (berat 4 gr/pasang)",
            color: "Putih bersih & indigo denim",
            detail: "Kelopak bunga bertekstur + pelapis tahan air",
            estimate: "4 hari kerja"
        }

    };


    // DETAIL SPECIFICATION

    window.openSpec = function (key) {

        const s = specs[key];

        if (!s) return;

        const modal = document.getElementById("specModal");

        if (!modal) return;

        document.getElementById("specOrderMeta").textContent = s.meta;
        document.getElementById("specTitle").textContent = s.title;
        document.getElementById("specImg").src = s.img;
        document.getElementById("specPrice").textContent = s.price;
        document.getElementById("specMaterial").textContent = s.material;
        document.getElementById("specSize").textContent = s.size;
        document.getElementById("specColor").textContent = s.color;
        document.getElementById("specDetail").textContent = s.detail;
        document.getElementById("specEstimate").textContent = s.estimate;

        modal.showModal();

    };


    // CURVED HERO SLIDER

    const stage = document.getElementById("curvedSliderStage");

    if (!stage) return;

    const prevBtn = document.getElementById("heroPrevBtn");
    const nextBtn = document.getElementById("heroNextBtn");

    const cards = Array.from(
        stage.querySelectorAll(".curved-card")
    );

    if (!cards.length) return;

    let rafId = null;
    let timer = null;

    function updatePerspective() {

        rafId = null;

        const rect = stage.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;

        const halfWidth = Math.max(rect.width / 2, 1);

        cards.forEach(function (card) {

            const cardRect = card.getBoundingClientRect();

            const cardCenter = cardRect.left + cardRect.width / 2;

            const t = Math.max(
                -1,
                Math.min(1, (cardCenter - centerX) / halfWidth)
            );

            const rotY = (-t * 20).toFixed(2);

            const scaleY = (0.85 + 0.19 * t * t).toFixed(3);

            card.style.transform =
                `rotateY(${rotY}deg) scaleY(${scaleY})`;

        });

    }


    function requestUpdate() {

        if (!rafId) {
            rafId = requestAnimationFrame(updatePerspective);
        }

    }


    function scrollStep(direction) {

        const cardWidth =
            cards[0].getBoundingClientRect().width || 180;

        const step = cardWidth + 12;

        const maxScroll = stage.scrollWidth - stage.clientWidth;

        if (direction > 0 && stage.scrollLeft >= maxScroll - 4) {

            stage.scrollTo({
                left: 0,
                behavior: "smooth"
            });

        } else if (direction < 0 && stage.scrollLeft <= 4) {

            stage.scrollTo({
                left: maxScroll,
                behavior: "smooth"
            });

        } else {

            stage.scrollBy({
                left: direction * step,
                behavior: "smooth"
            });

        }

    }


    prevBtn?.addEventListener("click", function () {
        scrollStep(-1);
    });

    nextBtn?.addEventListener("click", function () {
        scrollStep(1);
    });

    stage.addEventListener("scroll", requestUpdate, {
        passive: true
    });

    window.addEventListener("resize", requestUpdate, {
        passive: true
    });


    // DRAG SLIDER

    let isDown = false;
    let dragged = false;
    let startX = 0;
    let startScroll = 0;

    stage.classList.add("cursor-grab");

    stage.addEventListener("mousedown", function (e) {

        isDown = true;
        dragged = false;

        startX = e.pageX;
        startScroll = stage.scrollLeft;

        stage.style.scrollBehavior = "auto";

        stage.classList.replace("cursor-grab", "cursor-grabbing");

    });


    window.addEventListener("mousemove", function (e) {

        if (!isDown) return;

        if (Math.abs(e.pageX - startX) > 5) {
            dragged = true;
        }

        stage.scrollLeft = startScroll - (e.pageX - startX);

    });


    window.addEventListener("mouseup", function () {

        if (!isDown) return;

        isDown = false;

        stage.style.scrollBehavior = "smooth";

        stage.classList.replace("cursor-grabbing", "cursor-grab");

    });


    // AUTO SLIDER

    function stopAuto() {

        if (timer) {
            clearInterval(timer);
            timer = null;
        }

    }


    function startAuto() {

        stopAuto();

        timer = setInterval(function () {
            scrollStep(1);
        }, 4500);

    }


    stage.addEventListener("mouseenter", stopAuto);
    stage.addEventListener("mouseleave", startAuto);

    stage.addEventListener("touchstart", stopAuto, {
        passive: true
    });

    stage.addEventListener("touchend", startAuto, {
        passive: true
    });


    // OPEN SPEC FROM SLIDER

    const keys = [
        "tray",
        "tray",
        "keychain",
        "tray",
        "earrings",
        "tray",
        "keychain",
        "earrings"
    ];

    cards.forEach(function (card, index) {

        card.classList.add("cursor-pointer");

        card.addEventListener("click", function () {

            if (dragged) return;

            window.openSpec(keys[index % keys.length]);

        });

    });


    requestUpdate();
    startAuto();

}


/* =========================================
   4. ABOUT PAGE
========================================= */

function initAboutPage() {

    const cards = document.querySelectorAll(
        "#aboutPillars .pillar-card"
    );

    const feedback = document.getElementById("pillarFeedback");

    cards.forEach(function (card) {

        card.addEventListener("click", function () {

            cards.forEach(function (item) {

                item.classList.remove(
                    "border-light-primary",
                    "shadow-sm"
                );

                item.classList.add(
                    "border-light-outline-variant"
                );

            });


            card.classList.remove(
                "border-light-outline-variant"
            );

            card.classList.add(
                "border-light-primary",
                "shadow-sm"
            );


            if (feedback && card.dataset.pillarNote) {

                feedback.textContent = card.dataset.pillarNote;

            }

        });

    });

}


/* =========================================
   5. GALLERY PAGE
========================================= */

function initGalleryPage() {

    const filterButtons = document.querySelectorAll(".filter-btn");

    const catalogItems = document.querySelectorAll(".catalog-item");


    // FILTER PRODUCT

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const filter = button.dataset.filter;

            filterButtons.forEach(function (item) {

                item.classList.remove(
                    "bg-light-primary",
                    "text-light-on-primary"
                );

                item.classList.add(
                    "border",
                    "border-light-outline-variant",
                    "bg-light-surface-container-lowest",
                    "text-light-on-surface"
                );

            });


            button.classList.add(
                "bg-light-primary",
                "text-light-on-primary"
            );

            button.classList.remove(
                "border",
                "border-light-outline-variant",
                "bg-light-surface-container-lowest",
                "text-light-on-surface"
            );


            catalogItems.forEach(function (item) {

                const isLiked =
                    item.querySelector('button[aria-pressed="true"]') !== null;

                const match =
                    filter === "all" ||
                    (filter === "liked" && isLiked) ||
                    item.dataset.category === filter;

                item.style.display = match ? "flex" : "none";

            });

        });

    });


    // CHECKOUT MODAL

    window.openCheckout = function (name, priceText) {

        const nameElement = document.getElementById("coProductName");
        const priceElement = document.getElementById("coProductPrice");
        const successMessage = document.getElementById("coSuccessMsg");
        const modal = document.getElementById("checkoutModal");

        if (!modal) return;

        if (nameElement) nameElement.textContent = name;

        if (priceElement) priceElement.textContent = priceText;

        successMessage?.classList.add("hidden");

        modal.showModal();

    };


    // LIKE BUTTON

    window.toggleLike = function (button) {

        const liked = button.getAttribute("aria-pressed") === "true";

        button.setAttribute("aria-pressed", String(!liked));

        const icon = button.querySelector(".material-symbols-outlined");

        if (icon) {

            icon.style.fontVariationSettings =
                liked ? "'FILL' 0" : "'FILL' 1";

        }

        button.classList.toggle("text-light-error", !liked);
        button.classList.toggle("border-light-error", !liked);

        button.classList.toggle(
            "text-light-on-surface-variant",
            liked
        );

        button.classList.toggle(
            "border-light-outline-variant",
            liked
        );

    };


    // CHECKOUT FORM

    const checkoutForm = document.getElementById("checkoutForm");

    if (checkoutForm) {

        checkoutForm.addEventListener("submit", function (event) {

            event.preventDefault();

            document.getElementById("coSuccessMsg")?.classList.remove("hidden");

        });

    }

}


/* =========================================
   6. CUSTOM PAGE
========================================= */

function initCustomPage() {

    // FILE UPLOAD

    const upload = document.getElementById("designUpload");

    if (upload) {

        upload.addEventListener("change", function (event) {

            const file = event.target.files[0];

            if (file) {

                const fileName = document.getElementById("uploadFileName");

                if (fileName) {
                    fileName.textContent = file.name;
                }

            }

        });

    }


    // CUSTOM ORDER FORM

    const orderForm = document.getElementById("customOrderForm");

    if (orderForm) {

        orderForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const badge = document.getElementById("statusBadge");

            if (!badge) return;

            badge.className =
                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-primary-tint text-light-on-primary-tint font-label text-label-md";

            badge.innerHTML = "<span>Diajukan — Menunggu Owner</span>";

        });

    }


    // CONFIRM CUSTOM CHECKOUT

    const confirmCheckout = document.getElementById(
        "confirmCustomCheckoutBtn"
    );

    if (confirmCheckout) {

        confirmCheckout.addEventListener("click", function () {

            const badge = document.getElementById("statusBadge");

            if (badge) {

                badge.className =
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md";

                badge.innerHTML = "<span>Sedang Dibuat</span>";

            }


            const stepCheckout = document.getElementById("stepCheckout");
            const lineMaking = document.getElementById("lineMaking");
            const stepMaking = document.getElementById("stepMaking");


            if (stepCheckout) {

                const first = stepCheckout.querySelector("span:first-child");

                if (first) {

                    first.className =
                        "w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center";

                    first.innerHTML =
                        '<span class="material-symbols-outlined text-[16px]" aria-hidden="true">check</span>';

                }

            }


            if (lineMaking) {

                lineMaking.className =
                    "flex-1 h-0.5 bg-light-primary mt-4 mx-2";

            }


            if (stepMaking) {

                const first = stepMaking.querySelector("span:first-child");

                const last = stepMaking.querySelector("span:last-child");

                if (first) {

                    first.className =
                        "w-8 h-8 rounded-full border-2 border-light-primary bg-light-background flex items-center justify-center";

                    first.innerHTML =
                        '<span class="w-2 h-2 rounded-full bg-light-primary"></span>';

                }

                if (last) {

                    last.className =
                        "font-label text-label-md text-light-primary font-semibold";

                }

            }

        });

    }


    // CANCEL ORDER

    const confirmCancel = document.getElementById("confirmCancelBtn");

    if (confirmCancel) {

        confirmCancel.addEventListener("click", function () {

            document.getElementById("cancelDialog")?.close();

            const badge = document.getElementById("statusBadge");

            if (!badge) return;

            badge.className =
                "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-md";

            badge.innerHTML = "<span>Dibatalkan</span>";

        });

    }


    // CUSTOM CHAT

    const chatForm = document.getElementById("customChatForm");

    if (chatForm) {

        chatForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const input = document.getElementById("customChatInput");

            const list = document.getElementById("customChatList");

            if (!input || !list) return;

            const text = input.value.trim();

            if (!text) return;

            const message = document.createElement("div");

            message.className =
                "self-end max-w-[85%] p-gutter-md rounded-xl bg-light-primary text-light-on-primary flex flex-col gap-gutter-xs";

            message.innerHTML =
                '<p class="font-body text-body-md"></p><span class="font-mono text-label-md text-light-on-primary-container self-end">Baru saja</span>';

            message.querySelector("p").textContent = text;

            list.appendChild(message);

            list.scrollTop = list.scrollHeight;

            input.value = "";

        });

    }

}


/* =========================================
   7. ORDERS PAGE
========================================= */

function initOrdersPage() {

    const orderDetails = {

        "CST-2026-041": {
            title: "Tray Cincin Clay Biru Denim (Inisial N & R)",
            price: "Rp 135.000",
            note: "Disetujui Owner • Varnish matte anti-air"
        },

        "ORD-2026-019": {
            title: "Gantungan Kunci Awan Denim (Nama: Nabila)",
            price: "Rp 55.000",
            note: "Sedang tahap finishing varnish di studio"
        },

        "CST-2026-038": {
            title: "Anting Kelopak Bunga Putih Denim",
            price: "Rp 95.000",
            note: "Terkirim via JNE • Resi JNE-BNA-884120"
        }

    };


    // ORDER DETAIL

    window.openOrderDetail = function (code) {

        const detail = orderDetails[code];

        if (!detail) return;

        const modal = document.getElementById("orderDetailModal");

        if (!modal) return;

        document.getElementById("modalOrderCode").textContent = "#" + code;
        document.getElementById("modalOrderTitle").textContent = detail.title;
        document.getElementById("modalOrderPrice").textContent = detail.price;
        document.getElementById("modalOrderNote").textContent = detail.note;

        modal.showModal();

    };


    // CHECKOUT ORDER

    window.checkoutOrder = function (button) {

        const card = button.closest(".order-card");

        if (!card) return;

        card.dataset.status = "making";

        const badge = card.querySelector(".order-status-badge");

        if (badge) {

            badge.className =
                "order-status-badge px-3 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md";

            badge.textContent = "Sedang Dibuat";

        }


        const stepCheckout = card.querySelector(".step-checkout");
        const lineMaking = card.querySelector(".line-making");
        const stepMaking = card.querySelector(".step-making");


        if (stepCheckout) {

            const first = stepCheckout.querySelector("span:first-child");

            if (first) {

                first.className =
                    "w-7 h-7 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center";

                first.innerHTML =
                    '<span class="material-symbols-outlined text-[15px]" aria-hidden="true">check</span>';

            }

        }


        if (lineMaking) {

            lineMaking.className =
                "line-making flex-1 h-0.5 bg-light-primary mt-3.5 mx-2";

        }


        if (stepMaking) {

            const first = stepMaking.querySelector("span:first-child");

            const last = stepMaking.querySelector("span:last-child");

            if (first) {

                first.className =
                    "w-7 h-7 rounded-full border-2 border-light-primary bg-light-background flex items-center justify-center";

                first.innerHTML =
                    '<span class="w-2 h-2 rounded-full bg-light-primary"></span>';

            }

            if (last) {

                last.className =
                    "font-label text-label-md text-light-primary font-semibold";

            }

        }


        button.textContent = "Check Out Berhasil ✓";

        button.disabled = true;

    };


    // ORDER FILTER

    const filterButtons = document.querySelectorAll(".order-filter-btn");

    const searchInput = document.getElementById("orderSearchInput");

    const cards = document.querySelectorAll(".order-card");

    let activeFilter = "all";


    function applyOrderFilter() {

        const query = (searchInput?.value || "").trim().toLowerCase();

        cards.forEach(function (card) {

            const matchStatus =
                activeFilter === "all" ||
                card.dataset.status === activeFilter;

            const matchQuery =
                !query ||
                (card.dataset.search || "").toLowerCase().includes(query);

            card.classList.toggle(
                "hidden",
                !(matchStatus && matchQuery)
            );

        });

    }


    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            activeFilter = button.dataset.filter;

            filterButtons.forEach(function (item) {

                item.className =
                    "order-filter-btn px-gutter-md py-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-light-primary font-label text-label-md transition-colors";

            });


            button.className =
                "order-filter-btn px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors";

            applyOrderFilter();

        });

    });


    searchInput?.addEventListener("input", applyOrderFilter);

}


/* =========================================
   8. CONSULTATION PAGE
========================================= */

function initConsultationPage() {

    function appendMessage(text) {

        const list = document.getElementById("consultChatList");

        if (!list) return;

        const message = document.createElement("div");

        message.className =
            "self-end max-w-[80%] p-gutter-md rounded-xl bg-light-primary text-light-on-primary flex flex-col gap-gutter-xs";

        message.innerHTML =
            '<p class="font-body text-body-md"></p><span class="font-mono text-label-md text-light-on-primary-container self-end">Baru saja</span>';

        message.querySelector("p").textContent = text;

        list.appendChild(message);

        list.scrollTop = list.scrollHeight;

    }


    // QUICK TOPIC

    window.sendQuickTopic = function (text) {

        appendMessage(text);

    };


    // CONSULTATION CHAT FORM

    const chatForm = document.getElementById("consultChatForm");

    if (chatForm) {

        chatForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const input = document.getElementById("consultChatInput");

            if (!input) return;

            const text = input.value.trim();

            if (!text) return;

            appendMessage(text);

            input.value = "";

        });

    }

}
