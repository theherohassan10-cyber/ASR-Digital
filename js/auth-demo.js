
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("هذه صفحة تجريبية فقط. نظام إنشاء الحسابات غير مفعّل بعد.");
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("هذه صفحة تجريبية فقط. تسجيل الدخول غير مفعّل بعد.");
    });
}
