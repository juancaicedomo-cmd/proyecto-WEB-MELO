function showAlert(containerId, mensaje, tipo = 'info') {
  const el = document.getElementById(containerId);
  if (!el) return;
  const cls =
    tipo === 'success'
      ? 'alert-success'
      : tipo === 'danger'
        ? 'alert-danger'
        : tipo === 'warning'
          ? 'alert-warning'
          : 'alert-info';
  el.innerHTML = `<div class="alert ${cls} alert-dismissible fade show store-alert-item shadow-sm" role="alert">${escapeHtml(
    mensaje
  )}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
}

function escapeHtml(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}

async function fetchJson(url, options = {}) {
  let res;
  try {
    res = await fetch(url, options);
  } catch (e) {
    const red =
      typeof navigator !== 'undefined' && navigator.onLine === false
        ? 'Sin internet.'
        : 'No se pudo contactar al servidor. Por favor, asegúrate de que el servicio esté activo.';
    throw new Error(e.name === 'TypeError' || e.message === 'Failed to fetch' ? red : e.message || 'Error de red');
  }
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = { mensaje: 'El servidor no devolvió JSON (¿el backend está en marcha?)' };
  }
  if (!res.ok) {
    const err = new Error(data.mensaje || `Error ${res.status}`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}
