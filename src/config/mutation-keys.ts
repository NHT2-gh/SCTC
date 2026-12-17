export const mutationKeys = {
  ingredient: {
    add: ["ingredient", "add"],
    update: ["ingredient", "update"],
    delete: ["ingredient", "delete"],
  },

  componentRecipe: {
    add: ["component-recipe", "add"],
    upsert: ["component-recipe", "upsert"],
    delete: ["component-recipe", "delete"],
    deleteItem: ["component-recipe", "delete-item"],
  },

  menuItems: {
    add: ["menu-items", "add"],
    updateLayout: ["menu-item", "update-layout"],
    updateOptions: ["menu-item", "update-options"],
    addOption: ["menu-item", "add-option"],
    deleteOption: ["menu-item", "delete-option"],
    update: ["menu-item", "update"],
    delete: ["menu-item", "delete"],
  },

  order: {
    add: ["order", "add"],
    update: ["order", "updated"],
  },

  product: {
    add: ["product", "add"],
    update: ["product", "update"],
    calculateCost: ["product", "calculate-cost"],
    newRecipe: ["product", "new-recipe"],
    delete: ["product", "delete"],
    deleteRecipeVersion: ["product", "delete-recipe-version"],
  },

  promotion: {
    add: ["promotion", "add"],
    update: ["promotion", "update"],
    apply: ["promotion", "apply"],
  },

  historyStatus: {
    upsert: ["historyStatus", "upsert"],
  },

  customerService: {
    loyaltyClaim: ["customerService", "loyaltyClaim"],
  },
};
