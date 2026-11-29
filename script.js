/* ==========================================================================
   Warnet 100T - interaksi antarmuka (vanilla JS, tanpa dependensi)
   ========================================================================== */
(() => {
    "use strict";

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const rupiah = (n) => "Rp" + Number(n).toLocaleString("id-ID");

    /* Tarif dipakai untuk label harga. Samakan dengan data-harga pada kartu
       paket di index.html - kartu tersebut sumber tampilan harganya. */
    const PRICE = {
        reguler: { 1: 5000, 3: 12000, 6: 20000 },
        vip: { 1: 8000, 3: 20000, 6: 35000 }
    };
    const KELAS_LABEL = { reguler: "Reguler", vip: "VIP" };

    /* Diskon: member 10%, transaksi >= Rp100.000 tambahan 5% */
    const MEMBER_DISCOUNT = 0.10;
    const BULK_THRESHOLD = 100000;
    const BULK_DISCOUNT = 0.05;

    const store = {
        get(key, fallback = null) {
            try {
                const raw = localStorage.getItem(key);
                return raw === null ? fallback : JSON.parse(raw);
            } catch { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); return true; }
            catch { return false; }
        }
    };

    const KEY = { theme: "warnet100t:theme", members: "warnet100t:members" };

    /* --- Toast ------------------------------------------------------------ */
    let toastTimer;
    function toast(message, variant = "ok") {
        const el = $("#toast");
        if (!el) return;
        el.textContent = message;
        el.dataset.variant = variant;
        el.classList.add("is-show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove("is-show"), 4200);
    }

    /* --- Tema terang/gelap ------------------------------------------------ */
    function initTheme() {
        const btn = $("[data-theme-toggle]");
        const saved = store.get(KEY.theme);
        const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
        const apply = (theme) => {
            document.documentElement.dataset.theme = theme;
            const meta = $('meta[name="theme-color"]');
            if (meta) meta.content = theme === "light" ? "#f4f7fc" : "#070d19";
            if (btn) {
                btn.setAttribute("aria-pressed", String(theme === "light"));
                btn.setAttribute("aria-label",
                    theme === "light" ? "Aktifkan tema gelap" : "Aktifkan tema terang");
                btn.querySelector("[data-theme-label]").textContent =
                    theme === "light" ? "Gelap" : "Terang";
            }
        };
        apply(saved || (prefersLight ? "light" : "dark"));
        if (btn) {
            btn.addEventListener("click", () => {
                const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
                apply(next);
                store.set(KEY.theme, next);
            });
        }
    }

    /* --- Navigasi --------------------------------------------------------- */
    function initNav() {
        const nav = $("#nav-menu");
        const toggle = $("[data-nav-toggle]");
        if (!nav || !toggle) return;

        const setOpen = (open) => {
            nav.classList.toggle("is-open", open);
            toggle.setAttribute("aria-expanded", String(open));
        };
        toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
        nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
        document.addEventListener("click", (e) => {
            if (!nav.classList.contains("is-open")) return;
            if (!e.target.closest("#nav-menu") && !e.target.closest("[data-nav-toggle]")) setOpen(false);
        });
    }

    function markActiveLink() {
        const current = location.pathname.split("/").pop() || "index.html";
        $$(".nav-link").forEach((link) => {
            const target = link.getAttribute("href") || "";
            if (target.split("#")[0] === current) link.setAttribute("aria-current", "page");
        });
    }

    /* --- Tahun otomatis --------------------------------------------------- */
    function initYear() {
        const year = new Date().getFullYear();
        $$("[data-year]").forEach((el) => { el.textContent = year; });
    }

    /* --- Reveal saat masuk viewport --------------------------------------- */
    function initReveal() {
        const items = $$(".reveal");
        if (!items.length) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce || !("IntersectionObserver" in window)) {
            items.forEach((el) => el.classList.add("is-visible"));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                io.unobserve(entry.target);
            });
        }, { rootMargin: "0px 0px -8% 0px", threshold: .12 });
        items.forEach((el) => io.observe(el));
    }

    /* --- Paket: keranjang harga dari kartu di halaman -------------------- */
    function paketFromCards() {
        const cards = $$("[data-paket-card]");
        if (cards.length) {
            return cards.map((card) => ({
                kelas: card.dataset.kelas,
                jam: Number(card.dataset.jam),
                harga: Number(card.dataset.harga)
            }));
        }
        return Object.entries(PRICE).flatMap(([kelas, jamMap]) =>
            Object.entries(jamMap).map(([jam, harga]) => ({ kelas, jam: Number(jam), harga })));
    }

    function isiPilihanPaket() {
        const select = $("#kalkulator [name=durasi]");
        if (!select) return;
        const list = paketFromCards().sort((a, b) => a.jam - b.jam || a.kelas.localeCompare(b.kelas));
        const placeholder = select.querySelector("option") || new Option("Pilih durasi", "");
        select.innerHTML = "";
        select.append(placeholder);
        list.forEach((item) => {
            select.append(new Option(`${KELAS_LABEL[item.kelas]} • ${item.jam} jam`, `${item.kelas}|${item.jam}`));
        });
    }

    /* --- Kalkulator biaya ------------------------------------------------- */
    function hitungBiaya({ kelas, jam, jumlah, member }) {
        const tarif = (PRICE[kelas] || {})[jam] || 0;
        const subtotal = tarif * jam * jumlah;
        const diskonMember = member ? Math.round(subtotal * MEMBER_DISCOUNT) : 0;
        const diskonBoros = subtotal >= BULK_THRESHOLD ? Math.round(subtotal * BULK_DISCOUNT) : 0;
        const total = Math.max(0, subtotal - diskonMember - diskonBoros);
        return { tarif, subtotal, diskonMember, diskonBoros, total };
    }

    function initKalkulator() {
        const form = $("#kalkulator");
        if (!form) return;
        isiPilihanPaket();

        const lines = $("#calc-lines");
        const totalEl = $("#calc-total");
        const wa = $("#calc-wa");

        const render = () => {
            const [kelasRaw, jamRaw] = (form.durasi.value || "|").split("|");
            const kelas = kelasRaw || "reguler";
            const jam = Number(jamRaw) || 0;
            const jumlah = Math.min(10, Math.max(1, Number(form.jumlah.value) || 1));
            const member = form.member.checked;
            if (!jam) {
                lines.innerHTML = "<li>Pilih durasi untuk melihat estimasi biaya.</li>";
                totalEl.textContent = rupiah(0);
                if (wa) wa.href = waBaseHref();
                return;
            }
            const r = hitungBiaya({ kelas, jam, jumlah, member });
            const rows = [
                { label: `Tarif ${KELAS_LABEL[kelas]} ${jam} jam`, value: rupiah(r.tarif) },
                { label: `${jam} jam × ${jumlah} PC`, value: rupiah(r.subtotal) }
            ];
            if (r.diskonMember) rows.push({ label: "Diskon member 10%", value: "-" + rupiah(r.diskonMember), discount: true });
            if (r.diskonBoros) rows.push({ label: "Diskon ramai 5%", value: "-" + rupiah(r.diskonBoros), discount: true });
            lines.innerHTML = rows.map((row) =>
                `<li class="${row.discount ? "is-discount" : ""}"><span>${row.label}</span><span>${row.value}</span></li>`
            ).join("");
            totalEl.textContent = rupiah(r.total);
            if (wa) wa.href = waBaseHref(location.origin + location.pathname.replace(/[^/]*$/, "pendaftaran.html") +
                `?paket=${kelas}&jam=${jam}&pc=${jumlah}#formulir`);
        };

        form.addEventListener("input", render);
        form.addEventListener("change", render);
        render();
    }

    function waBaseHref(redirect) {
        const url = new URL("https://wa.me/6281200001000");
        url.searchParams.set("text", "Halo Warnet 100T, saya mau memesan PC.");
        if (redirect) url.searchParams.set("text", `Halo Warnet 100T, saya mau pesan: ${redirect}`);
        return url.href;
    }

    /* --- Modal (galeri + video) ------------------------------------------- */
    function initModals() {
        const modal = $("#modal");
        if (!modal) return;
        const panel = $(".modal-panel", modal);
        const body = $("#modal-body", modal);
        const caption = $("#modal-caption", modal);
        const prevBtn = $("[data-modal-prev]", modal);
        const nextBtn = $("[data-modal-next]", modal);
        const nav = $(".modal-nav", modal);
        let gallery = [];
        let index = 0;
        let lastFocus = null;

        const open = () => {
            modal.hidden = false;
            document.body.style.overflow = "hidden";
            const closeBtn = $(".modal-close", modal);
            if (closeBtn) closeBtn.focus();
        };
        const close = () => {
            modal.hidden = true;
            document.body.style.overflow = "";
            const video = panel.querySelector("video");
            if (video) video.pause();
            body.innerHTML = "";
            if (lastFocus) lastFocus.focus();
        };
        const show = (i) => {
            index = (i + gallery.length) % gallery.length;
            const item = gallery[index];
            body.innerHTML = "";
            if (item.video) {
                const video = document.createElement("video");
                video.src = item.video;
                video.controls = true;
                video.autoplay = true;
                video.playsInline = true;
                body.append(video);
                nav.hidden = true;
            } else {
                const img = document.createElement("img");
                img.src = item.src;
                img.alt = item.alt;
                body.append(img);
                nav.hidden = gallery.length < 2;
            }
            caption.textContent = item.caption;
        };

        document.addEventListener("click", (e) => {
            const galleryTrigger = e.target.closest("[data-lightbox]");
            const videoTrigger = e.target.closest("[data-video]");

            if (galleryTrigger) {
                const items = $$("[data-lightbox]");
                gallery = items.map((el) => ({
                    src: el.dataset.lightbox,
                    caption: el.dataset.caption || "",
                    alt: el.querySelector("img") ? el.querySelector("img").alt : ""
                }));
                lastFocus = galleryTrigger;
                show(items.indexOf(galleryTrigger));
                open();
                return;
            }
            if (videoTrigger) {
                gallery = [{ video: videoTrigger.dataset.video, caption: videoTrigger.dataset.caption || "" }];
                lastFocus = videoTrigger;
                show(0);
                open();
            }
        });

        modal.addEventListener("click", (e) => { if (e.target.closest("[data-modal-close]")) close(); });
        if (prevBtn) prevBtn.addEventListener("click", () => show(index - 1));
        if (nextBtn) nextBtn.addEventListener("click", () => show(index + 1));
        document.addEventListener("keydown", (e) => {
            if (modal.hidden) return;
            if (e.key === "Escape") close();
            if (e.key === "ArrowLeft" && gallery.some((g) => !g.video)) show(index - 1);
            if (e.key === "ArrowRight" && gallery.some((g) => !g.video)) show(index + 1);
        });
    }

    /* --- Musik latar ------------------------------------------------------ */
    function initSound() {
        const btn = $("[data-sound-toggle]");
        const audio = $("#bgm");
        if (!btn || !audio) return;
        audio.volume = 0.35;
        const sync = () => {
            const playing = !audio.paused;
            btn.setAttribute("aria-pressed", String(playing));
            btn.setAttribute("aria-label", playing ? "Matikan musik latar" : "Nyalakan musik latar");
            btn.querySelector("[data-sound-label]").textContent = playing ? "Matikan musik" : "Nyalakan musik";
        };
        audio.addEventListener("play", sync);
        audio.addEventListener("pause", sync);
        btn.addEventListener("click", () => {
            if (audio.paused) audio.play().then(sync).catch(() => toast("Browser memblokir pemutaran audio.", "error"));
            else { audio.pause(); sync(); }
        });
        sync();
    }

    /* --- Papan ketersediaan PC ------------------------------------------- */
    function initBoards() {
        const boards = $$("[data-board]");
        if (!boards.length) return;
        let paused = false;

        // data-used = jumlah PC yang sedang terpakai (bukan pecahan).
        const state = boards.map((el) => {
            const total = Number(el.dataset.total) || 10;
            const used = Number(el.dataset.used);
            return {
                el,
                total,
                used: Number.isFinite(used) ? Math.min(total, Math.max(0, used)) : Math.round(total * .4),
                updated: new Date()
            };
        });

        const render = () => {
            state.forEach((b) => {
                const free = Math.max(0, b.total - b.used);
                $("[data-board-free]", b.el).textContent = free;
                $("[data-board-total]", b.el).textContent = b.total;
                $("[data-board-fill]", b.el).style.width = `${Math.round((b.used / b.total) * 100)}%`;
                $("[data-board-status]", b.el).textContent =
                    free === 0 ? "Penuh - ada daftar tunggu" : free <= 3 ? "Hampir penuh" : "Tersedia";
                $("[data-board-time]", b.el).textContent =
                    b.updated.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
            });
        };

        const tick = () => {
            if (paused) return;
            state.forEach((b) => {
                const shift = Math.random() < .5 ? -1 : 1;
                const delta = shift * (Math.random() < .3 ? 2 : 1);
                b.used = Math.min(b.total, Math.max(0, b.used + delta));
                b.updated = new Date();
            });
            render();
        };

        document.addEventListener("visibilitychange", () => { paused = document.hidden; });
        const refresh = $("[data-board-refresh]");
        if (refresh) refresh.addEventListener("click", () => { tick(); toast("Status PC diperbarui."); });
        render();
        setInterval(tick, 5000);
    }

    /* --- Filter fasilitas ------------------------------------------------- */
    function initFilter() {
        const chips = $$("[data-filter]");
        const items = $$("[data-kategori]");
        if (!chips.length || !items.length) return;
        chips.forEach((chip) => chip.addEventListener("click", () => {
            const value = chip.dataset.filter;
            chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
            items.forEach((item) => {
                const match = value === "semua" || item.dataset.kategori === value;
                item.hidden = !match;
            });
        }));
    }

    /* --- Formulir pendaftaran -------------------------------------------- */
    const RULES = {
        nama: (v) => v.trim().length >= 3 || "Nama minimal 3 karakter.",
        hp: (v) => /^(\+62|62|0)8[1-9][0-9]{6,11}$/.test(v.replace(/[\s-]/g, "")) || "Nomor HP tidak valid (contoh: 081234567890).",
        email: (v) => !v.trim() || /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()) || "Format email tidak valid.",
        paket: (v) => Boolean(v) || "Pilih paket terlebih dahulu.",
        pc: (v) => (Number(v) >= 1 && Number(v) <= 10) || "Jumlah PC harus 1 sampai 10.",
        setuju: (_, el) => el.checked || "Centang persetujuan sebelum mengirim."
    };

    function initForm() {
        const form = $("#form-member");
        if (!form) return;

        const select = form.paket;
        Object.entries(PRICE).forEach(([kelas, jamMap]) => {
            const group = document.createElement("optgroup");
            group.label = KELAS_LABEL[kelas];
            Object.entries(jamMap).forEach(([jam, harga]) => {
                group.append(new Option(`${jam} jam - ${rupiah(harga)}`, `${kelas}|${jam}`));
            });
            select.append(group);
        });

        const totalEl = $("#form-total");
        const card = $("#member-card");
        const history = $("#member-history");

        const readForm = () => {
            const [kelas, jam] = (form.paket.value || "|").split("|");
            return {
                nama: form.nama.value.trim(),
                hp: form.hp.value.trim(),
                email: form.email.value.trim(),
                kelas, jam: Number(jam) || 0,
                pc: Number(form.pc.value) || 1,
                catatan: form.catatan.value.trim()
            };
        };

        const renderTotal = () => {
            const d = readForm();
            if (!d.kelas || !d.jam) { totalEl.textContent = rupiah(0); return; }
            totalEl.textContent = rupiah(hitungBiaya({ ...d, jumlah: d.pc, member: false }).total);
        };

        // Prefill dari kalkulator: pendaftaran.html?paket=vip&jam=3&pc=2
        const params = new URLSearchParams(location.search);
        if (params.get("paket") && params.get("jam")) {
            const value = `${params.get("paket")}|${params.get("jam")}`;
            if ($(`option[value="${value}"]`, select)) select.value = value;
            if (params.get("pc")) form.pc.value = String(Math.min(10, Math.max(1, Number(params.get("pc")))));
        }

        const setError = (name, message) => {
            const field = form[name];
            const slot = $(`#error-${name}`);
            if (slot) slot.textContent = message || "";
            if (field && field.setAttribute) field.setAttribute("aria-invalid", String(Boolean(message)));
            return !message;
        };

        const validateField = (name) => {
            const field = form[name];
            if (!field || !RULES[name]) return true;
            const result = RULES[name](field.value, field);
            return setError(name, result === true ? "" : result);
        };

        Object.keys(RULES).forEach((name) => {
            const field = form[name];
            if (!field) return;
            const event = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "blur";
            field.addEventListener(event, () => validateField(name));
            field.addEventListener("input", () => { if (field.getAttribute("aria-invalid") === "true") validateField(name); });
        });

        form.addEventListener("input", renderTotal);
        form.addEventListener("change", renderTotal);

        function renderHistory() {
            if (!history) return;
            const list = store.get(KEY.members, []);
            if (!list.length) {
                history.innerHTML = '<li>Belum ada pendaftaran di perangkat ini.</li>';
                return;
            }
            history.innerHTML = list.slice(-4).reverse().map((m) => {
                const short = m.nama.split(" ")[0];
                return `<li><span>${short} • ${KELAS_LABEL[m.kelas]} ${m.jam} jam</span><span>${m.id}</span></li>`;
            }).join("");
        }

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const valid = Object.keys(RULES).filter((name) => !validateField(name));
            if (valid.length) {
                toast("Periksa kembali data yang ditandai.", "error");
                form[valid[0]].focus();
                return;
            }
            const d = readForm();
            const biaya = hitungBiaya({ ...d, jumlah: d.pc, member: false });
            const member = {
                ...d,
                id: "WR-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
                total: biaya.total,
                waktu: new Date().toISOString()
            };
            const list = store.get(KEY.members, []);
            list.push(member);
            store.set(KEY.members, list.slice(-20));

            $("#mc-nama").textContent = d.nama;
            $("#mc-id").textContent = member.id;
            $("#mc-kelas").textContent = `${KELAS_LABEL[d.kelas]} ${d.jam} jam`;
            $("#mc-pc").textContent = d.pc + " PC";
            $("#mc-total").textContent = rupiah(biaya.total);
            $("#mc-waktu").textContent = new Date().toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" });
            card.hidden = false;
            card.scrollIntoView({ behavior: "smooth", block: "nearest" });

            const wa = $("#form-wa");
            if (wa) {
                wa.href = waBaseHref(
                    `${KELAS_LABEL[d.kelas]} ${d.jam} jam untuk ${d.pc} PC (${member.id})`);
            }
            form.reset();
            renderTotal();
            renderHistory();
            toast(`Pendaftaran berhasil. ID member ${member.id}`, "ok");
        });

        $("#member-reset")?.addEventListener("click", () => {
            store.set(KEY.members, []);
            card.hidden = true;
            renderHistory();
            toast("Data pendaftaran di perangkat ini dihapus.");
        });

        renderTotal();
        renderHistory();
    }

    /* --- Boot ------------------------------------------------------------- */
    document.addEventListener("DOMContentLoaded", () => {
        initTheme();
        initNav();
        markActiveLink();
        initYear();
        initReveal();
        initKalkulator();
        initModals();
        initSound();
        initBoards();
        initFilter();
        initForm();
    });
})();
