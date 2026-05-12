(function () {
  const BRAND = 'ShopEasy';

  function navHtml(active) {
    const is = (key) => (active === key ? 'active' : '');
    const loginActive = active === 'login' ? 'store-login-active' : '';
    return `
<nav class="navbar navbar-expand-lg navbar-dark store-navbar py-2 py-lg-2">
  <div class="container-xxl">
    <a class="navbar-brand store-brand d-flex align-items-center gap-2" href="/index.html" title="${BRAND}">
      <span class="store-logo-mark" aria-hidden="true"><i class="bi bi-shop"></i></span>
      <span class="store-brand-text">${BRAND}</span>
    </a>
    <div class="d-flex align-items-center gap-2 d-lg-none">
      <a href="/carrito.html" class="btn btn-outline-light btn-sm rounded-pill position-relative d-none" id="navCartBtnMobile">
        <i class="bi bi-cart3"></i>
        <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark d-none" id="cartCountMobile">0</span>
      </a>
      <button class="navbar-toggler rounded-3 border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#storeNavCollapse"
        aria-controls="storeNavCollapse" aria-expanded="false" aria-label="Menú">
        <span class="navbar-toggler-icon"></span>
      </button>
    </div>
    <div class="collapse navbar-collapse" id="storeNavCollapse">
      <ul class="navbar-nav mx-lg-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-1">
        <li class="nav-item"><a class="nav-link nav-pill ${is('home')}" href="/index.html">Inicio</a></li>
        <li class="nav-item"><a class="nav-link nav-pill ${is('menu')}" href="/menu.html"><i class="bi bi-journal-text me-1"></i>Menú</a></li>
        <li class="nav-item d-none" id="navDashboardLi"><a class="nav-link nav-pill ${is('dashboard')}" href="/dashboard.html">Mis Pedidos</a></li>
      </ul>
      <ul class="navbar-nav ms-lg-auto align-items-lg-center gap-2">
        <!-- Carrito (solo visible cuando hay sesión) -->
        <li class="nav-item d-none" id="navCartLi">
          <a href="/carrito.html" class="btn btn-outline-light rounded-pill px-3 position-relative" id="navCartBtn">
            <i class="bi bi-cart3 me-1"></i>Carrito
            <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark d-none" id="cartCount">0</span>
          </a>
        </li>
        <li class="nav-item" id="navLoginLi">
          <a class="btn btn-store-login rounded-pill px-4 ${loginActive}" href="/login.html"><i class="bi bi-person-circle me-1"></i> Login</a>
        </li>
        <li class="nav-item d-none" id="navLogoutLi">
          <div class="d-flex align-items-center gap-3">
             <span class="text-white-50 small d-none d-lg-block" id="navUserName"></span>
             <a class="nav-link text-white-50 py-2" href="#" id="storeBtnLogout" title="Cerrar sesión"><i class="bi bi-box-arrow-right me-1"></i> Salir</a>
          </div>
        </li>
      </ul>
    </div>
  </div>
</nav>`;
  }

  async function refreshCartCount() {
    const token = typeof getToken === 'function' ? getToken() : null;
    if (!token) return;
    try {
      const apiBase = typeof API_BASE !== 'undefined' ? API_BASE : '';
      const data = await fetch(`${apiBase}/api/carrito`, {
        headers: { 'Authorization': 'Bearer ' + token }
      }).then(r => r.json());
      const count = (data.items || []).length;
      ['cartCount', 'cartCountMobile'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
          el.textContent = count;
          el.classList.toggle('d-none', count === 0);
        }
      });
    } catch (e) { /* silencioso */ }
  }

  function mount() {
    const el = document.getElementById('store-navbar-mount');
    if (!el) return;
    const active = el.getAttribute('data-active') || 'home';
    el.outerHTML = navHtml(active);
    syncAuthUi();
    document.getElementById('storeBtnLogout')?.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof clearAuth === 'function') clearAuth();
      window.location.href = '/index.html';
    });
  }

  function syncAuthUi() {
    const u = typeof getUsuario === 'function' ? getUsuario() : null;
    const token = typeof getToken === 'function' ? getToken() : null;
    document.getElementById('navLoginLi')?.classList.toggle('d-none', !!token);
    document.getElementById('navLogoutLi')?.classList.toggle('d-none', !token);
    document.getElementById('navDashboardLi')?.classList.toggle('d-none', !token);
    document.getElementById('navCartLi')?.classList.toggle('d-none', !token);
    document.getElementById('navCartBtnMobile')?.classList.toggle('d-none', !token);

    if (u && document.getElementById('navUserName')) {
      document.getElementById('navUserName').textContent = u.nombre;
    }
    document.getElementById('ctaRegistro')?.classList.toggle('d-none', !!token);

    if (token) refreshCartCount();
  }

  document.addEventListener('DOMContentLoaded', () => {
    mount();
  });

  window.StoreNav = { syncAuthUi, mount, refreshCartCount };
})();
