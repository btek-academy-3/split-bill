
function hitung() {

    let biaya = document.getElementById("biaya").value;
    let peserta = document.getElementById("peserta").value;

    let hasil = document.getElementById("hasil");

    if (biaya === "" || peserta === "") {
        hasil.innerHTML = "Input tidak boleh kosong!";
    }

    else if (biaya < 0 || peserta <= 0) {
        hasil.innerHTML = "Input tidak valid!";
    }

    else if (!Number.isInteger(Number(peserta))) {
        hasil.innerHTML = "Peserta harus berupa bilangan bulat!";
    }

    else {
        let total = Math.ceil(biaya / peserta);

        hasil.innerHTML = "Rp" + total.toLocaleString("id-ID") + " per orang";
    }

}
