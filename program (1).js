// DATA INPUT
const lahan = [
    ["subur", "kering", "subur", "subur"],
    ["tandus", "kering", "kering", "subur"],
    ["subur", "subur", "subur", "kering"],
    ["kering", "kering", "kering", "kering"]
];

// Data cuaca (object literal)
const weatherData = {
    temperature: 28,
    humidity: 55,
    windSpeed: 12
};


// FUNGSI CEK CUACA
function isWeatherGood(weather) {
    if (
        weather.temperature >= 20 && weather.temperature <= 30 &&
        weather.humidity > 50 &&
        weather.windSpeed < 15
    ) {
        return true;
    }
    return false;
}


// ==========================
// PROSES LAHAN
// ==========================
let totalPetakSubur = 0;
let totalPetakDitanami = 0;

for (let i = 0; i < lahan.length; i++) {
    let baris = lahan[i];
    let jumlahSubur = 0;

    // Hitung petak subur di setiap baris
    for (let j = 0; j < baris.length; j++) {
        if (baris[j] === "subur") {
            jumlahSubur++;
        }
    }

    // Tambah total petak subur keseluruhan
    totalPetakSubur += jumlahSubur;

    // Cek apakah jumlah subur di baris >= 50%
    if (jumlahSubur >= baris.length / 2) {
        // Semua petak subur di baris ini akan ditanami
        totalPetakDitanami += jumlahSubur;
    }
}


// OUTPUT
console.log("Total petak subur:", totalPetakSubur);
console.log("Total petak yang ditanami:", totalPetakDitanami);
console.log("Cuaca tidak cocok untuk bercocok tanam, sehingga tidak ada peringatan")