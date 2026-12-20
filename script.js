
// Mengambil elemen dari HTML
const formPeserta = document.getElementById("formPeserta");
const namaPeserta = document.getElementById("namaPeserta");
const tombolTambahPeserta = document.getElementById("tombolTambahPeserta");
const daftarPeserta = document.getElementById("daftarPeserta");

const formMenu = document.getElementById("formMenu");
const namaMenu = document.getElementById("namaMenu");
const hargaMenu = document.getElementById("hargaMenu");
const jumlahMenu = document.getElementById("jumlahMenu");
const tombolTambahMenu = document.getElementById("tombolTambahMenu");
const pilihanPesertaMenu = document.getElementById("pilihanPesertaMenu");

const bagianPesanan = document.getElementById("bagianPesanan");
const daftarMenu = document.getElementById("daftarMenu");
const totalTagihan = document.getElementById("totalTagihan");

const tombolHitung = document.getElementById("tombolHitung");
const daftarHasil = document.getElementById("daftarHasil");
const tombolReset = document.getElementById("tombolReset");

// Menyimpan data peserta dan menu
let peserta = [];
let menu = [];

// Format angka menjadi Rupiah
function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// Menambahkan peserta
formPeserta.addEventListener("submit", function(event) {
    event.preventDefault();

    let nama = namaPeserta.value.trim();

    if (nama === "") {
        alert("Nama peserta harus diisi!");
        return;
    }

    // Memeriksa nama yang sama
    if (peserta.includes(nama)) {
        alert("Nama peserta sudah ada!");
        return;
    }

    peserta.push(nama);

    // Menampilkan peserta
    let item = document.createElement("li");
    item.textContent = nama;
    daftarPeserta.appendChild(item);

    // Menambahkan peserta ke pilihan menu
    let pilihan = document.createElement("option");
    pilihan.value = nama;
    pilihan.textContent = nama;
    pilihanPesertaMenu.appendChild(pilihan);

    namaPeserta.value = "";
});

// Menambahkan menu
formMenu.addEventListener("submit", function(event) {
    event.preventDefault();

    let nama = namaMenu.value.trim();
    let harga = Number(hargaMenu.value);
    let jumlah = Number(jumlahMenu.value);
    let pemesan = pilihanPesertaMenu.value;

    if (nama === "" || harga <= 0 || jumlah <= 0 ||
        !Number.isInteger(harga) || !Number.isInteger(jumlah)) {
        alert("Masukkan nama, harga, dan jumlah dengan benar!");
        return;
    }

    if (peserta.length === 0) {
        alert("Tambahkan peserta terlebih dahulu!");
        return;
    }

    if (pemesan === "") {
        alert("Pilih peserta terlebih dahulu!");
        return;
    }

    // Menyimpan menu
    menu.push({
        nama: nama,
        harga: harga,
        jumlah: jumlah,
        pemesan: pemesan
    });

    namaMenu.value = "";
    hargaMenu.value = "";
    jumlahMenu.value = "";

    tampilkanMenu();
});

// Menampilkan daftar menu
function tampilkanMenu() {
    daftarMenu.innerHTML = "";

    let total = 0;

    menu.forEach(function(item) {
        let subtotal = item.harga * item.jumlah;
        total += subtotal;

        let baris = document.createElement("li");
        baris.textContent =
            item.nama + " - " +
            formatRupiah(item.harga) + " x " +
            item.jumlah + " (" + item.pemesan + ")";

        daftarMenu.appendChild(baris);
    });

    totalTagihan.textContent = formatRupiah(total);
}

// Menghitung tagihan setiap peserta
tombolHitung.addEventListener("click", function() {
    if (peserta.length === 0) {
        alert("Belum ada peserta!");
        return;
    }

    if (menu.length === 0) {
        alert("Belum ada menu yang ditambahkan!");
        return;
    }

    daftarHasil.innerHTML = "";

    peserta.forEach(function(nama) {
        let totalPeserta = 0;

        menu.forEach(function(item) {
            if (item.pemesan === nama) {
                totalPeserta += item.harga * item.jumlah;
            }
        });

        let hasil = document.createElement("li");
        hasil.textContent = nama + " harus membayar " +
            formatRupiah(totalPeserta);

        daftarHasil.appendChild(hasil);
    });
});

// Mengatur ulang semua data
tombolReset.addEventListener("click", function() {
    peserta = [];
    menu = [];

    daftarPeserta.innerHTML = "";
    pilihanPesertaMenu.innerHTML = "";
    daftarMenu.innerHTML = "";
    daftarHasil.innerHTML = "";

    totalTagihan.textContent = "Rp0";

    namaPeserta.value = "";
    namaMenu.value = "";
    hargaMenu.value = "";
    jumlahMenu.value = "";

    alert("Semua data berhasil direset!");
});
