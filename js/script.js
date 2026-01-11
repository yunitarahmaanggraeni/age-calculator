function calculateAge() {
  const birthdateInput = document.getElementById("birthdate").value;
  const resultContainer = document.getElementById("result");

  // Reset state tampilan (sembunyikan hasil lama)
  resultContainer.style.display = "none";
  resultContainer.classList.remove("fade-in-up");

  // 1. Validasi Input: Apakah kosong?
  if (!birthdateInput) {
    showError("Mohon masukkan tanggal lahir Anda.");
    return;
  }

  const birthDate = new Date(birthdateInput);
  const today = new Date();

  // 2. Validasi Input: Apakah masa depan?
  if (birthDate > today) {
    showError("Tanggal lahir tidak boleh di masa depan.");
    return;
  }

  // Sembunyikan pesan error jika input valid
  hideError();

  // 3. Logika Perhitungan
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  // Koreksi jika hari negatif (belum sampai tanggal lahir bulan ini)
  if (days < 0) {
    months--;
    // Mendapatkan jumlah hari di bulan sebelumnya
    const daysInLastMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();
    days += daysInLastMonth;
  }

  // Koreksi jika bulan negatif (belum sampai bulan ulang tahun)
  if (months < 0) {
    years--;
    months += 12;
  }

  // 4. Menampilkan Hasil ke HTML
  document.getElementById("years").textContent = years;
  document.getElementById("months").textContent = months;
  document.getElementById("days").textContent = days;

  // Memicu animasi (display block -> tambah class animasi)
  resultContainer.style.display = "block";

  // Delay sedikit agar browser merender display block dulu, baru animasi berjalan
  setTimeout(() => {
    resultContainer.classList.add("fade-in-up");
  }, 10);
}

function showError(message) {
  const errorMsg = document.getElementById("error-message");
  errorMsg.textContent = message;
  errorMsg.style.display = "block";
}

function hideError() {
  const errorMsg = document.getElementById("error-message");
  errorMsg.style.display = "none";
}
