document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var u=new URL(a.href,location.href);if(!['materiais.apostilaebserh.site','compra.apostilaebserh.site','eliteconcurso.com.br'].includes(u.hostname))return;new URLSearchParams(location.search).forEach(function(v,k){if(k!=='video'&&!u.searchParams.has(k))u.searchParams.set(k,v)});a.href=u.href},true);
(() => {
  'use strict';
  const route = new URLSearchParams(location.search).get('video');
  const offers = {
    audiobook: {
      title: 'Ouça o conteúdo da sua apostila',
      lead: 'Uma revisão resumida e adaptada do conteúdo da apostila em áudio, para complementar sua preparação para a Ebserh.',
      name: 'Audiobook Ebserh',
      description: '233 faixas de revisão resumida e adaptada da apostila, organizadas por matéria.',
      features: ['Revise os tópicos em resumos narrados', 'Aproveite trajetos e intervalos para estudar', 'Retome os assuntos sem precisar abrir o PDF', 'Ouça novamente os temas que precisam de reforço', 'Áudios separados por matéria para facilitar sua rotina', 'Complemente a leitura com uma nova forma de revisão'],
      downsellPrice: '19,90', downsellCheckout: "https://pay.wiapy.com/checkout/6b213ee38e5ac86a66ba05f1",
      price: '37,00', video: "vsl-audiobook-ebserh",
      checkout: "https://pay.wiapy.com/checkout/6b213ec28e5ac86a66b9fac5"
    },
    'mapas-mentais': {
      title: 'Revise com 150 mapas mentais',
      lead: 'Revise os conteúdos de forma visual e complemente sua preparação para o concurso da Ebserh.',
      name: '150 Mapas Mentais Ebserh',
      description: '150 mapas mentais em PDF, organizados por matéria, para revisar os conteúdos de forma visual.',
      features: ['Revise com 150 mapas mentais em PDF', 'Encontre os assuntos organizados por matéria', 'Visualize conceitos e suas conexões', 'Retome os pontos principais de cada tema', 'Consulte no celular ou imprima para revisar', 'Use uma revisão visual para complementar a apostila'],
      downsellPrice: '14,90', downsellCheckout: "https://pay.wiapy.com/checkout/6b213ea189fd16daef480894",
      price: '27,00', video: "vsl-mapas-mentais-ebserh",
      checkout: "https://pay.wiapy.com/checkout/6b213e7c8e5ac86a66b9def0"
    }
  };
  const data = offers[route];
  if (!data) return;
  const tracking=document.createElement('script');tracking.async=true;tracking.src="https://deuroi.com.br/utm/pxcaff7xak5w6jfzugx434st.js";document.head.append(tracking);
  document.title = data.name + ' | Elite Concurso';
  document.body.replaceChildren();
  document.body.className = 'material-offer';
  const style = document.createElement('style');
  style.textContent = `
    body.material-offer{margin:0!important;background:#f2f2f2!important;color:#101529!important;font-family:Nunito,Arial,sans-serif!important;min-width:320px}
    .material-offer *{box-sizing:border-box}.material-offer main{width:100%;max-width:860px;margin:0 auto;padding:8px 20px 28px;text-align:center}
    .material-offer h1{max-width:820px;margin:0 auto 8px;color:#e40035;font-size:40px;font-weight:900;line-height:1.2;letter-spacing:-.02em}
    .material-offer .offer-lead{max-width:620px;margin:0 auto 18px;color:#536078;font-size:16px;line-height:1.5}
    .material-offer .offer-player{width:320px;max-width:100%;aspect-ratio:9/16;margin:0 auto 15px;background:#07172d;border-radius:12px;overflow:hidden;box-shadow:0 14px 35px #0002}
    .material-offer .offer-player>.vslp{height:100%;border-radius:12px}.material-offer .offer-player>.vslp:before{display:none}
    .material-offer .see-offer{display:inline-flex;align-items:center;justify-content:center;background:#ff8500;color:#fff;min-height:53px;padding:14px 24px;font-size:16px;font-weight:900;border-radius:11px;text-decoration:none;box-shadow:0 6px 0 #d66b00;margin:0 auto 36px}
    .material-offer .see-offer:hover{background:#f07800}.material-offer .offer-card{position:relative;max-width:620px;margin:0 auto;padding:34px 36px 24px;border-top:7px solid #ffdc2b;border-radius:16px;background:#fff;box-shadow:0 12px 35px #0000000d;scroll-margin-top:24px}
    .material-offer .offer-badge{position:absolute;top:-16px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#17182e;color:#fff;border-radius:999px;padding:7px 18px;font-size:12px;font-weight:900}
    .material-offer .offer-eyebrow{margin:0 0 7px;color:#657088;font-size:12px;letter-spacing:.09em;font-weight:700}.material-offer .offer-card h2{margin:0 0 10px;font-size:28px;font-weight:900;line-height:1.2;color:#101529}
    .material-offer .offer-description{max-width:530px;margin:0 auto 18px;color:#405675;font-size:15px;line-height:1.5}.material-offer .offer-features{display:grid;grid-template-columns:1fr 1fr;gap:10px 22px;list-style:none;padding:0;margin:0 auto 24px;text-align:left}
    .material-offer .offer-features li{display:flex;align-items:flex-start;gap:8px;font-size:14px;font-weight:700;line-height:1.4}.material-offer .offer-features .check{color:#00b450;font-size:21px;line-height:1}
    .material-offer .payment-label{margin:0 0 2px;color:#63708a;font-size:12px;font-weight:700;letter-spacing:.05em}.material-offer .offer-price{margin:0;color:#00ae57;font-size:54px;font-weight:900;line-height:1.13;letter-spacing:-.035em}.material-offer .access-note{margin:3px auto 14px;color:#4f617b;font-size:13px;line-height:1.4}
    .material-offer #wiapy_upsell{width:100%;max-width:440px;margin:auto}.material-offer #wiapy_upsell button,.material-offer .purchase-fallback{display:flex!important;align-items:center;justify-content:center;width:100%!important;min-height:56px;border:0;border-radius:10px;background:#00cf60;color:#fff;text-decoration:none;font:900 16px Nunito,Arial,sans-serif;cursor:pointer;padding:14px 16px;margin:0 auto}
    .material-offer #wiapy_upsell a:not(.purchase-fallback){display:block!important;margin:15px auto 0!important;color:#e40035!important;font-size:14px!important;text-decoration:underline!important;font-weight:700;text-align:center}.material-offer a:focus-visible,.material-offer button:focus-visible{outline:3px solid #183b68;outline-offset:4px}
    @media(max-width:600px){.material-offer main{padding:14px 14px 28px}.material-offer h1{font-size:30px;line-height:1.15}.material-offer .offer-lead{font-size:14px;margin-bottom:16px}.material-offer .offer-player{width:300px}.material-offer .see-offer{min-height:50px;font-size:14px;margin-bottom:34px}.material-offer .offer-card{padding:33px 20px 24px}.material-offer .offer-card h2{font-size:25px}.material-offer .offer-description{font-size:14px}.material-offer .offer-features{grid-template-columns:1fr;gap:10px;margin-bottom:23px}.material-offer .offer-price{font-size:49px}.material-offer #wiapy_upsell button{font-size:14px!important}}

    .material-offer .exit-dialog{border:0;border-radius:20px;padding:30px 22px 20px;width:440px;max-width:calc(100% - 28px);max-height:calc(100dvh - 28px);overflow:auto;color:#1c1b30;background:#fff;text-align:center;box-shadow:0 20px 70px #0003;font-family:Nunito,Arial,sans-serif}
    .material-offer .exit-dialog #wiapy_upsell a{color:#555!important;font-size:14px!important}.material-offer .exit-dialog #wiapy_upsell button{margin-bottom:14px}.material-offer .exit-price{font-size:48px}
    .material-offer .exit-dialog::backdrop{background:rgba(16,16,25,.72)}.material-offer .exit-close{position:absolute;right:14px;top:12px;width:36px;height:36px;border:0;border-radius:50%;background:#f3f3f3;color:#666;font-size:24px;cursor:pointer}
    .material-offer .exit-eyebrow{color:#ff8500;font-size:12px;letter-spacing:.06em;font-weight:800;margin:0 30px 8px}.material-offer .exit-title{font-size:28px;line-height:1.15;font-weight:900;margin:0 12px 12px;color:#1c1b30}
    .material-offer .exit-copy{font-size:16px;line-height:1.4;color:#555;margin:0 0 18px}.material-offer .exit-original{font-size:14px;color:#777;font-weight:700;margin:0 0 2px}.material-offer .exit-label{font-size:12px;color:#555;letter-spacing:.05em;margin:0}
    .material-offer .exit-price{color:#00ad54;font-size:38px;line-height:1.2;font-weight:900;margin:4px 0}.material-offer .exit-note{font-size:13px;color:#73717b;margin:0 0 14px}.material-offer .exit-accept{width:100%;min-height:56px;background:#00cf60;color:#fff;border:0;border-radius:10px;padding:14px 10px;font:900 16px Nunito,Arial,sans-serif;cursor:not-allowed}
    .material-offer .exit-pending{font-size:12px;line-height:1.4;color:#73717b;margin:8px 0 14px}.material-offer .exit-trust{display:flex;justify-content:center;gap:16px;font-size:12px;color:#555;margin:0 0 12px}.material-offer .exit-refuse{font-size:14px;color:#555;text-decoration:underline;font-weight:700}
    @media(max-width:400px){.material-offer .exit-title{font-size:25px}.material-offer .exit-dialog{padding:30px 18px 20px}.material-offer .exit-price{font-size:34px}}
    @media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
  `;
  document.head.append(style);
  const main = document.createElement('main');
  main.innerHTML = `<h1>${data.title}</h1><p class="offer-lead">${data.lead}</p><div id="offer-player" class="offer-player"></div><a class="see-offer" href="#oferta">QUERO VER A OFERTA</a><section class="offer-card" id="oferta" aria-labelledby="offer-title"><span class="offer-badge">OFERTA ESPECIAL ÚNICA</span><p class="offer-eyebrow">O QUE VOCÊ RECEBE HOJE</p><h2 id="offer-title">${data.name}</h2><p class="offer-description">${data.description}</p><ul class="offer-features">${data.features.map(text=>`<li><span class="check" aria-hidden="true">✓</span><span>${text}</span></li>`).join('')}</ul><p class="payment-label">PAGAMENTO ÚNICO</p><p class="offer-price">R$ ${data.price}</p><p class="access-note">Acesso imediato após a confirmação do pagamento</p><div id="wiapy_upsell"><a class="purchase-fallback" href="${data.checkout}">SIM, EU ACEITO ESSA OFERTA</a><a href="?">NÃO QUERO ESTA OFERTA</a></div></section>`;
  document.body.append(main);

  const exitDialog = document.createElement('dialog');
  exitDialog.className = 'exit-dialog';
  exitDialog.setAttribute('aria-labelledby', 'exit-title');
  exitDialog.setAttribute('aria-describedby', 'exit-description');
  const shortName = route === 'audiobook' ? 'Audiobook' : '150 Mapas Mentais';
  exitDialog.innerHTML = `<button type="button" class="exit-close" aria-label="Fechar oferta">×</button><p class="exit-eyebrow">⚠ ÚLTIMA CHANCE</p><h2 class="exit-title" id="exit-title">ESPERE! Antes de você ir embora...</h2><p class="exit-copy" id="exit-description">Ainda dá pra levar ${route === 'audiobook' ? 'o Audiobook' : 'os 150 Mapas Mentais'} por um valor menor.</p><p class="exit-original">A oferta anterior era R$ ${data.price}</p><p class="exit-label">POR APENAS</p><p class="exit-price">R$ ${data.downsellPrice}</p><p class="exit-note">Pagamento único · Acesso imediato</p><div class="exit-payment"></div><p class="exit-trust"><span>🔒 Seguro</span><span>⚡ Acesso imediato</span></p>`;
  document.body.append(exitDialog);
  let exitTrigger = null;
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target.closest('#wiapy_upsell a') : null;
    if (!target || target.classList.contains('purchase-fallback') || !target.textContent.includes('NÃO QUERO')) return;
    event.preventDefault(); event.stopImmediatePropagation();
    exitTrigger = target;
    exitDialog.querySelector('.exit-payment').append(document.getElementById('wiapy_upsell'));
    renderPayment(true);
    exitDialog.showModal();
    exitDialog.querySelector('.exit-close').focus();
  }, true);
  exitDialog.querySelector('.exit-close').addEventListener('click', () => exitDialog.close());
  exitDialog.addEventListener('close', () => { main.querySelector('.offer-card').append(document.getElementById('wiapy_upsell')); renderPayment(false); if (exitTrigger) exitTrigger.focus(); });

  if(data.video){
  const player = document.createElement('script');
  player.src = 'https://meu-player.meu-player.workers.dev/player.js';
  player.dataset.video = data.video; player.async = true;
  main.querySelector('#offer-player').append(player);
  }
  function preserveOfferQuery(url){const u=new URL(url);new URLSearchParams(location.search).forEach((v,k)=>{if(k!=='video')u.searchParams.set(k,v)});return u.href;}
  const sales = document.createElement('script');
  sales.src = 'https://wiapy.com/sell/1.0.0/sell.min.js';
  function renderPayment(discount) {
    const target = document.getElementById('wiapy_upsell');
    if(!(discount ? data.downsellCheckout : data.checkout)){target.innerHTML='<p>Oferta em preparação.</p><a href="?">Continuar para meus materiais</a>';return;}
    if (typeof initWiapyUpsell !== 'function') {
      target.innerHTML = '<p>Não foi possível carregar o pagamento. Atualize a página para tentar novamente.</p><a href="https://materiais.apostilaebserh.site/">Continuar para meus materiais</a>';
      return;
    }
    target.replaceChildren();
    target.dataset.checkout = discount ? data.downsellCheckout : data.checkout;
    initWiapyUpsell({
      linkUrl: preserveOfferQuery(discount ? data.downsellCheckout : data.checkout), linkText: 'SIM, EU ACEITO ESSA OFERTA',
      styles: {backgroundColor:'#00cf60',hoverBackgroundColor:'#00b85a',fontSize:'16px',borderRadius:'10px'},
      refusalLinkUrl:(()=>{const u=new URL(location.href);u.searchParams.delete('video');u.hash='';return u.href;})(),
      refusalLinkText: discount ? 'Não, recusar essa oferta' : 'NÃO QUERO ESTA OFERTA', refusalLinkColor: discount ? '#555555' : '#e40035'
    });
  }
  sales.onload = () => renderPayment(exitDialog.open);
  document.head.append(sales);
})();
