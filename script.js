// Lucas V.M • Yann
function descriptografar() {
    const mensagem = document.getElementById("message").value;
    const chave = document.getElementById("key").value;
    const resultado = document.getElementById("resultado");

function chuvaDeDordre() {
    for (let i = 0; i < 20; i++) {
        const img = document.createElement("img");
        img.src = "dordre.png";
        img.classList.add("dordre");

        img.style.left = Math.random() * window.innerWidth + "px";
        img.style.animationDuration = (2 + Math.random() * 3) + "s";
        img.style.width = "60px";

        document.body.appendChild(img);

        img.addEventListener("animationend", () => {
            img.remove();
        });
    }
}
function chuvaAmor() {
    for (let i = 0; i < 20; i++) {
        const img = document.createElement("img");
        img.src = "amor.png";
        img.classList.add("amor");

        img.style.left = Math.random() * window.innerWidth + "px";
        img.style.animationDuration = (2 + Math.random() * 3) + "s";
        img.style.width = "60px";

        document.body.appendChild(img);

        img.addEventListener("animationend", () => {
            img.remove();
        });
    }
}


    if (mensagem.toLowerCase() === "ande" && chave === "2015") {
        resultado.textContent = "💖 Beijos da Nanachi para você, Ande dos santos!";
        chuvaDeDordre();
    } else if (mensagem.toLowerCase() === "zzz" && chave === "2009") {
        resultado.textContent = "💖 Beijos da corin para você, Ande dos santos!";
        chuvaDeDordre();

// Halley • Lucas Davi • Ande67 • Issac • Heitor • isabeli • [ 6 menbros ]
    } else if (mensagem.toLowerCase() === "75 105 78 110 12 16 13 16 14 20 16 24 26 35 3 4 24 36 3 4 24 36 45 67 91 130" && chave === "3 2 4 3") {
        resultado.textContent = "💖 Onde há amor, há luz";
        chuvaAmor();

// Bianka • Samuel • Felipe • Lavínia • Gabriel • Leandro • Yann • Ketelen • Maria Eduarda • [ 9 menbros ]
    } else if (mensagem.toLowerCase() === "59 96 11 19 5 10 15 30 16 32 24 43 39 59 26 39 10 15 13 20 59 96 45 72 55 90 4 8 10 15 14 27 35 63 23 41" && chave === "2 1 3 2") {
        resultado.textContent = "Você é o pensamento favorito de alguém";
        chuvaAmor();
    }
// Marinny, Larissa, Yasmin, Sophia, Wanessa, Isabelly car., Rayssa, Ryan [ 8 menbros ]
     else if (mensagem.toLowerCase() === "53 54 27 45 34 33 14 25" && chave === "2 1 1 1") {
        resultado.textContent = "Soulmate";
        chuvaAmor();
    }
// Ana Júlia • Guilherme • Isabelly de Oliveira • João Victor • Lucas dos Santos • Marialyce • Neitiany • Rafaella • [ 8 menbros ]
    else if (mensagem.toLowerCase() === "8 6 8 18 24 12 5 5 12 25 15 27 24 14 15 17 6 18 5 26 21 1 17 13 25 12 1 15 15 4 15 27 6 15 25 9 28 12 20 16 32 4 32 31 19 1 13 13 29 2 25 3 14 7 11 21 1 17 1 23 27 24 29 1 15 4 2 12 7 22 3 4 0 25 12 0 27 21 31 11 21 21 29" && chave === "3 1 5 4") {
        resultado.textContent = "Entre bilhões de almas, as nossas se entrelaçaram como se sempre soubessem para onde ir.";
        chuvaAmor();
    }
    else if (mensagem.toLowerCase() === "18 15 29 23 6 12 25 27 30 26 4 3 3 24 6 13 30 16 11 0 6 13 9 13 12 25 12 15 31 13 26 13 21 31 19 28 17 18 6 9 13 9 15 23 21 13 17 1323 26 2 15 27 5 20 15 6 24 23 11 29 3 18 10 0 10 12 15 10 25 27 12 7 18 14 17 3 23 0 18 14 22 17 29 10 15 12 13 31 5 14 0 6 18 25 6 14 32 21 17 14 25 26 30 25 23 14 31 10 18 3 12 30 22 31" && chave === "3 1 5 4") {
        resultado.textContent = "As melhores e mais belas coisas do mundo não podem ser vistas ou mesmo tocadas; elas devem ser sentidas com o coração.";
        chuvaAmor();
    }
// Eloá, Arthur Oliveira, Arthur Gabriel, Emanuelly, Breno, Maria Clara, Ana Clara, Yago [ 7 menbros ]
    else if (mensagem.toLowerCase() === "21 17  1  8  6  2 15 27 15 27 27  2  6 6 25  3 20  9  0 12  7 12 11 26  5 18" && chave === "1 2 3 5 ") {
        resultado.textContent = "Sua Preseça Faz Diferença!";
        chuvaAmor();
    }
    else {
        resultado.textContent = "Erro: Mensagem ou chave inválida.";
    }
} 