"use strict";
// Scroll header
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    const actualizarHeaderAlScroll = () => {
        if (!header)
            return;
        header.classList.toggle('header--scrolled', window.scrollY > 20);
    };
    actualizarHeaderAlScroll();
    window.addEventListener('scroll', actualizarHeaderAlScroll, { passive: true });
});
// Selector y pestañas del mockup
document.addEventListener('DOMContentLoaded', () => {
    const selectorBtns = document.querySelectorAll('.selector-btn');
    const modoVistas = document.querySelectorAll('.modo-vista');
    selectorBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const modo = btn.dataset.modo;
            if (!modo)
                return;
            selectorBtns.forEach((b) => b.classList.remove('activo'));
            modoVistas.forEach((v) => v.classList.remove('visible'));
            btn.classList.add('activo');
            const panelDestino = document.querySelector(`.modo-vista[data-modo-panel="${modo}"]`);
            panelDestino?.classList.add('visible');
        });
    });
    const tabs = document.querySelectorAll('.mockup-tab');
    const panels = document.querySelectorAll('.mockup-vista');
    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const destino = tab.dataset.tab;
            if (!destino)
                return;
            tabs.forEach((t) => t.classList.remove('activa'));
            panels.forEach((p) => p.classList.remove('visible'));
            tab.classList.add('activa');
            const vistaDestino = document.querySelector(`.mockup-vista[data-panel="${destino}"]`);
            vistaDestino?.classList.add('visible');
        });
    });
});
// Cajones desplegables (Problema y Confianza)
document.addEventListener('DOMContentLoaded', () => {
    const cajonHeaders = document.querySelectorAll('.cajon-header');
    cajonHeaders.forEach((headerBtn) => {
        headerBtn.addEventListener('click', () => {
            const cajon = headerBtn.parentElement;
            if (!cajon)
                return;
            const estaAbierto = cajon.classList.contains('abierto');
            cajon.classList.toggle('abierto', !estaAbierto);
            headerBtn.setAttribute('aria-expanded', String(!estaAbierto));
            const icono = headerBtn.querySelector('.cajon-icono');
            if (icono) {
                icono.textContent = !estaAbierto ? '−' : '+';
            }
        });
    });
});
// Pestañas interactivas de La Suite Contabler
document.addEventListener('DOMContentLoaded', () => {
    const suiteTabs = document.querySelectorAll('.suite-tab');
    const suitePanels = document.querySelectorAll('.suite-panel');
    suiteTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const target = tab.dataset.suite;
            if (!target)
                return;
            suiteTabs.forEach((t) => t.classList.remove('activa'));
            suitePanels.forEach((p) => p.classList.remove('visible'));
            tab.classList.add('activa');
            const panel = document.querySelector(`.suite-panel[data-suite-panel="${target}"]`);
            panel?.classList.add('visible');
        });
    });
});
// Estadísticas interactivas: Contabler vs. Método tradicional
document.addEventListener('DOMContentLoaded', () => {
    const datosPorModo = {
        contabler: {
            cruceTxt: '< 30 seg',
            crucePct: '12%',
            muestraTxt: '100 %',
            muestraPct: '100%',
            cufeTxt: 'Masiva automática',
            cufePct: '95%',
            nota: 'Cruce con tolerancia y ceros corregidos · Papeles de trabajo formulados listos para firma.'
        },
        tradicional: {
            cruceTxt: '3 a 5 días',
            crucePct: '85%',
            muestraTxt: '10 a 20 facturas',
            muestraPct: '18%',
            cufeTxt: 'Manual factura a factura',
            cufePct: '20%',
            nota: 'Cruces en VLOOKUP que se rompen · Riesgo de sanción por eventos 030–033 o tarifas mal liquidadas.'
        }
    };
    const statsBtns = document.querySelectorAll('.stats-btn');
    const cruceTxt = document.getElementById('stat-cruce-txt');
    const cruceBarra = document.getElementById('stat-cruce-barra');
    const muestraTxt = document.getElementById('stat-muestra-txt');
    const muestraBarra = document.getElementById('stat-muestra-barra');
    const cufeTxt = document.getElementById('stat-cufe-txt');
    const cufeBarra = document.getElementById('stat-cufe-barra');
    const notaEl = document.getElementById('stat-nota');
    statsBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const modo = btn.dataset.stats;
            if (!modo || !datosPorModo[modo])
                return;
            statsBtns.forEach((b) => b.classList.remove('activo'));
            btn.classList.add('activo');
            const d = datosPorModo[modo];
            if (cruceTxt)
                cruceTxt.textContent = d.cruceTxt;
            if (cruceBarra)
                cruceBarra.style.width = d.crucePct;
            if (muestraTxt)
                muestraTxt.textContent = d.muestraTxt;
            if (muestraBarra)
                muestraBarra.style.width = d.muestraPct;
            if (cufeTxt)
                cufeTxt.textContent = d.cufeTxt;
            if (cufeBarra)
                cufeBarra.style.width = d.cufePct;
            if (notaEl)
                notaEl.textContent = d.nota;
        });
    });
});
//Fecha atuomatica
const spanYear = document.querySelector('#year');
const yearActual = new Date().getFullYear();
if (spanYear) {
    spanYear.textContent = String(yearActual);
}
;
//# sourceMappingURL=main.js.map