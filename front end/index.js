// ================================
// DANH SÁCH CÂU HỎI
// ================================

const questions = [

    {
        question: "Họ và tên của bạn là gì?",

        answer: [
            "Phạm Nguyễn Nguyệt Hà",
            "Pham Nguyen Nguyet Ha",
            "pham nguyen nguyet ha",
            "phamnguyennguyetha"
        ]
    },

    {
        question: "Ngày tháng năm sinh của bạn? (ví dụ: 16032007)",

        answer: [
            "11112007"
        ]
    },

    {
        question: "Màu sắc yêu thích của Trọng Dũng là gì :> ? (ví dụ: Đỏ)",

        answer: [
            "Xanh dương",
            "Xanh duong"
        ]
    }

];


// ================================
// BIẾN
// ================================

let currentQuestion = 0;


// ================================
// LẤY CÁC PHẦN TỬ HTML
// ================================

const questionNumber =
    document.getElementById("question-number");

const question =
    document.getElementById("question");

const answer =
    document.getElementById("answer");

const checkBtn =
    document.getElementById("check-btn");

const message =
    document.getElementById("message");


// ================================
// CHUẨN HÓA CÂU TRẢ LỜI
// ================================

function normalize(text) {

    return text
        .trim()
        .toLowerCase()

        // Bỏ dấu tiếng Việt
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")

        // Bỏ khoảng trắng
        .replace(/\s/g, "");
}


// ================================
// HIỂN THỊ CÂU HỎI
// ================================

function showQuestion() {

    questionNumber.textContent =
        `Câu ${currentQuestion + 1} / ${questions.length}`;


    question.textContent =
        questions[currentQuestion].question;


    // Xóa câu trả lời cũ

    answer.value = "";


    // Xóa thông báo cũ

    message.textContent = "";

    message.className = "";


    // Đưa con trỏ vào ô nhập

    answer.focus();
}


// ================================
// KIỂM TRA CÂU TRẢ LỜI
// ================================

function checkAnswer() {

    // Lấy câu trả lời người dùng

    const userAnswer =
        normalize(answer.value);


    // Lấy danh sách các đáp án đúng

    const correctAnswers =
        questions[currentQuestion].answer;


    // Kiểm tra xem câu trả lời
    // có nằm trong danh sách đáp án đúng không

    const isCorrect =
        correctAnswers.some(function(correctAnswer) {

            return userAnswer === normalize(correctAnswer);

        });


    // ================================
    // TRẢ LỜI ĐÚNG
    // ================================

    if (isCorrect) {

        message.textContent =
            "Chính xác! ❤️";

        message.className =
            "correct";


        // ================================
        // VẪN CÒN CÂU HỎI
        // ================================

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;


            // Chờ 0.8 giây rồi sang câu tiếp

            setTimeout(function() {

                showQuestion();

            }, 800);

        }


        // ================================
        // ĐÃ HOÀN THÀNH TẤT CẢ
        // ================================

        else {

            message.textContent =
                "Nhớ được hết luôn ta 😏 Có vẻ như thích mình lắm nè. Chuyển qua điều thú vị hơn... 💌";


            // Chờ 1.5 giây rồi sang trang thư

            setTimeout(function() {

                window.location.href =
                    "letter.html";

            }, 1500);

        }

    }


    // ================================
    // TRẢ LỜI SAI
    // ================================

    else {

        message.textContent =
            "Aisss có thật sự thích mình không vậy 😭 Trả lời lại coi!!!!";

        message.className =
            "wrong";

    }

}


// ================================
// CLICK NÚT KIỂM TRA
// ================================

checkBtn.addEventListener(
    "click",
    checkAnswer
);


// ================================
// NHẤN ENTER ĐỂ TRẢ LỜI
// ================================

answer.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            checkAnswer();

        }

    }
);


// ================================
// HIỂN THỊ CÂU HỎI ĐẦU TIÊN
// ================================

showQuestion();
