(function () {
  var URL = 'https://rirqudhswjxdqjxlyrky.supabase.co';
  var KEY = 'sb_publishable_rLjFHPMjjShjx1aT88ETAA_FIZbIRWP';
  var KEYS = ['registered', 'pf_name', 'pf_age', 'pf_gender', 'pf_email', 'pf_photo'];
  document.documentElement.style.visibility = 'hidden';

  window.doLogout = function () {
    var finished = false;
    var done = function () {
      if (finished) return;
      finished = true;
      try {
        Object.keys(localStorage).forEach(function (k) {
          if (k.indexOf('sb-') === 0 || KEYS.indexOf(k) > -1) localStorage.removeItem(k);
        });
      } catch (e) {}
      location.replace('register.html');
    };
    if (!window.sb) { done(); return; }
    window.sb.auth.signOut({ scope: 'local' }).then(done, done);
    setTimeout(done, 1500);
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
