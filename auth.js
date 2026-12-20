(function () {
  var URL = 'https://rirqudhswjxdqjxlyrky.supabase.co';
  var KEY = 'sb_publishable_rLjFHPMjjShjx1aT88ETAA_FIZbIRWP';
  var KEYS = ['registered', 'pf_name', 'pf_age', 'pf_gender', 'pf_email', 'pf_photo'];
  document.documentElement.style.visibility = 'hidden';
  window.doLogout = function () {
    var done = function () {
      try { KEYS.forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
      location.href = 'register.html';
    };
    (window.sb ? window.sb.auth.signOut() : Promise.resolve()).then(done, done);
  };
  var s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
  s.onerror = function () { location.replace('register.html'); };
  s.onload = function () {
    window.sb = supabase.createClient(URL, KEY);
    window.sb.auth.getSession().then(function (r) {
      var session = r.data && r.data.session;
      if (!session) { location.replace('register.html'); return; }
      var u = session.user, m = u.user_metadata || {};
      try {
        localStorage.setItem('registered', 'true');
        localStorage.setItem('pf_name', m.name || '');
        localStorage.setItem('pf_age', m.age || '');
        localStorage.setItem('pf_gender', m.gender || '');
        localStorage.setItem('pf_email', u.email || '');
      } catch (e) {}
      document.documentElement.style.visibility = '';
      window.sbUser = u;
      window.dispatchEvent(new Event('authready'));
    }, function () { location.replace('register.html'); });
  };
  document.head.appendChild(s);
})();
