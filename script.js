/* Warnet 100T — JavaScript dasar */

var KELAS = {
    reguler: "Reguler",
    vip: "VIP"
};

/* Harga paket dalam rupiah per PC. Samakan dengan tabel tarif di index.html. */
var PRICE = {
    reguler: { 1: 5000, 3: 12000, 6: 20000 },
    vip: { 1: 8000, 3: 20000, 6: 35000 }
};

var WA = "https://wa.me/6281200001000";
var KEY = "warnet.member";

function $(id) {
    return document.getElementById(id);
}

function rupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

function waLink(teks) {
    return WA + "?text=" + encodeURIComponent(teks);
}

function pesan(teks) {
    var el = $("pesan");
    if (!el) {
        return;
    }
    el.textContent = teks;
    el.className = "pesan tampil";
    setTimeout(function () {
        el.className = "pesan";
    }, 3500);
}

/* Hitung biaya: harga paket dikali jumlah PC, dikurangi diskon. */
function hitungBiaya(harga, jumlah, member) {
    var subtotal = harga * jumlah;
    var diskonMember = member ? Math.round(subtotal * 0.1) : 0;
    var diskonRamai = subtotal >= 100000 ? Math.round(subtotal * 0.05) : 0;
    return {
        subtotal: subtotal,
        diskonMember: diskonMember,
        diskonRamai: diskonRamai,
        total: subtotal - diskonMember - diskonRamai
    };
}

/* Ambil daftar paket dari tabel tarif di halaman. */
function paketDariTabel() {
    var baris = document.querySelectorAll("tr[data-paket]");
    var daftar = [];
    for (var i = 0; i < baris.length; i++) {
        daftar.push({
            kelas: baris[i].getAttribute("data-kelas"),
            jam: parseInt(baris[i].getAttribute("data-jam"), 10),
            harga: parseInt(baris[i].getAttribute("data-harga"), 10)
        });
    }
    return daftar;
}

function cariHarga(kelas, jam) {
    var daftar = paketDariTabel();
    for (var i = 0; i < daftar.length; i++) {
        if (daftar[i].kelas === kelas && daftar[i].jam === jam) {
            return daftar[i].harga;
        }
    }
    if (PRICE[kelas] && PRICE[kelas][jam]) {
        return PRICE[kelas][jam];
    }
    return 0;
}

/* Kalkulator biaya di beranda */
function pasangKalkulator() {
    var form = $("form-hitung");
    var select = $("durasi");
    if (!form || !select) {
        return;
    }

    var daftar = paketDariTabel();
    for (var i = 0; i < daftar.length; i++) {
        var opsi = document.createElement("option");
        opsi.value = daftar[i].kelas + "|" + daftar[i].jam;
        opsi.textContent = KELAS[daftar[i].kelas] + " — " + daftar[i].jam + " jam";
        select.appendChild(opsi);
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var nilai = select.value.split("|");
        var kelas = nilai[0];
        var jam = parseInt(nilai[1], 10) || 0;
        var jumlah = parseInt($("jumlah").value, 10) || 1;
        var member = $("member").checked;
        var hasil = $("hasil");

        if (!kelas || !jam) {
            hasil.innerHTML = '<p class="ket">Pilih durasi dulu, lalu tekan Hitung.</p>';
            return;
        }

        var harga = cariHarga(kelas, jam);
        var biaya = hitungBiaya(harga, jumlah, member);
        var html = "<ul>";
        html += "<li><span>Paket " + KELAS[kelas] + " " + jam + " jam</span><span>" + rupiah(harga) + "</span></li>";
        html += "<li><span>" + jumlah + " PC</span><span>" + rupiah(biaya.subtotal) + "</span></li>";

        if (biaya.diskonMember > 0) {
            html += "<li><span>Potongan member 10%</span><span>-" + rupiah(biaya.diskonMember) + "</span></li>";
        }
        if (biaya.diskonRamai > 0) {
            html += "<li><span>Potongan ramai 5%</span><span>-" + rupiah(biaya.diskonRamai) + "</span></li>";
        }

        html += "</ul>";
        html += '<p class="baris-total"><span>Total</span><span>' + rupiah(biaya.total) + "</span></p>";
        html += '<p><a class="tombol" target="_blank" rel="noopener" href="' +
            waLink("Halo Warnet 100T, saya mau pesan " + KELAS[kelas] + " " + jam + " jam untuk " + jumlah + " PC. Estimasi " + rupiah(biaya.total) + ".") +
            '">Pesan via WhatsApp</a></p>';

        hasil.innerHTML = html;
    });
}

/* Sisa PC di halaman fasilitas (angka simulasi) */
function pasangKetersediaan() {
    var tombol = $("segar");
    if (!tombol) {
        return;
    }

    function perbarui() {
        var reguler = Math.floor(Math.random() * 21);
        var vip = Math.floor(Math.random() * 11);
        $("sisa-reguler").textContent = "Reguler: " + reguler + " dari 20 PC kosong.";
        $("sisa-vip").textContent = "VIP: " + vip + " dari 10 PC kosong.";
    }

    tombol.addEventListener("click", function () {
        perbarui();
        pesan("Sisa PC diperbarui.");
    });
}

/* Simpan dan baca riwayat pendaftaran di browser */
function bacaRiwayat() {
    try {
        return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch (e) {
        return [];
    }
}

function simpanRiwayat(daftar) {
    try {
        localStorage.setItem(KEY, JSON.stringify(daftar));
    } catch (e) {
        pesan("Browser menolak menyimpan data.");
    }
}

function tampilkanRiwayat() {
    var el = $("riwayat");
    if (!el) {
        return;
    }

    var daftar = bacaRiwayat();
    if (daftar.length === 0) {
        el.innerHTML = "<li>Belum ada pendaftaran.</li>";
        return;
    }

    var html = "";
    var mulai = daftar.length - 5 > 0 ? daftar.length - 5 : 0;
    for (var i = daftar.length - 1; i >= mulai; i--) {
        html += "<li>" + daftar[i].nama + " — " + KELAS[daftar[i].kelas] + " " + daftar[i].jam + " jam — " + daftar[i].nomor + "</li>";
    }
    el.innerHTML = html;
}

/* Formulir pendaftaran member */
function pasangFormulir() {
    var form = $("form-member");
    if (!form) {
        return;
    }

    var select = $("paket");

    for (var kelas in PRICE) {
        var grup = document.createElement("optgroup");
        grup.label = KELAS[kelas];
        for (var jam in PRICE[kelas]) {
            var opsi = document.createElement("option");
            opsi.value = kelas + "|" + jam;
            opsi.textContent = jam + " jam — " + rupiah(PRICE[kelas][jam]);
            grup.appendChild(opsi);
        }
        select.appendChild(grup);
    }

    function tampilkanTotal() {
        var nilai = select.value.split("|");
        var jumlah = parseInt($("pc").value, 10) || 1;
        if (!nilai[0] || !nilai[1] || !PRICE[nilai[0]]) {
            $("total-form").textContent = rupiah(0);
            return;
        }
        $("total-form").textContent = rupiah(hitungBiaya(PRICE[nilai[0]][nilai[1]], jumlah, false).total);
    }

    /* Isi otomatis dari tautan seperti index.html?paket=vip&jam=3&pc=2#daftar */
    var params = new URLSearchParams(window.location.search);
    if (params.get("paket") && params.get("jam") && PRICE[params.get("paket")]) {
        select.value = params.get("paket") + "|" + params.get("jam");
    }
    if (params.get("pc")) {
        $("pc").value = params.get("pc");
    }
    tampilkanTotal();

    form.addEventListener("input", tampilkanTotal);

    function periksa() {
        var benar = true;
        var nama = $("nama").value.trim();
        var hp = $("hp").value.replace(/[\s-]/g, "");
        var email = $("email").value.trim();
        var pc = parseInt($("pc").value, 10);

        if (nama.length < 3) {
            $("error-nama").textContent = "Nama minimal 3 karakter.";
            benar = false;
        } else {
            $("error-nama").textContent = "";
        }

        if (!/^(\+62|62|0)8[1-9][0-9]{6,11}$/.test(hp)) {
            $("error-hp").textContent = "Nomor HP belum benar, mis. 081234567890.";
            benar = false;
        } else {
            $("error-hp").textContent = "";
        }

        if (email !== "" && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) {
            $("error-email").textContent = "Format email belum benar.";
            benar = false;
        } else {
            $("error-email").textContent = "";
        }

        if (!select.value) {
            $("error-paket").textContent = "Pilih paket dulu.";
            benar = false;
        } else {
            $("error-paket").textContent = "";
        }

        if (!(pc >= 1 && pc <= 10)) {
            $("error-pc").textContent = "Jumlah PC 1 sampai 10.";
            benar = false;
        } else {
            $("error-pc").textContent = "";
        }

        if (!$("setuju").checked) {
            $("error-setuju").textContent = "Centang persetujuan dulu.";
            benar = false;
        } else {
            $("error-setuju").textContent = "";
        }

        return benar;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        if (!periksa()) {
            pesan("Periksa kolom yang ditandai.");
            return;
        }

        var nilai = select.value.split("|");
        var jumlah = parseInt($("pc").value, 10);
        var biaya = hitungBiaya(PRICE[nilai[0]][nilai[1]], jumlah, false);
        var data = {
            nama: $("nama").value.trim(),
            hp: $("hp").value.trim(),
            email: $("email").value.trim(),
            kelas: nilai[0],
            jam: parseInt(nilai[1], 10),
            pc: jumlah,
            total: biaya.total,
            nomor: "WR-" + Math.floor(1000 + Math.random() * 9000),
            waktu: new Date().toLocaleString("id-ID")
        };

        var daftar = bacaRiwayat();
        daftar.push(data);
        simpanRiwayat(daftar.slice(-20));

        $("km-nama").textContent = data.nama;
        $("km-nomor").textContent = data.nomor;
        $("km-paket").textContent = KELAS[data.kelas] + " " + data.jam + " jam";
        $("km-pc").textContent = data.pc + " PC";
        $("km-total").textContent = rupiah(data.total);
        $("km-waktu").textContent = data.waktu;
        $("kartu-member").hidden = false;

        $("form-wa").href = waLink("Halo Warnet 100T, saya " + data.nama + " (" + data.nomor + ") pesan " +
            KELAS[data.kelas] + " " + data.jam + " jam untuk " + data.pc + " PC. Estimasi " + rupiah(data.total) + ".");

        form.reset();
        tampilkanTotal();
        tampilkanRiwayat();
        pesan("Pendaftaran terkirim. Nomor member " + data.nomor + ".");
    });

    $("hapus-riwayat").addEventListener("click", function () {
        simpanRiwayat([]);
        $("kartu-member").hidden = true;
        tampilkanRiwayat();
        pesan("Riwayat pendaftaran dihapus.");
    });

    tampilkanRiwayat();
}

/* Tautan "Pilih" di tabel tarif mengisi formulir pendaftaran */
function pasangTombolPilih() {
    var tombol = document.querySelectorAll("a[data-pilih]");
    for (var i = 0; i < tombol.length; i++) {
        tombol[i].addEventListener("click", function () {
            var select = $("paket");
            var form = $("form-member");
            if (select) {
                select.value = this.getAttribute("data-pilih");
            }
            if (form) {
                form.dispatchEvent(new Event("input", { bubbles: true }));
            }
        });
    }
}

document.addEventListener("DOMContentLoaded", function () {
    pasangKalkulator();
    pasangKetersediaan();
    pasangFormulir();
    pasangTombolPilih();
});
