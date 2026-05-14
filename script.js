let fotos = [

    "fotos/foto1.jpeg",
    "fotos/foto2.jpeg",
    "fotos/foto3.jpeg",
    "fotos/foto4.jpeg",
    "fotos/foto5.jpeg",
    "fotos/foto6.jpeg",
    "fotos/foto7.jpeg",
    "fotos/foto8.jpeg",
    "fotos/foto9.jpeg",
    "fotos/foto10.jpeg"

];

let indice = 0;

/* ========================= */
/* CAMBIAR FOTOS */
/* ========================= */

function cambiarFoto(){

    indice++;

    if(indice >= fotos.length){

        indice = 0;
    }

    const imagen =
    document.getElementById("foto");

    imagen.style.opacity = 0;

    setTimeout(()=>{

        imagen.src = fotos[indice];

        imagen.style.opacity = 1;

    },300);
}

/* Cambio automático */

setInterval(()=>{

    cambiarFoto();

},5000);

/* ========================= */
/* MÚSICA */
/* ========================= */

const boton =
document.getElementById("entrar");

boton.addEventListener("click",()=>{

    document
    .getElementById("musica")
    .play();

    document
    .getElementById("intro")
    .style.display = "none";
});

/* ========================= */
/* MENSAJES */
/* ========================= */

function mostrarMensaje(){

    const mensajes = [

        "❤️ Gracias por todo mamá ❤️",

        "✨ Eres la mejor mamá del mundo ✨",

        "💖 Siempre estaré contigo 💖",

        "🌸 Gracias por cuidarme siempre 🌸"

    ];

    const random =
    Math.floor(
        Math.random() *
        mensajes.length
    );

    alert(mensajes[random]);
}

/* ========================= */
/* GRABAR RECUERDO CON AUDIO */
/* ========================= */

async function grabarRecuerdo(){

    alert("🎥 Grabando recuerdo con audio por 30 segundos...");

    try{

        const stream =
        await navigator.mediaDevices
        .getDisplayMedia({

            video:{
                displaySurface:"browser"
            },

            audio:true,

            preferCurrentTab:true

        });

        const mediaRecorder =
        new MediaRecorder(stream,{

            mimeType:"video/webm"
        });

        let chunks = [];

        mediaRecorder.ondataavailable = e => {

            if(e.data.size > 0){

                chunks.push(e.data);
            }
        };

        mediaRecorder.onstop = () => {

            const blob =
            new Blob(chunks,{

                type:"video/webm"
            });

            const url =
            URL.createObjectURL(blob);

            const a =
            document.createElement("a");

            a.href = url;

            a.download =
            "recuerdo_mama.webm";

            document.body.appendChild(a);

            a.click();

            document.body.removeChild(a);

            URL.revokeObjectURL(url);
        };

        mediaRecorder.start();

        /* detener en 30 segundos */

        setTimeout(()=>{

            mediaRecorder.stop();

            stream.getTracks()
            .forEach(track=>{

                track.stop();
            });

            alert("✅ Video con audio descargado");

        },30000);

    }catch(error){

        alert("❌ No se pudo grabar");
    }
}