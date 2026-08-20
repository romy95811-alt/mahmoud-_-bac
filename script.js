/* =========================
   القائمة الجانبية
========================= */

function openMenu() {
    document
        .getElementById("sidebar")
        .classList.add("open");
}

function closeMenu() {
    document
        .getElementById("sidebar")
        .classList.remove("open");
}


/* =========================
   التنقل بين الصفحات
========================= */

function showPage(id) {

    document
        .querySelectorAll(".page")
        .forEach(page => {
            page.classList.remove("active");
        });

    const page = document.getElementById(id);

    if (page) {
        page.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    closeMenu();
}


/* =========================
   فتح المادة
========================= */

function openSubject(name, icon) {

    const title =
        document.getElementById("subjectTitle");

    title.innerHTML = icon + " " + name;

    showPage("subjectPage");
}


/* =========================
   فتح الروابط
========================= */

function openLink(button) {

    const input =
        button.parentElement.querySelector("input");

    let url = input.value.trim();

    if (!url) {
        alert("من فضلك ضع الرابط أولاً.");
        return;
    }

    if (
        !url.startsWith("http://") &&
        !url.startsWith("https://")
    ) {
        url = "https://" + url;
    }

    window.open(url, "_blank");
}


/* =========================
   إنشاء الحساب
========================= */

function register() {

    const name =
        document.getElementById("nameInput")
            .value.trim();

    const email =
        document.getElementById("emailInput")
            .value.trim();

    if (!name || !email) {

        alert(
            "من فضلك اكتب اسم الطالب والبريد الإلكتروني."
        );

        return;
    }

    localStorage.setItem(
        "studentName",
        name
    );

    localStorage.setItem(
        "studentEmail",
        email
    );

    document.getElementById(
        "studentName"
    ).textContent = name;

    document.getElementById(
        "profileName"
    ).textContent = name;

    alert("تم إنشاء الحساب بنجاح 🎉");

    showPage("subjects");
}


/* =========================
   تسجيل الدخول
========================= */

function login() {

    const email =
        document
            .querySelector("#login input[type='email']")
            .value
            .trim();

    if (!email) {

        alert(
            "من فضلك اكتب البريد الإلكتروني."
        );

        return;
    }

    alert(
        "تم تسجيل الدخول بنجاح 🚀"
    );

    showPage("subjects");
}


/* =========================
   تحميل بيانات الطالب
========================= */

window.addEventListener("load", function () {

    const name =
        localStorage.getItem("studentName");

    const email =
        localStorage.getItem("studentEmail");

    if (name) {

        document.getElementById(
            "studentName"
        ).textContent = name;

        document.getElementById(
            "profileName"
        ).textContent = name;
    }

});


/* =========================
   تأثير الضغط على الأزرار
========================= */

document.addEventListener(
    "click",
    function(event) {

        const button =
            event.target.closest("button");

        if (!button) return;

        button.style.transform = "scale(.96)";

        setTimeout(() => {
            button.style.transform = "";
        }, 120);

    }
);