async function getdata() {
    try {
        let res = await fetch('https://fakestoreapi.com/products');
        if(!res.ok) {
            throw new Error('Network response was not ok');
        }
        let data = await res.json();
        displayData(data);
        
    } catch (error) {
        
    }
}
function displayData(data) {
    let container = document.getElementById('main');
    data.forEach(obj => {
        let div = document.createElement('div');
        div.innerHTML = `<h3>${obj.title}</h3>
        <img src="${obj.image}" alt="${obj.title}" width="100"/>;
        <p>Price: ${obj.price}</p>`;

                         
        container.appendChild(div);
        // let button = document.createElement('button');
        // button.innerText = 'ADD TO CART';
        // div.appendChild(button);
        let button2 = document.createElement('button');
        button2.innerText = 'Buy Now';
        div.appendChild(button2);
        
    });
}
getdata();
