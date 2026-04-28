const giftBox = document.getElementById('giftBox');
const pesanRahasia = document.getElementById('pesanRahasia');

const daftarPesan = [
    "ABITTAAAA LO GA KANGEN GUE?? (●'◡'●)",
    "GG gaa project gue??? <3",
    "Gue pengen bikinin lo web  deh （⊙ｏ⊙）",
    "Nnti lo bisa di liat oleh semua makhluk bumi",
    "NEXT TIME GUE COBA BIKIN YAA GEMASHH ✨",
    
];

let counter = 0;

giftBox.addEventListener('click', () => {
    // 1. Ganti teks pesan secara berurutan
    pesanRahasia.innerHTML = daftarPesan[counter];
    counter = (counter + 1) % daftarPesan.length; // Biar muter lagi kalau habis

    // 2. Ganti teks tombol
    giftBox.innerHTML = "klik deh";

    // 3. Efek getar kecil pada kartu
    const mainCard = document.querySelector('.main-card');
    mainCard.style.animation = 'none'; // reset animasi
    setTimeout(() => {
        mainCard.style.animation = 'shake 0.3s';
    }, 10);

    // 4. Rayakan dengan konfeti!
    buatKonfeti();
});

// Fungsi untuk membuat efek konfeti berjatuhan
function buatKonfeti() {
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Warna acak pastel
        const colors = ['#ffb6c1', '#ffd1dc', '#fffacd', '#e0ffff', '#b0e0e6', '#dda0dd'];
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Posisi horizontal acak
        confetti.style.left = Math.random() * 100 + 'vw';
        
        // Ukuran dan durasi jatuh acak
        confetti.style.transform = `scale(${Math.random() * 1.5})`;
        confetti.style.animationDuration = Math.random() * 2 + 1 + 's';
        
        // Mulai jatuh sedikit di atas layar
        confetti.style.top = -10 + 'px';

        document.body.appendChild(confetti);

        // Hapus elemen setelah selesai animasi agar tidak berat
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Tambahkan animasi CSS shake ke dokumen
const style = document.createElement('style');
style.innerHTML = `
    @keyframes shake {
        0% { transform: translate(1px, 1px) rotate(0deg); }
        10% { transform: translate(-1px, -2px) rotate(-1deg); }
        30% { transform: translate(3px, 2px) rotate(0deg); }
        50% { transform: translate(-1px, -1px) rotate(1deg); }
        70% { transform: translate(-3px, 1px) rotate(-1deg); }
        100% { transform: translate(1px, -2px) rotate(0deg); }
    }
`;
document.head.appendChild(style);

const btn = document.getElementById('btn-love');
const container = document.getElementById('love-container');

btn.addEventListener('click', () => {
  // Membuat elemen hati baru
  const love = document.createElement('div');
  love.innerHTML = '🤍🫰';
  love.classList.add('love-icon');
  
  // Menentukan posisi random agar hati tidak menumpuk di satu titik
  love.style.position = 'absolute';
  love.style.left = Math.random() * 100 + '%';
  love.style.top = Math.random() * 100 + '%';
  
  // Memasukkannya ke dalam container
  container.appendChild(love);
  
  // Hapus hati setelah 3 detik agar tidak memenuhi layar
  setTimeout(() => {
    love.remove();
  }, 3000);
});