// ===== أيام الدوام الخاص (العطل) =====
// "التاريخ": [ساعة الفتح, ساعة السكرة]  —  24 يعني 12 بالليل، 27 يعني 3 الفجر
// الدوام العادي: يومياً 8 الصبح لـ 3 الفجر، والجمعة من 10 الصبح
var SPECIAL={
 "2026-12-31":[10,24],
};

// ===== منيو ويزدو: كل الأصناف والأسعار هون =====
// لتعديل سعر: غيّر الرقم جنب اسم الصنف، مثلاً 3.50
// للمشروبات اللي إلها حجمين: [سعر S, سعر M]، وإذا ما في حجم صغير حط null
// لما تضيف صنف جديد: ضيف اسمه العربي بقائمة AR تحت
// بعد التعديل اعمل Commit، والموقع بيتحدث خلال دقيقة أو دقيقتين
var AR={"Espresso": "إسبريسو", "Americano": "أمريكانو", "Filtered Coffee": "قهوة مفلترة", "V60": "V60", "Latte": "لاتيه", "Cappuccino": "كابتشينو", "Cortado": "كورتادو", "Macchiato": "ماكياتو", "Flat White": "فلات وايت", "Spanish Latte": "سبانش لاتيه", "Caramel Macchiato": "كراميل ماكياتو", "Mocha": "موكا", "White Mocha": "وايت موكا", "Salted Caramel": "سولتد كراميل", "Pistachio Latte": "لاتيه فستق", "Pumpkin Spice Latte": "بمبكن سبايس لاتيه", "Turkish Coffee": "قهوة تركي", "French Coffee": "قهوة فرنسية", "Hot Chocolate Luxury": "هوت شوكليت لاكشري", "Hot Chocolate Luxury + Espresso": "هوت شوكليت لاكشري + إسبريسو", "Sahlab": "سحلب", "Pistachio Milk": "حليب فستق", "Karak Tea": "شاي كرك", "Golden Pinch": "جولدن بينش", "Tea": "شاي", "Iced V60": "آيس V60", "Iced Americano": "آيس أمريكانو", "Iced Latte": "آيس لاتيه", "Iced Spanish Latte": "آيس سبانش لاتيه", "Iced Caramel Macchiato": "آيس كراميل ماكياتو", "Iced Salted Caramel": "آيس سولتد كراميل", "Iced Mocha": "آيس موكا", "Iced White Mocha": "آيس وايت موكا", "Iced Shaken White Mocha": "آيس شيكن وايت موكا", "Iced Pistachio Latte": "آيس لاتيه فستق", "Iced Latte Snickers": "آيس لاتيه سنيكرز", "Iced Blue Latte": "آيس بلو لاتيه", "Iced Pumpkin Spice Latte": "آيس بمبكن سبايس لاتيه", "Cold Brew": "كولد برو", "Matcha": "ماتشا", "Frappe": "فرابيه", "Iced Hot Chocolate": "آيس شوكليت", "Milkshake": "ميلك شيك", "Smoothie": "سموذي", "Iced Tea Peach": "آيس تي خوخ", "Iced Tea Lemon": "آيس تي ليمون", "Mojito": "موهيتو", "Orange Juice": "عصير برتقال", "Mango Juice": "عصير مانجا", "Strawberry Juice": "عصير فراولة", "Red Bull": "ريد بُل", "Red Bull Mix": "ريد بُل ميكس", "Smoothie Red Bull": "سموذي ريد بُل", "Boom Boom": "بوم بوم", "Boom Boom Mix": "بوم بوم ميكس", "Soda Water": "مي صودا", "Water": "مي", "Turkey Sandwich": "ساندويش تيركي", "Halloumi Sandwich": "ساندويش حلومي", "Roast Beef Sandwich": "ساندويش روست بيف", "Alfredo Chicken Sandwich": "ساندويش دجاج ألفريدو", "Chicken Caesar Salad": "سلطة سيزر بالدجاج", "Healthy Food": "هيلثي فود", "Cheese Fateera": "فطيرة جبنة", "Protein Bar": "بروتين بار", "Protein Bar Mini": "بروتين بار ميني", "Nuts": "مكسرات", "Mayasi Nuts": "مكسرات المياسي", "San Sebastian": "سان سيباستيان", "Tiramisu": "تيراميسو", "Cheesecake": "تشيز كيك", "Lazy Cake": "ليزي كيك", "Cookies": "كوكيز", "Ice Cream": "آيس كريم", "Extra Shot": "شوت إضافي", "Alternative Milk": "حليب بديل", "Add Flavor": "إضافة نكهة", "Add Flavor (Sugar Free)": "إضافة نكهة (خالي من السكر)"},DAR={"Vanilla · Chocolate · Cheesecake · Snickers · Oreo · Pistachio · Strawberry · Mango": "فانيلا · شوكولاتة · تشيز كيك · سنيكرز · أوريو · فستق · فراولة · مانجا", "Almond · Lactose Free · Coconut · Oat · Soy": "لوز · خالي من اللاكتوز · جوز هند · شوفان · صويا"};
var FT_AR='<b>أوقات الدوام</b><br>يومياً 8 الصبح – 3 الفجر • الجمعة من 10 الصبح<br>دخولية: اطلب أي إشي أو دينارين، واقعد قد ما بدك<br>شارع الجامعة، مقابل بوابة الزراعة<br><a href="https://instagram.com/wisdow.jo">@wisdow.jo</a>',FT_EN='<b>Opening hours</b><br>Daily 8 AM – 3 AM · Friday from 10 AM<br>Entry: order anything or 2 JOD, stay as long as you like<br>University Street, opposite the Agriculture Gate<br><a href="https://instagram.com/wisdow.jo">@wisdow.jo</a>';
var IMG={spanish:'img/img_spanish.jpg',salted:'img/img_salted.jpg',turkey:'img/img_turkey.jpg',mocha:'img/img_mocha.jpg',cheesecake:'img/img_cheesecake.jpg',sansebastian:'img/img_sansebastian.jpg',turkish:'img/img_turkish.jpg',hotchoc:'img/img_hotchoc.jpg',sahlab:'img/img_sahlab.jpg'};
var PICKS=[['Spanish Latte','3.50','spanish'],['Iced Salted Caramel','3.75','salted'],['Mocha','3.50','mocha'],['Hot Chocolate Luxury','3.75','hotchoc'],['Sahlab','3.00','sahlab'],['San Sebastian','4.50','sansebastian'],['Cheesecake','4.00','cheesecake'],['Turkey Sandwich','3.50','turkey'],['Turkish Coffee','2.25','turkish']];
// [name, note, price or [S,M], img, tag]
var M=[
 ['hot','مشروبات سخنة','Hot Drinks','spanish',0,[
  ['Espresso','',2.00],['Americano','',2.50],['Filtered Coffee','',2.50],['V60','',3.50],['Latte','',3.00],['Cappuccino','',3.00],['Cortado','',2.50],['Macchiato','',2.50],['Flat White','',2.50],
  ['Spanish Latte','',3.50,'spanish'],['Caramel Macchiato','',3.50],['Mocha','',3.50,'mocha'],['White Mocha','',3.50],['Salted Caramel','',3.75],['Pistachio Latte','',3.75],['Pumpkin Spice Latte','',3.75],
  ['Turkish Coffee','',2.25,'turkish'],['French Coffee','',3.25]]],
 ['winter','مشروبات شتوية','Winter Favorites','sahlab',0,[
  ['Hot Chocolate Luxury','',3.75,'hotchoc'],['Hot Chocolate Luxury + Espresso','',4.25],['Sahlab','',3.00,'sahlab'],['Pistachio Milk','',3.75],['Karak Tea','',3.50],['Golden Pinch','',4.00],['Tea','',2.00]]],
 ['iced','قهوة باردة','Iced Coffee','salted',1,[
  ['Iced V60','',[null,3.50]],['Iced Americano','',[2.50,3.00]],['Iced Latte','',[3.00,3.50]],['Iced Spanish Latte','',[3.50,4.00]],['Iced Caramel Macchiato','',[3.50,4.00]],['Iced Salted Caramel','',[3.75,4.25],'salted'],
  ['Iced Mocha','',[3.50,4.00]],['Iced White Mocha','',[3.50,4.00]],['Iced Shaken White Mocha','',[3.50,4.00]],['Iced Pistachio Latte','',[3.75,4.25]],['Iced Latte Snickers','',[4.00,4.50]],['Iced Blue Latte','',[3.75,4.25]],
  ['Iced Pumpkin Spice Latte','',[3.75,4.25]],['Cold Brew','',[null,4.75]],['Matcha','',[3.50,4.00]],['Frappe','',[3.50,4.00]]]],
 ['cold','مشروبات باردة','Cold Drinks',null,1,[
  ['Iced Hot Chocolate','',[3.50,4.00]],['Milkshake','Vanilla · Chocolate · Cheesecake · Snickers · Oreo · Pistachio · Strawberry · Mango',[3.75,4.25]],['Smoothie','',[3.00,3.50]],
  ['Iced Tea Peach','',[3.00,3.50]],['Iced Tea Lemon','',[3.00,3.50]],['Mojito','',[3.00,3.50]],['Orange Juice','',[3.00,3.50]],['Mango Juice','',[3.00,3.50]],['Strawberry Juice','',[3.00,3.50]]]],
 ['energy','طاقة ومي','Energy & Water',null,0,[
  ['Red Bull','',3.00],['Red Bull Mix','',3.75],['Smoothie Red Bull','',4.50],['Boom Boom','',2.25],['Boom Boom Mix','',3.00],['Soda Water','',2.00],['Water','',0.50]]],
 ['food','أكل','Food','turkey',0,[
  ['Turkey Sandwich','',3.50,'turkey'],['Halloumi Sandwich','',3.50],['Roast Beef Sandwich','',3.50],['Alfredo Chicken Sandwich','',3.50],['Chicken Caesar Salad','',3.75],['Healthy Food','',4.00],['Cheese Fateera','',1.50],
  ['Protein Bar','',2.00],['Protein Bar Mini','',1.50],['Nuts','',2.00],['Mayasi Nuts','',1.50]]],
 ['sweets','حلويات','Sweets','sansebastian',0,[
  ['San Sebastian','',4.50,'sansebastian'],['Tiramisu','',4.50],['Cheesecake','',4.00,'cheesecake'],['Lazy Cake','',3.00],['Cookies','',1.50],['Ice Cream','',2.00]]],
 ['extras','إضافات','Extras',null,0,[
  ['Extra Shot','',0.75],['Alternative Milk','Almond · Lactose Free · Coconut · Oat · Soy',0.75],['Add Flavor','',0.50],['Add Flavor (Sugar Free)','',0.75]]]
];
