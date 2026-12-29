(function (global) {
  var MOTIF = {
    p1: "field", p2: "cave", p3: "crevasse", p4: "floe", p5: "lake",
    p6: "peak", p7: "fjord", p8: "tongue", p9: "melt", p10: "night",
    w1: "sun", w2: "aurora", w3: "mist", w4: "snow", w5: "wind",
    w6: "rain", w7: "heavysnow", w8: "whiteout", w9: "blizzard", w10: "freeze",
    a1: "bear", a2: "fox", a3: "penguin", a4: "seal", a5: "owl",
    a6: "reindeer", a7: "wolf", a8: "walrus", a9: "hare", a10: "tern"
  };

  var SCENES = {
    field: { sky: ["#FFD6EC", "#C9B6FF", "#8ED8F8"], glow: "#FFF3C4", glowAt: [150, 52], accent: "#FFFFFF" },
    cave: { sky: ["#0B3C6E", "#1565A8", "#3FD0E8"], glow: "#7DF9FF", glowAt: [100, 70], accent: "#B9F3FF", night: true },
    crevasse: { sky: ["#3B2A78", "#6C4BC2", "#C58BE0"], glow: "#FF9BE0", glowAt: [100, 150], accent: "#E9D8FF", night: true },
    floe: { sky: ["#FFB7C5", "#C7A6F0", "#6FB7E8"], glow: "#FFE0A3", glowAt: [58, 70], accent: "#FFFFFF" },
    lake: { sky: ["#FFE3B3", "#F7B6D2", "#9FD3F0"], glow: "#FFF6D6", glowAt: [100, 58], accent: "#FFFFFF" },
    peak: { sky: ["#2B1F63", "#7B4FA8", "#F3A6C8"], glow: "#FFE7A8", glowAt: [100, 46], accent: "#FFF4FB", night: true },
    fjord: { sky: ["#FFC9A8", "#E7A6D6", "#7FB6E6"], glow: "#FFE9B8", glowAt: [100, 64], accent: "#FFFFFF" },
    tongue: { sky: ["#B8F0E6", "#9CC8F5", "#D7B4F3"], glow: "#FFF1C9", glowAt: [150, 44], accent: "#FFFFFF" },
    melt: { sky: ["#D8F7C8", "#A6E3F0", "#C7B6F5"], glow: "#FFF8C8", glowAt: [60, 40], accent: "#FFFFFF" },
    night: { sky: ["#070B2E", "#1B2360", "#3C3A86"], glow: "#BFD4FF", glowAt: [150, 46], accent: "#E6ECFF", night: true },
    sun: { sky: ["#8FD3FF", "#C6E9FF", "#FFF4C9"], glow: "#FFE27A", glowAt: [100, 70], accent: "#FFFFFF" },
    aurora: { sky: ["#050A2A", "#13245C", "#1E3F6E"], glow: "#7CFFCB", glowAt: [100, 40], accent: "#D9FFF2", night: true },
    mist: { sky: ["#E8DDF7", "#D6E6F5", "#F6E7F0"], glow: "#FFFFFF", glowAt: [100, 60], accent: "#FFFFFF" },
    snow: { sky: ["#C9B8F0", "#D9D2FA", "#F3E9FF"], glow: "#FFFFFF", glowAt: [140, 40], accent: "#FFFFFF" },
    wind: { sky: ["#7FA8D9", "#A9C4EA", "#E3D8F7"], glow: "#F4F8FF", glowAt: [150, 40], accent: "#FFFFFF" },
    rain: { sky: ["#5C6FA8", "#8A8FC4", "#C9B6DE"], glow: "#DCEBFF", glowAt: [60, 40], accent: "#EAF6FF" },
    heavysnow: { sky: ["#6E7FB8", "#9AA6D6", "#D8DDF2"], glow: "#FFFFFF", glowAt: [100, 36], accent: "#FFFFFF" },
    whiteout: { sky: ["#F7F4FF", "#E6EEFF", "#FDFBFF"], glow: "#FFFFFF", glowAt: [100, 100], accent: "#C9D6F5" },
    blizzard: { sky: ["#2A2F5C", "#4A4F86", "#7B78B0"], glow: "#C9D4FF", glowAt: [100, 50], accent: "#FFFFFF", night: true },
    freeze: { sky: ["#0A1A4A", "#1E3A7A", "#4C6FBF"], glow: "#9FE8FF", glowAt: [100, 100], accent: "#DFF8FF", night: true },
    bear: { sky: ["#FFD1E8", "#BFD8FF", "#E8F6FF"], glow: "#FFF0B8", glowAt: [100, 78], accent: "#FFFFFF" },
    fox: { sky: ["#FFE0C2", "#F7B8D8", "#B9C8F5"], glow: "#FFF4C4", glowAt: [150, 44], accent: "#FFFFFF" },
    penguin: { sky: ["#A8E6F0", "#C9C2F5", "#FFD6EA"], glow: "#FFF6C8", glowAt: [60, 40], accent: "#FFFFFF" },
    seal: { sky: ["#FFC7B0", "#E8B4E0", "#8FC6EE"], glow: "#FFE6A8", glowAt: [150, 52], accent: "#FFFFFF" },
    owl: { sky: ["#1A1F55", "#3B3A86", "#7A6BB8"], glow: "#FFE9A8", glowAt: [100, 86], accent: "#FFFFFF", night: true },
    reindeer: { sky: ["#F9C6D8", "#C9B4EE", "#9ED0F2"], glow: "#FFF1B8", glowAt: [100, 40], accent: "#FFFFFF" },
    wolf: { sky: ["#16204F", "#3A3F86", "#8E7FC4"], glow: "#E8F0FF", glowAt: [150, 42], accent: "#F4F8FF", night: true },
    walrus: { sky: ["#BFEFE2", "#A8D4F2", "#F3C6E4"], glow: "#FFF4C0", glowAt: [60, 42], accent: "#FFFFFF" },
    hare: { sky: ["#FDE6F2", "#E2D8FA", "#D6F0FF"], glow: "#FFFFFF", glowAt: [100, 60], accent: "#FFFFFF" },
    tern: { sky: ["#FFD9A8", "#F7AFC8", "#9FC4F2"], glow: "#FFF2B0", glowAt: [140, 48], accent: "#FFFFFF" }
  };

  function sparkles(seed) {
    var pts = [[24, 34, 2.2], [62, 22, 1.6], [168, 28, 2.4], [182, 70, 1.5], [18, 96, 1.8], [176, 120, 2], [36, 150, 1.5], [160, 170, 1.8], [90, 18, 1.4], [120, 40, 1.3]];
    return '<g fill="#FFFFFF">' + pts.map(function (p, i) {
      var x = (p[0] + seed * 7) % 190 + 5;
      var op = 0.55 + ((i + seed) % 3) * 0.15;
      return '<circle cx="' + x + '" cy="' + p[1] + '" r="' + p[2] + '" opacity="' + op + '"/>';
    }).join("") + "</g>";
  }

  function subject(m) {
    var ice = "#F4FBFF";
    var iceShade = "#BFE0F5";
    switch (m) {
      case "field":
        return '<path d="M0 150 Q60 136 110 150 T200 144 V230 H0 Z" fill="' + ice + '"/><path d="M0 176 Q70 164 130 178 T200 170 V230 H0 Z" fill="' + iceShade + '" opacity="0.7"/><path d="M30 200 H110 M80 214 H170" stroke="#FFFFFF" stroke-width="2" opacity="0.8"/>';
      case "cave":
        return '<path d="M0 0 H200 V230 H0 Z" fill="#0A2E55" opacity="0.55"/><path d="M18 230 V120 Q18 30 100 26 Q182 30 182 120 V230 Z" fill="#1E7FC0" opacity="0.75"/><path d="M46 230 V130 Q46 66 100 62 Q154 66 154 130 V230 Z" fill="#6FE3F5" opacity="0.8"/><path d="M74 230 V150 Q74 104 100 100 Q126 104 126 150 V230 Z" fill="#D8FCFF" opacity="0.85"/><path d="M70 66 L76 104 L84 64 M118 64 L124 98 L132 66 M96 62 L100 92 L106 62" fill="#CFF8FF" opacity="0.9"/>';
      case "crevasse":
        return '<path d="M0 120 L200 110 V230 H0 Z" fill="#E6DCFF" opacity="0.9"/><path d="M86 112 L70 160 L92 186 L78 230 H124 L112 184 L132 156 L114 110 Z" fill="#2A1658"/><path d="M92 120 L82 160 L98 186 L90 226 H114 L106 184 L122 156 L108 118 Z" fill="#FF9BE0" opacity="0.55"/>';
      case "floe":
        return '<path d="M0 140 Q50 132 100 140 T200 136 V230 H0 Z" fill="#3E7FBF" opacity="0.85"/><path d="M40 150 L62 124 H140 L164 150 Z" fill="' + ice + '"/><path d="M40 150 L66 176 H136 L164 150 Z" fill="' + iceShade + '" opacity="0.8"/><path d="M10 196 Q50 188 90 196 T180 194" stroke="#FFE0F0" stroke-width="3" fill="none" opacity="0.7"/>';
      case "lake":
        return '<path d="M0 130 L46 70 L78 108 L112 58 L160 112 L200 84 V140 H0 Z" fill="#8E86C8" opacity="0.85"/><path d="M112 58 L98 80 L126 82 Z M46 70 L36 86 L58 86 Z" fill="' + ice + '"/><path d="M0 136 H200 V230 H0 Z" fill="#7FD0E6" opacity="0.85"/><path d="M70 150 L112 196 L150 150 Z" fill="#C9B8EE" opacity="0.45"/><path d="M20 170 H80 M110 186 H180 M40 206 H120" stroke="#FFFFFF" stroke-width="2" opacity="0.6"/>';
      case "peak":
        return '<path d="M0 230 L70 90 L104 140 L140 70 L200 230 Z" fill="#5B4A9A"/><path d="M140 70 L118 112 L132 104 L146 118 L158 104 Z" fill="' + ice + '"/><path d="M70 90 L54 118 L70 110 L82 122 L92 112 Z" fill="' + ice + '" opacity="0.9"/><path d="M0 200 Q100 186 200 202 V230 H0 Z" fill="#E8DCF8" opacity="0.8"/>';
      case "fjord":
        return '<path d="M0 40 L52 70 L66 230 H0 Z" fill="#6E5AA8"/><path d="M200 30 L150 74 L134 230 H200 Z" fill="#7E66B8"/><path d="M0 40 L30 52 L52 70 L40 78 Z M200 30 L176 50 L150 74 L164 80 Z" fill="' + ice + '" opacity="0.9"/><path d="M66 150 H134 L150 230 H50 Z" fill="#5FB4DC" opacity="0.9"/><path d="M80 176 H120 M74 200 H126" stroke="#FFE6F2" stroke-width="2.5" opacity="0.7"/>';
      case "tongue":
        return '<path d="M0 90 Q40 80 80 100 L200 130 V230 H0 Z" fill="#7FA8D8" opacity="0.8"/><path d="M0 110 Q60 104 100 136 Q130 160 190 170 Q200 196 176 206 Q110 214 80 180 Q50 150 0 146 Z" fill="' + ice + '"/><path d="M40 130 L30 150 M80 150 L66 170 M120 176 L110 196" stroke="#8FC4E8" stroke-width="3"/><path d="M0 206 Q100 196 200 208 V230 H0 Z" fill="#6FB0D8" opacity="0.8"/>';
      case "melt":
        return '<path d="M0 60 H200 V110 L170 124 L140 108 L104 128 L66 110 L30 126 L0 112 Z" fill="' + ice + '"/><path d="M0 96 H200" stroke="' + iceShade + '" stroke-width="3" opacity="0.7"/><path d="M104 128 Q80 160 106 180 T96 230" stroke="#4FB8E0" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M104 128 Q80 160 106 180 T96 230" stroke="#D8F8FF" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="70" cy="150" r="4" fill="#FFFFFF" opacity="0.9"/><circle cx="140" cy="160" r="3" fill="#FFFFFF" opacity="0.9"/>';
      case "night":
        return '<path d="M0 160 Q60 146 110 160 T200 152 V230 H0 Z" fill="#C9D6FF" opacity="0.85"/><path d="M0 190 Q80 178 200 192 V230 H0 Z" fill="#9FB0EE" opacity="0.7"/><circle cx="150" cy="46" r="16" fill="#F4F0D0"/><circle cx="157" cy="41" r="14" fill="#1B2360"/>';
      case "sun":
        return '<circle cx="100" cy="70" r="30" fill="#FFD45E"/><path d="M0 170 Q60 156 110 170 T200 164 V230 H0 Z" fill="' + ice + '"/><path d="M0 196 Q70 186 200 198 V230 H0 Z" fill="#D6EEFF"/>';
      case "aurora":
        return '<g fill="none" stroke-linecap="round"><path d="M-10 90 Q50 20 100 70 T210 40" stroke="#6CFFB8" stroke-width="16" opacity="0.55"/><path d="M-10 112 Q50 44 100 94 T210 64" stroke="#8E8CFF" stroke-width="12" opacity="0.5"/><path d="M-10 132 Q50 66 100 116 T210 86" stroke="#FF8ED8" stroke-width="8" opacity="0.45"/></g><path d="M0 180 L40 150 L70 172 L110 140 L150 170 L200 150 V230 H0 Z" fill="#E6EEFF" opacity="0.9"/>';
      case "mist":
        return '<path d="M20 170 L70 100 L100 140 L130 108 L180 170 Z" fill="#B9B0DC" opacity="0.45"/><path d="M-10 140 Q50 128 100 140 T210 136 V156 Q150 146 100 156 T-10 152 Z" fill="#FFFFFF" opacity="0.85"/><path d="M-10 172 Q60 160 110 172 T210 168 V188 Q140 178 90 188 T-10 184 Z" fill="#FFFFFF" opacity="0.8"/><path d="M-10 202 Q50 192 100 202 T210 198 V220 Q150 210 100 220 T-10 216 Z" fill="#FFFFFF" opacity="0.75"/>';
      case "snow":
        return [[30, 70], [70, 96], [110, 64], [150, 104], [50, 130], [130, 146], [90, 160], [170, 150], [24, 170]].map(function (p, i) {
          return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 2 ? 4 : 6) + '" fill="#FFFFFF" opacity="0.95"/>';
        }).join("") + '<path d="M0 190 Q60 176 110 190 T200 184 V230 H0 Z" fill="' + ice + '"/>';
      case "wind":
        return '<g fill="none" stroke="#FFFFFF" stroke-linecap="round" opacity="0.9"><path d="M10 80 H130 Q160 80 156 58 Q150 40 132 52" stroke-width="5"/><path d="M0 116 H160 Q192 116 188 140 Q182 158 164 146" stroke-width="6"/><path d="M30 160 H120 Q146 160 142 178 Q136 192 122 184" stroke-width="4"/></g><path d="M0 206 Q100 194 200 206 V230 H0 Z" fill="#F4FBFF"/>';
      case "rain":
        return '<path d="M30 70 Q30 40 64 44 Q80 18 110 32 Q146 30 142 70 Z" fill="#E6E2F5" opacity="0.9"/>' + [[50, 90], [84, 96], [118, 88], [66, 124], [104, 130], [140, 120]].map(function (p) {
          return '<path d="M' + p[0] + " " + p[1] + " L" + (p[0] - 6) + " " + (p[1] + 24) + '" stroke="#DFF4FF" stroke-width="3" stroke-linecap="round"/>';
        }).join("") + '<path d="M0 186 H200 V230 H0 Z" fill="#D6ECFA" opacity="0.9"/><path d="M0 186 H200" stroke="#FFFFFF" stroke-width="3"/>';
      case "heavysnow":
        return '<path d="M24 64 Q24 30 60 34 Q80 8 112 24 Q152 22 148 64 Z" fill="#EEF0FB" opacity="0.9"/>' + [30, 58, 86, 114, 142, 170].map(function (x, i) {
          return '<circle cx="' + x + '" cy="' + (86 + (i % 3) * 10) + '" r="6" fill="#FFFFFF"/><circle cx="' + (x + 12) + '" cy="' + (120 + (i % 2) * 12) + '" r="5" fill="#FFFFFF"/><circle cx="' + (x - 4) + '" cy="' + (156 + (i % 3) * 8) + '" r="6" fill="#FFFFFF"/>';
        }).join("") + '<path d="M0 196 Q40 170 80 188 Q130 166 200 190 V230 H0 Z" fill="' + ice + '"/>';
      case "whiteout":
        return '<circle cx="100" cy="110" r="70" fill="#FFFFFF" opacity="0.9"/><circle cx="100" cy="110" r="46" fill="none" stroke="#C9D6F5" stroke-width="2" stroke-dasharray="6 8"/><circle cx="100" cy="110" r="22" fill="none" stroke="#B7A8E8" stroke-width="2" stroke-dasharray="4 6"/><circle cx="100" cy="110" r="4" fill="#9C8AD6"/>';
      case "blizzard":
        return '<g fill="none" stroke-linecap="round"><path d="M-10 70 Q50 46 100 70 T210 60" stroke="#E6ECFF" stroke-width="5" opacity="0.8"/><path d="M-10 104 Q50 80 100 104 T210 94" stroke="#C9D4FF" stroke-width="6" opacity="0.8"/><path d="M-10 140 Q50 116 100 140 T210 130" stroke="#FFFFFF" stroke-width="5" opacity="0.75"/><path d="M-10 176 Q50 152 100 176 T210 166" stroke="#DCE4FF" stroke-width="4" opacity="0.7"/></g>' + [[40, 50], [150, 84], [70, 124], [160, 156], [30, 170], [110, 40]].map(function (p) {
          return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#FFFFFF"/>';
        }).join("") + '<path d="M0 204 Q100 192 200 204 V230 H0 Z" fill="#E6EEFF" opacity="0.85"/>';
      case "freeze":
        return '<g stroke="#DFF8FF" stroke-width="4" stroke-linecap="round" fill="none"><path d="M100 30 V190 M30 70 L170 150 M170 70 L30 150"/><path d="M84 44 L100 60 L116 44 M84 176 L100 160 L116 176 M40 92 L58 86 L52 68 M160 128 L142 134 L148 152 M160 92 L142 86 L148 68 M40 128 L58 134 L52 152" stroke-width="3"/></g><circle cx="100" cy="110" r="10" fill="#9FE8FF"/>';
      case "bear":
        return '<ellipse cx="100" cy="196" rx="90" ry="22" fill="' + ice + '"/><circle cx="66" cy="92" r="16" fill="#FFFFFF"/><circle cx="134" cy="92" r="16" fill="#FFFFFF"/><ellipse cx="100" cy="130" rx="50" ry="46" fill="#FFFFFF"/><ellipse cx="100" cy="150" rx="22" ry="16" fill="#F1E6D8"/><circle cx="82" cy="120" r="4.5" fill="#2B2B3A"/><circle cx="118" cy="120" r="4.5" fill="#2B2B3A"/><ellipse cx="100" cy="144" rx="6" ry="4.5" fill="#2B2B3A"/><path d="M100 149 Q94 158 88 154 M100 149 Q106 158 112 154" stroke="#2B2B3A" stroke-width="2" fill="none"/><ellipse cx="100" cy="196" rx="40" ry="26" fill="#FFFFFF"/>';
      case "fox":
        return '<path d="M0 190 Q100 176 200 190 V230 H0 Z" fill="' + ice + '"/><path d="M48 70 L78 96 H122 L152 70 L148 130 L100 184 L52 130 Z" fill="#FFFFFF"/><path d="M58 82 L78 98 L64 104 Z M142 82 L122 98 L136 104 Z" fill="#F7C6D8"/><path d="M52 130 Q76 136 100 184 Q124 136 148 130 Q124 150 100 164 Q76 150 52 130 Z" fill="#F4F0FA"/><circle cx="80" cy="120" r="4.5" fill="#2B2B3A"/><circle cx="120" cy="120" r="4.5" fill="#2B2B3A"/><ellipse cx="100" cy="170" rx="5" ry="3.5" fill="#3A2A3A"/>';
      case "penguin":
        return '<path d="M0 200 Q100 188 200 200 V230 H0 Z" fill="' + ice + '"/><ellipse cx="100" cy="130" rx="40" ry="64" fill="#2C3358"/><ellipse cx="100" cy="146" rx="25" ry="42" fill="#FFFFFF"/><circle cx="88" cy="92" r="4" fill="#FFFFFF"/><circle cx="112" cy="92" r="4" fill="#FFFFFF"/><circle cx="88" cy="92" r="2" fill="#1A1A2A"/><circle cx="112" cy="92" r="2" fill="#1A1A2A"/><path d="M92 102 L100 112 L108 102 Z" fill="#F2A65A"/><path d="M62 124 L44 156 M138 124 L156 156" stroke="#2C3358" stroke-width="8" stroke-linecap="round"/><ellipse cx="88" cy="196" rx="12" ry="5" fill="#F2A65A"/><ellipse cx="112" cy="196" rx="12" ry="5" fill="#F2A65A"/>';
      case "seal":
        return '<path d="M0 176 H200 V230 H0 Z" fill="' + ice + '"/><path d="M30 170 Q36 120 90 116 Q104 80 136 86 Q164 94 156 124 Q150 156 124 170 Z" fill="#8E9BB8"/><ellipse cx="96" cy="150" rx="40" ry="16" fill="#C9D2E4"/><circle cx="136" cy="104" r="4.5" fill="#1E1E2E"/><path d="M150 116 L172 112 M150 122 L172 126" stroke="#4A4A5E" stroke-width="2"/><ellipse cx="152" cy="118" rx="4" ry="3" fill="#3A3A4E"/><path d="M60 168 Q50 184 70 182" stroke="#8E9BB8" stroke-width="8" fill="none" stroke-linecap="round"/>';
      case "owl":
        return '<path d="M0 206 Q100 194 200 206 V230 H0 Z" fill="#DDE4FF" opacity="0.8"/><path d="M56 96 Q100 50 144 96 V160 Q144 206 100 206 Q56 206 56 160 Z" fill="#FFFFFF"/><circle cx="82" cy="112" r="16" fill="#FFF4C8"/><circle cx="118" cy="112" r="16" fill="#FFF4C8"/><circle cx="82" cy="112" r="7" fill="#1E1E2E"/><circle cx="118" cy="112" r="7" fill="#1E1E2E"/><path d="M94 128 L100 140 L106 128 Z" fill="#3A3A4E"/><path d="M80 160 H90 M110 160 H120 M94 176 H106" stroke="#C9C2E0" stroke-width="3" stroke-linecap="round"/>';
      case "reindeer":
        return '<path d="M0 200 Q100 188 200 200 V230 H0 Z" fill="' + ice + '"/><path d="M78 120 Q100 108 122 120 L116 190 Q100 206 84 190 Z" fill="#B98A6A"/><path d="M76 116 Q46 96 42 50 M56 88 L32 80 M46 64 L62 46 M52 76 L40 58 M124 116 Q154 96 158 50 M144 88 L168 80 M154 64 L138 46 M148 76 L160 58" stroke="#8A6248" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="90" cy="140" r="4" fill="#2B2B3A"/><circle cx="110" cy="140" r="4" fill="#2B2B3A"/><ellipse cx="100" cy="186" rx="9" ry="7" fill="#6E4A38"/>';
      case "wolf":
        return '<path d="M0 204 Q100 192 200 204 V230 H0 Z" fill="#DDE4FF" opacity="0.8"/><path d="M52 56 L84 88 H116 L148 56 L156 120 L124 156 L100 190 L76 156 L44 120 Z" fill="#F4F7FF"/><path d="M62 70 L82 90 L68 96 Z M138 70 L118 90 L132 96 Z" fill="#C9D2EE"/><path d="M76 156 Q100 170 124 156 L100 190 Z" fill="#E2E8FA"/><path d="M70 118 L88 124 M130 118 L112 124" stroke="#1E1E2E" stroke-width="4" stroke-linecap="round"/><ellipse cx="100" cy="172" rx="6" ry="4.5" fill="#1E1E2E"/>';
      case "walrus":
        return '<path d="M0 196 H200 V230 H0 Z" fill="' + ice + '"/><ellipse cx="100" cy="130" rx="62" ry="50" fill="#B98A78"/><ellipse cx="100" cy="150" rx="40" ry="26" fill="#D8A894"/><circle cx="76" cy="112" r="5" fill="#2B2B3A"/><circle cx="124" cy="112" r="5" fill="#2B2B3A"/><path d="M70 142 Q85 156 100 142 Q115 156 130 142" stroke="#6E4A3E" stroke-width="3" fill="none"/><path d="M84 150 Q80 186 88 214 M116 150 Q120 186 112 214" stroke="#FFF6E0" stroke-width="7" fill="none" stroke-linecap="round"/>';
      case "hare":
        return '<path d="M0 206 Q100 194 200 206 V230 H0 Z" fill="' + ice + '"/><ellipse cx="80" cy="80" rx="13" ry="40" fill="#FFFFFF"/><ellipse cx="120" cy="80" rx="13" ry="40" fill="#FFFFFF"/><ellipse cx="80" cy="82" rx="6" ry="28" fill="#F7D6E6"/><ellipse cx="120" cy="82" rx="6" ry="28" fill="#F7D6E6"/><circle cx="100" cy="150" r="42" fill="#FFFFFF"/><circle cx="86" cy="142" r="4.5" fill="#3A2A3A"/><circle cx="114" cy="142" r="4.5" fill="#3A2A3A"/><path d="M94 158 L100 164 L106 158" stroke="#E08AA8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="74" cy="156" r="6" fill="#F7C6D8" opacity="0.7"/><circle cx="126" cy="156" r="6" fill="#F7C6D8" opacity="0.7"/>';
      default:
        return '<path d="M0 200 Q50 192 100 200 T200 196 V230 H0 Z" fill="#7FB0DC" opacity="0.8"/><path d="M16 120 Q60 70 100 116 Q140 70 184 120 Q140 108 108 134 L118 180 L100 166 L82 180 L92 134 Q60 108 16 120 Z" fill="#FFFFFF"/><path d="M100 116 L100 96 L108 104 Z" fill="#3A3A4E"/><circle cx="104" cy="112" r="2.5" fill="#1E1E2E"/><path d="M92 180 L86 196 M108 180 L114 196" stroke="#E0605A" stroke-width="3" stroke-linecap="round"/>';
    }
  }

  function art(cardId, uid) {
    var motif = MOTIF[cardId] || "field";
    var sc = SCENES[motif] || SCENES.field;
    var id = String(uid || cardId).replace(/[^a-zA-Z0-9_-]/g, "");
    return (
      '<svg class="oracle-art" viewBox="0 0 200 230" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        "<defs>" +
          '<linearGradient id="sky-' + id + '" x1="0" y1="0" x2="0.3" y2="1">' +
            '<stop offset="0%" stop-color="' + sc.sky[0] + '"/>' +
            '<stop offset="55%" stop-color="' + sc.sky[1] + '"/>' +
            '<stop offset="100%" stop-color="' + sc.sky[2] + '"/>' +
          "</linearGradient>" +
          '<radialGradient id="glow-' + id + '" cx="50%" cy="50%" r="50%">' +
            '<stop offset="0%" stop-color="' + sc.glow + '" stop-opacity="0.95"/>' +
            '<stop offset="45%" stop-color="' + sc.glow + '" stop-opacity="0.45"/>' +
            '<stop offset="100%" stop-color="' + sc.glow + '" stop-opacity="0"/>' +
          "</radialGradient>" +
        "</defs>" +
        '<rect width="200" height="230" fill="url(#sky-' + id + ')"/>' +
        '<circle cx="' + sc.glowAt[0] + '" cy="' + sc.glowAt[1] + '" r="78" fill="url(#glow-' + id + ')"/>' +
        '<ellipse cx="40" cy="200" rx="90" ry="40" fill="' + sc.accent + '" opacity="0.18"/>' +
        sparkles(motif.length) +
        subject(motif) +
      "</svg>"
    );
  }

  function backMark() {
    return (
      '<svg class="oracle-back-mark" viewBox="0 0 120 112" aria-hidden="true">' +
        '<g stroke="#DCEBF5" stroke-width="2.2" fill="none" stroke-linecap="round">' +
          '<path d="M60 16 V96 M28 34 L92 78 M92 34 L28 78"/>' +
          '<path d="M50 24 L60 34 L70 24 M50 88 L60 78 L70 88"/>' +
        "</g>" +
      "</svg>"
    );
  }

  global.SnowOracleArt = { art: art, backMark: backMark, motif: MOTIF };
})(window);
