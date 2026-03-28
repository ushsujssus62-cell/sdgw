// 1. 4 ta elementdan iborat array yaratish
let mevalar = ["Olma", "Banan", "Gilos", "Shaftoli"];

// 2. Array uzunligini konsol va alertda chiqarish
console.log("Array uzunligi:", mevalar.length);
alert("Array ichida " + mevalar.length + " ta element bor.");

// 3. Confirm oynasini chiqarish
let tasdiqlash = confirm("Arraydan bitta elementni olib tashlaymizmi?");

// 4. Shartga ko'ra amal bajarish
if (tasdiqlash) {
    mevalar.pop(); // Oxirgi elementni o'chiradi
    alert("Element o'chirildi. Hozirgi holat: " + mevalar);
} else {
    alert("Hech narsa o'zgartirilmadi. Array holati: " + mevalar);
}

// Yakuniy natijani konsolda tekshirish
console.log("Yakuniy array:", mevalar);