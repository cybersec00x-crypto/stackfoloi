// الفورم بتتحط جوه <main> عشان تتنسق صح
const mainEl = document.querySelector('main');

const form = document.createElement('form');
form.className = 'login-form';
form.method = 'post';

const form_title = document.createElement('h2');
form_title.textContent = 'Log in';

const div_username = document.createElement('div');
const div_password = document.createElement('div');
div_username.className = 'field';
div_password.className = 'field';

// labels
const user_label = document.createElement('label');
const pass_label = document.createElement('label');
user_label.htmlFor = 'username';
user_label.textContent = 'Username (first name + last name)';
pass_label.htmlFor = 'password';
pass_label.textContent = 'Password';

// inputs
const username_inp = document.createElement('input');
const password_inp = document.createElement('input');
username_inp.type = 'text';
username_inp.id = 'username';
username_inp.name = 'username';
username_inp.maxLength = 60;
username_inp.required = true;
username_inp.autocomplete = 'username';
password_inp.type = 'password';
password_inp.id = 'password';
password_inp.name = 'password';
password_inp.maxLength = 128;
password_inp.required = true;
password_inp.autocomplete = 'current-password';

// submit + message
const submit_btn = document.createElement('button');
submit_btn.type = 'submit';
submit_btn.className = 'btn btn-dark';
submit_btn.textContent = 'Log in';

const msg = document.createElement('p');
msg.className = 'form-msg';
msg.setAttribute('role', 'alert');

// زرار العين: إظهار / إخفاء كلمة المرور
const pass_wrap = document.createElement('div');
pass_wrap.className = 'password-wrap';

const toggle_btn = document.createElement('button');
toggle_btn.type = 'button'; // عشان ميبعتش الفورم
toggle_btn.className = 'toggle-pass';
toggle_btn.setAttribute('aria-label', 'Show password');
toggle_btn.setAttribute('aria-pressed', 'false');

const EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.9 17.9A10.3 10.3 0 0 1 12 19c-6.4 0-10-7-10-7a17.6 17.6 0 0 1 4.1-4.9M9.9 5.2A9.6 9.6 0 0 1 12 5c6.4 0 10 7 10 7a17.5 17.5 0 0 1-2.2 3.2M1 1l22 22"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
toggle_btn.innerHTML = EYE;

toggle_btn.addEventListener('click', function () {
  const show = password_inp.type === 'password';
  password_inp.type = show ? 'text' : 'password';
  toggle_btn.innerHTML = show ? EYE_OFF : EYE;
  toggle_btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  toggle_btn.setAttribute('aria-pressed', String(show));
  password_inp.focus();
});

// appendChild
mainEl.appendChild(form);
form.appendChild(form_title);
form.appendChild(div_username);
form.appendChild(div_password);
form.appendChild(submit_btn);
form.appendChild(msg);

div_username.appendChild(user_label);
div_username.appendChild(username_inp);

pass_wrap.appendChild(password_inp);
pass_wrap.appendChild(toggle_btn);
div_password.appendChild(pass_label);
div_password.appendChild(pass_wrap);

// ---------- الحماية ----------
// ترميز الرموز الخطرة (<  >  &  "  '  `  /)
function escapeHTML(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;', '/': '&#x2F;' };
  return str.replace(/[&<>"'`/]/g, c => map[c]);
}

// القايمة المسموحة لاسم المستخدم
const USERNAME_RE = /^[\p{L}\p{N}_.@+#$%!*?-]{3,60}$/u;

form.addEventListener('submit', function (e) {
  e.preventDefault();
  msg.classList.remove('error');

  const username = username_inp.value.trim();
  const password = password_inp.value;

  if (!USERNAME_RE.test(username)) {
    msg.classList.add('error');
    msg.textContent = 'Username: 3-60 characters, letters, numbers and _ . - @ + # $ % ! * ? only.';
    return;
  }
  if (password.length < 1 || password.length > 128) {
    msg.classList.add('error');
    msg.textContent = 'Enter your password (up to 128 characters).';
    return;
  }

  // قراءة المستخدم المخزن في صفحة التسجيل
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('user')); } catch (err) {}

  // المقارنة بالقيمة الأصلية (من غير escape)
  if (!saved || saved.username !== username || saved.pass !== password) {
    msg.classList.add('error');
    msg.textContent = 'Wrong username or password.';
    return;
  }

  // تسجيل الدخول نجح
  // textContent بيعرض النص كما هو، فمش محتاج escape هنا
  msg.textContent = 'Welcome back, ' + username + '.';
  sessionStorage.setItem('loggedIn', 'true');

  setTimeout(function () {
    window.location.href = 'stackfolio.html';
  }, 800);
});