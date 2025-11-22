const texto = "es: ¿Te gustaría ser mi novia? fr: Aimerais-tu être ma petite amie ? de: Möchtest du meine Freundin sein? zh: 你想做我的女朋友吗？ ar: أتودّ أن تصبح صديقتي؟ ru: Хочешь быть моей девушкой? ja: あなたは私のガールフレンドになりたいですか？ ko: 내 여자친구가 되어줄래? it: Ti piacerebbe essere la mia ragazza? pt: Gostaria de ser minha namorada? hi: क्या तुम मेरी गर्लफ्रेंड बनोगी? nl: Wil je mijn vriendinnetje zijn? sv: Vi ill du vara min flickvän? pl: Chciałabyś być moją dziewczyną? tr: Sevgilim olmanı ister misin? cs: Chtěla bys být mou přítelkyní? el: Θα ήθελες να γίνεις η κοπέλα μου; th: คุณอยากเป็นแฟนฉันไหม? vi: Bạn có muốn làm bạn gái của tôi không? he: את רוצה להיות החברה שלי? id: Apakah kamu  u ingin menjadi pacarku? ms: Awak nak jadi teman wanita saya? uk: Хочеш бути моєю дівчиною? ro: Vrei să fii prietena mea? bg: Искаш ли да си ми приятелка? da: Vil du være min kæreste? fi: Haluaisitko olla tyttöystäväni? hu: Szeretnél a barátnőm lenni? sk: Chcela by si byť mojou priateľkou? lt: Ar norėtum būti mano mergina? lv: Vai tu gribētu būt mana draudzene? et: Kas sa tahaksid olla minu tüdruk? sl: Bi bila rada moja punca? hr: Želiš li biti moja djevojka? sr: Želiš li da budeš moja devojka? no: Vil du være kjæresten min? ca: T'agradaria ser la meva xicota? mt: Tixtieq tkun il-ħabiba tiegħi? ga: Ar mhaith leat a bheith ar mo chailín? is: Viltu vera kærastan mín? fa: آیا دوست داری دوست دختر من باشی؟ ur: کیا آپ میری گرل فرینڈ بننا چاہیں گی؟ bn: তুমি কি আমার বান্ধবী হতে চাও? ta: நீ என் காதலியாக இருப்பாயா? te: మీరు నా స్నేహితురాలి గా ఉండాలనుకుంటున్నారా? kn: ನೀವು ನನ್ನ ಗೆಳತಿಯಾಗಲು ಬಯಸುತ್ತೀರಾ? ml: എന്റെ കാമുകിയാകാൻ നിങ്ങൾ ആഗ്രഹിക്കുന്നുണ്ടോ? gu: શું તમે મારી ગર્લફ્રેન્ડ બન નવા માંગો છો? mr: तुला माझी गर्लफ्रेंड व्हायला आवडेल का? pa: ਕੀ ਤੁਸੀਂ ਮੇਰੀ ਪ੍ਰੇਮਿਕਾ ਬਣਨਾ ਚਾਹੋਗੇ? sw: Je, ungependa kuwa mpenzi wangu? af: Wil l jy my vriendin wees? sq: Do të doje të ishe e dashura ime? hy: Կցանկանայի՞ դառնալ իմ ընկերուհին: be: Хочаш стаць маёй дзяўчынай? bs: Želiš li biti moja djevojka? cy: Fyddet ti'n hoffi bod yn gariad i mi? eo: Ĉu vi ŝatus esti mia koramikino? tl: Gusto mo bang maging girlfriend ko? la: Visne esse mea amica puella? mk: Дали би сакала да ми бидеш девојка? mn: Та миний найз охин болмоор байна уу? ne: के तपाईं मेरो प्रेमि  िका बन्न चाहनुहुन्छ? zu: Ungathanda ukuba yintombi yami? xh: Ungathanda ukuba yintombi yam? rw: Ese ntiwifuza kumbera umukunzi? km: អ្នកចង់ធ វើស្រីស្នេហារបស់ខ្ញុំទេ? yo: Ṣé o máa fẹ́ láti jẹ́ ọ̀rẹ́bìnrin mi? am: የሴት ጓደኛዬ መሆን ትፈልጋለህ? az: Mənim rəfiqəm olmaq istərdinizmi? kk: Менің сүйіктім болғыңыз келе ме? uz: Mening qiz do'stim bo'lishni xohlaysizmi? tg: Мехоҳед дӯстдухтари ман бошед? ky: Менин сүйлөшкөн кызым болгуңуз келеби? ps: ایا تاسو غواړئ چې زما ملګرې شئ؟ ku: Ma tu dixwazî bibî hevala min? ceb: Gusto ka bang mahimong akong uyab? hmn: Koj puas xav ua kuv tus hluas nkauj? sm: E te manao e avea ma laʻu uo teine? to: Te ke fie hoko ko hoku kaumeʻa? haw: Makemake ʻoe e lilo i hoaaloha naʻu? ny: Kodi mukufuna kukhala bwenzi langa? ig: Ọ ga-amasị gị ịbụ enyi m nwanyị? ha: Kana son zama budurwata? si: ඔයා කැමතිද මගේ ගර්ල්ෆ්‍රෙන්ඩ ඩ් වෙන්න? lo: ທ່ານຢາກເປັນແຟນຂອງຂ້ອຍບໍ່? my: မင်းက ငါ့ကောင်မလေး ဖြစ်ချင်လား။ gd: Am bu toil leat a bhith nad leannan dhomhsa? lb: Wëllt Dir me eng Frëndin sinn? mi: E hiahia ana koe ki te waiho i taku hoa wahine?"; // Aquí va el texto completo
const renglones = 100;
const caracteresPorRenglon = 3246;

let contenido = "";
for (let i = 0; i < renglones; i++) {
    contenido += `<p>${texto.repeat(Math.ceil(caracteresPorRenglon / texto.length))}</p>`;
}

document.getElementById("contenedor").innerHTML = contenido;

// Movimiento del botón "No"
const botonNo = document.querySelector('.boton.no');

botonNo.addEventListener('click', (e) => {
    const rect = botonNo.getBoundingClientRect();
    const movimientoX = (Math.random() * 200) - 100; // Movimiento aleatorio horizontal
    const movimientoY = (Math.random() * 200) - 100; // Movimiento aleatorio vertical

    botonNo.style.transform = `translate(${movimientoX}px, ${movimientoY}px)`;
});

// Cargar configuración de audio desde JSON
async function cargarConfiguracionAudio() {
    try {
        const response = await fetch('audio/canciones.json');
        if (response.ok) {
            const canciones = await response.json();
            
            // Buscar el efecto sonoro
            const efecto = canciones.find(c => c.tipo === 'efecto');
            if (efecto) {
                const sonidoHover = document.getElementById('sonido-hover');
                if (sonidoHover) {
                    sonidoHover.src = `audio/${efecto.archivo}`;
                }
            }
            
            // Buscar la música de fondo
            const fondo = canciones.find(c => c.tipo === 'fondo');
            if (fondo) {
                const musicaFondo = document.getElementById('musica-fondo');
                if (musicaFondo) {
                    musicaFondo.src = `audio/${fondo.archivo}`;
                }
            }
        }
    } catch (error) {
        console.warn('No se pudo cargar la configuración de audio, usando valores por defecto:', error);
    }
}

// Cargar configuración al iniciar
cargarConfiguracionAudio();

// Efectos sonoros
const sonidoHover = document.getElementById('sonido-hover');

botonNo.addEventListener('mouseenter', () => {
    if (sonidoHover) {
        sonidoHover.currentTime = 0;
        sonidoHover.play().catch(e => console.warn('No se pudo reproducir el efecto sonoro:', e));
    }
});

// Redirección al presionar "Sí"
const botonSi = document.querySelector('.boton.si');

// Configurar música de fondo
const musicaFondo = document.getElementById('musica-fondo');
if (musicaFondo) {
    // Ajustar el volumen al cargar el audio
    musicaFondo.volume = 0.1;
    
    // Asegurarse de que el volumen se mantiene al reproducir
    musicaFondo.addEventListener('play', () => {
        musicaFondo.volume = 0.3;
    });
}

botonSi.addEventListener('click', () => {
    window.location.href = 'si.html';
});


const dialogo = document.querySelector(".dialogo");

botonSi.addEventListener("click", function () {
    dialogo.innerHTML = "¡Sabía que dirías que sí!";
    dialogo.style.animation = "latido 0.5s infinite alternate";
});
