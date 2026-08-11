// ========================================
// LẤY CÁC PHẦN TỬ HTML
// ========================================

const questionPage =
    document.getElementById("question-page");

const yesBtn =
    document.getElementById("yes-btn");

const noBtn =
    document.getElementById("no-btn");

const noMessage =
    document.getElementById("no-message");

const success =
    document.getElementById("success");

const againBtn =
    document.getElementById("again-btn");


// ========================================
// CÁC CÂU NÓI KHI NÚT CHẠY
// ========================================

const messages = [

    "Ê ê, đừng bấm 😭",

    "Cậu chắc chưa đó? 🥺",

    "Nút này không dành cho cậu đâu 😭",

    "Thôi mà, chọn Đồng ý đi ❤️",

    "Cậu chạy theo nút này mệt lắm đó 😂",

    "Không cho chọn đâu 😭❤️",

    "Đổi ý đi màaaa 🥹"

];


// ========================================
// ĐẾM SỐ LẦN NÉ
// ========================================

let noCount = 0;


// ========================================
// HÀM DI CHUYỂN NÚT
// ========================================

function moveNoButton() {

    /*
        Chuyển nút sang position fixed
        để nó có thể chạy khắp màn hình
    */

    noBtn.classList.add("running");


    // Khoảng cách an toàn với mép màn hình

    const padding = 20;


    // Chiều rộng màn hình

    const maxX =
        window.innerWidth
        - noBtn.offsetWidth
        - padding;


    // Chiều cao màn hình

    const maxY =
        window.innerHeight
        - noBtn.offsetHeight
        - padding;


    // Tạo vị trí ngẫu nhiên

    const x =
        Math.max(
            padding,
            Math.random() * maxX
        );


    const y =
        Math.max(
            padding,
            Math.random() * maxY
        );


    // Đặt vị trí mới

    noBtn.style.left =
        `${x}px`;

    noBtn.style.top =
        `${y}px`;


    // Hiện câu nói

    noMessage.textContent =
        messages[
            noCount % messages.length
        ];


    // Tăng số lần né

    noCount++;


    // Làm nút YES to dần

    const scale =
        Math.min(
            1 + noCount * 0.04,
            1.35
        );


    yesBtn.style.transform =
        `scale(${scale})`;
}


// ========================================
// MÁY TÍNH
// ========================================

noBtn.addEventListener(
    "mouseenter",
    moveNoButton
);


// ========================================
// ĐIỆN THOẠI
// ========================================

noBtn.addEventListener(
    "touchstart",
    function(event) {

        event.preventDefault();

        moveNoButton();

    }
);


// ========================================
// CLICK
// ========================================

noBtn.addEventListener(
    "click",
    function(event) {

        event.preventDefault();

        moveNoButton();

    }
);


// ========================================
// CLICK "ĐỒNG Ý"
// ========================================

yesBtn.addEventListener(
    "click",
    function() {

        /*
            Làm màn hình hiện tại mờ dần
        */

        questionPage.style.opacity = "0";


        setTimeout(function() {

            // Ẩn trang câu hỏi

            questionPage.classList.add(
                "hidden"
            );


            // Hiện màn hình chúc mừng

            success.classList.remove(
                "hidden"
            );


            // Tạo hiệu ứng tim

            createHearts();

        }, 400);

    }
);


// ========================================
// TẠO TIM BAY
// ========================================

function createHearts() {

    for (
        let i = 0;
        i < 40;
        i++
    ) {

        const heart =
            document.createElement("div");


        // Class CSS

        heart.className =
            "heart-particle";


        // Chọn emoji ngẫu nhiên

        const heartTypes = [
            "❤️",
            "💖",
            "💕",
            "💗",
            "💘"
        ];


        heart.textContent =
            heartTypes[
                Math.floor(
                    Math.random()
                    * heartTypes.length
                )
            ];


        // Vị trí ban đầu

        heart.style.left =
            `${50 + (
                Math.random() * 20 - 10
            )}%`;


        heart.style.top =
            `${55 + (
                Math.random() * 10 - 5
            )}%`;


        // Hướng bay

        heart.style.setProperty(
            "--x",
            `${Math.random() * 500 - 250}px`
        );


        heart.style.setProperty(
            "--y",
            `${Math.random() * -500 - 100}px`
        );


        // Delay ngẫu nhiên

        heart.style.animationDelay =
            `${Math.random() * 0.8}s`;


        // Thêm vào body

        document.body.appendChild(
            heart
        );


        // Xóa sau khi animation kết thúc

        setTimeout(
            function() {

                heart.remove();

            },
            3500
        );

    }

}


// ========================================
// XEM LẠI TỪ ĐẦU
// ========================================

againBtn.addEventListener(
    "click",
    function() {

        window.location.href =
            "totinh.html";

    }
);