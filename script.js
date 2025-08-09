const searchBox = document.querySelector(".searchBox");
const searchBtn = document.querySelector(".searchBtn");
const recipeContainer = document.querySelector(".recipe-container");
const recipeDetailsContent = document.querySelector(".recipe-detail-content");
const recipeCloseBtn = document.querySelector(".recipe-close-button");

const fetchRecipes = async (query) => {
  recipeContainer.innerHTML = "<h2>fetching recipe..</h2>";
  const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
  const response = await data.json();
  // console.log(response);
  recipeContainer.innerHTML = "";
  response.meals.forEach((meal) => {
    const recipeDiv = document.createElement("div");
    recipeDiv.classList.add("recipe");
    recipeDiv.innerHTML = `
            <img src="${meal.strMealThumb}">
            <h3>${meal.strMeal}</h3>
            <p><span>${meal.strArea}</span> Dish</p>
            <p>Belongs to <br><span>${meal.strCategory}</span> Category</p>
            `;
    const button = document.createElement("button");
    button.textContent = "View Recipe";
    recipeDiv.appendChild(button);

    button.addEventListener("click", () => {
      openRecipePopUp(meal);
    });

    recipeContainer.appendChild(recipeDiv);
  });
};

function fetchIngredients(meal) {
    let IngredientsList = " ";
    for(let i=1; i<=20; i++){
        const ingredient = meal[`strIngredient${i}`];
        if(ingredient){
            const measure = meal[`strMeasure${i}`] 
            IngredientsList += `<li>${measure} ${ingredient}</li>`
        }
        else {
            break;
        }
     
    }
    return IngredientsList;
}

const openRecipePopUp = (meal) => {
    recipeDetailsContent.innerHTML = `
            <h2 class="recipeName">${meal.strMeal}</h2>
            <h3 class="ingredientheading">Ingredients:</h3>
            <ul class="ingredientsList">${fetchIngredients(meal)}</ul>
            <div>
                <h3 class="recipeInstruction">Instruction:</h3>
                 <p>${meal.strInstructions}</p>
            </div>`;

            recipeDetailsContent.parentElement.style.display = "block";
}

recipeCloseBtn.addEventListener('click' , (e) =>{
    recipeDetailsContent.parentElement.style.display = "none";
})

searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const searchInput = searchBox.value.trim();
  fetchRecipes(searchInput);
});