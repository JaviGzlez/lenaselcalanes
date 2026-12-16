/* Leñas El Calañés — script principal */
{
  const PHONE = "34600388354";
  const waUrl = t => "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(t);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".wa-link").forEach(a => {
    a.href = waUrl("¡Hola! Quiero información sobre la leña de encina de El Calañés.");
    a.target = "_blank"; a.rel = "noopener";
  });

  // Cabecera sólida al hacer scroll
  const top = document.getElementById("top");
  const onScroll = () => top.classList.toggle("solid", scrollY > 40 || document.body.classList.contains("is-post"));
  addEventListener("scroll", onScroll, {passive:true}); onScroll();

  // Vídeo de portada: vertical en móvil
  const hv = document.getElementById("heroVideo");
  if (hv) {
    if (matchMedia("(max-width: 700px)").matches) {
      hv.poster = "assets/img/vertical_poster.jpg";
      hv.innerHTML = '<source src="assets/video/vertical.mp4" type="video/mp4">';
      hv.load();
    }
    if (reduce) { hv.removeAttribute("autoplay"); hv.pause(); }
  }

  // Vídeos secundarios: cargan y se reproducen solo cuando se ven
  const vids = [...document.querySelectorAll("video")];
  const vo = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (v.dataset.src && !v.src) { v.src = v.dataset.src; }
      if (!reduce) v.play().catch(() => {});
    } else { v.pause(); }
  }), {rootMargin: "200px"});
  vids.forEach(v => vo.observe(v));

  // Formulario (solo en la portada)
  if (document.getElementById("form")) {
    // Formulario
    const USOS = {
      "Casa": ["Chimenea","Estufa","Barbacoa"],
      "Restaurante": ["Horno de leña","Parrilla / brasa","Asador"],
      "Otro negocio": ["Horno de leña","Parrilla / brasa","Calefacción","Otro"]
    };
    const setPara = v => {
      const r = document.querySelector('input[name="para"][value="' + v + '"]'); if (r) r.checked = true;
      document.getElementById("f-negocio").hidden = v === "Casa";
      document.getElementById("usos").innerHTML = USOS[v].map((u, i) =>
        '<input type="radio" name="uso" id="u' + i + '" value="' + u + '"' + (i ? "" : " checked") + '><label for="u' + i + '">' + u + '</label>').join("");
    };
    document.querySelectorAll('input[name="para"]').forEach(r => r.addEventListener("change", () => setPara(r.value)));
    setPara("Casa");
    document.querySelectorAll(".pick").forEach(b => b.addEventListener("click", () => {
      setPara(b.dataset.para);
      document.getElementById("reservar").scrollIntoView({behavior: reduce ? "auto" : "smooth"});
    }));

    const val = id => document.getElementById(id).value.trim();
    document.getElementById("form").addEventListener("submit", e => {
      e.preventDefault();
      const nombre = val("nombre"), cp = val("cp");
      const okN = !!nombre, okC = /^\d{5}$/.test(cp), okP = document.getElementById("priv").checked;
      document.getElementById("f-nombre").classList.toggle("bad", !okN);
      document.getElementById("f-cp").classList.toggle("bad", !okC);
      document.getElementById("f-priv").classList.toggle("bad", !okP);
      if (!okN || !okC || !okP) { document.querySelector(".bad input").focus(); return; }
      const para = document.querySelector('input[name="para"]:checked').value;
      const uso = (document.querySelector('input[name="uso"]:checked') || {}).value || "";
      const lines = [
        "¡Hola! Quiero reservar leña de encina 🔥", "",
        "• Para: " + para,
        para !== "Casa" && val("negocio") ? "• Negocio: " + val("negocio") : null,
        "• Uso: " + uso,
        "• Formato: " + val("formato"),
        val("cantidad") ? "• Cantidad: " + val("cantidad") : null,
        "• Nombre: " + nombre,
        "• Código postal: " + cp,
        val("localidad") ? "• Localidad: " + val("localidad") : null,
        val("notas") ? "• Comentarios: " + val("notas") : null,
        "", "¿Me decís precio y plazo de envío? Gracias."
      ].filter(x => x !== null);
      const url = waUrl(lines.join("\n"));
      const link = document.createElement("a");
      link.href = url; link.target = "_blank"; link.rel = "noopener";
      document.body.appendChild(link); link.click(); link.remove();
    });
    ["nombre","cp","priv"].forEach(id => document.getElementById(id).addEventListener("input", e => e.target.closest(".f").classList.remove("bad")));
  }

  document.getElementById("y").textContent = new Date().getFullYear();

  const flt = document.querySelector(".wa-float");
  setTimeout(() => flt.classList.add("hint"), 3000);
  setTimeout(() => flt.classList.remove("hint"), 9000);

  const els = document.querySelectorAll(".reveal");
  const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }), {threshold: .12});
  els.forEach(el => ro.observe(el));

  // ===================== DATOS DEL NEGOCIO =====================
  // Rellena estos datos y se actualizan solos en el pie y en los textos legales.
  const DATOS = {
    empresa:   "",                 // Nombre o razón social del titular, p. ej. "Juan Pérez García" o "Leñas El Calañés S.L."
    marca:     "Leñas El Calañés",
    nif:       "",                 // NIF / CIF
    direccion: "",                 // Calle, número, CP, localidad y provincia
    email:     "",                 // Correo de contacto
    telefono:  "600 38 83 54",
    horario:   "",                 // p. ej. "Lunes a sábado, 9:00–20:00"
    registro:  "",                 // Solo si es sociedad: datos del Registro Mercantil
    web:       "",                 // Dominio, p. ej. "www.lenaselcalanes.es"
    facebook:  "",                 // URL completa de la página de Facebook
    instagram: "",                 // URL completa del perfil de Instagram
    actualizado: "diciembre de 2026"
  };
  // =============================================================

  const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const PEND = {empresa:"Titular pendiente",nif:"NIF pendiente",direccion:"Dirección pendiente",email:"Email pendiente",horario:"Horario pendiente",registro:"Datos registrales pendientes",web:"esta web"};
  const D = k => DATOS[k] ? esc(DATOS[k]) : '<span class="pend">' + (PEND[k] || "Pendiente") + '</span>';

  document.querySelectorAll("[data-c]").forEach(el => {
    const k = el.dataset.c;
    if (k === "empresa") { el.innerHTML = DATOS.empresa ? esc(DATOS.empresa) : esc(DATOS.marca); return; }
    if (k === "email" && DATOS.email) { el.innerHTML = '<a href="mailto:' + esc(DATOS.email) + '">' + esc(DATOS.email) + '</a>'; return; }
    el.innerHTML = D(k);
  });
  [["s-fb","facebook"],["s-ig","instagram"]].forEach(([id,k]) => {
    const a = document.getElementById(id);
    if (DATOS[k]) { a.href = DATOS[k]; a.target = "_blank"; a.rel = "noopener"; }
    else a.addEventListener("click", e => e.preventDefault());
  });

  const LEGAL = {
    aviso: () => ["Aviso legal", `
      <p class="upd">Última actualización: ${esc(DATOS.actualizado)}</p>
      <h4>1. Datos identificativos</h4>
      <p>En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de ${D("web")}:</p>
      <ul><li>Titular: ${D("empresa")} (nombre comercial: ${esc(DATOS.marca)})</li><li>NIF/CIF: ${D("nif")}</li><li>Domicilio: ${D("direccion")}</li><li>Email: ${D("email")}</li><li>Teléfono / WhatsApp: ${esc(DATOS.telefono)}</li>${DATOS.registro ? `<li>Inscripción registral: ${esc(DATOS.registro)}</li>` : ""}</ul>
      <h4>2. Objeto</h4>
      <p>Esta web informa sobre la venta de leña de encina y permite solicitar pedidos a través de WhatsApp. La solicitud no constituye una compra: el precio, el envío y el plazo se confirman por WhatsApp antes de cerrar cualquier pedido.</p>
      <h4>3. Condiciones de uso</h4>
      <p>El acceso a la web es gratuito e implica la aceptación de este aviso legal. El usuario se compromete a hacer un uso adecuado de los contenidos y a no emplearlos para actividades ilícitas o contrarias a la buena fe.</p>
      <h4>4. Propiedad intelectual e industrial</h4>
      <p>Los textos, el logotipo, el diseño y el código de esta web son propiedad del titular o se usan con licencia. Queda prohibida su reproducción, distribución o transformación sin autorización. Los vídeos de stock utilizados se emplean conforme a la licencia de su proveedor.</p>
      <h4>5. Responsabilidad</h4>
      <p>El titular no se hace responsable de los daños derivados de un uso indebido de la web ni de interrupciones técnicas ajenas a su control. Los enlaces a sitios de terceros (como WhatsApp, Facebook o Instagram) se rigen por sus propias condiciones.</p>
      <h4>6. Legislación aplicable</h4>
      <p>Este aviso legal se rige por la legislación española. Para cualquier controversia serán competentes los juzgados y tribunales que correspondan conforme a la normativa de consumidores y usuarios.</p>`],
    privacidad: () => ["Política de privacidad", `
      <p class="upd">Última actualización: ${esc(DATOS.actualizado)}</p>
      <h4>Responsable del tratamiento</h4>
      <p>${D("empresa")} · NIF ${D("nif")} · ${D("direccion")} · ${D("email")} · ${esc(DATOS.telefono)}</p>
      <h4>Qué datos tratamos</h4>
      <p>Los que nos facilitas al solicitar un pedido o escribirnos: nombre, código postal, localidad, nombre del negocio si lo indicas, teléfono de WhatsApp y los detalles de tu pedido.</p>
      <h4>Para qué los usamos</h4>
      <ul><li>Responder a tu solicitud y darte precio y plazo de entrega.</li><li>Gestionar el pedido, el envío y la facturación si se formaliza.</li><li>Atender tus consultas.</li></ul>
      <h4>Base legal</h4>
      <p>La aplicación de medidas precontractuales y la ejecución del contrato a petición tuya (art. 6.1.b RGPD), tu consentimiento (art. 6.1.a RGPD) y, para la facturación, el cumplimiento de obligaciones legales (art. 6.1.c RGPD).</p>
      <h4>Cuánto tiempo los conservamos</h4>
      <p>Mientras dure la relación comercial y, después, durante los plazos legales exigidos (por ejemplo, obligaciones fiscales y contables).</p>
      <h4>A quién se comunican</h4>
      <p>No cedemos tus datos a terceros salvo obligación legal o cuando sea necesario para el envío (empresa de transporte). La comunicación se realiza a través de WhatsApp, servicio de WhatsApp Ireland Limited (grupo Meta), que puede implicar transferencias internacionales amparadas en las garantías adecuadas.</p>
      <h4>Tus derechos</h4>
      <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a ${D("email")}. Si consideras que no se han atendido correctamente, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>`],
    cookies: () => ["Política de cookies", `
      <p class="upd">Última actualización: ${esc(DATOS.actualizado)}</p>
      <h4>Qué son las cookies</h4>
      <p>Son pequeños archivos o datos que la web guarda en tu navegador para funcionar correctamente o recoger información sobre tu visita.</p>
      <h4>Cookies que utiliza esta web</h4>
      <table><thead><tr><th>Nombre</th><th>Tipo</th><th>Finalidad</th><th>Duración</th></tr></thead><tbody>
      <tr><td>lec_consent</td><td>Propia · Necesaria</td><td>Recordar tu elección sobre cookies</td><td>12 meses</td></tr>
      <tr><td>—</td><td>Análisis</td><td>Solo si las aceptas. Actualmente no se usan.</td><td>—</td></tr>
      <tr><td>—</td><td>Marketing</td><td>Solo si las aceptas. Actualmente no se usan.</td><td>—</td></tr>
      </tbody></table>
      <p>Si en el futuro se incorporan herramientas de análisis (como Google Analytics) o de publicidad (como el píxel de Meta), se añadirán a esta tabla y solo se activarán con tu consentimiento.</p>
      <h4>Cómo gestionarlas</h4>
      <p>Puedes cambiar tu decisión en cualquier momento desde <button class="lnk" data-cookie-settings style="text-decoration:underline;font-weight:600;color:var(--bark)">Configurar cookies</button>. También puedes borrarlas o bloquearlas desde la configuración de tu navegador.</p>`]
  };

  const legal = document.getElementById("legal");
  const openLegal = k => {
    const [t, html] = LEGAL[k]();
    document.getElementById("lgT").textContent = t;
    document.getElementById("lgB").innerHTML = html;
    if (!legal.open) legal.showModal();
    legal.querySelector(".db").scrollTop = 0;
  };

  // ===== Consentimiento de cookies =====
  const KEY = "lec_consent";
  const ck = document.getElementById("ck"), prefs = document.getElementById("ckPrefs");
  const ckA = document.getElementById("ckA"), ckM = document.getElementById("ckM");
  const fl = document.querySelector(".wa-float");
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } };
  const write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
  // Aquí se cargarán las herramientas cuando se usen (Google Analytics, píxel de Meta…)
  const applyConsent = c => {
    if (c.analytics) { /* cargar analítica aquí */ }
    if (c.marketing) { /* cargar píxel de Meta aquí */ }
  };
  const showBanner = on => {
    if (on) { ck.hidden = false; requestAnimationFrame(() => ck.classList.add("on")); }
    else { ck.classList.remove("on"); setTimeout(() => ck.hidden = true, 400); }
    fl.style.bottom = on && innerWidth <= 560 ? (ck.offsetHeight + 24) + "px" : "";
  };
  const decide = (analytics, marketing) => {
    const c = {necessary: true, analytics, marketing, date: new Date().toISOString().slice(0, 10)};
    write(c); applyConsent(c); showBanner(false); if (prefs.open) prefs.close();
  };
  const saved = read();
  if (saved) applyConsent(saved); else setTimeout(() => showBanner(true), 700);

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-legal],[data-cookie-settings],[data-ck],[data-close]");
    if (!t) return;
    if (t.dataset.legal) { e.preventDefault(); openLegal(t.dataset.legal); }
    else if (t.hasAttribute("data-cookie-settings")) {
      const c = read() || {}; ckA.checked = !!c.analytics; ckM.checked = !!c.marketing;
      if (legal.open) legal.close();
      prefs.showModal();
    }
    else if (t.dataset.ck === "accept") decide(true, true);
    else if (t.dataset.ck === "reject") decide(false, false);
    else if (t.dataset.ck === "save") decide(ckA.checked, ckM.checked);
    else if (t.hasAttribute("data-close")) t.closest("dialog").close();
  });
  [legal, prefs].forEach(d => d.addEventListener("click", e => { if (e.target === d) d.close(); }));

  // ===== Artículo del blog: botones de compartir =====
  if (document.getElementById("shCopy")) {
    const url = location.href, title = document.querySelector("h1").textContent;
    document.getElementById("shWa").href = "https://wa.me/?text=" + encodeURIComponent(title + " — " + url);
    document.getElementById("shFb").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url);
  document.getElementById("shCopy").addEventListener("click", e => {
    navigator.clipboard.writeText(location.href).then(() => { e.target.textContent = "¡Copiado!"; setTimeout(() => e.target.textContent = "Copiar enlace", 2000); }).catch(() => {});
    });
  }
}
