const sb = supabase.createClient('https://rirqudhswjxdqjxlyrky.supabase.co', 'sb_publishable_rLjFHPMjjShjx1aT88ETAA_FIZbIRWP');
const $ = id => document.getElementById(id);
const msg = $('authMsg');

sb.auth.getSession().then(({ data }) => { if (data.session) location.replace('index.html'); });

function showTab(t) {
  const login = t === 'login';
  $('loginForm').hidden = !login;
  $('signupForm').hidden = login;
  $('tabLogin').setAttribute('aria-selected', login);
  $('tabSignup').setAttribute('aria-selected', !login);
  msg.textContent = '';
}
$('tabLogin').onclick = () => showTab('login');
$('tabSignup').onclick = () => showTab('signup');

function store(u) {
  const m = u.user_metadata || {};
  try {
    localStorage.setItem('registered', 'true');
    localStorage.setItem('pf_name', m.name || '');
    localStorage.setItem('pf_age', m.age || '');
    localStorage.setItem('pf_gender', m.gender || '');
    localStorage.setItem('pf_email', u.email || '');
  } catch (e) {}
}
function enter(user) {
  store(user);
  msg.textContent = 'Welcome, ' + ((user.user_metadata || {}).name || 'friend') + '! Opening the website...';
  setTimeout(() => { location.href = 'index.html'; }, 800);
}

$('loginForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type=submit]');
  btn.disabled = true; msg.textContent = 'Logging in...';
  const { data, error } = await sb.auth.signInWithPassword({ email: $('lemail').value.trim(), password: $('lpass').value });
  btn.disabled = false;
  if (error) { msg.textContent = error.message; return; }
  enter(data.user);
});

$('signupForm').addEventListener('submit', async e => {
  e.preventDefault();
  if ($('spass').value !== $('spass2').value) { msg.textContent = 'Passwords do not match.'; return; }
  const btn = e.target.querySelector('button[type=submit]');
  const info = { name: $('name').value.trim(), age: Number($('age').value), gender: $('gender').value };
  const email = $('semail').value.trim();
  btn.disabled = true; msg.textContent = 'Creating your account...';
  const { data, error } = await sb.auth.signUp({ email, password: $('spass').value, options: { data: info } });
  btn.disabled = false;
  if (error) { msg.textContent = error.message; return; }
  sb.from('registrations').insert([{ ...info, email }]).then(() => {}, () => {});
  if (data.session) { enter(data.user); return; }
  msg.textContent = 'Account created! Check your email to confirm it, then log in.';
  showTab('login'); msg.textContent = 'Account created! Check your email to confirm it, then log in.';
});

/* show u hide password button ni dria hoyyyyyyyyy*/
(function () {
  const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const EYE_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7c1.9 0 3.6-.5 5-1.3M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
  document.querySelectorAll('input[type="password"]').forEach(input => {
    const wrap = document.createElement('div');
    wrap.className = 'pw';
    input.parentNode.insertBefore(wrap, input);
    wrap.appendChild(input);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'eye';
    btn.setAttribute('aria-label', 'Show password');
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = EYE;
    btn.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.innerHTML = show ? EYE_OFF : EYE;
      btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      btn.setAttribute('aria-pressed', String(show));
      input.focus();
    });
    wrap.appendChild(btn);
  });
})();
