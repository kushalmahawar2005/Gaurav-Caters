// Separate the moving parts of the existing occasion illustrations.
export const occasionArt = {
  wedding: (
    <svg className="occasion-art" aria-hidden="true" viewBox="0 0 88 82" fill="none" stroke="#9d2617" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.65">
     <defs>
      <g id="invitation-pillar">
       <path d="M17 39V69H23V39" fill="#ffc779"/><path d="M20 45V67M14 69H26V73H14ZM15 39H25V43H15" fill="#fff1cd"/>
       <path d="M12 39V63M9 52L12 47L15 52M9 59L12 54L15 59"/>
       <path d="M23 42Q21 46 23 49Q27 45 25 42M15 31Q25 36 31 41Q28 46 21 48Q17 48 16 43M16 43Q18 38 24 37" fill="#ffba5f"/>
      </g>
      <g id="invitation-bud"><circle r="4.4" fill="#eb6425"/><circle r="1.9" fill="#ffe4ac" strokeWidth="1"/></g>
     </defs>
     <path d="M44 3V13M40 10H48M38 13H50C54 18 73 17 75 30H13C15 17 34 18 38 13Z" fill="#ffbe6d"/>
     <path d="M39 15Q26 21 27 30M43 15Q38 22 38 30M49 15Q62 21 61 30M45 15Q50 22 50 30M8 30H80V35H8Z" fill="#fff0cb"/>
     <g className="occasion-swag"><path d="M23 36Q44 57 65 36M25 36Q44 49 63 36M44 46V52M40 55Q40 51 44 51T48 55ZM42 57H46"/></g>
     <use href="#invitation-pillar"/><use href="#invitation-pillar" transform="translate(88 0) scale(-1 1)"/>
     <use href="#invitation-bud" x="13" y="35"/><use href="#invitation-bud" x="21" y="35"/><use href="#invitation-bud" x="29" y="35"/><use href="#invitation-bud" x="59" y="35"/><use href="#invitation-bud" x="67" y="35"/><use href="#invitation-bud" x="75" y="35"/>
     <path d="M40 72C35 66 43 65 42 60C47 62 46 66 48 65Q51 70 47 72" fill="#fa7624"/>
     <path d="M34 73H54L52 77H36ZM7 77H81M2 77H3M85 77H86"/>
    </svg>
  ),
  business: (
    <svg className="occasion-art" aria-hidden="true" viewBox="0 0 88 82" fill="none" stroke="#9d2617" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
     <path fill="#ffb553" d="M17 66V29L36 23V66M37 66V14L64 6V66M64 36L76 40V66Z"/>
     <path className="occasion-windows" d="M42 20L59 15M42 27L59 22M42 34L59 29M42 41L59 36M42 48L59 43"/><path className="occasion-windows" d="M23 34L30 32M23 40L30 38M23 46L30 44"/><path className="occasion-windows" d="M68 45L71 46M68 51L71 52M68 57L71 58"/>
     <path d="M7 56Q7 53 10 53H52Q55 53 55 56V74Q55 77 52 77H10Q7 77 7 74ZM24 52V48H38V52" fill="#ffe9b8"/>
     <path d="M7 57Q17 65 31 64Q48 64 55 57M28 62H34V68H28Z" fill="#ea6325"/>
     <path d="M12 63V73H49M59 66H82M59 71H77M4 26Q10 19 14 26M10 22Q13 16 20 19M67 23Q72 18 76 23Q80 22 82 27H68"/>
    </svg>
  ),
  birthday: (
    <svg className="occasion-art" aria-hidden="true" viewBox="0 0 88 82" fill="none" stroke="#9d2617" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
     <path d="M22 44V30Q22 26 26 26H62Q66 26 66 30V44ZM13 66V48Q13 44 17 44H71Q75 44 75 48V66Z" fill="#ffcb7c"/>
     <path d="M22 34Q28 41 33 34Q38 27 44 34Q50 41 55 34Q61 27 66 34M13 54Q19 60 25 54T38 54T50 54T63 54T75 54M22 40H66M13 62H75"/>
     <path d="M17 53H71M26 33H62" strokeWidth="2" strokeDasharray="1 8"/>
     <path d="M28 26V18H33V26M41 26V13H46V26M55 26V18H60V26" fill="#fff3dc"/>
     <g className="occasion-flames"><path d="M30 15C24 14 30 7 31 7Q37 15 30 15ZM44 10C38 10 43 2 44 2C44 2 51 10 44 10ZM57 15C51 14 57 7 58 7Q64 15 57 15Z" fill="#f36a24"/></g>
     <path d="M6 66H82L78 70H10ZM37 70Q39 74 31 78H57Q49 74 51 70Z" fill="#f2903a"/>
     <path d="M11 28V38M6 33H16M76 16V26M71 21H81M18 14L21 17M71 33L74 36M78 40L82 38" stroke="#e85f1e"/>
    </svg>
  ),
  anniversary: (
    <svg className="occasion-art" aria-hidden="true" viewBox="0 0 88 82" fill="none" stroke="#9d2617" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
     <circle cx="51" cy="49" r="24" fill="#ffc166"/><circle cx="51" cy="49" r="18.5" fill="#fff1d9"/>
     <g className="occasion-ring"><path d="M55 50A23.5 23.5 0 1 1 50 31L46 34A18.3 18.3 0 1 0 50 49Z" fill="#ffba51"/></g>
     <path d="M55 43L50 42M50 49L55 50M32 40Q34 34 39 31" stroke="#ffc166" strokeWidth="2.7"/>
     <path d="M59 26 57 11 64 8 77 14 78 22 64 28Z" fill="#ffb555"/>
     <path d="M57 12 78 22M61 26 66 16 65 9M66 16 64 27 72 19M14 31Q9 20 19 18L27 23L24 28Z" fill="#ffdf93"/>
     <path d="M41 21C16 8 37-4 41 9C46-4 65 9 41 21Z" fill="#ee6c2a"/>
     <path d="M16 9L20 12M7 16L11 17M71 3L69 6M80 8L77 10M14 73H22M18 69V77M72 65L79 66M75 62V69" stroke="#dd531e"/>
    </svg>
  ),
  drinks: (glassId = "invitation-glass") => (
    <svg className="occasion-art" aria-hidden="true" viewBox="0 0 88 82" fill="none" stroke="#9d2617" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75">
     <defs>
     <g id={glassId}>
      <path d="M30 46L23 69M32 46L25 69M13 70Q23 66 34 76Z" fill="#f8a043"/>
      <path d="M24 13L52 22Q40 53 27 45Q14 39 24 13Z" fill="#fff5dc"/>
      <path d="M21 24L48 32Q39 51 27 45Q18 41 21 24Z" fill="#ffad48"/>
      <path d="M26 26Q23 34 27 40M32 31L38 33M36 23L35 26M31 19L30 20"/>
      <path d="M23 13Q20 4 12 10Q3 20 19 25L21 17Z" fill="#ffc05c"/>
      <path d="M20 17L11 15M20 17L13 21M20 17L17 10"/>
     </g>
     </defs>
     <g className="occasion-goblet"><use href={`#${glassId}`} transform="translate(-3 2) rotate(-7 26 36)"/></g>
     <g className="occasion-goblet"><use href={`#${glassId}`} transform="translate(91 2) scale(-1 1) rotate(-7 26 36)"/></g>
     <path d="M43 4L44 10M34 5L37 10M54 5L51 10M8 44H16M12 40V48M72 50H80M76 46V54" stroke="#e55d1e"/>
    </svg>
  ),
  devotion: (
    <svg className="occasion-art" aria-hidden="true" viewBox="0 0 88 82" fill="none" stroke="#9d2617" strokeLinejoin="round" strokeLinecap="round" strokeWidth="1.7">
     <path d="M6 44Q18 67 44 68Q70 67 82 44Q66 48 44 48Q22 48 6 44Z" fill="#ffbf5b"/>
     <path d="M6 44C21 37 67 37 82 44M11 51Q43 58 77 51M18 57Q44 64 70 57M30 64Q44 68 58 64M37 68Q35 71 29 73V76H59V73Q53 71 51 68" fill="#ffdd91"/>
     <path d="M17 52L22 58L28 54L33 60L38 55L44 61L50 55L55 60L60 54L66 58L71 52M32 73H56"/>
     <g className="occasion-diya"><path d="M44 43C16 36 46 15 44 5C46 14 73 38 44 43Z" fill="#fa812c"/>
     <path d="M44 43C32 39 43 28 44 22C46 30 56 39 44 43Z" fill="#ffe5a6"/></g>
     <path d="M15 35Q21 27 27 35Q21 40 15 35ZM24 14Q23 24 30 26Q33 19 24 14ZM73 35Q67 27 61 35Q67 40 73 35ZM64 14Q65 24 58 26Q55 19 64 14Z" fill="#ffc36d"/>
     <path d="M19 27L14 24M32 10L30 6M69 27L74 24M56 10L58 6M10 65H18M14 61V69M70 65H78M74 61V69" stroke="#df571d"/>
    </svg>
  ),
};
