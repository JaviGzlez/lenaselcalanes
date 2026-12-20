/* Leñas El Calañés — script principal */
{
  const PHONE = "34654799385";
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

  // ===================== FORMULARIO DE PEDIDO =====================
  // Se abre con el botón flotante de WhatsApp y con cualquier botón con data-pedido
  const PROVINCIAS = ["A Coruña","Álava","Albacete","Alicante","Almería","Asturias","Ávila","Badajoz","Barcelona","Bizkaia","Burgos","Cáceres","Cádiz","Cantabria","Castellón","Ciudad Real","Córdoba","Cuenca","Gipuzkoa","Girona","Granada","Guadalajara","Huelva","Huesca","Jaén","La Rioja","León","Lleida","Lugo","Madrid","Málaga","Murcia","Navarra","Ourense","Palencia","Pontevedra","Salamanca","Segovia","Sevilla","Soria","Tarragona","Teruel","Toledo","Valencia","Valladolid","Zamora","Zaragoza"];
  const USOS = {
    "Casa": ["Chimenea abierta","Chimenea cerrada","Cassette / insert","Estufa","Barbacoa","Horno de leña"],
    "Restaurante": ["Horno de leña","Parrilla / brasa","Asador"],
    "Otro negocio": ["Horno de leña","Parrilla / brasa","Calefacción","Otro"]
  };
  document.body.insertAdjacentHTML("beforeend", `
<dialog id="pedido" aria-labelledby="pdT">
  <div class="ph">
    <span class="wi"><svg><use href="#i-wa"/></svg></span>
    <div><h3 id="pdT">Haz tu pedido</h3><p>Te llegará a WhatsApp listo para enviar</p></div>
    <button class="x" type="button" data-close aria-label="Cerrar">×</button>
  </div>
  <form id="form" novalidate>
    <p class="sec">Tu pedido</p>
    <div class="f">
      <span class="t">¿Para dónde es la leña?</span>
      <div class="chips">
        <input type="radio" name="para" id="p1" value="Casa" checked><label for="p1">Para mi casa</label>
        <input type="radio" name="para" id="p2" value="Restaurante"><label for="p2">Para mi restaurante</label>
        <input type="radio" name="para" id="p3" value="Otro negocio"><label for="p3">Otro negocio</label>
      </div>
    </div>
    <div class="f" id="f-negocio" hidden>
      <label for="negocio">Nombre del restaurante o negocio</label>
      <input id="negocio" autocomplete="organization" placeholder="Ej.: Asador La Brasa">
    </div>
    <div class="f">
      <span class="t">¿Para qué la usarás?</span>
      <div class="chips" id="usos"></div>
    </div>
    <div class="row">
      <div class="f">
        <label for="formato">Formato</label>
        <select id="formato"><option>Sacos</option><option>Palé</option><option>A granel</option><option>No lo sé, aconsejadme</option></select>
      </div>
      <div class="f">
        <label for="tamano">Tamaño de la leña</label>
        <select id="tamano"><option>Aconsejadme</option><option>Pequeño</option><option>Mediano</option><option>Grande</option><option>Variado</option></select>
      </div>
    </div>
    <div class="f">
        <label for="cantidad">Cantidad aproximada</label>
        <input id="cantidad" placeholder="Ej.: 10 sacos, 1 palé">
    </div>

    <p class="sec">Datos de entrega</p>
    <div class="f" id="f-nombre">
      <label for="nombre">Nombre y apellidos</label>
      <input id="nombre" autocomplete="name" placeholder="Tu nombre">
      <span class="err">Dinos tu nombre</span>
    </div>
    <div class="f" id="f-dir">
      <label for="direccion">Dirección de entrega</label>
      <input id="direccion" autocomplete="street-address" placeholder="Calle, número, piso…">
      <span class="err">Indica la dirección de entrega</span>
    </div>
    <div class="row3">
      <div class="f" id="f-cp">
        <label for="cp">Código postal</label>
        <input id="cp" inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="41001">
        <span class="err">5 cifras</span>
      </div>
      <div class="f" id="f-loc">
        <label for="localidad">Localidad</label>
        <input id="localidad" autocomplete="address-level2" placeholder="Ej.: Sevilla">
        <span class="err">Indica la localidad</span>
      </div>
    </div>
    <div class="row">
      <div class="f" id="f-prov">
        <label for="provincia">Provincia</label>
        <select id="provincia"><option value="">Elige provincia</option>${PROVINCIAS.map(p => "<option>" + p + "</option>").join("")}</select>
        <span class="err">Elige la provincia</span>
      </div>
      <div class="f">
        <label for="cuando">¿Cuándo la necesitas?</label>
        <select id="cuando"><option>Lo antes posible</option><option>Esta semana</option><option>La próxima semana</option><option>Este mes</option><option>Sin prisa</option></select>
      </div>
    </div>
    <div class="f">
      <label for="notas">Comentarios <span class="opt">(opcional)</span></label>
      <textarea id="notas" placeholder="Acceso para el camión, horario de entrega, dudas…"></textarea>
    </div>
    <div class="f" id="f-priv">
      <label class="chk"><input type="checkbox" id="priv"> <span>He leído y acepto la <button type="button" class="lnk" data-legal="privacidad">política de privacidad</button>.</span></label>
      <span class="err">Necesitamos que aceptes la política de privacidad</span>
    </div>
  </form>
  <div class="pf">
    <button class="btn wa" type="submit" form="form"><svg><use href="#i-wa"/></svg>Enviar pedido por WhatsApp</button>
    <p class="fine">Sin compromiso. Te confirmamos precio y plazo antes de preparar el pedido.</p>
  </div>
</dialog>`);

  const pedido = document.getElementById("pedido");
  const setPara = v => {
    const r = pedido.querySelector('input[name="para"][value="' + v + '"]'); if (r) r.checked = true;
    document.getElementById("f-negocio").hidden = v === "Casa";
    document.getElementById("usos").innerHTML = USOS[v].map((u, i) =>
      '<input type="radio" name="uso" id="u' + i + '" value="' + u + '"' + (i ? "" : " checked") + '><label for="u' + i + '">' + u + '</label>').join("");
  };
  pedido.querySelectorAll('input[name="para"]').forEach(r => r.addEventListener("change", () => setPara(r.value)));
  setPara("Casa");

  const openPedido = para => {
    if (para && USOS[para]) setPara(para);
    if (!pedido.open) pedido.showModal();
    pedido.querySelector("form").scrollTop = 0;
  };
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-pedido]");
    if (!t) return;
    e.preventDefault();
    openPedido(t.dataset.pedido);
  });
  pedido.addEventListener("click", e => { if (e.target === pedido) pedido.close(); });

  const val = id => document.getElementById(id).value.trim();
  const checks = [
    ["f-nombre", () => !!val("nombre")],
    ["f-dir", () => !!val("direccion")],
    ["f-cp", () => /^\d{5}$/.test(val("cp"))],
    ["f-loc", () => !!val("localidad")],
    ["f-prov", () => !!val("provincia")],
    ["f-priv", () => document.getElementById("priv").checked]
  ];
  document.getElementById("form").addEventListener("submit", e => {
    e.preventDefault();
    let first = null;
    checks.forEach(([id, ok]) => { const bad = !ok(); document.getElementById(id).classList.toggle("bad", bad); if (bad && !first) first = id; });
    if (first) { const el = document.querySelector("#" + first + " input, #" + first + " select"); el.focus(); el.scrollIntoView({block: "center"}); return; }
    const para = pedido.querySelector('input[name="para"]:checked').value;
    const uso = (pedido.querySelector('input[name="uso"]:checked') || {}).value || "";
    const cliente = para === "Casa" ? "Particular" : para + (val("negocio") ? " · " + val("negocio") : "");
    const lines = [
      "🔥 *NUEVO PEDIDO · LEÑA DE ENCINA GOURMET*",
      "",
      "*Cliente:* " + cliente,
      "*Uso:* " + uso,
      "*Formato:* " + val("formato"),
      "*Tamaño:* " + val("tamano"),
      val("cantidad") ? "*Cantidad:* " + val("cantidad") : null,
      "*¿Cuándo?:* " + val("cuando"),
      "",
      "📍 *DATOS DE ENTREGA*",
      "*Nombre:* " + val("nombre"),
      "*Dirección:* " + val("direccion"),
      "*CP y localidad:* " + val("cp") + " " + val("localidad"),
      "*Provincia:* " + val("provincia"),
      val("notas") ? "" : null,
      val("notas") ? "📝 *Comentarios:* " + val("notas") : null,
      "",
      "¿Me podéis confirmar precio y plazo de entrega? ¡Gracias!"
    ].filter(x => x !== null);
    const url = waUrl(lines.join("\n"));
    const link = document.createElement("a");
    link.href = url; link.target = "_blank"; link.rel = "noopener";
    document.body.appendChild(link); link.click(); link.remove();
    pedido.close();
  });
  pedido.addEventListener("input", e => { const f = e.target.closest(".f"); if (f) f.classList.remove("bad"); });
  pedido.addEventListener("change", e => { const f = e.target.closest(".f"); if (f) f.classList.remove("bad"); });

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
    empresa:   "Leñas El Calañes S.L.",
    marca:     "Leñas El Calañés",
    nif:       "B13735212",
    direccion: "C/ Barrios, 38 · 21300 Calañas (Huelva)",   // Domicilio social
    tienda:    "Ctra. Gibraleón–Trigueros, frente al almacén de bombonas de Repsol",
    email:     "",                 // Sin correo: se deja vacío y no se muestra
    telefono:  "654 799 385",
    horario:   "Lunes a sábado, 08:00–20:00 · Domingo cerrado",
    registro:  "",                 // Registro Mercantil de Huelva: tomo, folio, hoja H-… (pedir a la gestoría)
    web:       "",                 // Dominio, p. ej. "www.lenaselcalanes.es"
    facebook:  "",                 // URL completa de la página de Facebook
    instagram: "",                 // URL completa del perfil de Instagram
    actualizado: "diciembre de 2026"
  };
  // =============================================================

  const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const PEND = {tienda:"Ctra. Gibraleón–Trigueros",empresa:"Titular pendiente",nif:"NIF pendiente",direccion:"Dirección pendiente",email:"Email pendiente",horario:"Horario pendiente",registro:"Datos registrales pendientes",web:"esta web"};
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
      <ul><li>Titular: ${D("empresa")} (nombre comercial: ${esc(DATOS.marca)})</li><li>NIF/CIF: ${D("nif")}</li><li>Domicilio social: ${D("direccion")}</li><li>Punto de venta: ${D("tienda")}</li>${DATOS.email ? `<li>Email: ${esc(DATOS.email)}</li>` : ""}<li>Teléfono / WhatsApp: ${esc(DATOS.telefono)}</li><li>Inscripción en el Registro Mercantil: ${D("registro")}</li></ul>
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
      <p>${D("empresa")} · NIF ${D("nif")} · ${D("direccion")} · Tel. y WhatsApp ${esc(DATOS.telefono)}</p>
      <h4>Qué datos tratamos</h4>
      <p>Los que nos facilitas al solicitar un pedido o escribirnos: nombre y apellidos, dirección de entrega, código postal, localidad, provincia, nombre del negocio si lo indicas, teléfono de WhatsApp y los detalles de tu pedido.</p>
      <h4>Para qué los usamos</h4>
      <ul><li>Responder a tu solicitud y darte precio y plazo de entrega.</li><li>Gestionar el pedido, el envío y la facturación si se formaliza.</li><li>Atender tus consultas.</li></ul>
      <h4>Base legal</h4>
      <p>La aplicación de medidas precontractuales y la ejecución del contrato a petición tuya (art. 6.1.b RGPD), tu consentimiento (art. 6.1.a RGPD) y, para la facturación, el cumplimiento de obligaciones legales (art. 6.1.c RGPD).</p>
      <h4>Cuánto tiempo los conservamos</h4>
      <p>Mientras dure la relación comercial y, después, durante los plazos legales exigidos (por ejemplo, obligaciones fiscales y contables).</p>
      <h4>A quién se comunican</h4>
      <p>No cedemos tus datos a terceros salvo obligación legal o cuando sea necesario para el envío (empresa de transporte). La comunicación se realiza a través de WhatsApp, servicio de WhatsApp Ireland Limited (grupo Meta), que puede implicar transferencias internacionales amparadas en las garantías adecuadas.</p>
      <h4>Tus derechos</h4>
      <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiéndonos por WhatsApp al ${esc(DATOS.telefono)} o por correo postal a ${D("direccion")}, indicando el derecho que quieres ejercer. Si consideras que no se han atendido correctamente, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>`],
    cookies: () => ["Política de cookies", `
      <p class="upd">Última actualización: ${esc(DATOS.actualizado)}</p>
      <h4>Qué son las cookies</h4>
      <p>Son pequeños archivos o datos que la web guarda en tu navegador para funcionar correctamente o recoger información sobre tu visita.</p>
      <h4>Cookies que utiliza esta web</h4>
      <table><thead><tr><th>Nombre</th><th>Tipo</th><th>Finalidad</th><th>Duración</th></tr></thead><tbody>
      <tr><td>lec_consent</td><td>Propia · Necesaria</td><td>Recordar tu elección sobre cookies</td><td>12 meses</td></tr>
      <tr><td>Google Maps</td><td>Terceros</td><td>Solo si pulsas «Ver mapa interactivo». Google puede instalar cookies propias.</td><td>Según Google</td></tr>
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

  // ===== Mapa (solo se carga al pulsar, para no instalar cookies de Google sin permiso) =====
  const lm = document.getElementById("loadMap");
  if (lm) lm.addEventListener("click", () => {
    document.getElementById("map").innerHTML = '<iframe title="Mapa: Leñas El Calañés, carretera Gibraleón–Trigueros" src="https://www.google.com/maps?q=37.3745451,-6.9279644&z=16&hl=es&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
  });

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
