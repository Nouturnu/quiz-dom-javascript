window.onload = function() {

    let img1 = document.getElementById('img1');
    let img2 = document.getElementById('img2');
    let img3 = document.getElementById('img3');

    let chtext = document.getElementById('chtext');
    let bccol = document.getElementById('bccol');

    let text1 = document.getElementById('text1');
    let bd = document.getElementById('bd');
    let basket = document.getElementById('basket');
    let basketstat = document.getElementById('basketstat');

    let flowerCount = 0; 

    
    function addFlower(imgElement) {

        let newFlower = document.createElement('img');
        
        newFlower.src = imgElement.src;

        
        newFlower.addEventListener('click', removeFlower);

    
        basket.appendChild(newFlower);

       
        flowerCount++;
        
        basketstat.innerHTML = "The flower basket currently contains " + flowerCount + " flowers.";
    }

    
    function removeFlower() {
        this.remove(); 
        flowerCount--;
        basketstat.innerHTML = "The flower basket currently contains " + flowerCount + " flowers.";
    }

    img1.addEventListener('click', function() { addFlower(this); });
    img2.addEventListener('click', function() { addFlower(this); });
    img3.addEventListener('click', function() { addFlower(this); });

    
    chtext.addEventListener('click', function() {
        
        let color = prompt("Masukkan warna untuk teks (cth: red, #FF0000):");
         
        text1.style.color = color;
    });

    
    bccol.addEventListener('click', function() {
        let color = prompt("Masukkan warna untuk latar belakang (cth: yellow, #FFFF00):");
        bd.style.backgroundColor = color;
    });
};