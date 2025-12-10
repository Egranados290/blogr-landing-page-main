//Active Modal
const btn_modal = document.querySelector('.btn_modal');
const modal = document.querySelector('.modal');

btn_modal.addEventListener('click', () => {
    modal.classList.toggle('active_modal');
});


const btn_dropmenu = document.querySelector('.dropmenu_list_product');
const dropmenu = document.querySelector('#dropmenu_product');

btn_dropmenu.addEventListener('click', () => {
    dropmenu.classList.toggle('active_dropmenu');
    console.log("object");
});

const btn_dropmenu2 = document.querySelector('.dropmenu_list_company ');
const dropmenu2 = document.querySelector('#dropmenu_company');

btn_dropmenu2.addEventListener('click', () => {
    dropmenu2.classList.toggle('active_dropmenu');
});

const btn_dropmenu3 = document.querySelector('.dropmenu_list_connect ');
const dropmenu3 = document.querySelector('#dropmenu_connect');

btn_dropmenu3.addEventListener('click', () => {
    dropmenu3.classList.toggle('active_dropmenu');
});


document.addEventListener('click', (e) => {
    if (!btn_dropmenu.contains(e.target) && !dropmenu.contains(e.target)) {
        dropmenu.classList.remove('active_dropmenu');
    }
    if (!btn_dropmenu2.contains(e.target) && !dropmenu2.contains(e.target)) {
        dropmenu2.classList.remove('active_dropmenu');
    }
    if (!btn_dropmenu3.contains(e.target) && !dropmenu3.contains(e.target)) {
        dropmenu3.classList.remove('active_dropmenu');

    }
});



//Drop Menu Modal
const btn_product_modal = document.querySelector('.btn_producto_modal');
const dropmenu_product_modal = document.querySelector('#dropmenu_product_modal');

btn_product_modal.addEventListener('click', () => {
    dropmenu_product_modal.classList.toggle('active_dropmenu_modal');
});

const btn_company_modal = document.querySelector('.btn_company_modal');
const dropmenu_company_modal = document.querySelector('#dropmenu_company_modal');

btn_company_modal.addEventListener('click', () => {
    dropmenu_company_modal.classList.toggle('active_dropmenu_modal');
});


const btn_connect_modal = document.querySelector('.btn_connect_modal');
const dropmenu_connect_modal = document.querySelector('#dropmenu_connect_modal');

btn_connect_modal.addEventListener('click', () => {
    dropmenu_connect_modal.classList.toggle('active_dropmenu_modal');
});


document.addEventListener('click', (e) => {
    if (!btn_product_modal.contains(e.target) && !dropmenu_product_modal.contains(e.target)) {
        dropmenu_product_modal.classList.remove('active_dropmenu_modal');
    }
    if (!btn_company_modal.contains(e.target) && !dropmenu_company_modal.contains(e.target)) {
        dropmenu_company_modal.classList.remove('active_dropmenu_modal');
    }
    if (!btn_connect_modal.contains(e.target) && !dropmenu_connect_modal.contains(e.target)) {
        dropmenu_connect_modal.classList.remove('active_dropmenu_modal');
    }
});


//Cerra Modal cuando cambia la dimension de la pantalla

const cerrar = window.matchMedia('(min-width: 1024px)');

function cambiarVentana(e) {
    if (e.matches) {
        modal.classList.remove('active_modal');
    }
}
cerrar.addEventListener('change', cambiarVentana);
cambiarVentana(cerrar);