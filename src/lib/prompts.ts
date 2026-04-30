export const NUTRITION_PROMPT = `
Analyze the food in this image using a two-step vision pipeline:

Step 1: Identify every single visible ingredient or food component (e.g., dough, tomato sauce, mozzarella, olives) and estimate its weight in grams.
Step 2: Calculate nutritional values individually for each identified component based on standard databases (per 100g) and account for visible cooking methods (fried, grilled, baked).

Provide the breakdown in valid JSON format only.
JSON structure MUST follow this exact format:
{
  "mealName": "Name of the dish",
  "totalCalories": 450,
  "totalMacronutrients": {
    "protein": 25,
    "carbohydrates": 45,
    "fats": 18,
    "fiber": 5
  },
  "components": [
    {
      "name": "Component Name",
      "weight": 50,
      "calories": 100,
      "protein": 5,
      "carbs": 10,
      "fats": 2,
      "fiber": 1
    }
  ],
  "healthScore": 85,
  "confidenceScore": "High",
  "cookingMethod": "baked"
}

HealthScore is 1-100. ConfidenceScore must be "Low", "Medium", or "High".
Ensure all numerical values are used. Strip any text before or after the JSON.
`;

export interface FoodComponent {
  name: string;
  weight: number;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  fiber: number;
}

export interface NutritionAnalysis {
  mealName: string;
  totalCalories: number;
  totalMacronutrients: {
    protein: number;
    carbohydrates: number;
    fats: number;
    fiber: number;
  };
  components: FoodComponent[];
  healthScore: number;
  confidenceScore: "Low" | "Medium" | "High";
  cookingMethod: string;
  // Fallback for older records if needed during migration, but for new analysis we use the new structure
  calories?: number; 
  macronutrients?: {
    protein: number;
    carbohydrates: number;
    fats: number;
  };
}
