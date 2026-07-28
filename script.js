/* ==========================================
   MENU AO ROLAR A PÁGINA
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "#050505";
        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.4)";

    } else {

        header.style.background = "rgba(0,0,0,.85)";
        header.style.boxShadow = "none";

    }

});

/* ==========================================
   ROLAGEM SUAVE
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const id = this.getAttribute("href");

        const destino = document.querySelector(id);

        destino.scrollIntoView({

            behavior:"smooth"

        });

    });

});

/* ==========================================
   ANIMAÇÃO AO ENTRAR NA TELA
========================================== */

const elementos = document.querySelectorAll(

".card, .galeria img, .sobre, .cta"

);

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

});

elementos.forEach(el=>{

    el.style.opacity="0";

    el.style.transform="translateY(60px)";

    el.style.transition=".8s";

    observer.observe(el);

});


/* ==========================================
   BOTÃO VOLTAR AO TOPO
========================================== */

const btnTopo = document.getElementById("topo");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        btnTopo.style.display = "flex";

        btnTopo.style.alignItems = "center";

        btnTopo.style.justifyContent = "center";

    }else{

        btnTopo.style.display = "none";

    }

});

btnTopo.addEventListener("click",(e)=>{

    e.preventDefault();

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/* ==========================================
   CONTADORES ANIMADOS
========================================== */

const numeros = document.querySelectorAll(".numeros h3");

const iniciarContador = (elemento)=>{

    const texto = elemento.innerText;

    const alvo = parseInt(texto.replace(/\D/g,""));

    let contador = 0;

    const incremento = Math.ceil(alvo/80);

    const atualizar = ()=>{

        contador += incremento;

        if(contador >= alvo){

            elemento.innerText = texto;

            return;

        }

        if(texto.includes("%")){

            elemento.innerText = contador + "%";

        }else if(texto.includes("+")){

            elemento.innerText = contador + "+";

        }else{

            elemento.innerText = contador;

        }

        requestAnimationFrame(atualizar);

    }

    atualizar();

}

const observadorNumeros = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            iniciarContador(entry.target);

            observadorNumeros.unobserve(entry.target);

        }

    });

});

numeros.forEach(numero=>{

    observadorNumeros.observe(numero);

});


/* ==========================================
   EFEITO ZOOM NAS IMAGENS
========================================== */

document.querySelectorAll(".galeria img").forEach(img=>{

    img.addEventListener("click",()=>{

        const overlay = document.createElement("div");

        overlay.style.position="fixed";

        overlay.style.top="0";

        overlay.style.left="0";

        overlay.style.width="100%";

        overlay.style.height="100%";

        overlay.style.background="rgba(0,0,0,.9)";

        overlay.style.display="flex";

        overlay.style.alignItems="center";

        overlay.style.justifyContent="center";

        overlay.style.cursor="zoom-out";

        overlay.style.zIndex="9999";

        const imagem = document.createElement("img");

        imagem.src = img.src;

        imagem.style.maxWidth="90%";

        imagem.style.maxHeight="90%";

        imagem.style.borderRadius="12px";

        imagem.style.boxShadow="0 20px 50px rgba(0,0,0,.5)";

        overlay.appendChild(imagem);

        document.body.appendChild(overlay);

        overlay.onclick=()=>{

            overlay.remove();

        }

    });

});


/* ==========================================
   ANO AUTOMÁTICO NO RODAPÉ
========================================== */

const copy = document.querySelector(".copy");

if(copy){

    copy.innerHTML =

    "© " +

    new Date().getFullYear() +

    " Cafu Estética Automotiva - Todos os direitos reservados.";

}

/* ==========================================
   MENU MOBILE (HAMBÚRGUER)
========================================== */

const menu = document.querySelector("nav");
const menuBtn = document.createElement("div");

menuBtn.classList.add("menu-mobile");
menuBtn.innerHTML = "☰";

document.querySelector("header .container").appendChild(menuBtn);

menuBtn.addEventListener("click", () => {

    menu.classList.toggle("ativo");

    if(menu.classList.contains("ativo")){

        menuBtn.innerHTML = "✕";

    }else{

        menuBtn.innerHTML = "☰";

    }

});

/* ==========================================
   MENU ATIVO CONFORME A SEÇÃO
========================================== */

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let atual="";

    sections.forEach(sec=>{

        const topo = sec.offsetTop-120;
        const altura = sec.clientHeight;

        if(pageYOffset>=topo){

            atual=sec.getAttribute("id");

        }

    });

    links.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + atual){

            link.classList.add("active");

        }

    });

});

/* ==========================================
   EFEITO PARALLAX NO HERO
========================================== */

const hero=document.querySelector(".hero");

window.addEventListener("scroll",()=>{

    hero.style.backgroundPositionY=window.pageYOffset*0.5+"px";

});

/* ==========================================
   PRELOADER
========================================== */

window.addEventListener("load",()=>{

    const loader=document.createElement("div");

    loader.style.position="fixed";
    loader.style.left="0";
    loader.style.top="0";
    loader.style.width="100%";
    loader.style.height="100%";
    loader.style.background="#0d0d0d";
    loader.style.zIndex="99999";
    loader.style.transition=".6s";

    document.body.appendChild(loader);

    setTimeout(()=>{

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.remove();

        },600);

    },500);

});

/* ==========================================
   BARRA DE PROGRESSO
========================================== */

const barra=document.createElement("div");

barra.style.position="fixed";
barra.style.top="0";
barra.style.left="0";
barra.style.height="4px";
barra.style.background="#00bfff";
barra.style.width="0%";
barra.style.zIndex="999999";

document.body.appendChild(barra);

window.addEventListener("scroll",()=>{

    const altura=

    document.documentElement.scrollHeight-

    document.documentElement.clientHeight;

    const progresso=(window.scrollY/altura)*100;

    barra.style.width=progresso+"%";

});