let totalDrink = 0;
let selectedDrinks = [];

const drinkContainer = document.getElementById("drink-container");
const cartList = document.getElementById("cart-list");
const count = document.getElementById("count");
const notFound = document.getElementById("not-found");

function cardTemplate(drink) {
    return `
<div class="card h-100 shadow">
    <img class="drink-img" src="${drink.strDrinkThumb}">

    <div class="card-body">
        <h5>${drink.strDrink}</h5>
        <p><b>Category:</b> ${drink.strCategory}</p>
        <p><b>Price:</b> $5</p>
        <p>
        ${drink.strInstructions ? drink.strInstructions.slice(0, 15) : "No Instruction"}...
        </p>
        <button class="btn btn-success" onclick="addToCart('${drink.strDrink}')">
            Add to Cart
        </button>
        <button class="btn btn-primary" onclick="showDetails('${drink.idDrink}')">
            Details
        </button>
    </div>
</div>
`;
}

const loadDrinks = () => {
    fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita")
    .then(res => res.json())
    .then(data => displayDrinks(data.drinks.slice(0,10)));
};

loadDrinks();
const displayDrinks = (drinks) => {
    drinkContainer.innerHTML = "";
    if(!drinks){
        notFound.innerText = "Drink Not Found";
        return;
    }
    drinks.forEach(drink => {
        const div = document.createElement("div");
        div.className = "col-md-6 col-lg-4";
        div.innerHTML = cardTemplate(drink);
        drinkContainer.appendChild(div);
    });
};

const searchDrink = () => {
    const text = document.getElementById("search-input").value;
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${text}`)
    .then(res => res.json())
    .then(data => displayDrinks(data.drinks));
};

const addToCart = (name) => {
     if(selectedDrinks.includes(name)){
        alert("Already Selected");
          return;
     }

    if(totalDrink >= 7){
        alert("You can't add more than 7 drinks");
          return;
    }
    selectedDrinks.push(name);
    totalDrink++;
    count.innerText = totalDrink;
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `
        <b>${name}</b>
        <p>Price: $5</p>
    `;
    cartList.appendChild(li);
};

const showDetails = (id) => {
    fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`)
    .then(res => res.json())
    .then(data => {

        const drink = data.drinks[0];
        document.getElementById("modalTitle").innerText = drink.strDrink;
        document.getElementById("modalBody").innerHTML = `
            <img class="modal-img" src="${drink.strDrinkThumb}">
            <p><b>Name:</b> ${drink.strDrink}</p>
            <p><b>Category:</b> ${drink.strCategory}</p>
            <p><b>Alcoholic:</b> ${drink.strAlcoholic}</p>
            <p><b>Glass:</b> ${drink.strGlass}</p>
            <p><b>Instructions:</b> ${drink.strInstructions}</p>
        `;
        new bootstrap.Modal(
            document.getElementById("detailsModal")
        ).show();
    });
};