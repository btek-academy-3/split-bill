// Mengambil elemen dari HTML
const formPeserta = document.getElementById("formPeserta");
const namaPeserta = document.getElementById("namaPeserta");
const daftarPeserta = document.getElementById("daftarPeserta");

const formMenu = document.getElementById("formMenu");
const namaMenu = document.getElementById("namaMenu");
const hargaMenu = document.getElementById("hargaMenu");
const jumlahMenu = document.getElementById("jumlahMenu");
const pilihanPesertaMenu = document.getElementById("pilihanPesertaMenu");

const daftarMenu = document.getElementById("daftarMenu");
const totalTagihan = document.getElementById("totalTagihan");

const tombolHitung = document.getElementById("tombolHitung");
const daftarHasil = document.getElementById("daftarHasil");
const tombolReset = document.getElementById("tombolReset");

// Menyimpan data peserta dan menu
let peserta = [];
let menu = [];
let counterPeserta = 0;

// Format angka menjadi Rupiah
function formatRupiah(angka) {
    return "Rp" + Math.round(angka).toLocaleString("id-ID");
}

// Menambahkan peserta
formPeserta.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = namaPeserta.value.trim();

    if (nama === "") {
        alert("Nama peserta harus diisi!");
        return;
    }

    // Memeriksa nama peserta yang sama
    const namaSudahAda = peserta.some(function(item) {
        return item.toLowerCase() === nama.toLowerCase();
    });

    if (namaSudahAda) {
        alert("Nama peserta sudah ada!");
        return;
    }

    if (peserta.length === 0) {
        pilihanPesertaMenu.innerHTML = "";
    }

    peserta.push(nama);
    counterPeserta += 1;

    // Menampilkan peserta
    const item = document.createElement("p");
    item.textContent = nama;
    daftarPeserta.appendChild(item);

    // Membuat pilihan peserta menggunakan checkbox
    const wrapper = document.createElement("div");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "pesertaMenu";
    checkbox.value = nama;
    checkbox.id = "peserta-" + counterPeserta;

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = nama;

    wrapper.appendChild(checkbox);
    wrapper.appendChild(label);
    pilihanPesertaMenu.appendChild(wrapper);

    namaPeserta.value = "";
});

// Menambahkan menu
formMenu.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = namaMenu.value.trim();
    const harga = Number(hargaMenu.value);
    const jumlah = Number(jumlahMenu.value);

    // Memeriksa kelengkapan data
    if (nama === "") {
        alert("Nama menu harus diisi!");
        return;
    }

    if (!Number.isInteger(harga) || harga <= 0) {
        alert("Harga harus berupa angka lebih dari 0!");
        return;
    }

    if (!Number.isInteger(jumlah) || jumlah <= 0) {
        alert("Jumlah harus berupa angka lebih dari 0!");
        return;
    }

    if (peserta.length === 0) {
        alert("Tambahkan peserta terlebih dahulu!");
        return;
    }

    // Mengambil semua peserta yang dicentang
    const pesertaTerpilih = Array.from(
        document.querySelectorAll('input[name="pesertaMenu"]:checked')
    ).map(function(cb) {
        return cb.value;
    });

    if (pesertaTerpilih.length === 0) {
        alert("Pilih minimal satu peserta terlebih dahulu!");
        return;
    }

    // Menyimpan data menu dengan array pemesan
    menu.push({
        nama: nama,
        harga: harga,
        jumlah: jumlah,
        pemesan: pesertaTerpilih
    });

    // Mengosongkan input menu dan centang checkbox
    namaMenu.value = "";
    hargaMenu.value = "";
    jumlahMenu.value = "1";

    document.querySelectorAll('input[name="pesertaMenu"]:checked')
        .forEach(function(cb) {
            cb.checked = false;
        });

    tampilkanMenu();
});

// Menampilkan daftar menu
function tampilkanMenu() {
    daftarMenu.innerHTML = "";

    let total = 0;

    menu.forEach(function(item) {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        const baris = document.createElement("p");
        baris.textContent =
            item.nama + " - " +
            formatRupiah(item.harga) + " x " +
            item.jumlah + " = " +
            formatRupiah(subtotal) +
            " (Pesanan: " + item.pemesan.join(", ") + ")";

        daftarMenu.appendChild(baris);
    });

    totalTagihan.textContent = formatRupiah(total);
}

// Menghitung tagihan setiap peserta (termasuk patungan)
tombolHitung.addEventListener("click", function() {
    if (peserta.length === 0) {
        alert("Belum ada peserta!");
        return;
    }

    if (menu.length === 0) {
        alert("Belum ada menu yang ditambahkan!");
        return;
    }

    const tagihanPeserta = {};
    peserta.forEach(function(nama) {
        tagihanPeserta[nama] = 0;
    });

    menu.forEach(function(item) {
        const subtotal = item.harga * item.jumlah;
        const jumlahPemesan = item.pemesan.length;

        const bagianDasar = Math.floor(subtotal / jumlahPemesan);
        const sisaRupiah = subtotal % jumlahPemesan;

        item.pemesan.forEach(function(nama, index) {
            if (Object.prototype.hasOwnProperty.call(tagihanPeserta, nama)) {
                tagihanPeserta[nama] += bagianDasar + (index < sisaRupiah ? 1 : 0);
            }
        });
    });

    daftarHasil.innerHTML = "";

    peserta.forEach(function(nama) {
        const hasil = document.createElement("p");
        hasil.textContent =
            nama + " harus membayar " +
            formatRupiah(tagihanPeserta[nama]);

        daftarHasil.appendChild(hasil);
    });
});

// Mengatur ulang semua data
tombolReset.addEventListener("click", function() {
    const konfirmasi = confirm(
        "Apakah kamu yakin ingin menghapus semua data?"
    );

    if (!konfirmasi) {
        return;
    }

    peserta = [];
    menu = [];
    counterPeserta = 0;

    daftarPeserta.innerHTML = "";
    pilihanPesertaMenu.innerHTML =
        "<p>Tambahkan peserta terlebih dahulu.</p>";

    daftarMenu.innerHTML = "";
    daftarHasil.innerHTML = "";

    totalTagihan.textContent = "Rp0";

    namaPeserta.value = "";
    namaMenu.value = "";
    hargaMenu.value = "";
    jumlahMenu.value = "1";

    alert("Semua data berhasil direset!");
});