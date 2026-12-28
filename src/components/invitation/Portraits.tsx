import styles from "./invitation.module.css";

const SKIN = "#c98a5e";
const SHADE = "#a96c44";
const HAIR = "#1d1216";

function Face() {
  return (
    <g fill="none" stroke={HAIR} strokeWidth="3" strokeLinecap="round">
      <path d="M128 146Q136 153 144 146M156 146Q164 153 172 146" />
      <path d="M127 133Q136 127 145 132M155 132Q164 127 173 133" strokeWidth="2.5" />
      <path d="M150 150Q146 162 151 164" stroke={SHADE} strokeWidth="2.5" />
      <path d="M139 174Q150 184 161 174" stroke="#8c2438" strokeWidth="3.5" />
    </g>
  );
}

export function Groom() {
  return (
    <svg className={styles.portrait} viewBox="0 0 300 380" aria-hidden="true">
      <path d="M134 190H166V232H134Z" fill={SHADE} />
      <path d="M40 380C38 296 66 250 124 234L150 246L176 234C234 250 262 296 260 380Z" fill="var(--gelap)" />
      <path d="M126 222L150 236L174 222L178 244L150 258L122 244Z" fill="var(--gelap)" stroke="var(--emas)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M150 258V330" stroke="var(--emas)" strokeWidth="3" />
      {[272, 292, 312].map((y) => (
        <circle key={y} cx="150" cy={y} r="5.5" fill="var(--emas)" />
      ))}
      <path d="M186 284H222V292H186Z" fill="var(--emas)" />
      <path d="M96 338Q150 326 204 338L212 380H88Z" fill="var(--utama)" />
      <path d="M92 352Q150 340 208 352M116 334L112 380M150 332V380M184 334L188 380" fill="none" stroke="var(--emas)" strokeWidth="3" />
      <ellipse cx="103" cy="150" rx="9" ry="13" fill={SHADE} />
      <ellipse cx="197" cy="150" rx="9" ry="13" fill={SHADE} />
      <path d="M104 118C104 176 122 204 150 204S196 176 196 118Z" fill={SKIN} />
      <path d="M102 138L106 108H194L198 138L190 122H110Z" fill={HAIR} />
      <path d="M100 118C98 90 102 68 112 58Q150 46 188 58C198 68 202 90 200 118Q150 104 100 118Z" fill={HAIR} />
      <path d="M100 118Q150 104 200 118L201 94Q150 80 99 94Z" fill="var(--emas)" />
      <path d="M108 105L118 92L128 102L139 89L150 99L161 89L172 102L182 92L192 105" fill="none" stroke={HAIR} strokeWidth="2.5" />
      <Face />
    </svg>
  );
}

export function Bride() {
  return (
    <svg className={styles.portrait} viewBox="0 0 300 380" aria-hidden="true">
      <ellipse cx="150" cy="62" rx="40" ry="30" fill={HAIR} />
      <path d="M96 150C88 92 116 68 150 68S212 92 204 150C204 176 198 190 190 198H110C102 190 96 176 96 150Z" fill={HAIR} />
      <path d="M134 186H166V236H134Z" fill={SHADE} />
      <path d="M22 344C26 282 62 244 122 232Q150 250 178 232C238 244 274 282 278 344Q240 362 214 350V380H86V350Q60 362 22 344Z" fill="var(--utama)" />
      <path d="M86 350C84 322 88 300 98 284M214 350C216 322 212 300 202 284" fill="none" stroke="var(--gelap)" strokeOpacity="0.45" strokeWidth="3" />
      <path d="M24 336Q58 354 85 342M276 336Q242 354 215 342" fill="none" stroke="var(--emas)" strokeWidth="5" />
      <path d="M122 232Q150 250 178 232L176 244Q150 262 124 244Z" fill="var(--emas)" />
      <path d="M110 118C110 180 126 206 150 206S190 180 190 118Q170 88 150 88T110 118Z" fill={SKIN} />
      <path d="M108 136C108 104 126 86 150 86S192 104 192 136C184 112 168 100 150 104C132 100 116 112 108 136Z" fill={HAIR} />
      <path d="M150 104L144 114L150 124L156 114Z" fill="var(--emas)" />
      <g fill="none" stroke="var(--emas)" strokeWidth="5" strokeLinecap="round">
        <path d="M122 226Q150 292 178 226" strokeWidth="4" />
        <path d="M114 230Q150 326 186 230" strokeWidth="4" />
      </g>
      <path d="M150 292L138 308L150 328L162 308Z" fill="var(--emas)" />
      <g stroke="var(--emas)" strokeWidth="3" strokeLinecap="round">
        <path d="M150 56V18M128 58L112 26M172 58L188 26M112 68L88 46M188 68L212 46" />
      </g>
      <g fill="var(--emas)">
        <circle cx="150" cy="16" r="8" />
        <circle cx="111" cy="24" r="7" />
        <circle cx="189" cy="24" r="7" />
        <circle cx="86" cy="44" r="6" />
        <circle cx="214" cy="44" r="6" />
        <path d="M108 164L102 182H114ZM192 164L186 182H198Z" />
      </g>
      <g fill="#fff">
        {[104, 119, 134, 150, 166, 181, 196].map((x, index) => (
          <circle key={x} cx={x} cy={78 - Math.sin((index / 6) * Math.PI) * 18} r="7" />
        ))}
      </g>
      <Face />
    </svg>
  );
}
