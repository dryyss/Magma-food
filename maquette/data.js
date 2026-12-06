/* Carte de la maquette Magma : rubriques, plats, prix en euros, options.
   Prix : carte remise par le restaurant. Les rubriques marquées « prixUber » reprennent
   les prix affichés sur Uber Eats, à remplacer par les prix comptoir. */
const P = 'assets/photos/';
const BOISSON = { name: 'Boisson', type: 'one', choices: ['Pepsi', 'Pepsi zéro', 'Pepsi cherry', 'Lipton Ice Tea', 'Oasis tropical', 'Seven Up', 'Seven Up Mojito', 'Fanta orange', 'Orangina', 'Ayran', 'Perrier', 'Eau'].map(n => ({ n })) };
const CRUDITES = { name: 'Crudités', type: 'multi', max: 3, choices: [{ n: 'Salade' }, { n: 'Tomates' }, { n: 'Oignons' }] };
const MENU = [
 { id: 'sandwichs', name: 'Sandwichs', sub: 'Viande de notre broche maison cuite au feu de bois, frites maison.', items: [
  { n: 'Mag Classic', p: 10.5, d: 'La broche maison au feu de bois, frites maison.', img: P + 'sandwich-broche.jpg', opts: [CRUDITES] },
  { n: 'Mag Cheddar', p: 10.5, d: 'Broche maison, sauce cheddar fondu, frites maison.', img: P + 'sandwich-cheddar.jpg', b: 'Signature', opts: [CRUDITES] },
  { n: 'Mag Fêta', p: 10.5, d: 'Broche maison, crème de fêta maison, frites maison.', img: P + 'menu-frites.jpg', b: 'Signature', opts: [CRUDITES] },
  { n: 'Mag Spicy', p: 10.5, d: 'Broche maison, sauce spicy maison, frites maison.', img: P + 'kebab-broche.jpg', opts: [CRUDITES] },
  { n: 'Mag Meat', p: 9.5, d: '3 steaks de 90 g, frites maison.', ic: 'sandwich', opts: [CRUDITES] },
  { n: 'Mag Plus', p: 12.5, d: 'Broche maison et 2 steaks de 90 g, frites maison.', ic: 'sandwich', opts: [CRUDITES] }] },
 { id: 'menus', name: 'Menus', sub: 'Sandwich, frites maison et boisson.', items: [
  { n: 'Menu Mag Classic', p: 12, d: 'Mag Classic, frites maison, boisson.', img: P + 'menu-frites.jpg', opts: [CRUDITES, BOISSON] },
  { n: 'Menu Mag Cheddar', p: 12, d: 'Mag Cheddar, frites maison, boisson.', img: P + 'sandwich-cheddar.jpg', opts: [CRUDITES, BOISSON] },
  { n: 'Menu Mag Fêta', p: 12, d: 'Mag Fêta, frites maison, boisson.', img: P + 'menu-frites.jpg', opts: [CRUDITES, BOISSON] },
  { n: 'Menu Mag Spicy', p: 12, d: 'Mag Spicy, frites maison, boisson.', img: P + 'kebab-broche.jpg', opts: [CRUDITES, BOISSON] },
  { n: 'Menu Mag Meat', p: 11, d: 'Mag Meat, frites maison, boisson.', ic: 'sandwich', opts: [CRUDITES, BOISSON] },
  { n: 'Menu Mag Plus', p: 14, d: 'Mag Plus, frites maison, boisson.', ic: 'sandwich', opts: [CRUDITES, BOISSON] }] },
 { id: 'four', name: 'Du four', prixUber: true, sub: 'Pâtes et pains faits maison, gratinés au four.', items: [
  { n: 'Mag Börek', p: 17.5, d: 'Broche maison dans une pâte feuilletée maison, sauce tomate maison, mozzarella gratinée, frites maison.', ic: 'pide', b: 'Signature' },
  { n: 'Mag Bomb', p: 17.5, d: 'Broche maison dans une pâte refermée, cheddar en tranches et mozzarella gratinée, frites maison.', ic: 'pide', b: 'Nouveau' },
  { n: 'Mag Soufflé', p: 15, d: 'Broche maison dans une pâte maison, crème fraîche, mozzarella gratinée, frites maison.', ic: 'pide' },
  { n: 'Mag Lahmacun Kebab', p: 15, d: 'Pizza turque préparée minute, garnie de broche maison, frites maison.', img: P + 'lahmacun-kebab.jpg' },
  { n: 'Pidé kebab', p: 12.5, d: 'Pide maison, viande cuite au feu de bois, mozzarella.', img: P + 'pide.jpg' },
  { n: 'Pidé sucuk', p: 12.5, d: 'Pide maison, saucisson turc, mozzarella.', ic: 'pide' },
  { n: 'Pidé fromage', p: 11, d: 'Pide maison, fêta, mozzarella et emmental.', ic: 'pide' }] },
 { id: 'assiettes', name: 'Assiettes', prixUber: true, sub: 'Frites maison, boulgour et salade mixte.', items: [
  { n: 'Assiette Classique', p: 17.5, d: 'Broche maison cuite au feu de bois.', img: P + 'assiette-broche.jpg' },
  { n: 'Assiette Cheddar', p: 18, d: 'Broche maison, sauce cheddar fondu.', img: P + 'assiette-cheddar.jpg' },
  { n: 'Assiette Fêta', p: 18, d: 'Broche maison, crème de fêta maison.', img: P + 'assiette-broche.jpg' },
  { n: 'Assiette Curry', p: 17.5, d: 'Poulet maison, sauce curry.', img: P + 'assiette-broche.jpg' },
  { n: 'Assiette Steak', p: 15.5, d: '3 steaks de 90 g.', img: P + 'assiette-broche.jpg' }] },
 { id: 'starters', name: 'Starters', sub: '', items: [
  { n: 'Frites maison', p: 3.5, d: 'Coupées et cuites sur place.', ic: 'fries' },
  { n: 'Frites cheddar', p: 4, d: 'Frites maison, cheddar fondu.', ic: 'fries' },
  { n: 'Frites aux épices', p: 4, d: 'Frites maison, mélange d’épices.', ic: 'fries' },
  { n: 'Feuilleté au fromage', p: 3.5, d: 'Servi avec crème de fêta.', ic: 'pide' },
  { n: 'Lahmacun', p: 4.5, d: 'Pizza turque maison : viande hachée, poivrons, persil, oignons.', ic: 'pide' },
  { n: 'Tenders', p: 4, d: 'Poulet croustillant.', ic: 'fries' },
  { n: 'Sticks mozzarella', p: 4.5, d: 'Fondants à cœur.', ic: 'fries' },
  { n: 'Onion rings', p: 3.5, d: '', ic: 'fries' },
  { n: 'Nuggets', p: 3.5, pcs: '4 pièces', d: '', img: P + 'nuggets.jpg' }] },
 { id: 'bowls', name: 'Bowls et box', sub: '', items: [
  { n: 'Mag Bowl Veau', p: 12.5, d: 'Broche maison au feu de bois.', ic: 'plate' },
  { n: 'Mag Bowl Veau menu', p: 14, d: 'Avec boisson.', ic: 'plate', opts: [BOISSON] },
  { n: 'Mag Box Veau', p: 7.5, d: 'Viande au feu de bois et frites maison.', ic: 'plate' },
  { n: 'Mag Box Veau Maxi', p: 9, d: 'La grande box : viande marinée 48 h, frites maison.', ic: 'plate' }] },
 { id: 'salades', name: 'Salades', sub: 'Servies avec un pain maison.', items: [
  { n: 'Salade Bergère', p: 7.5, d: 'Batavia, tomates, concombres, oignons, chou rouge.', ic: 'salad' },
  { n: 'Salade Fêta', p: 8.5, d: 'Batavia, crudités et fêta.', ic: 'salad' },
  { n: 'Salade Burrata', p: 8.5, d: 'Crudités et burrata crémeuse.', ic: 'salad' }] },
 { id: 'kids', name: 'Kids', sub: 'Frites maison, Capri-Sun et compote.', items: [
  { n: 'Menu Mag Kid Veau', p: 7.5, d: 'Broche maison dans un mini pain.', ic: 'sandwich' },
  { n: 'Menu Mag Kid Nuggets', p: 7.5, d: 'Nuggets et frites maison.', img: P + 'nuggets.jpg' }] },
 { id: 'desserts', name: 'Desserts', sub: '', items: [
  { n: 'Glace à l’italienne', p: 3, d: 'Nature, avec topping ou nappage.', ic: 'dessert', opts: [{ name: 'Format', type: 'one', choices: [{ n: 'Nature' }, { n: 'Avec topping', p: .5 }, { n: 'Topping et nappage', p: 1 }] }] },
  { n: 'Tiramisu maison', p: 4, d: 'Kinder Bueno, Nutella Oreo, Pistache framboise, Caramel Daim…', ic: 'dessert', opts: [{ name: 'Parfum', type: 'one', choices: ['Nutella Granola', 'Fraise chocolat blanc', 'Nutella Oreo', 'Pistache framboise', 'Nutella Speculoos', 'Kinder Bueno', 'Caramel Daim', 'Mangue coco'].map(n => ({ n })) }] },
  { n: 'Cheesecake', p: 4, d: '', ic: 'dessert' },
  { n: 'Donut', p: 4, d: '', ic: 'dessert' }] },
 { id: 'boissons', name: 'Boissons', sub: '', items: [
  { n: 'Boisson 33 cl', p: 2, d: 'Pepsi, Ice Tea, Oasis, Seven Up, Fanta, Orangina, Ayran…', ic: 'drink', opts: [BOISSON] },
  { n: 'Boisson 50 cl', p: 2.5, d: 'Pepsi, Pepsi zéro, Oasis, Schweppes, Ice Tea.', ic: 'drink', opts: [{ name: 'Boisson', type: 'one', choices: ['Pepsi', 'Pepsi zéro', 'Oasis tropical', 'Schweppes agrumes', 'Lipton Ice Tea'].map(n => ({ n })) }] }] },
];
