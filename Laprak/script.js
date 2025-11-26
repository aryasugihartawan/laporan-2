document.addEventListener('DOMContentLoaded', () => {
    // === Logic untuk index.html (Halaman Biodata) ===
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah form submit default

            // Ambil nilai dari input
            const nama = document.getElementById('input-nama').value;
            const nim = document.getElementById('input-nim').value;
            const prodi = document.getElementById('input-prodi').value;
            const jk = document.getElementById('input-jk').value;

            // Perbarui tampilan biodata
            document.getElementById('display-nama').textContent = nama || "Nama Lengkap Belum Diisi";
            document.getElementById('display-nim').textContent = nim || "NIM Belum Diisi";
            document.getElementById('display-prodi').textContent = prodi || "Program Studi Belum Diisi";
            document.getElementById('display-jk').textContent = jk || "Jenis Kelamin Belum Dipilih";

            // Opsional: Beri feedback ke user
            alert(`Profil berhasil diperbarui!\nNama: ${nama}`);
            
            // Opsional: Reset form
            // profileForm.reset(); 
        });
    }


    // === Logic untuk grade.html (Halaman Hitung Nilai) ===
    const gradeForm = document.getElementById('grade-form');
    if (gradeForm) {
        gradeForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Mencegah form submit default

            // Ambil nilai dari input
            const matkul = document.getElementById('matkul').value;
            const tugas = parseFloat(document.getElementById('nilai-tugas').value);
            const kuis = parseFloat(document.getElementById('nilai-kuis').value);
            const uts = parseFloat(document.getElementById('nilai-uts').value);
            const uas = parseFloat(document.getElementById('nilai-uas').value);
            const absensi = parseFloat(document.getElementById('nilai-absensi').value);

            // Validasi: Pastikan semua nilai adalah angka dan dalam rentang 0-100
            if (isNaN(tugas) || isNaN(kuis) || isNaN(uts) || isNaN(uas) || isNaN(absensi) ||
                tugas < 0 || tugas > 100 || kuis < 0 || kuis > 100 || uts < 0 || uts > 100 || 
                uas < 0 || uas > 100 || absensi < 0 || absensi > 100 || !matkul) 
            {
                alert('Mohon lengkapi dan pastikan semua input nilai berada di antara 0-100 dan mata kuliah telah dipilih.');
                return;
            }

            // 1. Menghitung Nilai Akhir
            // Bobot: Tugas(20%), Kuis(15%), UTS(25%), UAS(35%), Absensi(5%)
            const nilaiAkhir = 
                (tugas * 0.20) + 
                (kuis * 0.15) + 
                (uts * 0.25) + 
                (uas * 0.35) + 
                (absensi * 0.05);

            // 2. Menentukan Grade
            let grade;
            if (nilaiAkhir > 81) {
                grade = 'A';
            } else if (nilaiAkhir > 70) {
                grade = 'B';
            } else if (nilaiAkhir > 60) {
                grade = 'C';
            } else { // Nilai D di bawah 60
                grade = 'D';
            }

            // 3. Menampilkan Hasil
            document.getElementById('hasil-matkul').textContent = matkul;
            document.getElementById('hasil-nilai-akhir').textContent = nilaiAkhir.toFixed(2); // Tampilkan 2 angka di belakang koma
            document.getElementById('hasil-grade').textContent = grade;
        });
    }
});