const container = document.getElementById('grid-container');
const ROWS = 15;
const COLS = 15;
const heartsArray = [];

// 1. Adım: 15x15 boyutunda boş kalpleri oluştur ve ekrana diz
for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
        const heartDiv = document.createElement('div');
        heartDiv.classList.add('heart');
        
        // Kalp ikonunu SVG olarak ekliyoruz ki içi pürüzsüz dolsun
        heartDiv.innerHTML = `
            <svg viewBox="0 0 32 29.6">
                <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2
                c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z"/>
            </svg>
        `;
        
        container.appendChild(heartDiv);
        heartsArray.push(heartDiv);
    }
}

// Koordinatı tek boyuta (index) çeviren yardımcı fonksiyon
const getIndex = (r, c) => r * COLS + c;

// 2. Adım: Desenlerin koordinat tanımlamaları (15x15 matrise göre)
const patterns = {
    // 'I' Harfi Koordinatları
    I: [
        // Üst çizgi
        ...[3,4,5,6,7,8,9,10,11].map(c => getIndex(2, c)),
        // Orta dikey sütun
        ...[3,4,5,6,7,8,9,10,11,12].map(r => getIndex(r, 7)),
        // Alt çizgi
        ...[3,4,5,6,7,8,9,10,11].map(c => getIndex(12, c))
    ],

    // 'Kalp' Deseni Koordinatları
    HEART: [
        getIndex(3,3), getIndex(3,4), getIndex(3,10), getIndex(3,11),
        getIndex(2,4), getIndex(2,5), getIndex(2,9), getIndex(2,10),
        getIndex(3,5), getIndex(3,9),
        getIndex(4,6), getIndex(4,8),
        getIndex(5,7),
        // İç dolgusu ve genişletilmiş versiyonu
        getIndex(4,3), getIndex(4,4), getIndex(4,5), getIndex(4,9), getIndex(4,10), getIndex(4,11),
        getIndex(5,2), getIndex(5,3), getIndex(5,4), getIndex(5,5), getIndex(5,6), getIndex(5,8), getIndex(5,9), getIndex(5,10), getIndex(5,11), getIndex(5,12),
        getIndex(6,2), getIndex(6,3), getIndex(6,4), getIndex(6,5), getIndex(6,6), getIndex(6,7), getIndex(6,8), getIndex(6,9), getIndex(6,10), getIndex(6,11), getIndex(6,12),
        getIndex(7,3), getIndex(7,4), getIndex(7,5), getIndex(7,6), getIndex(7,7), getIndex(7,8), getIndex(7,9), getIndex(7,10), getIndex(7,11),
        getIndex(8,4), getIndex(8,5), getIndex(8,6), getIndex(8,7), getIndex(8,8), getIndex(8,9), getIndex(8,10),
        getIndex(9,5), getIndex(9,6), getIndex(9,7), getIndex(9,8), getIndex(9,9),
        getIndex(10,6), getIndex(10,7), getIndex(10,8),
        getIndex(11,7)
    ],

    // 'U' Harfi Koordinatları
    U: [
        // Sol dikey çizgi
        ...[2,3,4,5,6,7,8,9,10].map(r => getIndex(r, 3)),
        // Sağ dikey çizgi
        ...[2,3,4,5,6,7,8,9,10].map(r => getIndex(r, 11)),
        // Alt kavis ve taban
        getIndex(11,4), getIndex(11,10),
        ...[5,6,7,8,9].map(c => getIndex(12, c))
    ]
};

// 3. Adım: Animasyon Döngüsü
const sequence = [patterns.I, patterns.HEART, patterns.U];
let currentStep = 0;

function drawPattern() {
    // Önce tüm kalplerin rengini temizle
    heartsArray.forEach(heart => heart.classList.remove('active'));

    // Aktif desendeki koordinatları renklendir
    const currentPattern = sequence[currentStep];
    currentPattern.forEach(index => {
        if (heartsArray[index]) {
            heartsArray[index].classList.add('active');
        }
    });

    // Bir sonraki desene geç (U'dan sonra tekrar I'ya döner)
    currentStep = (currentStep + 1) % sequence.length;
}

// İlk çalışmayı başlat
drawPattern();

// Her 2 saniyede bir deseni değiştir (2000 milisaniye)
setInterval(drawPattern, 2000);