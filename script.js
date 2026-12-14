// Langkah 1 : Ambil elemen HTML yang akan dipakai
// ==========================================================================
const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const pesanError = document.getElementById("pesanError");
const tombolKembali = document.getElementById("tombolKembali");

// Ambil inputan dari form
const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");

// Data paket wisata (nama key harus sama dengan value di <option>)
const dataPaket = {
  "Bali Escape": { durasi: "3 Hari 2 Malam", malam: 2, harga: 2450000 },
  "Bromo Sunrise Trip": { durasi: "2 Hari 1 Malam", malam: 1, harga: 1350000 },
  "Raja Ampat Discovery": { durasi: "4 Hari 3 Malam", malam: 3, harga: 5750000 },
  "Labuan Bajo Explorer": { durasi: "3 Hari 2 Malam", malam: 2, harga: 3950000 },
};

// Langkah 2 : formatting
// =========================================================
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// Tandai / bersihkan border merah pada input
function tandaiError(input, adaError) {
  input.classList.toggle("is-invalid", adaError);
}

// Langkah 3 : perintah saat form di submit
// ======================================================
formBooking.addEventListener("submit", function (event) {
  event.preventDefault();

  // Ambil isi setiap form (value masih berupa teks)
  const nama = inputNama.value.trim();
  const paket = inputPaket.value;
  const jumlahTeks = inputJumlah.value;
  const jumlah = Number(jumlahTeks);
  const berangkat = inputBerangkat.value;

  const daftarError = [];

  // Tanggal hari ini (jam dibuang)
  const hariIni = new Date();
  hariIni.setHours(0, 0, 0, 0);
  const tglBerangkat = new Date(berangkat + "T00:00:00");

  // 1. Nama
  const errNama = nama === "" || nama.length < 3;
  if (nama === "") {
    daftarError.push("Nama pemesan wajib diisi!");
  } else if (nama.length < 3) {
    daftarError.push("Nama pemesan minimal 3 karakter!");
  }
  tandaiError(inputNama, errNama);

  // 2. Paket
  const errPaket = paket === "";
  if (errPaket) {
    daftarError.push("Mohon pilih paket wisata!");
  }
  tandaiError(inputPaket, errPaket);

  // 3. Jumlah orang (cek teks dulu, baru angkanya)
  let errJumlah = false;
  if (jumlahTeks === "") {
    daftarError.push("Mohon isi jumlah orang yang ikut!");
    errJumlah = true;
  } else if (jumlah < 1) {
    daftarError.push("Jumlah minimal 1 orang!");
    errJumlah = true;
  } else if (jumlah > 20) {
    daftarError.push("Jumlah maksimal 20 orang!");
    errJumlah = true;
  }
  tandaiError(inputJumlah, errJumlah);

  // 4. Tanggal berangkat
  let errTanggal = false;
  if (berangkat === "") {
    daftarError.push("Tanggal berangkat wajib diisi!");
    errTanggal = true;
  } else if (tglBerangkat < hariIni) {
    daftarError.push("Tanggal berangkat tidak boleh sebelum hari ini!");
    errTanggal = true;
  }
  tandaiError(inputBerangkat, errTanggal);

  // Tampilkan error kalau ada
  if (daftarError.length > 0) {
    pesanError.innerHTML = daftarError.join("<br>");
    pesanError.classList.remove("d-none");
    return; // berhenti di sini, invoice tidak ditampilkan
  }

  // Semua valid: sembunyikan error
  pesanError.classList.add("d-none");

  // Langkah 4 : isi dan tampilkan invoice
  // ======================================================
  const detail = dataPaket[paket];
  const total = detail.harga * jumlah;

  document.getElementById("outNama").textContent = nama;
  document.getElementById("outPaket").textContent = paket;
  document.getElementById("outBerangkat").textContent = formatTanggal(tglBerangkat);
  document.getElementById("outDurasi").textContent = detail.durasi;
  document.getElementById("outPeserta").textContent = jumlah + " orang";
  document.getElementById("outHarga").textContent = formatRupiah(detail.harga);
  document.getElementById("outTotal").textContent = formatRupiah(total);

  bagianForm.classList.add("d-none");
  bagianInvoice.classList.remove("d-none");
});

// Tombol "Booking Lagi": reset form dan kembali ke form
tombolKembali.addEventListener("click", function () {
  formBooking.reset();
  [inputNama, inputPaket, inputJumlah, inputBerangkat].forEach(function (input) {
    tandaiError(input, false);
  });
  bagianInvoice.classList.add("d-none");
  bagianForm.classList.remove("d-none");
});