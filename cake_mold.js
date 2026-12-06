
 // ROUND CAKE MOLD MOD
 // Made for Infinite Chef

// Cake batter
addIngredient("cake_batter", {
    color: "#f4d99b",
    innerColor: "#fff0c9",
    type: "batter"
});

// Round cake mold tool
addTool("round_cake_mold", {
    func: function(placed) {
        // Flatten the ingredient into the mold
        placed.h = 0;
    }
});

// Cake recipe
addRecipe("cake_batter+sugar", "cake");
