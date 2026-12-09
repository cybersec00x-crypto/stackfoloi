const mainEl = document.querySelector('main');

const form = document.createElement('form');
form.className = 'login-form';
form.method = 'post';
form.noValidate = true; // الفحص بتاعنا إحنا، مش بتاع المتصفح

const form_title = document.createElement('h2');
form_title.textContent = 'Create account';

// ---------- بناء الحقول ----------
function makeField(id, labelText, type, maxLen, autocomplete, hintText) {
  const field = document.createElement('div');
  field.className = 'field';

  const label = document.createElement('label');
  label.htmlFor = id;
  label.textContent = labelText;

  const input = document.createElement('input');
  input.type = type;
  input.id = id;
  input.name = id;
  input.maxLength = maxLen;
  input.autocomplete = autocomplete;

  const error = document.createElement('p');
  error.className = 'field-error';
  error.id = id + '-error';
  input.setAttribute('aria-describedby', error.id);

  field.appendChild(label);
  field.appendChild(input);
  if (hintText) {
    const hint = document.createElement('p');
    hint.className = 'field-hint';
    hint.textContent = hintText;
    field.appendChild(hint);
  }
  field.appendChild(error);
  return { field, input, error };
}

const NAME_HINT = 'Letters with at least one number and one symbol (_ . - @ + # $ % ! * ?).';
const first = makeField('firstname', 'First name', 'text', 30, 'given-name', NAME_HINT);
const last  = makeField('lastname',  'Last name',  'text', 30, 'family-name', NAME_HINT);
const pass  = makeField('password',  'Password',   'password', 128, 'new-password',
                        'At least 8 characters with a number and a symbol.');

// ---------- زرار العين ----------
const EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.9 17.9A10.3 10.3 0 0 1 12 19c-6.4 0-10-7-10-7a17.6 17.6 0 0 1 4.1-4.9M9.9 5.2A9.6 9.6 0 0 1 12 5c6.4 0 10 7 10 7a17.5 17.5 0 0 1-2.2 3.2M1 1l22 22"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';

const pass_wrap = document.createElement('div');
pass_wrap.className = 'password-wrap';

const toggle_btn = document.createElement('button');
toggle_btn.type = 'button';
toggle_btn.className = 'toggle-pass';
toggle_btn.setAttribute('aria-label', 'Show password');
toggle_btn.setAttribute('aria-pressed', 'false');
toggle_btn.innerHTML = EYE;

toggle_btn.addEventListener('click', function () {
  const show = pass.input.type === 'password';
  pass.input.type = show ? 'text' : 'password';
  toggle_btn.innerHTML = show ? EYE_OFF : EYE;
  toggle_btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
  toggle_btn.setAttribute('aria-pressed', String(show));
  pass.input.focus();
});

// حط الـ input جوه الغلاف مع العين
pass.input.parentNode.insertBefore(pass_wrap, pass.input);
pass_wrap.appendChild(pass.input);
pass_wrap.appendChild(toggle_btn);

// ---------- زرار الإرسال والرسالة ----------
const submit_btn = document.createElement('button');
submit_btn.type = 'submit';
submit_btn.className = 'btn btn-dark';
submit_btn.textContent = 'Create account';

const msg = document.createElement('p');
msg.className = 'form-msg';
msg.setAttribute('role', 'alert');

// appendChild
mainEl.appendChild(form);
form.appendChild(form_title);
form.appendChild(first.field);
form.appendChild(last.field);
form.appendChild(pass.field);
form.appendChild(submit_btn);
form.appendChild(msg);

// ---------- الفحص والحماية ----------
// ترميز الرموز الخطرة (<  >  &  "  '  `  /)
function escapeHTML(str) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;', '/': '&#x2F;' };
  return str.replace(/[&<>"'`/]/g, c => map[c]);
}

// الاسم: حروف وأرقام والرموز المسموحة بس، من 3 لـ 30
const NAME_ALLOWED = /^[\p{L}\p{N}_.@+#$%!*?-]{3,30}$/u;
const NAME_SYMBOL  = /[_.@+#$%!*?-]/;
const HAS_DIGIT    = /\p{N}/u;
const PASS_SYMBOL  = /[^\p{L}\p{N}\s]/u;

function checkName(value) {
  if (!NAME_ALLOWED.test(value)) {
    return 'Use 3-30 characters: letters, numbers and _ . - @ + # $ % ! * ? only.';
  }
  if (!HAS_DIGIT.test(value))   return 'Add at least one number.';
  if (!NAME_SYMBOL.test(value)) return 'Add at least one symbol (_ . - @ + # $ % ! * ?).';
  return '';
}

function checkPassword(value) {
  if (value.length < 8 || value.length > 128) return 'Use 8 to 128 characters.';
  if (!HAS_DIGIT.test(value))   return 'Add at least one number.';
  if (!PASS_SYMBOL.test(value)) return 'Add at least one symbol, like ! @ # $ %.';
  return '';
}

function showError(f, text) {
  f.error.textContent = text;
  f.input.setAttribute('aria-invalid', text ? 'true' : 'false');
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  msg.classList.remove('error');
  msg.textContent = '';

  const firstname = first.input.value.trim();
  const lastname  = last.input.value.trim();
  const password  = pass.input.value; // مبنغيرش فيها حاجة

  const e1 = checkName(firstname);
  const e2 = checkName(lastname);
  const e3 = checkPassword(password);

  showError(first, e1);
  showError(last, e2);
  showError(pass, e3);

  if (e1 || e2 || e3) {
    msg.classList.add('error');
    msg.textContent = 'Fix the fields above and try again.';
    return;
  }

   const safe_first = escapeHTML(firstname);
  const safe_last  = escapeHTML(lastname);

  // تخزين موقت
  localStorage.setItem('user', JSON.stringify({
    username: safe_first+safe_last,
    pass:password,
  }));

  // هنا تبعت safe_first و safe_last والـ password للسيرفر (fetch أو غيره)
  msg.textContent = 'Account ready for ' + safe_first + ' ' + safe_last + '.';
});
