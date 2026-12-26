// Odia food, grouped the way people eat it. `where` links a dish to the district
// it is best known in, so the food page and the district guides point to each other.

export interface Dish {
  name: string;
  text: string;
  where?: { slug: string; label: string };
}

export interface FoodGroup {
  id: string;
  title: string;
  icon: 'bowl' | 'cart' | 'parcel' | 'sweet' | 'pot' | 'leaf';
  intro: string;
  dishes: Dish[];
}

export const foodGroups: FoodGroup[] = [
  {
    id: 'everyday',
    title: 'Everyday meals',
    icon: 'bowl',
    intro: 'Rice is at the centre of almost every Odia meal, with dal, a vegetable dish or two, and fish on the coast.',
    dishes: [
      {
        name: 'Pakhala bhata',
        text: 'Cooked rice soaked in water, sometimes left overnight so it ferments a little. It is eaten cool with curd, salt and lime, alongside fried vegetables, mashed potato or fried fish. It is the classic summer lunch, and its fans celebrate Pakhala Dibasa every year on 20 March.',
        where: { slug: 'khordha', label: 'Any home style restaurant in Bhubaneswar' },
      },
      {
        name: 'Dalma',
        text: 'Lentils cooked together with vegetables such as pumpkin, raw papaya and eggplant, finished with panch phutana, a mix of five whole spices, and often grated coconut. Filling, mild and found in almost every Odia kitchen.',
      },
      {
        name: 'Santula',
        text: 'A light stew of mixed vegetables with very little spice, cooked with a little milk or just a tempering of mustard seeds. It is comfort food, and what people cook when someone is unwell.',
      },
      {
        name: 'Machha besara',
        text: 'Fish cooked in a sauce of ground mustard seeds, with turmeric and green chilli. Mustard is the taste of coastal Odia cooking, and every family has its own version.',
        where: { slug: 'balasore', label: 'Coastal districts such as Balasore' },
      },
      {
        name: 'Chingudi malai',
        text: 'Prawns simmered in coconut milk with gentle spices. Prawns and crabs from Chilika Lake are prized across the state.',
        where: { slug: 'puri', label: 'Around Chilika Lake' },
      },
      {
        name: 'Saga bhaja and badi chura',
        text: 'Saga bhaja is leafy greens stir fried with garlic and dried chilli. Badi chura is crushed sun dried lentil dumplings mixed with raw onion, green chilli and mustard oil. Both are small side dishes that make a simple meal special.',
      },
    ],
  },
  {
    id: 'street',
    title: 'Street food',
    icon: 'cart',
    intro: 'Evenings in Odia towns smell of frying lentils and tamarind. Look for busy carts, where the food is freshest.',
    dishes: [
      {
        name: 'Dahibara aloodum',
        text: 'Soft lentil fritters soaked in thin spiced yogurt, served with a spicy potato curry and topped with chopped onion and sev. Cuttack is famous for it, and every street corner has a favourite cart.',
        where: { slug: 'cuttack', label: 'Cuttack' },
      },
      {
        name: 'Gupchup',
        text: 'The Odia name for small crisp shells filled with spiced potato and peas and dipped in tangy tamarind water. Eaten standing at the cart, one after another, until you say stop.',
      },
      {
        name: 'Bara ghugni',
        text: 'Crisp lentil fritters served with a curry of dried yellow peas, topped with onion and chilli. A cheap and filling breakfast.',
      },
    ],
  },
  {
    id: 'pitha',
    title: 'Pitha',
    icon: 'parcel',
    intro: 'Pitha are cakes and pancakes made from rice, often with coconut and jaggery. Each festival has its own.',
    dishes: [
      {
        name: 'Chakuli pitha',
        text: 'A thin pancake of fermented rice and black gram batter, cooked on a flat pan and eaten for breakfast with ghugni, potato curry or sugar.',
      },
      {
        name: 'Enduri pitha',
        text: 'Rice and black gram batter with a sweet filling of coconut and jaggery, wrapped in turmeric leaves and steamed, which gives it a gentle fragrance. It is made for Prathamastami, a festival for the eldest child of the family.',
      },
      {
        name: 'Manda pitha',
        text: 'Soft steamed dumplings of rice flour, filled with coconut and jaggery or with sweetened chhena, a fresh cheese.',
      },
      {
        name: 'Arisa pitha',
        text: 'Deep fried cakes of rice flour and jaggery, often coated in sesame seeds. Crisp outside, chewy inside, and made for festivals and weddings.',
      },
      {
        name: 'Poda pitha',
        text: 'Its name means burnt cake. Rice and black gram batter with coconut and jaggery is baked slowly in leaves over hot coals until the outside is dark and caramelised. It is the special cake of Raja, the festival in June that celebrates the earth and the coming rains.',
      },
    ],
  },
  {
    id: 'sweets',
    title: 'Sweets',
    icon: 'sweet',
    intro: 'Many Odia sweets are made from chhena, fresh cheese made by curdling milk, and each town has its speciality.',
    dishes: [
      {
        name: 'Rasagola',
        text: 'Soft balls of chhena cooked in light sugar syrup. Odisha Rasagola has a geographical indication tag since 2019. In Puri it is offered to the goddess Lakshmi on Niladri Bije, the last day of the Rath Yatra festival, which is now celebrated as Rasagola Dibasa. Salepur and Pahala, on the roads around Cuttack and Bhubaneswar, are famous for it.',
        where: { slug: 'cuttack', label: 'Salepur near Cuttack, and Pahala near Bhubaneswar' },
      },
      {
        name: 'Chhena poda',
        text: 'Chhena mixed with sugar and baked slowly until the outside caramelises into a brown crust. Its name means burnt cheese. It comes from Nayagarh and is often called the cheesecake of Odisha.',
        where: { slug: 'nayagarh', label: 'Nayagarh' },
      },
      {
        name: 'Chhena jhili',
        text: 'Small fried dumplings of chhena soaked in syrup, a speciality of Nimapada on the road between Puri and Konark.',
        where: { slug: 'puri', label: 'Nimapada, Puri district' },
      },
      {
        name: 'Rasabali',
        text: 'Flat fried discs of chhena soaked in thickened, sweetened milk flavoured with cardamom. It is offered at the Baladevjew temple in Kendrapara.',
        where: { slug: 'kendrapara', label: 'Kendrapara' },
      },
      {
        name: 'Khaja',
        text: 'A crisp, flaky pastry of many thin layers, coated in sugar. It is one of the dry offerings of the Jagannath temple and is sold in shops all over Puri.',
        where: { slug: 'puri', label: 'Puri' },
      },
    ],
  },
  {
    id: 'temple',
    title: 'Temple food',
    icon: 'pot',
    intro: 'Temple kitchens have shaped Odia cooking for centuries. Their food uses only local, traditional ingredients.',
    dishes: [
      {
        name: 'Mahaprasad',
        text: 'The food offered to Jagannath in Puri, cooked in earthen pots over wood fires in one of the largest temple kitchens in the world. It includes rice, dal, vegetable curries and sweets, made without onion, garlic, tomato or potato. After it is offered, it is sold in the Ananda Bazar inside the temple and eaten from clay pots, sitting together on the floor.',
        where: { slug: 'puri', label: 'Puri' },
      },
      {
        name: 'Kanika',
        text: 'Fragrant rice cooked with ghee, sugar, cashews and raisins, part of the temple meal and made at home for festivals.',
      },
    ],
  },
  {
    id: 'hills',
    title: 'From the hills and forests',
    icon: 'leaf',
    intro: 'The tribal districts of the north and south have their own foods, from millets to forest chutneys.',
    dishes: [
      {
        name: 'Kai chutney',
        text: 'A chutney made from red weaver ants and their eggs, ground with salt, ginger, garlic and chilli. It is a traditional food in the forests of Mayurbhanj, valued for its sharp taste and as a remedy, and Similipal Kai chutney has a geographical indication tag.',
        where: { slug: 'mayurbhanj', label: 'Mayurbhanj' },
      },
      {
        name: 'Mandia',
        text: 'Finger millet, called ragi elsewhere in India, is a staple in the southern hills, eaten as a porridge or a thin drink. The state now promotes millets on farms and in school meals.',
        where: { slug: 'koraput', label: 'Koraput and the southern hills' },
      },
      {
        name: 'Koraput coffee',
        text: 'Coffee grown on the hills around Koraput, often by small farmers. Buy a packet in Koraput town.',
        where: { slug: 'koraput', label: 'Koraput' },
      },
      {
        name: 'Kandhamal turmeric',
        text: 'Turmeric grown organically by Kondh farmers in the Kandhamal hills, with its own geographical indication tag.',
        where: { slug: 'kandhamal', label: 'Kandhamal' },
      },
    ],
  },
];

export const allDishes = foodGroups.flatMap((g) => g.dishes.map((d) => ({ ...d, group: g })));

export const dishSlug = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
