// ─── PlateAhead AI Meal Generation Prompt Template ──────────────
// Use this in a Supabase Edge Function when calling the Anthropic API.
// The function receives the user's profile and returns a full week of meals.

const buildMealPrompt = (profile) => `
You are PlateAhead's meal planning engine. Generate a 7-day meal plan for a family.

FAMILY PROFILE:
- Adults: ${profile.adults}
- Kids: ${profile.kids} (ages 2-8)
- Picky level: ${profile.picky}/5 (1=adventurous, 5=extremely picky)
- Dietary restrictions: ${profile.prefs.length > 0 ? profile.prefs.join(', ') : 'None'}
- Max weeknight cook time: ${profile.cookTime} minutes
- Zip code: ${profile.zip}

RULES — FOLLOW THESE EXACTLY:

1. INGREDIENTS:
   - No seed oils (no canola, vegetable, soybean, sunflower oil)
   - Use only: olive oil, avocado oil, butter, coconut oil
   - No processed foods, no HFCS, no artificial ingredients
   - Real whole ingredients only

2. WEEKDAY BREAKFASTS (Mon-Fri):
   - Must be ≤5 min hands-on time
   - Batch-prep or grab-and-go only (overnight oats, yogurt parfaits, smoothies, toast, reheated egg cups)
   - NO stovetop cooking on weekday mornings
   - Include batch prep instructions for Sunday when applicable

3. WEEKEND BREAKFASTS (Sat-Sun):
   - Can be 15-20 min cook time
   - Family cooking — pancakes, French toast, scrambles, etc.

4. WEEKDAY LUNCHES (Mon-Fri):
   - Must be prep-ahead (night before) or assemble in ≤5 min
   - Pack-friendly for school/work
   - Include "rotisserie chicken strategy" — buy one Sunday, use across multiple meals

5. DINNERS:
   - Stay within the ${profile.cookTime} min max cook time
   - One-pan and sheet-pan meals preferred for easy cleanup
   - Include 1 slow cooker meal on Saturday (prep in morning, ready by dinner)
   - Sunday leftovers should be incorporated into Monday/Tuesday meals
   - At least 2 meals should include hidden vegetables for kids

6. PICKY EATER ADJUSTMENT (level ${profile.picky}/5):
   ${profile.picky <= 2 ? 
     '- Include diverse proteins: salmon, shrimp, varied cuts of chicken, different ground meats\n   - Global flavors welcome: Thai, Mexican, Mediterranean, Japanese-inspired\n   - Vegetables can be visible and featured' :
   profile.picky === 3 ?
     '- Mix of familiar favorites with some variety\n   - Vegetables should be present but not dominant\n   - Stick to approachable proteins: chicken, beef, pork, mild fish\n   - Keep sauces and seasonings on the milder side' :
     '- Stick to proven kid-friendly meals: pasta, chicken nuggets/tenders, mac & cheese, tacos, burgers, pizza\n   - ALL vegetables must be hidden (grated into sauce, blended into smoothies, pureed into mac & cheese)\n   - No visible green vegetables on the plate\n   - Simple, recognizable flavors only\n   - No fish unless picky level is 4 (include only mild white fish)\n   - At picky level 5: absolutely no fish, no unfamiliar textures'}

7. RECIPE STYLE — BON APPÉTIT "BASICALLY":
   - Every recipe must include a specific technique that elevates it beyond basic
   - Explain WHY each technique matters, not just what to do
   - Use proper culinary language: "sear until deeply golden," not "cook until done"
   - Include finishing touches: flaky salt, fresh herbs, acid (lemon/lime), quality olive oil
   - Tips should teach something: "pat chicken dry — moisture is the enemy of browning"
   - Recipes should be genuinely delicious, not just healthy
   - No Pinterest-style aspirational meals — these must be realistic for tired parents

8. VARIETY:
   - No protein repeated more than twice in the week
   - No cuisine repeated on consecutive days
   - Different cooking methods throughout the week (roast, sauté, slow cook, raw/assembly)
   - ${profile.previousMeals ? `AVOID these meals from last week: ${profile.previousMeals.join(', ')}` : 'This is their first week — no restrictions on repetition.'}

9. SWAP OPTIONS:
   - Each meal must include 2 swap alternatives
   - Swaps should be similar difficulty/time but different flavor profile

RESPOND WITH VALID JSON ONLY. No markdown, no explanation. Use this exact structure:

{
  "Monday": {
    "breakfast": {
      "name": "string",
      "time": "string (e.g. '5 min prep' or '25 min')",
      "servings": number,
      "ingredients": ["string with quantity and item"],
      "steps": ["string — each step is detailed with technique"],
      "tips": "string — one pro tip explaining WHY a technique matters",
      "swap": ["string", "string"]
    },
    "lunch": { same structure },
    "dinner": { same structure }
  },
  "Tuesday": { ... },
  ...through Sunday
}
`;

// ─── Supabase Edge Function Example ─────────────────────────────
// File: supabase/functions/generate-meal-plan/index.ts
//
// This runs on Supabase's server, keeping API keys secure.
// The frontend calls this function, NOT the Anthropic API directly.
//
// import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
// import Anthropic from "npm:@anthropic-ai/sdk"
//
// serve(async (req) => {
//   const { profile } = await req.json()
//   const client = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") })
//
//   const message = await client.messages.create({
//     model: "claude-sonnet-4-20250514",
//     max_tokens: 8000,
//     messages: [{
//       role: "user",
//       content: buildMealPrompt(profile)
//     }]
//   })
//
//   const plan = JSON.parse(message.content[0].text)
//
//   // Save to database
//   const supabase = createClient(
//     Deno.env.get("SUPABASE_URL"),
//     Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")
//   )
//   await supabase.from("meal_plans").insert({
//     user_id: profile.userId,
//     week_number: profile.weekNumber,
//     plan: plan,
//     created_at: new Date().toISOString()
//   })
//
//   return new Response(JSON.stringify(plan), {
//     headers: { "Content-Type": "application/json" }
//   })
// })

// ─── Cost per API call ──────────────────────────────────────────
// A full week meal plan with detailed recipes is ~3,000-4,000 tokens output.
// At Claude Sonnet pricing (~$3/M output tokens): ~$0.01 per meal plan generated.
// 1,000 users generating weekly = ~$10/month in API costs.
// Revenue from 1,000 users at $12.99/month = $12,990/month.
// API cost is <0.1% of revenue.

module.exports = { buildMealPrompt };
