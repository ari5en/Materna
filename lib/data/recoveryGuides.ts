export interface MovementGuide {
  image: string;
  steps: string[];
  tip: string;
  whoAlignment: string;
  safetyNote: string;
}

export interface MealRecipe {
  prepTime: string;
  servings: string;
  ingredients: string[];
  steps: string[];
  whoAlignment?: string;
}

const WHO_SAFETY_EARLY =
  'Move gently at your own pace—resting on low-energy days is part of healing. Per WHO 2020/2022, if you had a C-section or birth complications, check with your provider first. Stop and reach out to your care team if you notice pain, dizziness, pelvic heaviness, or bright-red bleeding.';

const WHO_SAFETY_PROGRESSIVE =
  'Listen to your body and build up gradually—nurse or pump beforehand for comfort and keep water nearby. Per WHO 2020, progress gently toward 150 min/week of moderate activity plus daily pelvic floor care. Stop and check with your provider if you feel pain, leakage, pelvic pressure, or bleeding.';

export const MOVEMENT_GUIDES: Record<string, MovementGuide> = {
  // Stage 1 (Weeks 1-3)
  's1-ex-1': {
    image: '/images/recovery/s1-ex-1.jpg',
    steps: [
      'Lie on your back on a mat or firm bed with knees bent, feet flat, and spine neutral.',
      'Rest both hands gently along the sides of your lower ribcage.',
      'Inhale slowly through your nose for 4 seconds, feeling your ribs expand sideways and into the mat while your belly and pelvic floor soften.',
      'Exhale softly through pursed lips for 6 seconds, letting your ribs knit gently back inward without clenching.',
    ],
    tip: 'Keep your shoulders and jaw relaxed; avoid pushing your belly downward.',
    whoAlignment: 'WHO 2020 & 2022 Postnatal Care · Gentle early mobilization & breath-coordinated pelvic floor prep',
    safetyNote: WHO_SAFETY_EARLY,
  },
  's1-ex-2': {
    image: '/images/recovery/s1-ex-2.jpg',
    steps: [
      'Lie on your back with knees bent and place pillows under your outer thighs so your knees can rest gently apart.',
      'Place your hands lightly on your lower belly and close your eyes.',
      'Inhale deeply into your lower ribs and visualize your pelvic floor softening and opening like a blooming lotus.',
      'Pause for 2 seconds in full relaxation, then exhale effortlessly without squeezing or pulling upward.',
    ],
    tip: 'Ideal during the first 3 weeks to ease pelvic tension and perineal soreness.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Daily pelvic floor awareness & down-regulation',
    safetyNote: WHO_SAFETY_EARLY,
  },
  's1-ex-3': {
    image: '/images/recovery/s1-ex-3.svg',
    steps: [
      'Lie comfortably on your back with legs extended or slightly propped on a pillow.',
      'Flex your toes slowly toward your shins, hold for 2 seconds, then point them gently away for 15 smooth pumps.',
      'Next, bend both knees with feet flat and exhale as you slowly slide one heel out along the mat without arching your lower back.',
      'Inhale as you glide the heel back to center, then switch legs.',
    ],
    tip: 'Move smoothly within a pain-free range to boost circulation and reduce swelling.',
    whoAlignment: 'WHO 2020 & 2022 Postnatal Care · Light-intensity movement replacing prolonged sedentary time',
    safetyNote: WHO_SAFETY_EARLY,
  },
  's1-ex-4': {
    image: '/images/recovery/s1-ex-4.jpg',
    steps: [
      'Sit upright on a chair or cushioned mat with your feet supported and shoulders dropped away from your ears.',
      'Slowly tilt your right ear toward your right shoulder until you feel a gentle stretch along the left side of your neck.',
      'Roll your chin smoothly down toward your chest, then over to the left shoulder in a slow half-circle.',
      'Pause on any tight spot for 2 slow breaths before reversing direction.',
    ],
    tip: 'Avoid rolling your head backward; stick to slow front half-circles.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Gentle postpartum stretching & mobility',
    safetyNote: WHO_SAFETY_EARLY,
  },

  // Stage 2 (Weeks 4-7)
  's2-ex-1': {
    image: '/images/recovery/s2-ex-1.jpg',
    steps: [
      'Lie on your back with knees bent, feet hip-width apart, and fingertips resting just inside your front hip bones.',
      'Inhale into your ribcage to relax your abdomen and pelvic floor.',
      'Exhale gently as if fogging a mirror while drawing your lower belly lightly inward and upward ("hug your baby").',
      'Hold the light tension for 3 seconds while breathing, then completely release on your next inhale.',
    ],
    tip: 'Watch your midline—if you see doming or coning, reduce the intensity by half.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Gradual core muscle-strengthening foundation',
    safetyNote: WHO_SAFETY_EARLY,
  },
  's2-ex-2': {
    image: '/images/recovery/s2-ex-2.jpg',
    steps: [
      'Sit tall on a firm cushion or stability ball with a neutral pelvis and relaxed glutes.',
      'Inhale smoothly through your nose, letting your pelvic floor completely soften and drop.',
      'As you exhale, gently lift and draw the pelvic floor inward as if picking up a blueberry, holding for 3 to 5 seconds.',
      'Inhale to fully release and rest for at least 5 seconds before the next lift.',
    ],
    tip: 'The full relaxation phase is just as important as the lift—never hold your breath.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Daily Pelvic Floor Muscle Training (PFMT) to prevent urinary incontinence',
    safetyNote: WHO_SAFETY_EARLY,
  },
  's2-ex-3': {
    image: '/images/recovery/s2-ex-3.svg',
    steps: [
      'Lie on your side with your head resting on your bottom arm, hips stacked vertically, and knees bent at 45 degrees.',
      'Keep your ankles touching and lightly engage your deep core on an exhale.',
      'Slowly lift your top knee upward like an opening clamshell without letting your top hip roll backward.',
      'Lower with control on an inhale, complete all reps, then switch sides.',
    ],
    tip: 'Imagine your back is resting against a wall so only your hip joint rotates.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Low-impact major muscle-group strengthening',
    safetyNote: WHO_SAFETY_EARLY,
  },
  's2-ex-4': {
    image: '/images/recovery/s2-ex-4.jpg',
    steps: [
      'Sit cross-legged on a mat or upright on the edge of a chair with your hands resting on your knees.',
      'Inhale as you glide your chest forward, draw your shoulder blades gently down, and lift your gaze slightly (Cow).',
      'Exhale as you slowly round your mid-back, tuck your chin lightly, and pull your belly softly inward (Cat).',
      'Flow smoothly between positions for 8 unhurried breath cycles.',
    ],
    tip: 'Focus the motion in your upper and mid-back to undo nursing slouch.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Gentle spinal mobility & stretching',
    safetyNote: WHO_SAFETY_EARLY,
  },

  // Stage 3 (Weeks 8-16)
  's3-ex-1': {
    image: '/images/recovery/s3-ex-1.jpg',
    steps: [
      'Lie on your back with knees bent, feet hip-width apart about a hand’s length from your glutes, and arms at your sides.',
      'Inhale to relax your pelvic floor and ribcage.',
      'Exhale, gently lift your pelvic floor, press through your heels, and raise your hips until shoulders, hips, and knees align.',
      'Pause for 2 seconds at the top without flaring your ribs, then lower slowly on an inhale.',
    ],
    tip: 'Drive through your heels and squeeze your glutes rather than overarching your lower back.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Muscle-strengthening + daily PFMT integration',
    safetyNote: WHO_SAFETY_PROGRESSIVE,
  },
  's3-ex-2': {
    image: '/images/recovery/s3-ex-2.svg',
    steps: [
      'Start on hands and knees with wrists under shoulders, knees under hips, and spine long and neutral.',
      'Inhale to prepare, then exhale and lightly brace your deep core.',
      'Slowly extend your right arm straight forward and your left leg straight back without shifting or tilting your hips.',
      'Hold for 2 seconds, return smoothly to tabletop on an inhale, and alternate sides.',
    ],
    tip: 'Imagine balancing a warm mug of tea on your lower back so your pelvis stays level.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Progressive core & major muscle-group strengthening',
    safetyNote: WHO_SAFETY_PROGRESSIVE,
  },
  's3-ex-3': {
    image: '/images/recovery/s3-ex-3.jpg',
    steps: [
      'Stand facing the back of a sturdy chair with feet slightly wider than hip-width and fingertips resting lightly for balance.',
      'Inhale as you sit your hips back and down into a comfortable squat, keeping your chest lifted and pelvic floor relaxed.',
      'Exhale as you gently lift your pelvic floor, press evenly through both feet, and stand tall.',
      'Reset your breath at the top before beginning the next controlled rep.',
    ],
    tip: 'Exhale on the exertion (standing up) to protect your pelvic floor during lifting.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Functional lower-body muscle strengthening',
    safetyNote: WHO_SAFETY_PROGRESSIVE,
  },
  's3-ex-4': {
    image: '/images/recovery/s3-ex-4.svg',
    steps: [
      'Come into a half-kneeling stance on a folded mat with your back knee cushioned and front foot planted at a 90-degree angle.',
      'Gently tuck your tailbone under until you feel a comfortable stretch along the front of your back hip.',
      'Keep your torso tall, hands on hips, and shift forward just 1 to 2 inches without arching your lower back.',
      'Hold for 45 seconds with slow nasal breaths, then switch sides.',
    ],
    tip: 'A subtle pelvic tuck deepens the hip flexor stretch without straining the lumbar spine.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Postpartum flexibility & gentle stretching',
    safetyNote: WHO_SAFETY_PROGRESSIVE,
  },

  // Stage 4 (Weeks 17-52+)
  's4-ex-1': {
    image: '/images/recovery/s4-ex-1.svg',
    steps: [
      'Stand tall holding a light dumbbell, kettlebell, or loaded diaper bag in one hand at your side.',
      'Set your shoulders level, stack your ribcage over your pelvis, and lightly brace your core.',
      'Walk forward smoothly for 45 seconds without leaning toward or away from the weighted side.',
      'Set the weight down with a hip hinge, switch hands, and repeat on the opposite side.',
    ],
    tip: 'Keep both shoulders completely even to build anti-lateral spine stability for baby carrying.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Moderate aerobic walking + functional muscle strengthening',
    safetyNote: WHO_SAFETY_PROGRESSIVE,
  },
  's4-ex-2': {
    image: '/images/recovery/s4-ex-2.jpg',
    steps: [
      'Stand tall on your left leg with a soft bend in the knee and hands on your hips (or one hand near a wall for balance).',
      'Inhale as you hinge forward from your hips, sending your right leg straight behind you while keeping your back flat.',
      'Lower until you feel a steady stretch in your standing hamstring, keeping both hip bones pointed toward the floor.',
      'Exhale, drive through your standing heel, and squeeze your glute to return upright.',
    ],
    tip: 'Move slowly and keep your pelvis square—think of your torso and back leg as one straight seesaw.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Progressive balance & major muscle-group strengthening',
    safetyNote: WHO_SAFETY_PROGRESSIVE,
  },
  's4-ex-3': {
    image: '/images/recovery/s4-ex-3.jpg',
    steps: [
      'Anchor a resistance band securely at chest height (such as a closed doorframe) and hold one end in each hand.',
      'Step back until there is light tension, stand tall with soft knees, and stack ribs over hips.',
      'Exhale as you pull your elbows straight back beside your ribs, squeezing your shoulder blades gently together.',
      'Pause for 1 second, then inhale as you return your arms forward with control.',
    ],
    tip: 'Keep your shoulders down away from your ears and avoid flaring your lower ribs forward.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Upper-body muscle-strengthening activity',
    safetyNote: WHO_SAFETY_PROGRESSIVE,
  },
  's4-ex-4': {
    image: '/images/recovery/s4-ex-4.svg',
    steps: [
      'Kneel on a mat with big toes touching, knees wide, and sink your hips back toward your heels into Child’s Pose.',
      'Extend both arms forward on the mat and rest your forehead down comfortably.',
      'Walk both hands slowly to the right until you feel a soothing stretch along your entire left side waist and lat.',
      'Take 5 slow, deep breaths into your left ribcage, then walk your hands through center to the left side.',
    ],
    tip: 'Keep both hips grounded back toward your heels to deepen the side-waist release.',
    whoAlignment: 'WHO 2020 Physical Activity Guidelines · Restorative stretching & recovery mobility',
    safetyNote: WHO_SAFETY_PROGRESSIVE,
  },
};

export const MEAL_RECIPES: Record<string, MealRecipe> = {
  // Stage 1 Meals
  'Simple Chicken & Ginger Soup with Rice': {
    prepTime: '20 mins',
    servings: '1–2 servings',
    ingredients: [
      '1 cup shredded cooked chicken breast or thigh',
      '2 cups low-sodium chicken or bone broth',
      '4 thin slices fresh ginger + 1 clove garlic, smashed',
      '1/2 cup cooked white or jasmine rice',
      'Handful of baby spinach & light pinch of iodized salt',
    ],
    steps: [
      'Bring broth, sliced ginger, and garlic to a gentle simmer in a small saucepan for 8 minutes.',
      'Stir in the shredded chicken and cooked rice, simmering 4 minutes until warmed through.',
      'Fold in baby spinach for 1 minute until wilted, season lightly, and serve warm.',
    ],
  },
  'Warm Lentil & Tomato Soup': {
    prepTime: '25 mins',
    servings: '2 servings',
    ingredients: [
      '1/2 cup red lentils, rinsed well',
      '1 cup diced tomatoes (fresh or low-sodium canned)',
      '2 cups vegetable or chicken broth',
      '1 tbsp olive oil, 1/2 tsp cumin, pinch of salt',
    ],
    steps: [
      'Warm olive oil in a pot, stir in cumin for 30 seconds, then add rinsed lentils, tomatoes, and broth.',
      'Bring to a boil, reduce heat, and simmer 15–18 minutes until lentils are soft and creamy.',
      'Mash lightly with a spoon for a smooth texture and serve warm.',
    ],
  },
  'Soft-Scrambled Eggs on Whole-Wheat Toast': {
    prepTime: '8 mins',
    servings: '1 serving',
    ingredients: [
      '2 large eggs + 1 tbsp pasteurized milk or water',
      '1 tsp butter or olive oil',
      '1–2 slices whole-wheat toast',
      'Light pinch of iodized salt and mild herbs (chives or parsley)',
    ],
    steps: [
      'Whisk eggs, milk, and a light pinch of iodized salt gently in a bowl.',
      'Melt butter in a nonstick skillet over medium-low heat, pour in eggs, and stir slowly until eggs are tender yet completely cooked through with no runny liquid (≥70°C).',
      'Spoon warm eggs onto toasted whole-wheat bread and garnish with herbs.',
    ],
  },
  'Beef & Carrot Vegetable Stew': {
    prepTime: '30 mins',
    servings: '2 servings',
    ingredients: [
      '150g lean beef stew cubes or ground beef',
      '1 medium carrot & 1 small potato, diced small',
      '2 cups low-sodium beef broth',
      '1 tbsp olive oil, 1 tbsp tomato paste, pinch of thyme',
    ],
    steps: [
      'Brown beef in olive oil in a saucepan for 4 minutes, then stir in tomato paste and thyme.',
      'Add diced carrot, potato, and broth; bring to a boil.',
      'Cover and simmer gently 20 minutes until vegetables and beef are fork-tender.',
    ],
  },
  'Warm Tofu & Spinach Miso Soup': {
    prepTime: '10 mins',
    servings: '1 serving',
    ingredients: [
      '1.5 cups water or light dashi broth',
      '1/2 cup soft or silken tofu, cubed',
      '1 cup fresh baby spinach',
      '1 tbsp white or yellow miso paste',
    ],
    steps: [
      'Bring water or broth to a gentle simmer and add cubed tofu for 3 minutes.',
      'Turn heat off, stir in spinach until wilted, and dissolve miso paste in a ladle of warm broth before mixing back in.',
      'Serve immediately without re-boiling so probiotics stay intact.',
    ],
  },
  'Steamed Fish (Tilapia or Cod) with Soft Rice': {
    prepTime: '15 mins',
    servings: '1 serving',
    ingredients: [
      '1 fillet tilapia or cod (120–150g)',
      '3 slices fresh ginger + 1 tsp sesame or olive oil',
      '1 tsp low-sodium soy sauce',
      '3/4 cup warm soft-cooked rice',
    ],
    steps: [
      'Place fish on a heatproof plate topped with ginger slices, oil, and soy sauce.',
      'Steam over simmering water for 8–10 minutes until the fish flakes easily with a fork.',
      'Serve warm alongside soft rice, spooning the savory juices over top.',
    ],
  },
  'Turkey & Soft Vegetable Noodle Soup': {
    prepTime: '18 mins',
    servings: '2 servings',
    ingredients: [
      '1 cup shredded cooked turkey or lean ground turkey',
      '2.5 cups low-sodium chicken broth',
      '1/2 cup finely diced carrots and zucchini',
      '1/2 cup small egg noodles or rice noodles',
    ],
    steps: [
      'Simmer broth with diced carrots and zucchini for 6 minutes until soft.',
      'Add noodles and turkey, cooking 6–8 minutes until noodles are tender.',
      'Season gently with a light pinch of iodized salt and enjoy warm.',
    ],
  },

  // Stage 1 Snacks
  'Warm Oatmeal with Mashed Banana': {
    prepTime: '6 mins',
    servings: '1 serving',
    ingredients: [
      '1/2 cup rolled oats',
      '1 cup water or milk',
      '1/2 ripe banana, mashed',
      'Pinch of cinnamon',
    ],
    steps: [
      'Simmer oats and liquid in a small pot for 4–5 minutes, stirring occasionally.',
      'Remove from heat and stir in mashed banana and cinnamon until creamy.',
      'Serve warm in a mug or bowl.',
    ],
  },
  'Stewed Prunes or Dried Apricots with Yogurt': {
    prepTime: '8 mins',
    servings: '1 serving',
    ingredients: [
      '4–5 pitted prunes or dried apricots, chopped',
      '1/2 cup water + pinch of cinnamon',
      '1/2 cup plain whole-milk or Greek yogurt',
    ],
    steps: [
      'Simmer chopped fruit in water with cinnamon for 5–6 minutes until plump and soft.',
      'Let cool slightly so it is comfortably warm.',
      'Spoon over plain yogurt and enjoy.',
    ],
  },
  'Warm Milk or Fortified Soy Milk': {
    prepTime: '3 mins',
    servings: '1 cup',
    ingredients: [
      '1 cup dairy milk or calcium-fortified soy milk',
      'Optional: pinch of cinnamon or drop of vanilla extract',
    ],
    steps: [
      'Warm milk gently in a small saucepan or microwave until steaming (not boiling).',
      'Stir in a pinch of cinnamon or vanilla if desired.',
      'Pour into an insulated mug for easy bedside sipping.',
    ],
  },
  'Cottage Cheese with Soft Peaches': {
    prepTime: '2 mins',
    servings: '1 serving',
    ingredients: [
      '1/2 cup pasteurized cottage cheese',
      '1/2 cup diced ripe peach (or canned peaches in 100% juice, drained)',
      'Optional: light pinch of cinnamon',
    ],
    steps: [
      'Scoop pasteurized cottage cheese into a small bowl.',
      'Top with diced soft peaches and an optional pinch of cinnamon.',
      'Enjoy right away with zero cooking.',
    ],
  },
  'Ripe Papaya or Orange Slices': {
    prepTime: '3 mins',
    servings: '1 serving',
    ingredients: [
      '1 cup ripe papaya cubes OR 1 medium orange',
      'Optional: squeeze of fresh lime',
    ],
    steps: [
      'Peel and slice the orange into easy wedges, or scoop seeded papaya into bite-sized cubes.',
      'Add a squeeze of fresh lime over papaya if desired and serve chilled or room temperature.',
    ],
  },
  'Whole-Grain Toast with Peanut Butter': {
    prepTime: '3 mins',
    servings: '1 serving',
    ingredients: [
      '1–2 slices whole-grain bread',
      '1–2 tbsp natural creamy peanut butter',
      'Optional: sliced banana or chia seeds',
    ],
    steps: [
      'Toast bread until lightly golden.',
      'Spread peanut butter evenly while warm and add optional toppings.',
      'Slice in half for easy one-handed eating.',
    ],
  },
  'Plain Yogurt with Soft Berries': {
    prepTime: '2 mins',
    servings: '1 serving',
    ingredients: [
      '3/4 cup plain pasteurized yogurt (no added sugar)',
      '1/2 cup thoroughly washed ripe berries (strawberries, raspberries, or blueberries)',
      'Optional: pinch of cinnamon',
    ],
    steps: [
      'Spoon plain pasteurized yogurt into a bowl.',
      'Top with washed soft berries (lightly mash with a fork if preferred) and a pinch of cinnamon.',
    ],
  },

  // Stage 2 Meals
  'Baked Salmon & Steamed Rice': {
    prepTime: '18 mins',
    servings: '1 serving',
    ingredients: [
      '1 salmon fillet (140g)',
      '1 tsp olive oil, squeeze of lemon, pinch of salt & dill',
      '3/4 cup steamed white or brown rice',
    ],
    steps: [
      'Preheat oven to 400°F (200°C) and place salmon on a lined baking sheet.',
      'Brush with olive oil, lemon juice, and seasoning; bake 12–14 minutes until flaky.',
      'Serve alongside warm steamed rice.',
    ],
  },
  'Chicken & Spinach Rice Bowl': {
    prepTime: '12 mins',
    servings: '1 serving',
    ingredients: [
      '1 cup diced cooked chicken',
      '2 cups fresh baby spinach',
      '3/4 cup cooked rice',
      '1 tsp olive oil, 1 tsp soy sauce, squeeze of lemon',
    ],
    steps: [
      'Warm olive oil in a skillet, sauté spinach for 1–2 minutes until just wilted.',
      'Toss in chicken and soy sauce to heat through for 2 minutes.',
      'Serve over warm rice with a fresh squeeze of lemon.',
    ],
  },
  'Hard-Boiled Eggs & Avocado Toast': {
    prepTime: '10 mins',
    servings: '1 serving',
    ingredients: [
      '2 hard-boiled eggs, peeled and sliced',
      '1/2 ripe avocado, mashed with lemon & pinch of salt',
      '1–2 slices whole-grain toast',
    ],
    steps: [
      'Toast whole-grain bread until crisp.',
      'Spread mashed avocado evenly over the toast.',
      'Top with sliced hard-boiled eggs and a light sprinkle of salt and pepper.',
    ],
  },
  'Grilled Chicken Wrap with Leafy Greens': {
    prepTime: '6 mins',
    servings: '1 wrap',
    ingredients: [
      '1 whole-wheat tortilla',
      '3/4 cup sliced grilled or rotisserie chicken',
      '1 cup baby spinach or mixed greens',
      '2 tbsp hummus or Greek yogurt spread',
    ],
    steps: [
      'Spread hummus or yogurt across the center of the tortilla.',
      'Layer leafy greens and sliced chicken on top.',
      'Fold in the sides, roll tightly, and slice in half for one-handed eating.',
    ],
  },
  'Black Bean & Cheese Quesadilla': {
    prepTime: '6 mins',
    servings: '1 quesadilla',
    ingredients: [
      '1 large whole-wheat tortilla',
      '1/3 cup canned black beans, rinsed and drained',
      '1/3 cup shredded cheddar or Monterey Jack cheese',
    ],
    steps: [
      'Lay tortilla in a dry skillet over medium heat and top half with black beans and cheese.',
      'Fold tortilla over and cook 2 minutes per side until golden and melted.',
      'Slice into wedges and serve warm.',
    ],
  },
  'Spinach & Cheese Omelet': {
    prepTime: '8 mins',
    servings: '1 serving',
    ingredients: [
      '2–3 large eggs, whisked with a pinch of salt',
      '1 cup baby spinach',
      '2 tbsp shredded cheese (cheddar or feta)',
      '1 tsp olive oil or butter',
    ],
    steps: [
      'Wilt spinach in a greased nonstick skillet for 1 minute, then pour whisked eggs evenly over top.',
      'Cook over medium-low heat until edges set (2–3 minutes), then sprinkle cheese on one half.',
      'Fold omelet over, cook 1 more minute, and slide onto a plate.',
    ],
  },
  'Light Tuna on Whole-Grain Crackers': {
    prepTime: '4 mins',
    servings: '1 serving',
    ingredients: [
      '1 can (85g) light tuna in water, drained',
      '1 tbsp Greek yogurt or light mayo + squeeze of lemon',
      '8–10 whole-grain crackers',
    ],
    steps: [
      'Mix drained light tuna with yogurt or mayo, lemon juice, and a pinch of pepper.',
      'Spoon onto whole-grain crackers and enjoy immediately.',
    ],
  },

  // Stage 2 Snacks
  'Oatmeal with Banana & Peanut Butter': {
    prepTime: '6 mins',
    servings: '1 serving',
    ingredients: [
      '1/2 cup rolled oats + 1 cup milk or water',
      '1/2 sliced banana',
      '1 tbsp peanut butter',
    ],
    steps: [
      'Cook oats with milk or water for 4–5 minutes until soft.',
      'Top with sliced banana and swirl in peanut butter while warm.',
    ],
  },
  'Banana & Peanut Butter Smoothie': {
    prepTime: '3 mins',
    servings: '1 large glass',
    ingredients: [
      '1 ripe banana (fresh or frozen)',
      '1 tbsp peanut butter',
      '1 cup milk or fortified soy milk',
      '2 tbsp rolled oats (optional for extra staying power)',
    ],
    steps: [
      'Add milk, banana, peanut butter, and optional oats to a blender.',
      'Blend 30–45 seconds until smooth and pour into a straw tumbler.',
    ],
  },
  'Overnight Oats with Milk & Berries': {
    prepTime: '5 mins (+ chill)',
    servings: '1 jar',
    ingredients: [
      '1/2 cup rolled oats',
      '2/3 cup milk or fortified soy milk + 2 tbsp yogurt',
      '1/2 cup fresh or frozen berries',
      '1 tsp chia seeds (optional)',
    ],
    steps: [
      'Stir oats, milk, yogurt, and chia seeds together in a lidded jar.',
      'Top with berries, seal, and refrigerate at least 4 hours or overnight.',
      'Grab straight from the fridge and eat chilled.',
    ],
  },
  'Drinkable Yogurt or Kefir': {
    prepTime: '1 min',
    servings: '1 cup',
    ingredients: [
      '1 cup plain or lightly sweetened kefir or drinkable yogurt',
    ],
    steps: [
      'Shake bottle gently and pour into a cup or sip straight from the bottle with one hand.',
    ],
  },
  'Apple Slices & Cheddar Cheese': {
    prepTime: '3 mins',
    servings: '1 serving',
    ingredients: [
      '1 crisp apple, cored and sliced',
      '1–2 oz cheddar cheese slices or cubes',
    ],
    steps: [
      'Wash and slice apple into wedges.',
      'Pair with cheddar cheese slices on a small plate for quick snacking.',
    ],
  },
  'Handful of Walnuts & Dried Apricots': {
    prepTime: '1 min',
    servings: '1 serving',
    ingredients: [
      '1/4 cup raw or lightly toasted walnut halves',
      '4–5 dried apricots',
    ],
    steps: [
      'Portion walnuts and dried apricots into a small bowl or resealable snack bag.',
      'Keep near your feeding chair for effortless one-handed snacking.',
    ],
  },
  'Trail Mix (Nuts, Seeds & Raisins)': {
    prepTime: '2 mins',
    servings: '1 serving',
    ingredients: [
      '2 tbsp mixed almonds or walnuts',
      '1 tbsp pumpkin or sunflower seeds',
      '1 tbsp raisins or dried cranberries',
    ],
    steps: [
      'Toss nuts, seeds, and raisins together in a small jar or bowl.',
      'Portion into 1/3-cup grabs for quick energy between feeds.',
    ],
  },

  // Stage 3 Meals
  'Baked Salmon or Trout with Sweet Potato': {
    prepTime: '25 mins',
    servings: '1 serving',
    ingredients: [
      '1 salmon or trout fillet (140g)',
      '1 small sweet potato, cubed',
      '1 tbsp olive oil, lemon juice, pinch of salt & rosemary',
    ],
    steps: [
      'Toss sweet potato cubes with half the olive oil and roast at 400°F (200°C) for 12 minutes.',
      'Add seasoned fish fillet to the same sheet pan and bake another 12 minutes until fish flakes and potatoes are tender.',
      'Finish with fresh lemon juice and serve.',
    ],
  },
  'Scrambled Eggs with Bell Peppers & Toast': {
    prepTime: '10 mins',
    servings: '1 serving',
    ingredients: [
      '2–3 eggs, whisked',
      '1/2 cup diced red or yellow bell pepper',
      '1 tsp olive oil + 1–2 slices whole-grain toast',
    ],
    steps: [
      'Sauté diced bell peppers in olive oil over medium heat for 3 minutes until tender.',
      'Pour in whisked eggs and scramble gently until softly set.',
      'Serve alongside warm whole-grain toast.',
    ],
  },
  'Tofu & Broccoli Stir-Fry with Rice': {
    prepTime: '15 mins',
    servings: '1–2 servings',
    ingredients: [
      '1 cup calcium-set firm tofu, cubed',
      '1.5 cups broccoli florets',
      '1 tbsp sesame or olive oil + 1 tbsp low-sodium soy sauce',
      '3/4 cup cooked rice',
    ],
    steps: [
      'Sear tofu cubes in oil over medium-high heat for 4–5 minutes until lightly golden.',
      'Add broccoli florets and 2 tbsp water, cover 3 minutes until bright green and tender-crisp.',
      'Toss with soy sauce and serve over warm rice.',
    ],
  },
  'Turkey & Avocado Whole-Grain Sandwich': {
    prepTime: '5 mins',
    servings: '1 sandwich',
    ingredients: [
      '2 slices whole-grain bread',
      '3 oz sliced roasted turkey breast',
      '1/3 ripe avocado, sliced or mashed',
      'Handful of spinach or tomato slices',
    ],
    steps: [
      'Spread mashed avocado on one slice of whole-grain bread.',
      'Layer turkey breast, spinach, and optional tomato, then top with the second slice.',
      'Cut in half and enjoy.',
    ],
  },
  'Sardines or Light Tuna Salad on Toast': {
    prepTime: '5 mins',
    servings: '1 serving',
    ingredients: [
      '1 small tin sardines or light tuna, drained',
      '1 tbsp Greek yogurt or olive oil + 1 tsp lemon juice',
      '1–2 slices whole-grain toast',
    ],
    steps: [
      'Flake fish gently in a bowl with yogurt or olive oil, lemon juice, and black pepper.',
      'Pile onto warm toasted whole-grain bread and serve.',
    ],
  },
  'Lean Beef Stir-Fry with Tomatoes': {
    prepTime: '15 mins',
    servings: '1–2 servings',
    ingredients: [
      '150g thinly sliced lean beef strips',
      '1 large ripe tomato, cut into wedges',
      '1 tsp olive oil, 1 clove minced garlic, 1 tbsp low-sodium soy sauce',
    ],
    steps: [
      'Stir-fry garlic and beef strips in hot oil for 3–4 minutes until browned.',
      'Add tomato wedges and soy sauce, cooking 2–3 minutes until tomatoes soften into a light sauce.',
      'Serve warm over rice or greens.',
    ],
  },
  'Whole-Wheat Pasta with Marinara & Ricotta': {
    prepTime: '12 mins',
    servings: '1 serving',
    ingredients: [
      '1 cup whole-wheat pasta (dry)',
      '1/2 cup marinara sauce',
      '3 tbsp part-skim ricotta cheese',
      'Fresh basil or pinch of Italian seasoning',
    ],
    steps: [
      'Boil whole-wheat pasta in salted water per package directions until al dente, then drain.',
      'Toss warm pasta with marinara sauce in the pot for 1 minute.',
      'Top with dollops of creamy ricotta and herbs.',
    ],
  },

  // Stage 3 Snacks
  'Greek Yogurt with Blueberries': {
    prepTime: '2 mins',
    servings: '1 serving',
    ingredients: [
      '3/4 cup plain pasteurized Greek yogurt',
      '1/2 cup washed fresh blueberries',
      'Optional: 1 tbsp chopped walnuts or pinch of cinnamon',
    ],
    steps: [
      'Spoon Greek yogurt into a bowl.',
      'Top with washed blueberries and optional chopped walnuts or cinnamon.',
    ],
  },
  'Plain Yogurt with Chia Seeds & Fruit': {
    prepTime: '3 mins',
    servings: '1 serving',
    ingredients: [
      '3/4 cup plain yogurt',
      '1 tbsp chia seeds',
      '1/2 cup diced seasonal fruit',
    ],
    steps: [
      'Stir chia seeds into plain yogurt and let sit 2 minutes to soften slightly.',
      'Top with diced fruit and enjoy.',
    ],
  },
  'Steamed Edamame with Sea Salt': {
    prepTime: '5 mins',
    servings: '1 serving',
    ingredients: [
      '1 cup frozen edamame in pods',
      'Light pinch of iodized salt',
    ],
    steps: [
      'Boil or microwave edamame pods for 3–4 minutes until tender and piping hot.',
      'Drain well, toss with a light pinch of iodized salt, and pop beans from pods to eat.',
    ],
  },
  'Hummus with Carrot Sticks & Pita': {
    prepTime: '3 mins',
    servings: '1 serving',
    ingredients: [
      '1/4 cup hummus',
      '1 medium carrot, cut into sticks',
      '1/2 whole-wheat pita, cut into triangles',
    ],
    steps: [
      'Scoop hummus into a small dipping bowl.',
      'Arrange crisp carrot sticks and warm pita triangles alongside for dipping.',
    ],
  },
  'Whole-Grain Toast with Almond Butter': {
    prepTime: '3 mins',
    servings: '1 serving',
    ingredients: [
      '1–2 slices whole-grain bread',
      '1–2 tbsp creamy almond butter',
      'Optional: sprinkle of cinnamon',
    ],
    steps: [
      'Toast whole-grain bread until warm and crisp.',
      'Spread almond butter evenly and dust lightly with cinnamon.',
    ],
  },
  'Cheese Cubes & Grapes': {
    prepTime: '2 mins',
    servings: '1 serving',
    ingredients: [
      '1.5 oz cheddar or mozzarella cubes',
      '1 cup washed seedless grapes',
    ],
    steps: [
      'Rinse grapes and pair with cubed cheese in a snack bowl or container.',
    ],
  },
  'Mixed Berries & Pumpkin Seeds': {
    prepTime: '2 mins',
    servings: '1 serving',
    ingredients: [
      '3/4 cup mixed berries (strawberries, blueberries, raspberries)',
      '2 tbsp roasted unsalted pumpkin seeds (pepitas)',
    ],
    steps: [
      'Rinse berries and place in a small bowl.',
      'Scatter crunchy pumpkin seeds on top and enjoy.',
    ],
  },

  // Stage 4 Meals
  'Baked Salmon with Roasted Carrots & Rice': {
    prepTime: '25 mins',
    servings: '1–2 servings',
    ingredients: [
      '1 salmon fillet (140g)',
      '1 cup sliced carrots + 1 tbsp olive oil',
      '3/4 cup cooked rice',
      'Lemon wedge & mild herbs',
    ],
    steps: [
      'Toss carrot slices in olive oil and roast at 400°F (200°C) for 10 minutes.',
      'Add salmon fillet to the pan and bake 12–14 minutes until flaky and carrots are soft.',
      'Serve over warm rice with lemon (easy to flake soft pieces for baby too).',
    ],
  },
  'Simple Chickpea or Red Bean Stew': {
    prepTime: '18 mins',
    servings: '2 servings',
    ingredients: [
      '1 cup canned chickpeas or red kidney beans, rinsed',
      '1 cup diced tomatoes + 1/2 cup vegetable broth',
      '1 tbsp olive oil, 1 clove garlic, 1/2 tsp paprika',
    ],
    steps: [
      'Sauté garlic and paprika in olive oil for 1 minute.',
      'Add rinsed beans, diced tomatoes, and broth; simmer uncovered 12 minutes until thickened.',
      'Mash a few beans against the pot to create a rich, cozy stew.',
    ],
  },
  'Soft-Boiled Eggs with Rice & Steamed Greens': {
    prepTime: '12 mins',
    servings: '1 serving',
    ingredients: [
      '2 large eggs',
      '3/4 cup warm cooked rice',
      '1 cup steamed bok choy, spinach, or broccoli',
      '1 tsp sesame oil + 1 tsp low-sodium soy sauce',
    ],
    steps: [
      'Gently lower eggs into boiling water and simmer 9–10 minutes until whites and yolks are fully set (≥70°C per WHO food safety guidance); cool 1 minute in clean water, then peel.',
      'Steam washed greens for 3 minutes until bright and tender.',
      'Assemble warm rice, greens, and halved eggs in a bowl and drizzle with sesame oil and low-sodium soy sauce.',
    ],
  },
  'Chicken & Vegetable Rice Bowl': {
    prepTime: '15 mins',
    servings: '1–2 servings',
    ingredients: [
      '1 cup diced chicken breast or thigh',
      '1 cup mixed veggies (peas, carrots, zucchini)',
      '3/4 cup cooked rice',
      '1 tbsp olive oil + pinch of garlic powder & herbs',
    ],
    steps: [
      'Sauté seasoned chicken in olive oil for 5–6 minutes until cooked through.',
      'Add mixed vegetables and 2 tbsp water; cook 4 minutes until tender.',
      'Serve warm over rice.',
    ],
  },
  'Pan-Seared Cod or Tilapia with Sweet Potato': {
    prepTime: '18 mins',
    servings: '1 serving',
    ingredients: [
      '1 fillet cod or tilapia (140g)',
      '1 small sweet potato, peeled and cubed',
      '1 tbsp olive oil, lemon juice, pinch of salt & paprika',
    ],
    steps: [
      'Boil or microwave sweet potato cubes 8–10 minutes until tender, then mash lightly with a drizzle of olive oil.',
      'Season fish with paprika and salt, then pan-sear in olive oil 3–4 minutes per side until flaky.',
      'Serve fish alongside sweet potato with a squeeze of lemon.',
    ],
  },
  'Black Bean, Spinach & Cheese Quesadilla': {
    prepTime: '6 mins',
    servings: '1 quesadilla',
    ingredients: [
      '1 whole-wheat tortilla',
      '1/3 cup rinsed black beans',
      '1/2 cup fresh baby spinach',
      '1/3 cup shredded cheddar or mozzarella',
    ],
    steps: [
      'Layer cheese, black beans, and spinach over half of a tortilla in a warm skillet.',
      'Fold tortilla closed and toast 2 minutes per side until golden and melted.',
      'Slice into wedges and serve warm.',
    ],
  },
  'Lean Beef & Tomato Skillet with Rice': {
    prepTime: '15 mins',
    servings: '1–2 servings',
    ingredients: [
      '150g lean ground beef or thin beef strips',
      '1 cup chopped fresh tomatoes',
      '1 tsp olive oil, 1 clove garlic, pinch of oregano & salt',
      '3/4 cup warm cooked rice',
    ],
    steps: [
      'Brown beef with garlic in a skillet over medium-high heat for 5 minutes.',
      'Stir in chopped tomatoes and oregano, simmering 5 minutes until juicy.',
      'Spoon over warm rice and enjoy.',
    ],
  },

  // Stage 4 Snacks
  'Greek Yogurt Parfait with Granola': {
    prepTime: '3 mins',
    servings: '1 glass',
    ingredients: [
      '3/4 cup plain Greek yogurt',
      '1/4 cup low-sugar whole-grain granola',
      '1/3 cup berries or sliced fruit',
    ],
    steps: [
      'Layer half the Greek yogurt, fruit, and granola in a glass or bowl.',
      'Repeat layers and serve immediately while granola is crunchy.',
    ],
  },
  'Warm Oatmeal with Cinnamon & Walnuts': {
    prepTime: '6 mins',
    servings: '1 bowl',
    ingredients: [
      '1/2 cup rolled oats + 1 cup milk or water',
      '1/2 tsp ground cinnamon',
      '2 tbsp chopped walnuts',
    ],
    steps: [
      'Simmer oats with milk or water for 4–5 minutes until creamy.',
      'Stir in cinnamon and top with chopped walnuts.',
    ],
  },
  'Orange Slices & Handful of Almonds': {
    prepTime: '2 mins',
    servings: '1 serving',
    ingredients: [
      '1 medium orange, peeled and segmented',
      '1/4 cup raw or roasted almonds',
    ],
    steps: [
      'Peel and slice the orange into wedges.',
      'Pair with a handful of almonds for balanced vitamin C and healthy fats.',
    ],
  },
  'Boiled Sweet Potato with a Dab of Butter': {
    prepTime: '12 mins',
    servings: '1 serving',
    ingredients: [
      '1 small sweet potato, scrubbed and halved',
      '1 tsp unsalted butter',
      'Optional: pinch of cinnamon',
    ],
    steps: [
      'Boil or steam sweet potato pieces 10–12 minutes until fork-tender.',
      'Top with a dab of butter and a pinch of cinnamon; let cool slightly before eating.',
    ],
  },
  'Cottage Cheese with Sliced Fruit': {
    prepTime: '2 mins',
    servings: '1 serving',
    ingredients: [
      '1/2 cup cottage cheese',
      '1/2 cup sliced fruit (berries, pineapple, peach, or pear)',
    ],
    steps: [
      'Scoop cottage cheese into a small bowl.',
      'Top with fresh sliced fruit and serve immediately.',
    ],
  },
  'Sliced Mango or Papaya with Lime': {
    prepTime: '3 mins',
    servings: '1 serving',
    ingredients: [
      '1 cup ripe mango or papaya slices',
      '1 fresh lime wedge',
    ],
    steps: [
      'Peel and slice ripe mango or papaya into strips.',
      'Squeeze fresh lime juice over the slices and enjoy chilled.',
    ],
  },
  'Apple Slices with Peanut Butter': {
    prepTime: '3 mins',
    servings: '1 serving',
    ingredients: [
      '1 crisp apple, cored and sliced',
      '1–2 tbsp natural peanut butter',
    ],
    steps: [
      'Slice apple into wedges and arrange on a small plate.',
      'Add a spoonful of peanut butter on the side for dipping.',
    ],
  },
};

/**
 * Returns a tailored WHO-aligned nutrition & food-safety standard note for a meal or snack.
 * References WHO 2022 Postnatal Care, WHO Healthy Diet (<5g iodized salt/day, low free sugars),
 * and WHO Five Keys to Safer Food (thorough cooking >=70C, clean washing, pasteurized dairy).
 */
export function getMealWhoStandardNote(mealName: string): string {
  const lower = mealName.toLowerCase();
  if (lower.includes('egg') || lower.includes('omelet')) {
    return 'Gentle & WHO-Safe: Cook eggs until whites and yolks are fully set (≥70°C) and season lightly with iodized salt (<5 g/day total) to support lactation and recovery.';
  }
  if (
    lower.includes('chicken') ||
    lower.includes('beef') ||
    lower.includes('turkey') ||
    lower.includes('salmon') ||
    lower.includes('trout') ||
    lower.includes('fish') ||
    lower.includes('cod') ||
    lower.includes('tilapia') ||
    lower.includes('tuna') ||
    lower.includes('sardine')
  ) {
    return 'Gentle & WHO-Safe: Cook meat, poultry, and low-mercury fish thoroughly (≥70°C). Pairing iron-rich meals with vitamin C—and enjoying tea or coffee between meals—helps your body absorb more iron.';
  }
  if (
    lower.includes('yogurt') ||
    lower.includes('milk') ||
    lower.includes('kefir') ||
    lower.includes('cheese') ||
    lower.includes('ricotta')
  ) {
    return 'Gentle & WHO-Safe: Choose pasteurized dairy with little or no added sugar, wash fresh fruit well, and sip water alongside your snack while feeding or resting.';
  }
  return 'Gentle & WHO-Safe: Simple, nourishing whole foods with minimal added sugar, light iodized salt (<5 g/day), and well-washed produce—even small bites count on busy days.';
}

