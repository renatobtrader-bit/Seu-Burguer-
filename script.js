// Abas do cardápio digital
document.querySelectorAll('.tab').forEach(function (tab) {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.tab').forEach(function (t) { t.classList.remove('active'); });
    document.querySelectorAll('.menu-cat').forEach(function (c) { c.classList.remove('active'); });
    tab.classList.add('active');
    document.getElementById(tab.dataset.cat).classList.add('active');
  });
});
