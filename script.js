document.addEventListener('DOMContentLoaded', () => {

    // --- Seleksi Elemen ---
    const registerTabBtn = document.getElementById('register-tab-btn');
    const loginTabBtn = document.getElementById('login-tab-btn');
    const registerForm = document.getElementById('register-form');
    const loginForm = document.getElementById('login-form');
    const registerBtn = document.getElementById('register-btn');
    const loginBtn = document.getElementById('login-btn');
    const statusMessage = document.getElementById('status-message');

    // --- Fungsi untuk Menampilkan Pesan ---
    function showMessage(message, type) {
        statusMessage.textContent = message;
        statusMessage.className = type; // 'success' atau 'error'
        setTimeout(() => {
            statusMessage.textContent = '';
            statusMessage.className = '';
        }, 4000); // Pesan hilang setelah 4 detik
    }

    // --- Logika Pergantian Tab (Form) ---
    registerTabBtn.addEventListener('click', () => {
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
        registerTabBtn.classList.add('active');
        loginTabBtn.classList.remove('active');
    });

    loginTabBtn.addEventListener('click', () => {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        loginTabBtn.classList.add('active');
        registerTabBtn.classList.remove('active');
    });

    // --- Logika Pendaftaran ---
    registerBtn.addEventListener('click', () => {
        const username = document.getElementById('reg-username').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        if (username && email && password) {
            // Simpan data ke localStorage (simulasi database)
            const userData = { username, email, password };
            localStorage.setItem('registeredUser', JSON.stringify(userData));

            // Tampilkan pesan sukses
            showMessage('Pendaftaran berhasil! Halaman WhatsApp akan terbuka untuk verifikasi.', 'success');

            // Arahkan ke WhatsApp untuk verifikasi
            const waMessage = encodeURIComponent(`Halo, saya baru saja mendaftar dengan username ${username}. Mohon verifikasi akun saya.`);
            setTimeout(() => {
                window.open(`https://wa.me/584160578890?text=${waMessage}`, '_blank');
                
                // Setelah membuka WA, alihkan ke tab login
                loginTabBtn.click(); // Klik tombol login tab secara otomatis
            }, 1500); // Beri jeda 1.5 detik agar user membaca pesan

        } else {
            showMessage('Semua field harus diisi!', 'error');
        }
    });

    // --- Logika Login ---
    loginBtn.addEventListener('click', () => {
        // Cek apakah ada user yang sudah mendaftar di localStorage
        const registeredUser = JSON.parse(localStorage.getItem('registeredUser'));

        if (registeredUser) {
            // Jika sudah ada, langsung arahkan ke link tujuan
            showMessage('Login berhasil! Mengalihkan...', 'success');
            setTimeout(() => {
                window.location.href = 'https://myistri.panell.biz.id/Hama/ultimate/';
            }, 1000);
        } else {
            // Jika belum ada, tampilkan pesan error
            showMessage('Anda harus mendaftar terlebih dahulu!', 'error');
            // Bisa juga otomatis alihkan ke tab daftar
            setTimeout(() => {
                registerTabBtn.click();
            }, 2000);
        }
    });

});