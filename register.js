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
