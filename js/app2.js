

const aplicacion = document.querySelector(".aplicacion");
const app = [
 /* ============================= */		
// 1. plus_aplicacione_rojo

  {
	  ir: "inicio1.html",
	 ele: "mwm1000", 
    name: "aplicacacion_primero_uno",
    image: "images/rojo/par250b.svg"
  },
  {
	  ir: "inicio2.html",
	  ele: "mwm2000",
    name: "aplicacacion_Perspiciatis_dos",
    image: "images/rojo/par250b.svg"
  },
  {
	  ir: "inicio3.html",
	  ele: "mwm3000",
    name: "aplicacacion_Voluptatem_tres",
    image: "images/rojo/par250b.svg"
  },
  {
	  ir: "inicio4.html",
	  ele: "mwm4000",
    name: "aplicacacion_Explicabo_cuatro",
    image: "images/rojo/par250b.svg"
  },
  {
	  ir: "inicio5.html",
	  ele: "mwm5000",
    name: "aplicacacion_Rchitecto_cinco",
    image: "images/rojo/par250b.svg"
  },

  {
	  ir: "inicio6.html",
	  ele: "mwm6000",
    name: "aplicacacion_Vitae_seis",
    image: "images/rojo/par250b.svg"
  }







];
const showApp = () => {
  let output = "";
  app.forEach(
    ({ ir, ele, name, image }) =>
      (output += `
	  
	  
	  
<div id=${ele} class="modal bg-rojo">
<div class="modal-content">
<div align="center">

			  

<!-- equis cerrar  -->
${name}____${ir} <br>${image}____${ele}
        <button onclick="changeModal('moda30')" >  
        <img src="images/rojo/btn_1.svg" alt="valencia" class="link" />
		</button>
		<br> 


<img src="${image}" alt="prueba" class="link" />


         		
		<button onclick="changeModal('moda30')" class="link">    
        <img src="images/rojo/btn_2.svg" alt="nagua" class="link" />
		</button>
		<br><!-- RECOMENDACIONES --> 
  
        <button onclick="changeModal('moda30')" class="btn btn-primary link">   
        <img src="images/rojo/btn_3.svg" alt="pares" class="link" /></button>
		<br><!-- RECOMENDACIONES -->  
		
        <button onclick="changeModal('moda30')" class="btn btn-primary link">    
        <img src="images/rojo/siguiente.svg" alt="variante" class="link" /></button>
        
        <button onclick="changeModal('moda30')" class="link btn-primary">  
        <img src="images/rojo/btn_4.svg" alt="amarillo" class="link" /></button>
		<br> <!--RECOMENDACIONES -->  

<button onclick="changeModal('moda11')">Ir a rojo 11</button>

			   
			   




			   
</div>		  
</div>
</div>		  
			  
			  
			  
			  
			  
			  
			  
              `)
  );
  aplicacion.innerHTML = output;
};

document.addEventListener("DOMContentLoaded", showApp);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", function() {
    navigator.serviceWorker
      .register("/serviceWorker.js")
      .then(res => console.log("service worker registered"))
      .catch(err => console.log("service worker not registered", err));
  });
}
