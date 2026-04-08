/**
 * DATA: Lista Completa de los 35 Candidatos Presidenciales - Perú 2026
 * Clasificación basada en el Análisis de Riesgo País y Gobernabilidad 2026.
 */

const candidatos = [
  // --- BLOQUE 1: ESTABILIDAD ALTA / TÉCNICOS ---
  {
    nombre: "Francisco Diez-Canseco",
    partido: "Perú Acción",
    resumen: "Economía social de mercado y apoyo a la microempresa.",
    ideas: ["Crédito barato para PYMES", "Reforma policial preventiva", "Lucha anticorrupción"],
    analisis: "Propuesta equilibrada que mantiene los pilares macro sin descuidar la base social.",
    nivel: "good"
  },
 
  {
    nombre: "Roberto Chiabra",
    partido: "Unidad Nacional",
    resumen: "Orden, seguridad nacional y fomento a la agroexportación.",
    ideas: ["Plan de seguridad 'Mano Firme'", "Disciplina fiscal", "Fortalecimiento de las FF.AA."],
    analisis: "Perfil de autoridad que garantiza orden social, clave para la operatividad minera y agraria.",
    nivel: "good"
  },

  {
    nombre: "José Williams",
    partido: "Avanza País",
    resumen: "Libre mercado, defensa de la propiedad y seguridad estratégica.",
    ideas: ["Simplificación administrativa", "Defensa del modelo de 1993", "Modernización policial"],
    analisis: "Garantía de continuidad del modelo económico actual. Alta confianza empresarial.",
    nivel: "good"
  },
  {
    nombre: "Fiorella Molinelli",
    partido: "Fuerza y Libertad",
    resumen: "Gestión pública eficiente, digitalización y reforma de salud.",
    ideas: ["Estado digital 100%", "Formalización laboral técnica", "Gestión por resultados"],
    analisis: "Pro-mercado radical. Su estilo confrontacional podría generar conflictos sociales.",
    nivel: "good"
  },
   {
    nombre: "Rafael López Aliaga",
    partido: "Renovación Popular",
    resumen: "Shock de inversión, privatizaciones y orden público radical.",
    ideas: ["Privatización de empresas estatales", "Expulsión de extranjeros delincuentes", "Agua para todos"],

    analisis: "Propuesta de choque que podría generar un boom de inversión,Perfil moderado y técnico que asegura el respeto a las reglas de juego democráticas.",
    nivel: "good"
  },
  {
    nombre: "Rosario Fernández",
    partido: "Camino Diferente",
    resumen: "Institucionalidad y fortalecimiento del Estado de derecho.",
    ideas: ["Reforma administrativa", "Justicia rápida", "Seguridad ciudadana"],
    analisis: "Enfoque ejecutivo que busca desburocratizar el país. Muy estable para la gestión.",
    nivel: "good"
  },

  // --- BLOQUE 2: ESTABILIDAD MEDIA / REFORMISTAS / CONTINUIDAD POLÍTICA ---
  {
    nombre: "Keiko Fujimori",
    partido: "Fuerza Popular",
    resumen: "Destrabe minero, seguridad ciudadana y programas sociales.",
    ideas: ["Mano dura contra el crimen", "Fomento a la gran inversión", "Formalización de informales"],
    analisis: "Garantiza el modelo económico, pero su alta polarización es un riesgo para la gobernabilidad.",
    nivel: "neutral"
  },
   {
    nombre: "Jorge Nieto",
    partido: "Partido del Buen Gobierno",
    resumen: "Cultura de paz, consensos políticos e institucionalidad.",
    ideas: ["Pacto social por la educación", "Diversificación productiva", "Reforma del Estado"],
    analisis: "Perfil concertador que podría reducir la fragmentación en el nuevo Congreso bicameral.",
    nivel: "neutral"
  },
   {
    nombre: "Mesías Guevara",
    partido: "Partido Morado",
    resumen: "Fortalecimiento institucional, autonomía del BCRP y reforma del servicio civil.",
    ideas: ["Autonomía total del BCRP", "Inversión en ciencia y tecnología", "Carrera pública meritocrática"],
    analisis: "Es la opción con mayor rigor técnico. Garantiza estabilidad macroeconómica absoluta.",
    nivel: "neutral"
  },
  {
    nombre: "Marisol Pérez Tello",
    partido: "Primero la Gente",
    resumen: "Gobernabilidad democrática, derechos humanos y reforma judicial.",
    ideas: ["Reforma integral del sistema de justicia", "Economía verde", "Lucha contra la corrupción"],
    analisis: "Sólida propuesta institucional. Ofrece predictibilidad jurídica para la inversión.",
    nivel: "neutral"
  },
  {
    nombre: "Alfonso López-Chau",
    partido: "Ahora Nación",
    resumen: "Industrialización, descentralización y ciencia.",
    ideas: ["Billetera Digital MiPyme", "Industrialización regional", "Reforma constitucional"],
    analisis: "Técnicamente sólido (ex BCRP), pero su propuesta de reforma genera incertidumbre legislativa.",
    nivel: "neutral"
  },
  {
    nombre: "César Acuña",
    partido: "Alianza para el Progreso",
    resumen: "Educación, infraestructura regional y apoyo social.",
    ideas: ["Presupuesto descentralizado", "Becas universitarias masivas", "Inversión en salud"],
    analisis: "Pragmatismo político. Estabilidad dependiente de alianzas en el Congreso.",
    nivel: "neutral"
  },
  {
    nombre: "George Forsyth",
    partido: "Somos Perú",
    resumen: "Infraestructura, turismo y seguridad vecinal.",
    ideas: ["Plan Candado", "Ministerio de Infraestructura", "Turismo receptivo"],
    analisis: "Perfil ejecutor. Favorable a la inversión, aunque con menor profundidad macro.",
    nivel: "neutral"
  },
  {
    nombre: "Carlos Espá",
    partido: "SíCreo",
    resumen: "Tecnificación agraria y desarrollo rural.",
    ideas: ["Riego tecnificado", "Carreteras rurales", "Seguridad alimentaria"],
    analisis: "Especialista en el sector primario. Ofrece estabilidad sectorial muy clara.",
    nivel: "neutral"
  },
  {
    nombre: "Mario Vizcarra",
    partido: "Perú Primero",
    resumen: "Reactivación mediante infraestructura y lucha anticorrupción.",
    ideas: ["Obras básicas (agua/desagüe)", "Reforma política", "Inversión pública"],
    analisis: "Continuidad del enfoque de gestión de obras, con riesgo de fricción legislativa.",
    nivel: "neutral"
  },
  {
    nombre: "Enrique Valderrama",
    partido: "APRA",
    resumen: "Justicia social, empleo e inversión.",
    ideas: ["Pan con libertad", "Seguro social universal", "Empleo juvenil"],
    analisis: "Retorno a la política tradicional. Estabilidad basada en la experiencia partidaria.",
    nivel: "neutral"
  },
  {
    nombre: "Carlos Jaico",
    partido: "Perú Moderno",
    resumen: "Modernización digital y emprendimiento.",
    ideas: ["Ecosistema startup", "Estado digital", "Educación tecnológica"],
    analisis: "Propuesta innovadora y estable, aunque con poca base política territorial.",
    nivel: "neutral"
  },
  {
    nombre: "Paul Jaimes",
    partido: "Progresemos",
    resumen: "Crecimiento inclusivo e industria nacional.",
    ideas: ["Apoyo a la manufactura", "Salud primaria", "Inversión regional"],
    analisis: "Centro-moderado. Busca equilibrio entre mercado y rol social del Estado.",
    nivel: "neutral"
  },
  {
    nombre: "Alex Gonzales",
    partido: "Demócrata Verde",
    resumen: "Economía circular y bonos ambientales.",
    ideas: ["Inversión verde", "Salud ambiental", "Seguridad ecológica"],
    analisis: "Enfoque temático estable, sin propuestas de ruptura económica.",
    nivel: "neutral"
  },
  {
    nombre: "Wolfgang Grozo",
    partido: "Integridad Democrática",
    resumen: "Ética pública y estabilidad macroeconómica.",
    ideas: ["Valores republicanos", "Gestión transparente", "Orden fiscal"],
    analisis: "Perfil moderado que asegura el mantenimiento de las reglas fiscales.",
    nivel: "neutral"
  },
  {
    nombre: "Walter Chirinos",
    partido: "PRIN",
    resumen: "Empleo y crecimiento inclusivo.",
    ideas: ["Incentivos a la contratación", "Seguridad vecinal", "Formalización"],
    analisis: "Plataforma de centro que no representa riesgos para el modelo económico.",
    nivel: "neutral"
  },

  // --- BLOQUE 3: RIESGO ALTO / POPULISMO / CAMBIO DE SISTEMA ---
  {
    nombre: "Carlos Álvarez",
    partido: "País Para Todos",
    resumen: "Austeridad, anticorrupción y medidas punitivas.",
    ideas: ["Reducción de sueldos estatales", "Expulsión de extranjeros", "Cárcel para corruptos"],
    analisis: "Alta incertidumbre. Su falta de equipo técnico y propuestas fiscales es un riesgo país.",
    nivel: "bad"
  },
  {
    nombre: "Vladimir Cerrón",
    partido: "Perú Libre",
    resumen: "Nueva Constitución y nacionalización de recursos.",
    ideas: ["Asamblea Constituyente", "Nacionalización de gas/minas", "Economía planificada"],
    analisis: "El mayor riesgo de ruptura sistémica. Provocaría fuga de capitales inmediata.",
    nivel: "bad"
  },
  {
    nombre: "José Luna Gálvez",
    partido: "Podemos Perú",
    resumen: "Devolución de fondos y bonos masivos.",
    ideas: ["Retiro 100% AFP", "Bonos para todos", "FF.AA. en las calles"],
    analisis: "Populismo fiscal extremo. Arriesga la calificación crediticia del Perú.",
    nivel: "bad"
  },
  {
    nombre: "Roberto Sánchez",
    partido: "Juntos por el Perú",
    resumen: "Cambio de constitución e impuestos a la riqueza.",
    ideas: ["Nueva Constitución", "Impuesto a sobreganancias", "Segunda Reforma Agraria"],
    analisis: "Riesgo para la inversión minera por propuestas de estatización parcial.",
    nivel: "bad"
  },
  {
    nombre: "Yonhy Lescano",
    partido: "Cooperación Popular",
    resumen: "Regulación de monopolios y defensa del consumidor.",
    ideas: ["Bajar tasas de interés por ley", "Control de fusiones", "Justicia social"],
    analisis: "Propuestas intervencionistas que podrían afectar la eficiencia del mercado financiero.",
    nivel: "bad"
  },
  {
    nombre: "Fernando Olivera",
    partido: "Frente de la Esperanza",
    resumen: "Lucha contra la corrupción y revisión de contratos.",
    ideas: ["Anular contratos ley", "Reforma judicial radical", "Cárcel para políticos"],
    analisis: "Su estilo disruptivo genera inestabilidad política y parálisis de decisiones.",
    nivel: "bad"
  },
  {
    nombre: "Ricardo Belmont",
    partido: "Pueblo Libre",
    resumen: "Soberanía nacional y crítica a la inversión extranjera.",
    ideas: ["Recuperación de recursos", "Proteccionismo", "Identidad nacional"],
    analisis: "Enfoque nacionalista que genera dudas sobre el cumplimiento de TLCs.",
    nivel: "bad"
  },
  {
    nombre: "Álvaro Paz de la Barra",
    partido: "Fe en el Perú",
    resumen: "Simplificación administrativa y apoyo directo.",
    ideas: ["Seguridad municipal integrada", "Digitalización ciudadana", "Apoyo a familias"],
    analisis: "Propuestas de corte populista local que carecen de visión macroeconómica.",
    nivel: "bad"
  },
  {
    nombre: "Joaquín Massé",
    partido: "Democracia Federal",
    resumen: "Federalismo y autonomía total regional.",
    ideas: ["Cambio de Constitución", "Federalismo", "Autonomía fiscal regional"],
    analisis: "Cambio estructural del Estado que podría generar caos administrativo inicial.",
    nivel: "bad"
  },
  {
    nombre: "Herbert Caller",
    partido: "Partido Patriótico",
    resumen: "Gestión industrial y soberanía energética.",
    ideas: ["Industrialización estatal", "Orden nacional", "Seguridad estricta"],
    analisis: "Perfil autoritario-estatista que genera desconfianza en la inversión privada.",
    nivel: "bad"
  },
  {
    nombre: "Ronald Atencio",
    partido: "Venceremos",
    resumen: "Revisión de contratos y amnistía social.",
    ideas: ["Nueva Constitución", "Fin de contratos ley", "Amnistía a manifestantes"],
    analisis: "Izquierda radical. Riesgo alto de inseguridad jurídica para contratos vigentes.",
    nivel: "bad"
  },
  {
    nombre: "Candidato ANTAURO",
    partido: "ANTAURO",
    resumen: "Etnocacerismo y cambio total de modelo.",
    ideas: ["Pena de muerte para corruptos", "Estatismo", "Nueva Constitución"],
    analisis: "Riesgo máximo. Propuesta de ruptura total con la democracia liberal.",
    nivel: "bad"
  },
  {
    nombre: "Antonio Ortiz",
    partido: "Salvemos Perú",
    resumen: "Rescate económico y orden público.",
    ideas: ["Apoyo a vulnerables", "Control de calles", "Seguridad ciudadana"],
    analisis: "Plataforma tradicional con poco sustento técnico para crisis complejas.",
    nivel: "bad"
  },
  {
    nombre: "Charlie Carrasco",
    partido: "Demócrata Unido",
    resumen: "Descentralización y justicia regional.",
    ideas: ["Poder a las regiones", "Justicia comunitaria", "Autonomía"],
    analisis: "Enfoque regionalista extremo que podría debilitar la unidad fiscal del país.",
    nivel: "bad"
  }
];

// --- LÓGICA DE RENDERIZADO (Para usar en tu HTML) ---
const container = document.getElementById("cards");

if (container) {
  candidatos.forEach(c => {
    const div = document.createElement("div");
    div.className = "card";
    
    let tagClass = "tag neutral";
    let label = "⚖️ Estabilidad Media";
    
    if (c.nivel === "good") {
      tagClass = "tag";
      label = "✅ Estabilidad Alta";
    } else if (c.nivel === "bad") {
      tagClass = "tag bad";
      label = "⚠️ Riesgo / Populismo";
    }

    const ideasHtml = c.ideas.map(idea => `<li>${idea}</li>`).join("");

    div.innerHTML = `
      <div class="${tagClass}">${label}</div>
      <h3>${c.nombre}</h3>
      <p class="party"><strong>Partido:</strong> ${c.partido}</p>
      
      <div class="section">
        <strong>Propuesta:</strong>
        <p>${c.resumen}</p>
      </div>
      
      <div class="section">
        <strong>Ideas:</strong>
        <ul>${ideasHtml}</ul>
      </div>
      
      <div class="section">
        <strong>Análisis:</strong>
        <p><em>"${c.analisis}"</em></p>
      </div>
    `;
    container.appendChild(div);
  });
}