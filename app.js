 // 1. Crear lluvia de corazones y nubes
    function createSparks() {
        const symbols = ['☁️', '💙', '✨', '🤍', '🌸'];
        const spark = document.createElement('div');
        
        spark.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        spark.style.position = 'fixed';
        spark.style.left = Math.random() * 100 + 'vw';
        spark.style.top = '-5vh';
        spark.style.fontSize = Math.random() * (30 - 15) + 15 + 'px';
        spark.style.opacity = Math.random();
        spark.style.zIndex = '-1';
        spark.style.transition = 'transform 5s linear, opacity 5s';
        
        document.body.appendChild(spark);

        setTimeout(() => {
            spark.style.transform = `translateY(110vh) rotate(${Math.random() * 360}deg)`;
        }, 100);

        setTimeout(() => {
            spark.remove();
        }, 6000);
    }

    // Ejecutar la lluvia cada 500ms
    setInterval(createSparks, 500);

    // 2. Botón de sorpresa interactivo
    function revelarSorpresa() {
        const frases = [
            "Eres mi persona favorita en todo el mundo 🌎",
            "Contigo todo es más bonito y suave como Cinnamoroll ☁️",
            "¿Me dejas quererte para siempre? ❤️",
            "Eres el azúcar de mi café ☕✨"
        ]};
        
        const btn = document.getElementById('btn-sorpresa');
        const msg = document.getElementById('msg-sorpresa');
        
        const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
        
        msg.innerText = fraseAleatoria;
        msg.style.display = 'block';
        msg.style.animation = 'fadeIn 1s';