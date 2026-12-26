/* Hərflərin izahı: hərf | azərbaycanca | ingiliscə */
D.letterInfo = Object.fromEntries(`
ㅏ | Azərbaycan dilindəki «a» kimi. | Like «a» in «father».
ㅑ | «ya»: əvvəlinə qısa «y» əlavə olunur. | «ya»: a quick «y» comes first.
ㅓ | Açıq «o»: ağzı «a» kimi açıb «o» deyin. | Open «o», like in «son».
ㅕ | Açıq «yo»: ㅓ səsinin əvvəlinə «y» əlavə edin. | ㅓ with a quick «y» first.
ㅗ | Dodaqları yumrulayıb «o» deyin. | «o» with rounded lips.
ㅛ | «yo»: yumru dodaqla. | «yo» with rounded lips.
ㅜ | Azərbaycan dilindəki «u» kimi. | Like «oo» in «moon».
ㅠ | «yu»: əvvəlinə «y» əlavə olunur. | Like «you».
ㅡ | Azərbaycan dilindəki «ı» kimi, dodaqlar düz. | Flat lips, teeth close: «eu».
ㅣ | Azərbaycan dilindəki «i» kimi. | Like «ee» in «see».
ㅐ | «e» kimi, ağız bir az geniş açılır. | «e» with the mouth a little wider.
ㅔ | «e» kimi. Bu gün ㅐ ilə demək olar eyni səslənir. | «e». Today it sounds almost like ㅐ.
ㅒ | «ye»: ㅐ səsinin əvvəlinə «y». Az işlənir. | ㅐ with «y» first. Rare.
ㅖ | «ye»: ㅔ səsinin əvvəlinə «y». | ㅔ with «y» first.
ㅘ | ㅗ + ㅏ: tez deyilən «o-a», yəni «wa». | ㅗ + ㅏ said quickly: «wa».
ㅙ | ㅗ + ㅐ: «we» kimi. | ㅗ + ㅐ: like «we» in «wet».
ㅚ | ㅗ + ㅣ yazılır, «we» oxunur. | Written ㅗ + ㅣ, read «we».
ㅝ | ㅜ + ㅓ: tez deyilən «u-o», yəni «wo». | ㅜ + ㅓ said quickly: «wo».
ㅞ | ㅜ + ㅔ: «we» kimi. Az işlənir. | ㅜ + ㅔ: «we». Rare.
ㅟ | ㅜ + ㅣ: «wi». | ㅜ + ㅣ: like «we» in English.
ㅢ | ㅡ + ㅣ: tez deyilən «ı-i». | ㅡ + ㅣ said quickly.
ㄱ | Yumşaq «k»; iki sait arasında «g» olur. | Soft «k»; «g» between vowels.
ㄴ | «n» kimi, dilin ucu dişlərə toxunur. | «n»: the tongue touches the teeth.
ㄷ | Yumşaq «t»; iki sait arasında «d» olur. | Soft «t»; «d» between vowels.
ㄹ | Saitlər arasında yüngül «r», hecanın sonunda «l». | Light «r» between vowels, «l» at the end.
ㅁ | «m» kimi, dodaqlar bağlanır. | «m»: the lips close.
ㅂ | Yumşaq «p»; iki sait arasında «b» olur. | Soft «p»; «b» between vowels.
ㅅ | «s» kimi; ㅣ-dan əvvəl «ş» olur. | «s»; «sh» before ㅣ.
ㅇ | Hecanın əvvəlində səssizdir, sonunda «ng». | Silent at the start, «ng» at the end.
ㅈ | Yumşaq «ç»; iki sait arasında «c» olur. | Soft «ch»; «j» between vowels.
ㅊ | Güclü nəfəslə deyilən «ç». | «ch» with a strong puff of air.
ㅋ | Güclü nəfəslə deyilən «k». Ağzınızın qarşısına kağız tutsanız, kağız tərpənməlidir. | «k» with a strong puff of air. Paper in front of your mouth should move.
ㅌ | Güclü nəfəslə deyilən «t». | «t» with a strong puff of air.
ㅍ | Güclü nəfəslə deyilən «p». | «p» with a strong puff of air.
ㅎ | «h» kimi. | Like «h».
ㄲ | Sərt, nəfəssiz «k». Boğazı bir anlıq sıxın. | Hard «k» with no air. Tighten the throat.
ㄸ | Sərt, nəfəssiz «t». | Hard «t» with no air.
ㅃ | Sərt, nəfəssiz «p». | Hard «p» with no air.
ㅆ | Sərt, uzun «s». | Hard, tense «s».
ㅉ | Sərt, nəfəssiz «ç». | Hard «ch» with no air.
`.trim().split('\n').map(l => { const [c, ...t] = l.split('|').map(x => x.trim()); return [c, t]; }));
