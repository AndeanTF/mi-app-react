import { useState } from "react";

const palette = {
  bg: "#0f0e17",
  card: "#1a1828",
  accent1: "#ff6b9d",
  accent2: "#a78bfa",
  accent3: "#fbbf24",
  accent4: "#34d399",
  text: "#fffffe",
  muted: "#a7a9be",
};

const sections = [
  {
    id: "identidad",
    label: "🧶 Identidad",
    icon: "🧶",
  },
  {
    id: "valores",
    label: "💜 Valores",
    icon: "💜",
  },
  {
    id: "productos",
    label: "🍡 Productos",
    icon: "🍡",
  },
  {
    id: "audiencia",
    label: "🎮 Audiencia",
    icon: "🎮",
  },
  {
    id: "ferias",
    label: "🎪 Ferias",
    icon: "🎪",
  },
  {
    id: "visual",
    label: "🎨 Identidad Visual",
    icon: "🎨",
  },
  {
    id: "redes",
    label: "📱 Redes",
    icon: "📱",
  },
];

const content = {
  identidad: {
    title: "Identidad de Marca",
    color: palette.accent1,
    blocks: [
      {
        heading: "🌟 Nombre propuesto",
        body: "YARNBYTE\nDonde el pixel se encuentra con el hilo.",
        highlight: true,
      },
      {
        heading: "📌 Tagline",
        body: '"Hecho con amor, stitcheado con caos geek."',
      },
      {
        heading: "🧭 Misión",
        body:
          "Llevar alegría a ferias limeñas fusionando la cultura geek/otaku con el arte del amigurumi y la comida artesanal, creando experiencias únicas que conectan generaciones a través de la creatividad y el juego.",
      },
      {
        heading: "🔭 Visión",
        body:
          "Ser el emprendimiento de referencia en Lima para la comunidad geek-maker, reconocido por su identidad auténtica, productos únicos y el calor humano de cada stand.",
      },
    ],
  },
  valores: {
    title: "Valores de Marca",
    color: palette.accent2,
    blocks: [
      {
        heading: "✨ Creatividad sin límites",
        body:
          "Cada producto nace de la imaginación: un mochi con forma de Totoro, un takoyaki inspirado en Among Us, un amigurumi de Pikachu hecho a mano. La creatividad es nuestra materia prima.",
      },
      {
        heading: "🎉 Diversión amigable y familiar",
        body:
          "Nuestro stand es un espacio donde niños y adultos se sienten igualmente bienvenidos. Sin pretensiones, con música lo-fi y mucho color. La geek culture no tiene edad.",
      },
      {
        heading: "🤝 Cercanía y comunidad",
        body:
          "Somos emprendedores reales hablando con personas reales. Conocemos a nuestros clientes por nombre, recordamos qué personaje les gusta y celebramos cada venta como una conexión nueva.",
      },
      {
        heading: "🌱 Artesanía con propósito",
        body:
          "Todo es hecho a mano o con insumos seleccionados. Valoramos el trabajo artesanal, apoyamos procesos sostenibles y rechazamos lo genérico. Cada pieza tiene historia.",
      },
    ],
  },
  productos: {
    title: "Líneas de Producto",
    color: palette.accent3,
    blocks: [
      {
        heading: "🍡 LÍNEA COMIDA GEEK",
        body:
          "• Onigiri de personajes (Kirby, Pac-Man, Naruto)\n• Cookies decoradas con iconos de videojuegos\n• Mochis rellenos temáticos (Studio Ghibli, anime)\n• Takoyaki «Pixel Art» con salsas gamer\n• Bebidas con topping kawaii (matcha, taro)\n• Bento boxes coleccionables por temporada",
        highlight: true,
      },
      {
        heading: "🧶 LÍNEA AMIGURUMI",
        body:
          "• Personajes de anime clásico y moderno\n• Criaturas de videojuegos (Pokémon, Stardew Valley, Zelda)\n• Llaveros mini amigurumi para colgar\n• Ediciones limitadas por evento o temporada\n• Encargos personalizados (tu personaje favorito)",
        highlight: true,
      },
      {
        heading: "🎁 COMBOS FERIA",
        body:
          "• Pack Fandom: 1 snack + 1 amigurumi del mismo universo\n• Gift Box: caja temática para regalar (cumpleaños, graduación)\n• Sorteos en stand para generar comunidad",
      },
    ],
  },
  audiencia: {
    title: "Audiencia Objetivo",
    color: palette.accent4,
    blocks: [
      {
        heading: "🎮 Primario: Geeks & Otakus (16–35 años)",
        body:
          "Apasionados del anime, videojuegos y cultura pop. Compran por identidad y colección. Comparten en redes, generan contenido UGC y son evangelizadores naturales de la marca.",
      },
      {
        heading: "👨‍👩‍👧 Secundario: Familias con niños",
        body:
          "Padres que buscan experiencias diferentes en ferias. Los niños se enamoran de los amigurumis; los padres valoran lo artesanal. Alta probabilidad de compra impulsiva y recurrente.",
      },
      {
        heading: "🎨 Terciario: Makers & Creativos",
        body:
          "Personas del mundo craft que admiran el trabajo hecho a mano. Potenciales colaboradores, clientes de encargos personalizados y aliados en ferias especializadas.",
      },
      {
        heading: "📍 Ferias target en Lima",
        body:
          "• Comic Con Lima\n• La Nacional – Feria Emprendedora\n• Otakufest / AnimeFest Lima\n• Mercado de las Pulgas (Barranco)\n• Feria Maker Lima\n• Bazares navideños (Miraflores, San Isidro)",
      },
    ],
  },
  ferias: {
    title: "Estrategia de Ferias",
    color: palette.accent1,
    blocks: [
      {
        heading: "🏕️ Concepto de Stand",
        body:
          "Un espacio que parece sacado de un videojuego de cozy farming. Luces cálidas tipo pixel art, fondo de tela tejida a crochet, displays de madera con los amigurumis ordenados por universo. Olor a comida dulce. Música lo-fi chillhop ambient.",
        highlight: true,
      },
      {
        heading: "📣 Activaciones en Stand",
        body:
          "• Ruleta del fandom: gira y descubre tu combo\n• Foto spot: marco gigante estilo videojuego\n• Trivia geek con descuento como premio\n• Demostración en vivo de tejido amigurumi",
      },
      {
        heading: "💰 Modelo de Precios",
        body:
          "• Snacks: S/5–S/15 (impulso de compra)\n• Amigurumis pequeños: S/25–S/45\n• Amigurumis medianos: S/60–S/120\n• Combos: S/35–S/80\n• Encargos personalizados: desde S/80",
      },
      {
        heading: "📦 Logística de Feria",
        body:
          "• Stand mínimo: 2×2m (óptimo 2×3m)\n• Prep de comida el mismo día (frescura)\n• Stock de amigurumis: 30–50 piezas por evento\n• POS digital (Yape/Plin/tarjeta) obligatorio",
      },
    ],
  },
  visual: {
    title: "Identidad Visual",
    color: palette.accent2,
    blocks: [
      {
        heading: "🎨 Paleta de Colores",
        body:
          "Principal: Lila profundo #6B46C1\nAcento cálido: Rosa kawaii #FF6B9D\nAcento alegre: Amarillo pixel #FBBF24\nNeutro: Crema suave #FFF8F0\n\nLa combinación evoca lo vintage-digital: nostálgico pero fresco.",
        highlight: true,
      },
      {
        heading: "✏️ Tipografía sugerida",
        body:
          "Display: Press Start 2P (Google Fonts) — pixel art retro\nCuerpo: Nunito o Quicksand — redondo, amigable, legible\n\nContraste perfecto: lo técnico-geek del pixel font + la calidez del redondo.",
      },
      {
        heading: "🐾 Mascota de Marca",
        body:
          "BITSY: un amigurumi de gato con orejitas de pixel, aguja de crochet en mano y una onigiri en la otra. Expresiva, pequeña, adorable. Aparece en toda la comunicación visual.",
      },
      {
        heading: "📸 Estilo Fotográfico",
        body:
          "Fondos de tela tejida o madera clara. Luz natural cálida. Personajes organizados como colección. Flat lay de snacks con amigurumis al lado. Estética «cozy cottage meets game room».",
      },
    ],
  },
  redes: {
    title: "Estrategia de Redes Sociales",
    color: palette.accent4,
    blocks: [
      {
        heading: "📸 Instagram / TikTok (prioridad)",
        body:
          "• Reels del proceso de tejido con trending audio\n• «Adivina el personaje» en Stories\n• Unboxing de encargos terminados\n• BTS del stand antes de abrir feria\n• Collab con cosplayers y content creators geek",
        highlight: true,
      },
      {
        heading: "🐦 X (Twitter) / Bluesky",
        body:
          "• Anuncios de nuevos diseños en estilo fan art\n• Polls: «¿qué personaje quieres de amigurumi?\"\n• Retweet de comunidad otaku/gamer limeña",
      },
      {
        heading: "💬 WhatsApp Business",
        body:
          "Canal principal para encargos personalizados. Catálogo digital, respuesta en máx. 24h, fotos del proceso como avances del pedido. Genera confianza y fidelización.",
      },
      {
        heading: "📊 KPIs iniciales (3 meses)",
        body:
          "• Seguidores Instagram: 500+\n• Ventas por feria: S/400–S/800 mínimo\n• Encargos mensuales: 5–10 piezas\n• Tasa de clientes repetidos: >30%",
      },
    ],
  },
};

export default function BrandProfile() {
  const [active, setActive] = useState("identidad");

  const sec = content[active];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: palette.bg,
        fontFamily: "'Segoe UI', sans-serif",
        color: palette.text,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(135deg, #1a1828 0%, #2d1b69 50%, #1a1828 100%)`,
          padding: "40px 24px 32px",
          textAlign: "center",
          borderBottom: `2px solid ${palette.accent2}30`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Pixel stars background */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: i % 3 === 0 ? "4px" : "2px",
              height: i % 3 === 0 ? "4px" : "2px",
              background:
                i % 4 === 0
                  ? palette.accent1
                  : i % 4 === 1
                  ? palette.accent2
                  : i % 4 === 2
                  ? palette.accent3
                  : palette.accent4,
              left: `${(i * 37 + 5) % 95}%`,
              top: `${(i * 23 + 10) % 90}%`,
              borderRadius: "0",
              opacity: 0.6,
            }}
          />
        ))}

        <div
          style={{
            fontSize: "52px",
            marginBottom: "8px",
            filter: "drop-shadow(0 0 20px #a78bfa)",
          }}
        >
          🧶✨
        </div>
        <h1
          style={{
            fontSize: "clamp(28px, 6vw, 48px)",
            fontFamily: "'Segoe UI', monospace",
            fontWeight: 900,
            letterSpacing: "0.15em",
            margin: "0 0 8px",
            background: `linear-gradient(90deg, ${palette.accent1}, ${palette.accent2}, ${palette.accent3})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          YARNBYTE
        </h1>
        <p
          style={{
            color: palette.muted,
            fontSize: "clamp(13px, 2.5vw, 16px)",
            margin: 0,
            letterSpacing: "0.08em",
          }}
        >
          Perfil de Marca · Emprendimiento Geek · Lima, Perú
        </p>

        {/* Decorative yarn */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          {["🎮", "🍡", "🧶", "⭐", "🌸", "🕹️", "🍙"].map((e, i) => (
            <span key={i} style={{ fontSize: "18px", opacity: 0.7 }}>
              {e}
            </span>
          ))}
        </div>
      </div>

      {/* Nav tabs */}
      <div
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "4px",
          padding: "12px 16px",
          backgroundColor: "#14121f",
          borderBottom: `1px solid #ffffff10`,
          scrollbarWidth: "none",
        }}
      >
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            style={{
              flexShrink: 0,
              padding: "8px 16px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: 600,
              whiteSpace: "nowrap",
              transition: "all 0.2s",
              backgroundColor:
                active === s.id ? content[s.id].color : "#2a2840",
              color: active === s.id ? "#0f0e17" : palette.muted,
              boxShadow:
                active === s.id
                  ? `0 0 16px ${content[s.id].color}60`
                  : "none",
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "24px 16px 48px",
        }}
      >
        <h2
          style={{
            fontSize: "clamp(20px, 4vw, 28px)",
            fontWeight: 800,
            marginBottom: "20px",
            color: sec.color,
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span
            style={{
              width: "4px",
              height: "28px",
              backgroundColor: sec.color,
              borderRadius: "2px",
              display: "inline-block",
            }}
          />
          {sec.title}
        </h2>

        <div
          style={{
            display: "grid",
            gap: "16px",
            gridTemplateColumns:
              sec.blocks.length >= 4 ? "repeat(auto-fill, minmax(320px, 1fr))" : "1fr",
          }}
        >
          {sec.blocks.map((block, i) => (
            <div
              key={i}
              style={{
                backgroundColor: block.highlight ? `${sec.color}15` : palette.card,
                border: `1px solid ${block.highlight ? sec.color + "50" : "#ffffff10"}`,
                borderRadius: "16px",
                padding: "20px",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = `0 8px 24px ${sec.color}20`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: sec.color,
                  marginBottom: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {block.heading}
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: "1.7",
                  color: "#d4d6e0",
                  margin: 0,
                  whiteSpace: "pre-line",
                }}
              >
                {block.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          textAlign: "center",
          padding: "20px",
          borderTop: `1px solid #ffffff10`,
          color: palette.muted,
          fontSize: "12px",
        }}
      >
        🧶 YARNBYTE · Hecho con amor y mucho hilo · Lima, Perú 2026
      </div>
    </div>
  );
}
