// ================== المتغيرات ==================
// عناصر الإدخال الخاصة بالتسجيل
var signupName = document.getElementById("signupName");
var signupEmail = document.getElementById("signupEmail");
var signupPassword = document.getElementById("signupPassword");

// عناصر الإدخال الخاصة بتسجيل الدخول
var signinEmail = document.getElementById("signinEmail");
var signinPassword = document.getElementById("signinPassword");

// مصفوفة لتخزين المستخدمين
var signUpArray = [];

// لو في مستخدمين مخزنين قبل كده في localStorage، نرجعهم
if (localStorage.getItem("users") != null) {
  signUpArray = JSON.parse(localStorage.getItem("users"));
}

// ================== حماية صفحة home ==================
// لو احنا في صفحة home.html
if (window.location.pathname.indexOf("home.html") !== -1) {
  // ومفيش مستخدم عامل تسجيل دخول
  if (!localStorage.getItem("sessionUsername")) {
    // نرجعه لصفحة تسجيل الدخول
    location.href = "index.html";
  }
}


// ================== الدوال ==================

// التحقق أن الحقول مش فاضية (signup)
function isEmpty() {
  if (
    signupName.value.trim() !== "" &&
    signupEmail.value.trim() !== "" &&
    signupPassword.value.trim() !== ""
  ) {
    return true;
  } else {
    return false;
  }
}

// التحقق من صحة الإيميل
function isValidEmail(email) {
  var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// هل الإيميل موجود قبل كده؟
function isEmailExist(email) {
  for (var i = 0; i < signUpArray.length; i++) {
    if (signUpArray[i].email.toLowerCase() === email.toLowerCase()) {
      return true;
    }
  }
  return false;
}

// تسجيل مستخدم جديد
function signUp() {
  // التحقق إن كل الحقول مكتوبة
  if (!isEmpty()) {
    document.getElementById("exist").innerHTML =
      '<span class="text-danger m-3">All inputs are required</span>';
    return;
  }

  // التحقق من صيغة الإيميل
  if (!isValidEmail(signupEmail.value)) {
    document.getElementById("exist").innerHTML =
      '<span class="text-danger m-3">Invalid email format</span>';
    return;
  } 

  // التأكد إن الإيميل مش موجود قبل كده
  if (isEmailExist(signupEmail.value)) {
    document.getElementById("exist").innerHTML =
      '<span class="text-danger m-3">Email already exists</span>';
    return;
  }

  // إنشاء مستخدم جديد
  var newUser = {
    name: signupName.value.trim(),
    email: signupEmail.value.trim(),
    password: signupPassword.value.trim(),
  };

  // إضافة المستخدم للمصفوفة وتخزينه في localStorage
  signUpArray.push(newUser);
  localStorage.setItem("users", JSON.stringify(signUpArray));

  // رسالة نجاح
  document.getElementById("exist").innerHTML =
    '<span class="text-success m-3">Success! Redirecting...</span>';

  // تحويل لصفحة تسجيل الدخول بعد ثانية ونص
  setTimeout(function () {
    location.href = "index.html";
  }, 1500);
}

// التحقق أن الحقول مش فاضية (login)
function isLoginEmpty() {
  if (signinEmail.value.trim() !== "" && signinPassword.value.trim() !== "") {
    return true;
  } else {
    return false;
  }
}

// تسجيل الدخول
function login() {
  if (!isLoginEmpty()) {
    document.getElementById("incorrect").innerHTML =
      '<span class="text-danger m-3">All inputs are required</span>';
    return;
  }

  var email = signinEmail.value.trim();
  var password = signinPassword.value.trim();

  // البحث عن المستخدم
  for (var i = 0; i < signUpArray.length; i++) {
    if (
      signUpArray[i].email.toLowerCase() === email.toLowerCase() &&
      signUpArray[i].password === password
    ) {
      // حفظ اسم المستخدم في localStorage
      localStorage.setItem("sessionUsername", signUpArray[i].name);

      // الدخول للصفحة الرئيسية
      location.href = "home.html";
      return;
    }
  }

  // لو البيانات غلط
  document.getElementById("incorrect").innerHTML =
    '<span class="p-2 text-danger">Incorrect email or password</span>';
}

// ================== الترحيب بالمستخدم ==================
var username = localStorage.getItem("sessionUsername");
if (username) {
  var userElement = document.getElementById("username");
  if (userElement) {
    userElement.textContent = "Welcome " + username;
  }
}


// تسجيل الخروج
function logout() {
  localStorage.removeItem("sessionUsername");
  location.href = "index.html";
}

// ================== الأحداث ==================
// الضغط على Enter = تسجيل دخول أو تسجيل جديد
document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    if (signinEmail && signinPassword) {
      login();
    } else if (signupEmail && signupPassword && signupName) {
      signUp();
    }
  }

  // الضغط على Escape = تسجيل خروج
  if (event.key === "Escape") {
    logout();
  }
});
