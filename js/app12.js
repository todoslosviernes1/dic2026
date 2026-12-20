const contenedor = document.querySelector(".contenedor");
const carros = [
 /* ============================= */		
// 1. plus_aplicacione_paseo

  {
	  ir: "#myModal1",
    name: "contenedor_Musical",
    image: "images/rojo/btn_naranja_1.svg"
  },
  {
	  ir: "#myModal2",
    name: "contenedor_Hamburgueza",
    image: "images/rojo/btn_naranja_2.svg"
  },
  {
	  ir: "#myModal3",
    name: "contenedor_Burritos",
    image: "images/rojo/btn_naranja_3.svg"
  },
  {
	  ir: "#myModal4",
    name: "contenedor_Snack",
    image: "images/rojo/btn_naranja_4.svg"
  },
  {
	  ir: "#myModal5",
    name: "contenedor_Calientes",
    image: "images/rojo/btn_naranja_5.svg"
  },
  {
	  ir: "#myModal6",
    name: "contenedor_Fritas",
    image: "images/rojo/btn_naranja_6.svg"
  },
  {
	  ir: "#myModal7",
    name: "contenedor_Postres",
    image: "images/rojo/btn_naranja_7.svg"
  },

  {
	  ir: "#myModal8",
    name: "contenedor_Accusantium",
    image: "images/rojo/btn_naranja_8.svg"
  },

  {
	  ir: "#myModal9",	  
    name: "contenedor_Servicios",
    image: "images/rojo/btn_naranja_9.svg"
  }











];
const showContenedor = () => {
  let output = "";
  carros.forEach(
    ({ ir, name, image }) =>
      (output += `
             

<div class="modal-content paseo">
<div class="modal-header">
	  
<div>
			  
			  
			  
			  
<a class="link" href="${ir}">
<img class="link" src=${image} /> 
</a>
<h1 class="card--title">${name}</h1>
               
<button onclick="changeModal('moda45')">nivel#45</button>
<button onclick="changeModal('moda38')">pasillo#38</button>
<button onclick="changeModal('moda31')">local#31</button>
<button onclick="changeModal('moda21')">Volver#21</button>
					
<button onclick="changeModal('moda38')">   <!-- visor ubicacion #38 -->             
<img src="images/new/local/pasillo_030ee1.svg" alt="Image_visor" class="img-rounded"> </button>
<button onclick="changeModal('moda45')">   <!-- guia_nivel#45 -->
<img src="images/new/local/barra_3er2do.svg" alt="Image_guia" class="img-rounded"></button>
<button onclick="changeModal('moda38')">   <!-- Siguiente#38 -->
<img src="images/new/local/btn_pasillo.svg" alt="Image_sigiente" class="img-rounded"> </button>
<button onclick="changeModal('moda31')">   <!-- locales#30 -->
<img src="images/new/local/btn_locales.svg" alt="Image_local" class="img-rounded">	</button>	
<button onclick="changeModal('moda21')">   <!-- volver#21 -->
<img src="images/new/local/btn_naranja.svg" alt="Image_volver" class="img-rounded"></button>	
<button onclick="changeModal('moda30')">   <!-- globo #30 -->
<img src="images/new/local/globo1.svg" alt="Image_app" class="img-rounded"></button>	
			   
			   
			   
			   
			   
			   
			   
</div>
			  
</div>

</div>	
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
              `)
  );
  contenedor.innerHTML = output;
};

document.addEventListener("DOMContentLoaded", showContenedor);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function() {
    navigator.serviceWorker
      .register("/serviceWorker.js")
      .then(res => console.log("service worker registered"))
      .catch(err => console.log("service worker not registered", err));
  });
}
