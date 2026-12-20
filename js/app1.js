const animacion = document.querySelector(".animacion");
const animar = [
 /* ============================= */		
// 1. plus_aplicacione_menu

  {
	  ir: "#myModal1",
    name: "animacion_Menu Musical",
    image: "images/coffee1.webp"
  },
  {
	  ir: "#myModal2",
    name: "animacion_Hamburgueza",
    image: "images/coffee2.webp"
  },
  {
	  ir: "#myModal3",
    name: "animacion_Burritos",
    image: "images/rojo/btn_naranja_1.svg"
  },
  {
	  ir: "#myModal4",
    name: "animacion_Snack",
    image: "images/rojo/btn_naranja_2.svg"
  },
  {
	  ir: "#myModal5",
    name: "animacion_Calientes",
    image: "images/rojo/btn_naranja_3.svg"
  },
  {
	  ir: "#myModal6",
    name: "animacion_Fritas",
    image: "images/rojo/btn_naranja_4.svg"
  },
  {
	  ir: "#myModal7",
    name: "animacion_Postres",
    image: "images/rojo/btn_naranja_5.svg"
  },

  {
	  ir: "#myModal8",
    name: "animacion_Accusantium",
    image: "images/rojo/btn_naranja_6.svg"
  },

  {
	  ir: "#myModal9",	  
    name: "animacion_Servicios",
    image: "images/rojo/btn_naranja_7.svg"
  }











];
const showAnimar = () => {
  let output = "";
  animar.forEach(
    ({ ir, name, image }) =>
      (output += `
              <div>

			  
			  
			  
			        <div class="modal-content paseo">
        <div class="modal-header">
        <div class="modal-body" align="center">
		

	
        <!--coffee_10k 
		<a href="#!" class="btn btn-primary" data-toggle="modal" data-target=${ir}> 
                <img class="card--avatar" src=${image} /> 
				</a>
                <h1 class="card--title">${name}</h1>
               
              </div>-->


 		<div><br/></div> 
		
        <button type="button" onclick="changeModal('modales')">
        <img src="images/new/principal/menu_volver.svg" alt="Image_visor" class="img-rounded"></button>
		
        <button type="button" onclick="changeModal('moda20')">
        <img src="images/new/principal/menu_alc.svg" alt="menu_alcaldia" class="img-rounded"></button>       
		
        <button type="button" onclick="changeModal('moda21')">
        <img src="images/new/principal/menu_3er.svg" alt="menu_tercer piso" class="img-rounded"></button>
        
        <button type="button" onclick="changeModal('moda22')">
        <img src="images/new/principal/menu_2do.svg" alt="menu_segundo piso" class="img-rounded"></button>	

        <button type="button" onclick="changeModal('moda23')">
        <img src="images/new/principal/menu_1er.svg" alt="menu_primer piso" class="img-rounded"></button>       
		
        <button type="button" onclick="changeModal('moda24')">
        <img src="images/new/principal/menu_mzz.svg" alt="menu_mezzanina" class="img-rounded"></button>
        
        <button type="button" onclick="changeModal('moda25')">
        <img src="images/new/principal/menu_pba.svg" alt="menu_planta baja" class="img-rounded"></button>	


        <button type="button" onclick="changeModal('moda26')">
        <img src="images/new/principal/menu_pbx.svg" alt="menu_pb duplex" class="img-rounded"></button>
        
        <button type="button" onclick="changeModal('moda27')">
        <img src="images/new/principal/menu_admin.svg" alt="menu_anexo" class="img-rounded"></button>
        	
        <button type="button" onclick="changeModal('modales')">
        <img src="images/new/principal/menu_principal.svg" alt="menu_principal" class="img-rounded"></button>	



        
        <!--   28 -->  
        <div><br/> </div>


        <!-- MENSAGES  28 -->
        <p>This page#28 app1 be viewed in any browser, but it can also work in a web for your HTML5 games!</p>
        <br/>  
        
        <!--_10k -->

        
        <p>__________________</p>
        <button onclick="changeModal('moda20')">Menu VEINTE</button>
        <button onclick="location.reload()">Reiniciar</button>
        <span class="close_btn"> <button >cerrar2</button></span>
        <span class="close_btn" onclick="closeModal('moda22')"><button >cerrar3</button></span>
        <button onclick="changeModal('moda23')">Ir a Modal 23</button>
 		<p>VZLA/ Este es el primer modal.</p>
        <h2>Modal 22 </h2>
      
        </div>   
        </div>
        </div  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
			  
              `)
  );
  animacion.innerHTML = output;
};

document.addEventListener("DOMContentLoaded", showAnimar);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function() {
    navigator.serviceWorker
      .register("/serviceWorker.js")
      .then(res => console.log("service worker registered"))
      .catch(err => console.log("service worker not registered", err));
  });
}
