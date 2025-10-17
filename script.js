const form = document.getElementById("itemForm");
const input = document.getElementById("kegiatan");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

form.addEventListener ('submit', function(event){
    event.preventDefault();
    const kegiatan = input.value.trim();
    if (kegiatan === "") {
        errorMessage.textContent = "Kegiatan tidak boleh kosong";
        input.classList.add('invalid');
        input.classList.remove('valid')
    } else {
        errorMessage.textContent ='';
        input.classList.add('valid');
        input.classList.remove('invalid');
        tambahitem(kegiatan);
        input.value = '';
        input.focus();
    }
})

function tambahitem(text){
    const itembaru = document.createElement("li");
    itembaru.textContent = text;
    const hapustombol = document.createElement('button');
    hapustombol.textContent = "Hapus";
    hapustombol.style.float ="right";
    hapustombol.style.cursor = 'pointer';
    hapustombol.addEventListener('click',function() {
        itembaru.remove();
    });
    itembaru.append(hapustombol);
    daftar.append(itembaru);
}