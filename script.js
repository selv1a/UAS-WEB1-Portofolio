const canvas = document.getElementById('scrubCanvas');
const ctx = canvas.getContext('2d');
const cursor = document.getElementById('cursor-follower');
const spots = document.querySelectorAll('.spot');
const bgm = document.getElementById('bgm');
const musicBtn = document.getElementById('music-btn');

let isMusicPlaying = false;

// 1. Inisialisasi Kanvas
function init() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Warna penutup awal (Cream)
    ctx.fillStyle = "#f4f1de"; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Mode "Hapus"
    ctx.globalCompositeOperation = "destination-out";
}

// 2. Fungsi Paksa Musik Jalan (Solusi agar suara muncul)
function startMusic() {
    if (!isMusicPlaying) {
        bgm.play().then(() => {
            isMusicPlaying = true;
            if(musicBtn) musicBtn.innerText = "🎵 AUDIO: ON";
        }).catch(err => {
            // Browser masih memblokir sampai ada klik nyata
            console.log("Menunggu interaksi...");
        });
    }
}

// 3. Logika Mouse (Hapus, Gerak 3D, & Suara)
window.addEventListener('mousemove', (e) => {
    // Aktifkan musik & efek parallax
    startMusic();

    const moveX = (e.clientX - window.innerWidth / 2) * 0.05;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.05;
    const painting = document.querySelector('.painting-img');
    
    if (painting) {
        painting.style.transform = `translate(${-moveX}px, ${-moveY}px) scale(1.05)`;
    }

    // Gerakan kursor
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    
    // Proses menghapus kanvas
    ctx.beginPath();
    ctx.arc(e.clientX, e.clientY, 110, 0, Math.PI * 2);
    ctx.fill();

    // Munculkan ikon saat terkena hapusan
    spots.forEach(spot => {
        const rect = spot.getBoundingClientRect();
        const dist = Math.hypot(e.clientX - (rect.left + 40), e.clientY - (rect.top + 40));
        if (dist < 140) spot.classList.add('reveal');
    });
});

// 4. Navigasi Masuk ke Icon
function enterRoom(id) {
    const portal = document.getElementById('interior-portal');
    
    // Set tema warna portal
    portal.classList.remove('room-rose', 'room-emerald', 'room-royal');
    if(id === 'profile') portal.classList.add('room-rose');
    if(id === 'karya') portal.classList.add('room-emerald');
    if(id === 'hubungi') portal.classList.add('room-royal');

    // Tampilkan konten yang sesuai
    document.querySelectorAll('.room').forEach(r => r.classList.add('hidden'));
    document.getElementById(`info-${id}`).classList.remove('hidden');
    
    portal.classList.add('active');
    
    // Pastikan musik tidak mati saat pindah menu
    if(isMusicPlaying) bgm.play();
}

// 5. Navigasi Keluar
function exitRoom() {
    document.getElementById('interior-portal').classList.remove('active');
}

// 6. Ganti Tema (Day/Night)
function toggleTheme() {
    document.body.classList.toggle('theme-day');
    document.body.classList.toggle('theme-night');
    
    const isNight = document.body.classList.contains('theme-night');
    
    // Simpan data gosokan yang sudah ada
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.drawImage(canvas, 0, 0);

    // Isi ulang warna background baru
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = isNight ? "#010413" : "#f4f1de";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Gambar ulang gosokan di atas background baru
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(tempCanvas, 0, 0);
}

// 7. Kontrol Musik Manual
function toggleMusic() {
    if (bgm.paused) {
        bgm.play();
        isMusicPlaying = true;
        musicBtn.innerText = "🎵 AUDIO: ON";
    } else {
        bgm.pause();
        isMusicPlaying = false;
        musicBtn.innerText = "🎵 AUDIO: OFF";
    }
}

// Jalankan fungsi init saat halaman dimuat
window.onload = init;
window.onresize = init;

// Tunggu sampai DOM selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            // MENCEGAH halaman terlempar keluar/refresh
            e.preventDefault(); 
            
            // 1. Ambil nama dari input (Perbaikan di sini)
            const namaInput = form.querySelector('input[type="text"]').value;
            
            // Simulasi pengiriman
            const btn = document.querySelector('.send-btn');
            btn.innerText = "MENGIRIM...";
            btn.style.opacity = "0.7";

            setTimeout(() => {
                // 2. Gunakan variabel namaInput agar pesan tidak selalu "Sophia"
                alert(`Terima kasih, ${namaInput}! Pesan kamu telah terkirim.`);
                
                btn.innerText = "KIRIM PESAN";
                btn.style.opacity = "1";
                form.reset(); // Mengosongkan form kembali
            }, 1500);
        });
    }
});