// Returns a food emoji based on the item name.
// Fallback is 🍽️ if we don't recognize it.

export function getFoodIcon(name: string): string {
  const lower = name.toLowerCase().trim();

  // --- Core Indian staples / meals ---
  if (
    lower.includes('rice') ||
    lower.includes('chawal') ||
    lower.includes('biryani') ||
    lower.includes('pulao') ||
    lower.includes('pulav') ||
    lower.includes('curd rice') ||
    lower.includes('meal') ||
    lower.includes('meals') ||
    lower.includes('thali') ||
    lower.includes('dal') ||
    lower.includes('daal') ||
    lower.includes('sambar') ||
    lower.includes('rasam')
  ) {
    return '🍚';
  }

  // --- Sabji / veg dish / paneer / protein curry ---
  if (
    lower.includes('sabji') ||
    lower.includes('sabzi') ||
    lower.includes('subzi') ||
    lower.includes('veg') ||
    lower.includes('vegetable') ||
    lower.includes('bhaji') ||
    lower.includes('paneer') ||
    lower.includes('chole') ||
    lower.includes('chana') ||
    lower.includes('rajma') ||
    lower.includes('kadhi') ||
    lower.includes('korma')
  ) {
    return '🥗';
  }

  // --- Egg based items ---
  if (
    lower.includes('egg') ||
    lower.includes('anda') ||
    lower.includes('omelet') ||
    lower.includes('omelette') ||
    lower.includes('boiled egg') ||
    lower.includes('scrambled egg')
  ) {
    return '🍳';
  }

  // --- Chicken / meat / fish ---
  if (
    lower.includes('chicken') ||
    lower.includes('mutton') ||
    lower.includes('meat') ||
    lower.includes('fish') ||
    lower.includes('prawn') ||
    lower.includes('shrimp') ||
    lower.includes('beef')
  ) {
    return '🍗';
  }

  // --- Breakfast carbs / dosa / idli / poha / upma / maggi ---
  if (
    lower.includes('dosa') ||
    lower.includes('idli') ||
    lower.includes('vada') ||
    lower.includes('poha') ||
    lower.includes('upma') ||
    lower.includes('pongal') ||
    lower.includes('masala dosa') ||
    lower.includes('uttapam') ||
    lower.includes('maggi') ||
    lower.includes('noodle') ||
    lower.includes('noodles') ||
    lower.includes('pasta')
  ) {
    return '🥞'; // closest "breakfast / batter" style emoji. (We don't have an idli emoji sadly)
  }

  // --- Roti / wrap / frankie / sandwich / burger / roll ---
  if (
    lower.includes('frankie') ||
    lower.includes('wrap') ||
    lower.includes('roll') ||
    lower.includes('shawarma') ||
    lower.includes('taco') ||
    lower.includes('sandwich') ||
    lower.includes('sub') ||
    lower.includes('burger') ||
    lower.includes('bun')
  ) {
    return '🍔';
  }

  // --- Fried / snacky / sides ---
  if (
    lower.includes('snack') ||
    lower.includes('snacks') ||
    lower.includes('pakora') ||
    lower.includes('pakoda') ||
    lower.includes('bhajiya') ||
    lower.includes('cutlet') ||
    lower.includes('nugget') ||
    lower.includes('fries') ||
    lower.includes('chips') ||
    lower.includes('momos') ||
    lower.includes('spring roll')
  ) {
    return '🍟';
  }

  // --- Sweets / desserts ---
  if (
    lower.includes('sweet') ||
    lower.includes('dessert') ||
    lower.includes('gulab jamun') ||
    lower.includes('jalebi') ||
    lower.includes('laddu') ||
    lower.includes('ladoo') ||
    lower.includes('kheer') ||
    lower.includes('payasam') ||
    lower.includes('halwa') ||
    lower.includes('barfi') ||
    lower.includes('barfee') ||
    lower.includes('rasgulla') ||
    lower.includes('pastry') ||
    lower.includes('cake') ||
    lower.includes('brownie') ||
    lower.includes('cookie') ||
    lower.includes('biscuit') ||
    lower.includes('ice cream') ||
    lower.includes('icecream')
  ) {
    return '🍰';
  }

  // --- Fruits / salad / healthy sides ---
  if (
    lower.includes('fruit') ||
    lower.includes('fruits') ||
    lower.includes('banana') ||
    lower.includes('apple') ||
    lower.includes('orange') ||
    lower.includes('grapes') ||
    lower.includes('watermelon') ||
    lower.includes('papaya') ||
    lower.includes('salad') ||
    lower.includes('cucumber') ||
    lower.includes('sprouts') ||
    lower.includes('sprout')
  ) {
    return '🍎';
  }

  // --- Tea / coffee / milk / bournvita / boost ---
  if (
    lower.includes('tea') ||
    lower.includes('chai') ||
    lower.includes('coffee') ||
    lower.includes('latte') ||
    lower.includes('cappuccino') ||
    lower.includes('milk') ||
    lower.includes('bournvita') ||
    lower.includes('horlicks') ||
    lower.includes('boost')
  ) {
    return '☕';
  }

  // --- Juice / shake / lassi / cold drink ---
  if (
    lower.includes('juice') ||
    lower.includes('shake') ||
    lower.includes('smoothie') ||
    lower.includes('lassi') ||
    lower.includes('buttermilk') ||
    lower.includes('chaas') ||
    lower.includes('soda') ||
    lower.includes('coke') ||
    lower.includes('pepsi') ||
    lower.includes('limca') ||
    lower.includes('fanta') ||
    lower.includes('sprite') ||
    lower.includes('mocktail') ||
    lower.includes('cold drink') ||
    lower.includes('coldrink') ||
    lower.includes('soft drink') ||
    lower.includes('softdrink')
  ) {
    return '🧃';
  }

  // --- Soups ---
  if (
    lower.includes('soup') ||
    lower.includes('broth') ||
    lower.includes('rasam soup')
  ) {
    return '🥣';
  }

  // --- Pizza ---
  if (
    lower.includes('pizza') ||
    lower.includes('garlic bread') ||
    lower.includes('breadsticks')
  ) {
    return '🍕';
  }

  // --- Bread / naan / kulcha / bhakri / thepla ---
    if (
    lower.includes('naan') ||
    lower.includes('kulcha') ||
    lower.includes('bhakri') ||
    lower.includes('thepla') ||
    lower.includes('roti') ||
    lower.includes('chapati') ||
    lower.includes('paratha') ||
    lower.includes('bread')
    ) {
        return '🍞';
    }

  // --- Biryani specific (give it its own spicey icon if you prefer) ---
  if (lower.includes('biryani')) {
    return '🍛'; // Indian-looking curry/rice bowl
  }

  // --- Default / catch-all ---
  return '🍽️';
}
