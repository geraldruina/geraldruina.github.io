
try {
  if (localStorage.getItem('registered') !== 'true') {
    location.replace('register.html');
  }
} catch (e) {
  location.replace('register.html');
}
