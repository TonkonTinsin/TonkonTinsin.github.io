//彩蛋
console.log("😨你要干什么\n\
    为什么打开了控制台\n\
    快给我关掉！");
//问候语
const greetings = [
    "歡迎返嚟！",
    "Welcome Back!",
    "ようこそ！",
    "환영합니다！",
    "Добро пожаловать!",
    "Willkommen zurück!",
    "Content de te revoir!",
    "欢迎回来！"
]
let greetingIndex = 0;
setInterval(changeGreeting, 3000);
function changeGreeting() {
    const ele = document.getElementById("greeting");
    ele.classList.add("hide");
    setTimeout(() => {
        ele.innerHTML = greetings[greetingIndex];
        greetingIndex++;
        ele.classList.remove("hide");
    }, 1000);
    if (greetingIndex === greetings.length - 1) {
        greetingIndex = 0;
    }
}
//显示当前时间
setInterval(updateTime, 1000);
function updateTime() {
    document.getElementById("time").innerText = "当前时间：" + Date();
}
//是否有安全码
function ifHasCVV() {
    if (!document.getElementById("hasCVV").checked) {
        document.getElementById("cardCVV").disabled = true;
    }
    else {
        document.getElementById("cardCVV").disabled = false;
    }
}
//校验表单
function validateForm() {
    console.log("test");
    var regId = /^[0-9]{17}([0-9]|x|X)$/;
    var regCardNumber = /^([0-9]{16}|[0-9]{19})$/;
    var regCVV = /^[0-9]{3}$/;
    var isTrue = false;
    if (regId.test(document.forms["friendForm"]["personalId"].value)) {
        if (regCardNumber.test(document.forms["friendForm"]["cardNumber"].value)) {
            if (document.forms["friendForm"]["hasCVV"].checked) {
                if (regCVV.test(document.forms["friendForm"]["cardCVV"].value)) {
                    isTrue = true;
                }
            }
            else {
                isTrue = true;
            }
        }
    }
    if (isTrue == true) {
        alert("骗你的，其实网页是静态的");
    }
    else {
        if (confirm("你输入的数据有误，仍要继续吗？")) {
            alert("你怎么这么自私！滚出去！");
            window.open("./video/video.mp4", "_blank", 'noopener,noreferrer');
        }
    }
}