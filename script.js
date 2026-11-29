/* ==========================================================================
   Warnet 100T — interaksi (vanilla JS, tanpa dependensi)
   Dunia: kartu cetak. Angka selalu tabular, lubang selalu dihitung.
   ========================================================================== */
(() => {
    "use strict";

    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
    const rupiah = (n) => "Rp" + Number(n).toLocaleString("id-ID");
    const WA = "https://wa.me/6281200001000";

    /* Tarif untuk <select> di formulir. Samakan dengan data-harga pada baris
       tarif di index.html — baris itulah sumber tampilan harganya. */
    const PRICE = {
        reguler: { 1: 5000, 3: 12000, 6: 20000 },
        vip: { 1: 8000, 3: 20000, 6: 35000 }
    };
    const KELAS = { reguler: "Reguler", vip: "VIP" };
    const DISKON_MEMBER = 0.10;
    const AMBANG_RAMAI = 100000;
    const DISKON_RAMAI = 0.05;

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

    const KEY = { cahaya: "warnet100t:cahaya", kartu: "warnet100t:kartu" };

    /* --- Pesan singkat ----------------------------------------------------- */
    let pesanTimer;
    function pesan(teks, jenis = "ok") {
        const el = $("#pesan");
        if (!el) return;
        el.textContent = teks;
        el.dataset.jenis = jenis;
        el.classList.add("tampil");
        clearTimeout(pesanTimer);
        pesanTimer = setTimeout(() => el.classList.remove("tampil"), 4200);
    }

    function waHref(teks) {
        const url = new URL(WA);
        url.searchParams.set("text", teks);
        return url.href;
    }

    /* --- Lampu meja: siang / malam ---------------------------------------- */
    function initCahaya() {
        const btn = $("[data-cahaya-toggle]");
        const apply = (mode) => {
            document.documentElement.dataset.cahaya = mode;
            const gelap = mode === "malam";
            const meta = $('meta[name="theme-color"]');
            if (meta) meta.content = gelap ? "#14110d" : "#efe4cf";
            if (!btn) return;
            btn.setAttribute("aria-pressed", String(gelap));
            btn.setAttribute("aria-label", gelap ? "Matikan lampu meja (mode siang)" : "Nyalakan lampu meja (mode malam)");
            const label = btn.querySelector("[data-cahaya-label]");
            if (label) label.textContent = gelap ? "Lampu mati" : "Lampu meja";
        };
        apply(document.documentElement.dataset.cahaya || store.get(KEY.cahaya) || "siang");
        if (!btn) return;
        btn.addEventListener("click", () => {
            const next = document.documentElement.dataset.cahaya === "malam" ? "siang" : "malam";
            apply(next);
            store.set(KEY.cahaya, next);
        });
    }

    /* --- Navigasi ---------------------------------------------------------- */
    function initNav() {
        const nav = $("#menu");
        const toggle = $("[data-nav-toggle]");
        if (!nav || !toggle) return;
        const setOpen = (open) => {
            nav.classList.toggle("buka", open);
            toggle.setAttribute("aria-expanded", String(open));
        };
        toggle.addEventListener("click", () => setOpen(!nav.classList.contains("buka")));
        nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
        document.addEventListener("click", (e) => {
            if (!nav.classList.contains("buka")) return;
            if (!e.target.closest("#menu") && !e.target.closest("[data-nav-toggle]")) setOpen(false);
        });
    }

    function tandaiNav() {
        const current = location.pathname.split("/").pop() || "index.html";
        $$(".medan").forEach((link) => {
            const target = (link.getAttribute("href") || "").split("#")[0];
            if (target === current) link.setAttribute("aria-current", "page");
        });
    }

    function initTahun() {
        const tahun = new Date().getFullYear();
        $$("[data-tahun]").forEach((el) => { el.textContent = tahun; });
    }

    /* --- Data tarif dari baris di halaman --------------------------------- */
    function daftarPaket() {
        const rows = $$("[data-paket-card]");
        if (rows.length) {
            return rows.map((row) => ({
                kelas: row.dataset.kelas,
                jam: Number(row.dataset.jam),
                harga: Number(row.dataset.harga)
            }));
        }
        return Object.entries(PRICE).flatMap(([kelas, jamMap]) =>
            Object.entries(jamMap).map(([jam, harga]) => ({ kelas, jam: Number(jam), harga })));
    }

    function hitungBiaya({ harga, jumlah, member }) {
        const tarif = Number(harga) || 0;
        // Harga paket sudah mencakup durasinya: "3 jam Rp12.000" berarti
        // Rp12.000 per PC, bukan Rp12.000 × 3. Tidak ada pajak/biaya lain.
        const subtotal = tarif * jumlah;
        const potonganMember = member ? Math.round(subtotal * DISKON_MEMBER) : 0;
        const potonganRamai = subtotal >= AMBANG_RAMAI ? Math.round(subtotal * DISKON_RAMAI) : 0;
        return {
            tarif,
            subtotal,
            potonganMember,
            potonganRamai,
            total: Math.max(0, subtotal - potonganMember - potonganRamai)
        };
    }

    function isiPilihanDurasi(select) {
        const placeholder = select.querySelector("option") || new Option("Pilih durasi", "");
        select.innerHTML = "";
        select.append(placeholder);
        daftarPaket()
            .sort((a, b) => a.jam - b.jam || a.kelas.localeCompare(b.kelas))
            .forEach((p) => select.append(new Option(`${KELAS[p.kelas]} · ${p.jam} jam`, `${p.kelas}|${p.jam}`)));
    }

    function barisNota(container, baris) {
        container.innerHTML = baris.map((b) => {
            const kelas = b.diskon ? "angka diskon" : "angka";
            const lagi = b.diskon ? ' class="diskon"' : "";
            return `<li${lagi}><span>${b.label}</span><i class="titik" aria-hidden="true"></i><span class="${kelas}">${b.nilai}</span></li>`;
        }).join("");
    }

    /* --- Kalkulator -------------------------------------------------------- */
    function initKalkulator() {
        const form = $("#kalkulator");
        if (!form) return;
        const select = form.elements.namedItem("durasi");
        const jumlah = form.elements.namedItem("jumlah");
        const member = form.elements.namedItem("member");
        const baris = $("#baris-hitung");
        const total = $("#total-hitung");
        const wa = $("#wa-hitung");
        const paket = daftarPaket();
        isiPilihanDurasi(select);

        const render = () => {
            const [kelas, jamTeks] = (select.value || "|").split("|");
            const jam = Number(jamTeks) || 0;
            const pc = Math.min(10, Math.max(1, Number(jumlah.value) || 1));
            const harga = (paket.find((p) => p.kelas === kelas && p.jam === jam) || {}).harga;
            if (!kelas || !jam || harga === undefined) {
                barisNota(baris, [{ label: "Pilih durasi untuk mencetak nota.", nilai: "—" }]);
                total.textContent = rupiah(0);
                return;
            }
            const r = hitungBiaya({ harga, jumlah: pc, member: member.checked });
            const list = [
                { label: `Paket ${KELAS[kelas]} ${jam} jam`, nilai: rupiah(r.tarif) },
                { label: `${pc} PC`, nilai: rupiah(r.subtotal) }
            ];
            if (r.potonganMember) list.push({ label: "Potongan member 10%", nilai: "−" + rupiah(r.potonganMember), diskon: true });
            if (r.potonganRamai) list.push({ label: "Potongan ramai 5%", nilai: "−" + rupiah(r.potonganRamai), diskon: true });
            barisNota(baris, list);
            total.textContent = rupiah(r.total);
            if (wa) {
                wa.href = waHref(`Halo Warnet 100T, saya mau pesan ${KELAS[kelas]} ${jam} jam untuk ${pc} PC. Estimasi ${rupiah(r.total)}.`);
            }
        };

        form.addEventListener("input", render);
        form.addEventListener("change", render);
        render();
    }

    /* --- Lubang punch ------------------------------------------------------ */
    function lubang(container, total, terpakai) {
        $$(".lubang", container).forEach((el) => el.remove());
        const frag = document.createDocumentFragment();
        for (let i = 0; i < total; i += 1) {
            const sel = document.createElement("span");
            sel.className = "lubang";
            if (i < terpakai) sel.dataset.terpakai = "true";
            frag.append(sel);
        }
        container.append(frag);
    }

    /* --- Papan ketersediaan ------------------------------------------------ */
    function initPapan() {
        const papan = $$("[data-papan]");
        if (!papan.length) return;
        let jeda = false;

        const state = papan.map((el) => {
            const total = Number(el.dataset.total) || 10;
            const terpakai = Number(el.dataset.terpakai);
            return {
                el,
                total,
                terpakai: Number.isFinite(terpakai) ? Math.min(total, Math.max(0, terpakai)) : Math.round(total * .4),
                waktu: new Date()
            };
        });

        const render = () => {
            state.forEach((p) => {
                const kosong = Math.max(0, p.total - p.terpakai);
                $("[data-papan-kosong]", p.el).textContent = kosong;
                $("[data-papan-total]", p.el).textContent = p.total;
                const status = kosong === 0 ? "Penuh" : kosong <= 3 ? "Hampir penuh" : "Tersedia";
                $("[data-papan-status]", p.el).textContent = status;
                $("[data-papan-waktu]", p.el).textContent =
                    p.waktu.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
                lubang($("[data-papan-lubang]", p.el), p.total, p.terpakai);
            });
        };

        const geser = () => {
            if (jeda) return;
            state.forEach((p) => {
                const delta = (Math.random() < .5 ? -1 : 1) * (Math.random() < .3 ? 2 : 1);
                p.terpakai = Math.min(p.total, Math.max(0, p.terpakai + delta));
                p.waktu = new Date();
            });
            render();
        };

        document.addEventListener("visibilitychange", () => { jeda = document.hidden; });
        const segar = $("[data-papan-segar]");
        if (segar) segar.addEventListener("click", () => { geser(); pesan("Lubang diperbarui."); });
        render();
        setInterval(geser, 5000);
    }

    /* --- Saring fasilitas -------------------------------------------------- */
    function initSaring() {
        const tab = $$("[data-saring]");
        const baris = $$("[data-kategori]");
        if (!tab.length || !baris.length) return;
        tab.forEach((tombol) => tombol.addEventListener("click", () => {
            const nilai = tombol.dataset.saring;
            tab.forEach((t) => t.setAttribute("aria-pressed", String(t === tombol)));
            baris.forEach((b) => { b.hidden = !(nilai === "semua" || b.dataset.kategori === nilai); });
        }));
    }

    /* --- Tirai foto / video ------------------------------------------------ */
    function initTirai() {
        const tirai = $("#tirai");
        if (!tirai) return;
        const isi = $("#tirai-isi");
        const ket = $("#tirai-ket");
        const panel = $(".tirai__panel", tirai);
        const nav = $(".tirai__nav", tirai);
        let galeri = [];
        let posisi = 0;
        let asal = null;

        const tutup = () => {
            tirai.hidden = true;
            document.body.style.overflow = "";
            const video = panel.querySelector("video");
            if (video) video.pause();
            isi.innerHTML = "";
            if (asal) asal.focus();
        };
        const buka = () => {
            tirai.hidden = false;
            document.body.style.overflow = "hidden";
            const x = $(".tirai__tutup", tirai);
            if (x) x.focus();
        };
        const tampil = (i) => {
            posisi = (i + galeri.length) % galeri.length;
            const item = galeri[posisi];
            isi.innerHTML = "";
            if (item.video) {
                const video = document.createElement("video");
                video.src = item.video;
                video.controls = true;
                video.autoplay = true;
                video.playsInline = true;
                isi.append(video);
                nav.hidden = true;
            } else {
                const img = document.createElement("img");
                img.src = item.foto;
                img.alt = item.alt;
                isi.append(img);
                nav.hidden = galeri.length < 2;
            }
            ket.textContent = item.ket;
        };

        document.addEventListener("click", (e) => {
            const foto = e.target.closest("[data-foto]");
            const video = e.target.closest("[data-video]");
            if (foto) {
                const semua = $$("[data-foto]");
                galeri = semua.map((el) => ({
                    foto: el.dataset.foto,
                    ket: el.dataset.ket || "",
                    alt: el.querySelector("img") ? el.querySelector("img").alt : ""
                }));
                asal = foto;
                tampil(semua.indexOf(foto));
                buka();
            } else if (video) {
                galeri = [{ video: video.dataset.video, ket: video.dataset.ket || "" }];
                asal = video;
                tampil(0);
                buka();
            }
        });

        tirai.addEventListener("click", (e) => { if (e.target.closest("[data-tirai-close]")) tutup(); });
        const mundur = $("[data-tirai-mundur]", tirai);
        const maju = $("[data-tirai-maju]", tirai);
        if (mundur) mundur.addEventListener("click", () => tampil(posisi - 1));
        if (maju) maju.addEventListener("click", () => tampil(posisi + 1));
        document.addEventListener("keydown", (e) => {
            if (tirai.hidden) return;
            if (e.key === "Escape") tutup();
            if (e.key === "ArrowLeft" && galeri.length > 1) tampil(posisi - 1);
            if (e.key === "ArrowRight" && galeri.length > 1) tampil(posisi + 1);
        });
    }

    /* --- Musik latar ------------------------------------------------------- */
    function initMusik() {
        const btn = $("[data-sound-toggle]");
        const audio = $("#bgm");
        if (!btn || !audio) return;
        audio.volume = 0.3;
        const label = (terbuka) => {
            btn.setAttribute("aria-pressed", String(terbuka));
            btn.setAttribute("aria-label", terbuka ? "Matikan musik latar" : "Nyalakan musik latar");
            const span = btn.querySelector("[data-sound-label]");
            if (span) span.textContent = terbuka ? "Musik mati" : "Musik";
        };
        audio.addEventListener("play", () => label(true));
        audio.addEventListener("pause", () => label(false));
        btn.addEventListener("click", () => {
            if (audio.paused) {
                audio.play().then(() => label(true)).catch(() => pesan("Browser memblokir audio.", "galat"));
            } else {
                audio.pause();
                label(false);
            }
        });
        label(false);
    }

    /* --- Formulir dan kartu cetak ----------------------------------------- */
    const ATURAN = {
        nama: (v) => v.trim().length >= 3 || "Nama minimal 3 karakter.",
        hp: (v) => /^(\+62|62|0)8[1-9][0-9]{6,11}$/.test(v.replace(/[\s-]/g, "")) || "Nomor HP belum benar, mis. 081234567890.",
        email: (v) => !v.trim() || /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim()) || "Format email belum benar.",
        paket: (v) => Boolean(v) || "Pilih paket dulu.",
        pc: (v) => (Number(v) >= 1 && Number(v) <= 10) || "Jumlah PC 1 sampai 10.",
        setuju: (_, el) => el.checked || "Centang persetujuan sebelum mencetak."
    };

    function initForm() {
        const form = $("#form-member");
        if (!form) return;

        const select = form.elements.namedItem("paket");
        Object.entries(PRICE).forEach(([kelas, jamMap]) => {
            const grup = document.createElement("optgroup");
            grup.label = KELAS[kelas];
            Object.entries(jamMap).forEach(([jam, harga]) => {
                grup.append(new Option(`${jam} jam · ${rupiah(harga)}`, `${kelas}|${jam}`));
            });
            select.append(grup);
        });

        const totalEl = $("#total-form");
        const kartu = $("#kartu-member");
        const riwayat = $("#riwayat");
        const lubangKartu = $("#km-lubang");

        const baca = () => {
            const [kelas, jam] = (select.value || "|").split("|");
            return {
                nama: form.elements.namedItem("nama").value.trim(),
                hp: form.elements.namedItem("hp").value.trim(),
                email: form.elements.namedItem("email").value.trim(),
                kelas,
                jam: Number(jam) || 0,
                pc: Number(form.elements.namedItem("pc").value) || 1,
                catatan: form.elements.namedItem("catatan").value.trim()
            };
        };

        const tarifUntuk = (kelas, jam) => (PRICE[kelas] || {})[jam] || 0;

        const renderTotal = () => {
            const d = baca();
            if (!d.kelas || !d.jam) { totalEl.textContent = rupiah(0); return; }
            totalEl.textContent = rupiah(hitungBiaya({ harga: tarifUntuk(d.kelas, d.jam), jumlah: d.pc, member: false }).total);
        };

        const params = new URLSearchParams(location.search);
        if (params.get("paket") && params.get("jam")) {
            const nilai = `${params.get("paket")}|${params.get("jam")}`;
            if ($(`option[value="${nilai}"]`, select)) select.value = nilai;
            if (params.get("pc")) form.elements.namedItem("pc").value = String(Math.min(10, Math.max(1, Number(params.get("pc")))));
        }

        const setGalat = (name, teks) => {
            const el = form.elements.namedItem(name);
            const slot = $(`#galat-${name}`);
            if (slot) slot.textContent = teks || "";
            if (el && el.setAttribute) el.setAttribute("aria-invalid", String(Boolean(teks)));
            return !teks;
        };

        const cek = (name) => {
            const el = form.elements.namedItem(name);
            if (!el || !ATURAN[name]) return true;
            const hasil = ATURAN[name](el.value, el);
            return setGalat(name, hasil === true ? "" : hasil);
        };

        Object.keys(ATURAN).forEach((name) => {
            const el = form.elements.namedItem(name);
            if (!el) return;
            const saat = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "blur";
            el.addEventListener(saat, () => cek(name));
            el.addEventListener("input", () => {
                if (el.getAttribute("aria-invalid") === "true") cek(name);
            });
        });

        form.addEventListener("input", renderTotal);
        form.addEventListener("change", renderTotal);

        const renderRiwayat = () => {
            const daftar = store.get(KEY.kartu, []);
            riwayat.innerHTML = daftar.length
                ? daftar.slice(-4).reverse().map((k) => {
                    const nama = k.nama.split(" ")[0];
                    return `<li><span>${nama} · ${KELAS[k.kelas]} ${k.jam} jam</span><span class="mono">${k.id}</span></li>`;
                }).join("")
                : "<li>Belum ada kartu yang dicetak di perangkat ini.</li>";
        };

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const salah = Object.keys(ATURAN).filter((name) => !cek(name));
            if (salah.length) {
                pesan("Periksa kolom yang ditandai.", "galat");
                const el = form.elements.namedItem(salah[0]);
                if (el) el.focus();
                return;
            }
            const d = baca();
            const biaya = hitungBiaya({ harga: tarifUntuk(d.kelas, d.jam), jumlah: d.pc, member: false });
            const kartuBaru = {
                ...d,
                id: "WR-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
                total: biaya.total,
                waktu: new Date().toISOString()
            };
            const daftar = store.get(KEY.kartu, []);
            daftar.push(kartuBaru);
            store.set(KEY.kartu, daftar.slice(-20));

            $("#km-nama").textContent = d.nama;
            $("#km-seri").textContent = kartuBaru.id;
            $("#km-kelas").textContent = `${KELAS[d.kelas]} · ${d.jam} jam`;
            $("#km-pc").textContent = d.pc + " PC";
            $("#km-total").textContent = rupiah(biaya.total);
            $("#km-waktu").textContent = new Date().toLocaleString("id-ID", { dateStyle: "long", timeStyle: "short" });
            lubang(lubangKartu, 12, Math.min(12, d.jam));
            kartu.hidden = false;
            kartu.scrollIntoView({ behavior: "smooth", block: "nearest" });

            const wa = $("#form-wa");
            if (wa) wa.href = waHref(
                `Halo Warnet 100T, saya ${d.nama} (${kartuBaru.id}) pesan ${KELAS[d.kelas]} ${d.jam} jam untuk ${d.pc} PC. Estimasi ${rupiah(biaya.total)}.`
            );

            form.reset();
            renderTotal();
            renderRiwayat();
            pesan(`Kartu dicetak. Nomor ${kartuBaru.id}.`);
        });

        const hapus = $("#hapus-riwayat");
        if (hapus) hapus.addEventListener("click", () => {
            store.set(KEY.kartu, []);
            kartu.hidden = true;
            renderRiwayat();
            pesan("Data kartu di perangkat ini dihapus.");
        });

        renderTotal();
        renderRiwayat();
    }

    /* --- Boot ------------------------------------------------------------- */
    document.addEventListener("DOMContentLoaded", () => {
        initCahaya();
        initNav();
        tandaiNav();
        initTahun();
        initKalkulator();
        initPapan();
        initSaring();
        initTirai();
        initMusik();
        initForm();
    });
})();