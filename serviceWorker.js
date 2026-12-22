const staticDevCoffee = "dev-coffee-site-v1";
const assets = [
 "/",
  "/index.html", // BASICO
  "/app.js",
  
  "/css/style.css", // OTROS
  "/css/menu.css", 
  "/css/estilos-serie.css",
  "/js/bootstrap.js",  
  "/js/jquery-1.10.2.js",



  "/qr/img/icono-preloader.gif", // actualizacion 
  "/qr/ini1.html", // (10juni)
  "/js/app1.js",  
  "/js/app2.js",
  "/js/app12.js",
  
  // IMAGENES app 214



	 //::::AEREO	
  "/images/aereo/	share_1.webp  	  ", 
  "/images/aereo/	share_11.webp	  ", 
  "/images/aereo/	share_12.webp	  ", 
  "/images/aereo/	share_13.webp	  ", 
  "/images/aereo/	share_14.webp	  ", 
  "/images/aereo/	share_15.webp	  ", 
  "/images/aereo/	share_16.webp	  ", 
  "/images/aereo/	share_17.webp	  ", 
  "/images/aereo/	share_18.webp	  ", 
  "/images/aereo/	share_19.webp	  ", 
  "/images/aereo/	share_2.webp	  ", 
  "/images/aereo/	share_21.webp	  ", 
  "/images/aereo/	share_22.webp	  ", 
  "/images/aereo/	share_23.webp	  ", 
  "/images/aereo/	share_24.webp	  ", 
  "/images/aereo/	share_25.webp	  ", 
  "/images/aereo/	share_26.webp	  ", 
  "/images/aereo/	share_27.webp	  ", 
  "/images/aereo/	share_28.webp	  ", 
  "/images/aereo/	share_29.webp	  ", 
  "/images/aereo/	share_3.webp	  ", 
  "/images/aereo/	share_31.webp	  ", 
  "/images/aereo/	share_32.webp	  ", 
  "/images/aereo/	share_33.webp	  ", 
  "/images/aereo/	share_34.webp	  ", 
  "/images/aereo/	share_35.webp	  ", 
  "/images/aereo/	share_36.webp	  ", 
  "/images/aereo/	share_37.webp	  ", 
  "/images/aereo/	share_38.webp	  ", 
  "/images/aereo/	share_39.webp	  ", 
  "/images/aereo/	share_4.webp	  ", 
  "/images/aereo/	share_41.webp	  ", 
  "/images/aereo/	share_41_2.webp	  ", 
  "/images/aereo/	share_41_3.webp	  ", 
  "/images/aereo/	share_42.webp	  ", 
  "/images/aereo/	share_42_2.webp	  ", 
  "/images/aereo/	share_42_3.webp	  ", 
  "/images/aereo/	share_5.webp	  ", 
  "/images/aereo/	share_6.webp	  ", 
  "/images/aereo/	share_7.webp	  ", 
  "/images/aereo/	share_8.webp	  ", 
  "/images/aereo/	share_9.webp	  ", 
		
	 //::::ICONS	
  "/images/icons/	icon-128x128.svg	  ", 
  "/images/icons/	icon-144x144.svg	  ", 
  "/images/icons/	icon-152x152.svg	  ", 
  "/images/icons/	icon-192x192.svg	  ", 
  "/images/icons/	icon-32x32.svg	  ", 
  "/images/icons/	icon-384x384.svg	  ", 
  "/images/icons/	icon-512x512.svg	  ", 
  "/images/icons/	icon-72x72.svg	  ", 
  "/images/icons/	icon-96x96.svg	  ", 
  "/images/icons/	maskable_icon.svg	  ", 
		
	 //::::IMG	
  "/images/img/	ae1_naguanagua.svg	  ", 
  "/images/img/	ae2_burguer.svg	  ", 
  "/images/img/	ae3_valencia.svg	  ", 
  "/images/img/	ae4_foodtrack.svg	  ", 
  "/images/img/	ae5_turismo.svg	  ", 
  "/images/img/	ae6_alcaldia.svg	  ", 
  "/images/img/	ae7_sandiego.svg	  ", 
  "/images/img/	ae8_doral.svg	  ", 
  "/images/img/	aea_aplicaciones.svg	  ", 
  "/images/img/	aea_install.svg	  ", 
  "/images/img/	btn1.svg	  ", 
  "/images/img/	btn2.svg	  ", 
  "/images/img/	btn3.svg	  ", 
  "/images/img/	btn4.svg	  ", 
  "/images/img/	btn5.svg	  ", 
  "/images/img/	btn6.svg	  ", 
  "/images/img/	logo.png	  ", 
  "/images/img/	nave_mas.svg	  ", 
  "/images/img/	nave_next.svg	  ", 
  "/images/img/	store_app.png	  ", 
		
		
	 //::::NEW/principal	
  "/images/new/principal/	_1_alcaldia.gif	  ", 
  "/images/new/principal/	_2_terce_piso.gif	  ", 
  "/images/new/principal/	_3_segundo_piso.gif	  ", 
  "/images/new/principal/	_4_primer_piso.gif	  ", 
  "/images/new/principal/	_5_mezzanina.gif	  ", 
  "/images/new/principal/	_6_planta_baja.gif	  ", 
  "/images/new/principal/	_7_planta_duplex.gif	  ", 
  "/images/new/principal/	_8_administracion.gif	  ", 
  "/images/new/principal/	_principal_.gif	  ", 
  "/images/new/principal/	barra_alc.svg	  ", 
  "/images/new/principal/	barra_alc_1.svg	  ", 
  "/images/new/principal/	barra_alc_2.svg	  ", 
  "/images/new/principal/	barra_alc_3.svg	  ", 
  "/images/new/principal/	barra_alc_4.svg	  ", 
  "/images/new/principal/	barra_pba.svg	  ", 
  "/images/new/principal/	barra_pba_1.svg	  ", 
  "/images/new/principal/	barra_pba_2.svg	  ", 
  "/images/new/principal/	barra_pba_3.svg	  ", 
  "/images/new/principal/	barra_pba_4.svg	  ", 
  "/images/new/principal/	btn_nivel.svg	  ", 
  "/images/new/principal/	btn_nivel1.svg	  ", 
  "/images/new/principal/	menu_1er.svg	  ", 
  "/images/new/principal/	menu_2do.svg	  ", 
  "/images/new/principal/	menu_3er.svg	  ", 
  "/images/new/principal/	menu_admin.svg	  ", 
  "/images/new/principal/	menu_alc.svg	  ", 
  "/images/new/principal/	menu_mzz.svg	  ", 
  "/images/new/principal/	menu_pba.svg	  ", 
  "/images/new/principal/	menu_pbx.svg	  ", 
  "/images/new/principal/	menu_principal.svg	  ", 
  "/images/new/principal/	menu_volver.svg	  ", 
  "/images/new/principal/	principal.gif	  ", 
		
		
		
		
	 //::::OMN	
  "/images/omn/	omni_alcaldias.svg	  ", 
  "/images/omn/	omni_burguer.svg	  ", 
  "/images/omn/	omni_doral.svg	  ", 
  "/images/omn/	omni_foodtrack.svg	  ", 
  "/images/omn/	omni_instalar.svg	  ", 
  "/images/omn/	omni_nagua.svg	  ", 
  "/images/omn/	omni_sdiego.svg	  ", 
  "/images/omn/	omni_turismo.svg	  ", 
  "/images/omn/	omni_valencia.svg	  ", 
		
		
	 //::::ROJO	
  "/images/rojo/	btn_1.svg	  ", 
  "/images/rojo/	btn_2.svg	  ", 
  "/images/rojo/	btn_3.svg	  ", 
  "/images/rojo/	btn_4.svg	  ", 
  "/images/rojo/	btn_5.svg	  ", 
  "/images/rojo/	btn_6.svg	  ", 
  "/images/rojo/	btn_7.svg	  ", 
  "/images/rojo/	btn_naranja.svg	  ", 
  "/images/rojo/	btn_nivel.svg	  ", 
  "/images/rojo/	circulo_0807.svg	  ", 
  "/images/rojo/	coffee_0805.svg	  ", 
  "/images/rojo/	coffee_0806.svg	  ", 
  "/images/rojo/	par.svg	  ", 
  "/images/rojo/	par250b.svg	  ", 
  "/images/rojo/	par250c.svg	  ", 
  "/images/rojo/	pasillo_032p3_ofic_2.svg	  ", 
  "/images/rojo/	siguiente.svg	  ", 
  "/images/rojo/	verde_0794.svg	  ", 
  "/images/rojo/	verde_0795.svg	  ", 
  "/images/rojo/	verde_0796.svg	  ", 
  "/images/rojo/	xx.svg	  " 











  // FIN
];

self.addEventListener("install", installEvent => {
  installEvent.waitUntil(
    caches.open(staticDevCoffee).then(cache => {
      cache.addAll(assets);
    })
  );
});

self.addEventListener("fetch", fetchEvent => {
  fetchEvent.respondWith(
    caches.match(fetchEvent.request).then(res => {
      return res || fetch(fetchEvent.request);
    })
  );
});
