# GrocyGo

**One-line pitch:** Helps your mother track kitchen ingredients, quantities, and storage locations while cooking at home.

## 1. The person and the problem

**Person:** My mother, who cooks at home.

**Pain:** A few times a week, she discovers an ingredient is missing while cooking or forgets where it is stored. Today she uses a paper notebook with ingredient names, available quantities, and storage locations.

## 2. When and where they use it

In the kitchen on her phone, when she is about to cook a dish and wants to check if items are available, and after using an ingredient to update the quantity.

## 3. Features (most important first)

1. Ingredient tracker: Add ingredients and update quantities (mother enters the quantity taken after every use, and the app calculates the remaining quantity using the restocked/initial quantity and the quantity consumed).
2. Storage finder: Search for an ingredient and find its available quantity and storage location.
3. Low-stock list: Show ingredients that are running low (less than 5% of the restocked quantity after grocery purchase) or finished.

## 4. The story of use

1. Mother is in the kitchen, about to cook a dish, and opens GrocyGo.
2. She searches for an ingredient to check if it is available.
3. She sees the available quantity and storage location.
4. She updates the available quantity.
5. She exits the app and goes to cook.

## 5. What the app remembers

Updated quantities, storage places, and ingredients that are running low or about to finish.

Real examples:
- cardamom: 20 grams, 5th shelf
- ghee: 500 ml, 1st shelf
- tea powder: 250 grams, 3rd shelf

## 6. Checks

**Check 1: Search for an ingredient**
- Start: Add cardamom, 20 grams, 5th shelf.
- Do: Search for cardamom.
- See: cardamom, 20 grams, 5th shelf.

**Check 2: Update quantity after use**
- Start: Add cardamom, 20 grams, 5th shelf.
- Do: Enter 16 grams used.
- See: Cardamom shows 4 grams left.

**Check 3: Low-stock list**
- Start: Add ghee, 500 ml, 1st shelf.
- Do: Enter 480 ml used, then open the low-stock list.
- See: Ghee shows 20 ml left in the low-stock list.

**Check 4: Empty ingredient name**
- Start: Leave the ingredient name empty.
- Do: Tap Add.
- See: A message asking her to fill in the ingredient name.

## 7. Edge cases

- Empty ingredient name when tapping Add: Show a message asking her to fill in the ingredient name
- Quantity is 0: ask her to refill
- Letters typed where a number goes: [invalid and ask to type again]
- 100 items added: [limit reached]

## 8. Look and feel

nice and cool colours

## 9. Not doing

- No login
- No sharing with other people
- No recipe suggestions

## 10. Later

- None for now
