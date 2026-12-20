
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

// Format angka menjadi Rupiah
function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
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

    peserta.push(nama);

    // Menampilkan peserta
    const item = document.createElement("p");
    item.textContent = nama;
    daftarPeserta.appendChild(item);

    // Membuat pilihan peserta menggunakan radio button
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "pesertaMenu";
    radio.value = nama;
    radio.id = "peserta-" + peserta.length;

    const label = document.createElement("label");
    label.htmlFor = radio.id;
    label.textContent = nama;

    pilihanPesertaMenu.appendChild(radio);
    pilihanPesertaMenu.appendChild(label);

    // Memberi jarak antar pilihan
    pilihanPesertaMenu.appendChild(document.createElement("br"));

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

    // Mengambil peserta yang dipilih
    const pesertaTerpilih = document.querySelector(
        'input[name="pesertaMenu"]:checked'
    );

    if (!pesertaTerpilih) {
        alert("Pilih peserta terlebih dahulu!");
        return;
    }

    const pemesan = pesertaTerpilih.value;

    // Menyimpan data menu
    menu.push({
        nama: nama,
        harga: harga,
        jumlah: jumlah,
        pemesan: pemesan
    });

    // Mengosongkan input menu
    namaMenu.value = "";
    hargaMenu.value = "";
    jumlahMenu.value = "1";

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
            " (Pesanan: " + item.pemesan + ")";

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

        const hasil = document.createElement("p");

        hasil.textContent =
            nama + " harus membayar " +
            formatRupiah(totalPeserta);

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
