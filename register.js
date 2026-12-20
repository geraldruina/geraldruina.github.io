
const SUPABASE_URL = 'https://rirqudhswjxdqjxlyrky.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_rLjFHPMjjShjx1aT88ETAA_FIZbIRWP';


const form = document.getElementById('regForm');
const msg = document.getElementById('formMsg');
const configured = !SUPABASE_URL.startsWith('PASTE') && !SUPABASE_ANON_KEY.startsWith('PASTE');
const db = configured ? supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

form.addEventListener('submit', async function (e) {
  e.preventDefault();

  if (!db) {
    msg.textContent = 'Database not connected yet. Add your Supabase URL and key in register.js.';
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  const row = {
    name: form.name.value.trim(),
    age: Number(form.age.value),
    gender: form.gender.value,
    email: form.email.value.trim()
  };

  button.disabled = true;
  msg.textContent = 'Saving...';

  const { error } = await db.from('registrations').insert([row]);

  if (error) {
    console.error(error);
    msg.textContent = 'Sorry, something went wrong. Please try again.';
  } else {
    msg.textContent = 'Thanks, ' + row.name + '! Opening the website...';
    try { localStorage.setItem('registered', 'true'); localStorage.setItem('pf_name', row.name); localStorage.setItem('pf_age', row.age); localStorage.setItem('pf_gender', row.gender); localStorage.setItem('pf_email', row.email); } catch (err) {}
    form.reset();
    setTimeout(function () { location.href = 'index.html'; }, 1000);
    return;
  }
  button.disabled = false;
});
