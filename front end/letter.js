// ================================
// LẤY PHẦN TỬ HTML
// ================================

const envelope =
    document.getElementById("envelope");

const continueBtn =
    document.getElementById("continueBtn");


// ================================
// MỞ PHONG BÌ
// ================================

function openLetter() {

    // Thêm class "open"

    envelope.classList.add("open");


    // Hiện nút tiếp tục

    continueBtn.classList.remove("hidden");

}


// ================================
// CLICK VÀO PHONG BÌ
// ================================

envelope.addEventListener(
    "click",
    openLetter
);


// ================================
// CLICK TIẾP TỤC
// ================================

continueBtn.addEventListener(
    "click",
    function() {

        window.location.href =
            "totinh.html";

    }
);