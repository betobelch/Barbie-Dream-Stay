<div align="center">

# Barbie Dream Stay · Estudo de site para hospedagem temática

**Site de três páginas para uma hospedagem temática fictícia em Santiago, no Chile: suítes, experiências com preço e reserva direta pelo WhatsApp.**

[![Demo ao vivo](https://img.shields.io/badge/demo-ao%20vivo-E88FB8?style=flat-square)](https://betobelch.github.io/Barbie-Dream-Stay/)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue?style=flat-square)](LICENSE)

🇧🇷 Português · [🇺🇸 English](README.en.md)

</div>

![Página inicial: título "Viva o Sonho Barbie", texto de apresentação, botões Fazer Reserva e WhatsApp e ilustração de quarto em tons de rosa](docs/inicio.png)

> Estudo de conceito (2025), sem vínculo com a Mattel. Barbie é marca registrada da Mattel, Inc. A hospedagem, os preços e o telefone são fictícios.

## O problema

Hospedagens temáticas vendem uma experiência, não só uma cama. Quem pesquisa quer ver o clima do lugar, entender o que
cada suíte oferece e saber quanto custam os extras antes de falar com alguém. Sem isso, a reserva fica para depois ou
vai para uma plataforma que cobra comissão.

## A solução

Um site leve, com identidade visual forte (rosa, dourado e tipografia Playfair Display) e três páginas:

- **Início:** apresentação, diferenciais, galeria e chamada para reserva.
- **Quartos:** quatro suítes temáticas (Dream Princess, Glamour, Romance e Fun) com descrição e comodidades.
- **Experiências:** sessão de fotos, café da manhã especial, festa temática, day spa, maquiagem e personal stylist, cada uma com preço.
- **Reserva direta:** botões e um botão flutuante abrem o WhatsApp com a conversa pronta, sem intermediários.
- **Responsivo**, com menu mobile e rolagem suave.

![Página de quartos com o título "Quartos Temáticos" e os cartões das suítes](docs/quartos.png)

## Tecnologias

HTML semântico, CSS com variáveis de cor e de espaçamento, JavaScript puro para o menu, a rolagem e o cabeçalho. As
ilustrações em `img/` são SVGs leves feitos para o projeto. Sem frameworks nem build.

## Resultado

- **Demo no ar** em [betobelch.github.io/Barbie-Dream-Stay](https://betobelch.github.io/Barbie-Dream-Stay/).
- **Imagens funcionando:** as 20 imagens apontavam para um `/placeholder.svg` que não existe no repositório e apareciam quebradas. Agora são ilustrações próprias, na paleta do site, que pesam poucos KB.
- **Sem erros no console e sem links quebrados** nas três páginas.

## Como rodar

Abra `index.html` no navegador, ou sirva a pasta:

```bash
npx serve .
```

Para usar em um projeto real, troque as ilustrações de `img/` por fotos do lugar e o número `56912345678` dos links
`wa.me` pelo WhatsApp da hospedagem.

## Estrutura

```
index.html          página inicial
quartos.html        suítes temáticas
experiencias.html   experiências e preços
styles.css          estilos e paleta
script.js           menu mobile, rolagem suave e cabeçalho
img/                ilustrações SVG
docs/               capturas de tela
```

## Licença

Código sob a [licença MIT](LICENSE). O nome Barbie é usado apenas como tema de estudo e pertence à Mattel, Inc.

---

<div align="center">

Feito por **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)

</div>
