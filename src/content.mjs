// Every word, link, course and picture of the site. Change here, then: npm run build
// [english, urdu] pairs show in the language the visitor chose.

export const site = {
  url: 'https://technode-rauf.netlify.app/',      // where the site lives; used for link previews
  counters: { 'madnirauf.github.io': 'fe5df0c928544d5aa6d66d9a8b6ec57a', 'technode-rauf.netlify.app': 'aa19e0161d59499b88d24a56d21a30f8' }, // Cloudflare Web Analytics site tags (public by design), one for each address
  whatsapp: '923003350311',
  phone: '0300-3350311',
  channel: 'https://whatsapp.com/channel/0029VbEdfhXChq6I0mgzOi0Y',
  address: ['Shah Faisal Street, near Memon Hospital, Tando Adam, Sindh', 'شاہ فیصل اسٹریٹ، نزد میمن ہسپتال، نزد فیصل مسجد، ٹنڈو آدم، سندھ'],
  map: 'https://www.google.com/maps/search/?api=1&query=Technode+Computer+Education+Shah+Faisal+Street+Tando+Adam',
  social: [
    ['facebook', 'Facebook', 'https://www.facebook.com/TechNodeEducation'],
    ['instagram', 'Instagram', 'https://www.instagram.com/rauftdm92/'],
    ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/abdul-rauf-technode-tdm/'],
    ['youtube', 'YouTube', 'https://www.youtube.com/channel/UCoU8zhZyvv8G30BFBXVU38w?sub_confirmation=1'],
    ['github', 'GitHub', 'https://github.com/MadniRauf'],
  ],
};

export const products = [
  {
    id: 'hms', file: 'hms.html', short: ['Hospital', 'ہسپتال'],
    name: ['Hospital Management System', 'ہسپتال مینجمنٹ سسٹم'],
    line: ['One receipt at the counter. The token, the lab, the doctor’s share and the accounts follow by themselves.',
      'کاؤنٹر پر صرف ایک رسید۔ ٹوکن، لیبارٹری، ڈاکٹر کا حصہ اور کھاتے خود بن جاتے ہیں۔'],
    about: ['A Windows program for private hospitals and clinics. It replaces the coloured receipt books with one screen, and keeps the numbering the staff already know.',
      'پرائیویٹ ہسپتالوں اور کلینکوں کے لیے ونڈوز پروگرام۔ رنگین رسید بکوں کی جگہ ایک ہی سکرین، اور نمبر وہی جو عملہ پہلے سے جانتا ہے۔'],
    ask: ['the Hospital Management System', 'ہسپتال مینجمنٹ سسٹم'],
    flowTitle: ['What one receipt does', 'ایک رسید کیا کچھ کرتی ہے'],
    flow: [
      [['Reception prints it', 'ریسپشن پر رسید'], ['The patient is found by name, mobile or MR number. The token prints with the receipt.', 'مریض نام، موبائل یا ایم آر نمبر سے مل جاتا ہے۔ ٹوکن رسید کے ساتھ چھپتا ہے۔']],
      [['The department sees it', 'شعبے تک پہنچی'], ['A paid test appears in the laboratory or X-ray list, waiting for its sample or film.', 'فیس والا ٹیسٹ لیبارٹری یا ایکسرے کی فہرست میں خود آ جاتا ہے۔']],
      [['The doctor’s share is worked out', 'ڈاکٹر کا حصہ نکلا'], ['Fee and share by doctor, by shift and by new or follow-up visit.', 'ڈاکٹر، شفٹ اور نئے یا پرانے مریض کے حساب سے فیس اور حصہ۔']],
      [['The day closes', 'دن بند ہوا'], ['Expected cash against counted cash, then profit and loss without a separate accountant’s entry.', 'دراز میں جو ہونا چاہیے اور جو گنا گیا، دونوں سامنے۔ نفع نقصان بغیر الگ اندراج کے۔']],
    ],
    features: [
      [['Reception and OPD', 'ریسپشن اور او پی ڈی'], [['Six receipt books on one screen', 'چھ رسید بکیں ایک سکرین پر'], ['Token queue for each doctor', 'ہر ڈاکٹر کی الگ ٹوکن قطار'], ['Cancel and refund with a reason', 'منسوخی اور واپسی، وجہ کے ساتھ'], ['Counter day close', 'کاؤنٹر کا دن بند کرنا']]],
      [['Laboratory and radiology', 'لیبارٹری اور ریڈیالوجی'], [['Sample, result, check and print', 'نمونہ، نتیجہ، تصدیق اور پرنٹ'], ['X-ray, ultrasound and ECG orders', 'ایکسرے، الٹراساؤنڈ اور ای سی جی'], ['Normal ranges on every test', 'ہر ٹیسٹ کی نارمل حد']]],
      [['Admitted patients', 'داخل مریض'], [['Bed board by ward', 'وارڈ کے حساب سے بیڈ'], ['Daily bed rent, visits and services', 'روزانہ بیڈ کرایہ، وزٹ اور خدمات'], ['Advance and final bill', 'ایڈوانس اور آخری بل']]],
      [['Accounts and salaries', 'کھاتے اور تنخواہیں'], [['Doctor settlement', 'ڈاکٹر کا حساب'], ['Trial balance, profit and loss, balance sheet', 'ٹرائل بیلنس، نفع نقصان، بیلنس شیٹ'], ['Salary sheet with advances', 'تنخواہ شیٹ، ایڈوانس سمیت']]],
      [['Control', 'نگرانی'], [['Rights for every user and screen', 'ہر صارف اور سکرین کے الگ اختیارات'], ['A record of who changed what', 'کس نے کیا بدلا، پورا ریکارڈ'], ['Health check that finds mistakes', 'غلطیاں ڈھونڈنے والی جانچ'], ['Backup and restore', 'بیک اپ اور بحالی']]],
    ],
    shots: [
      ['hms-dashboard', ['Dashboard', 'ڈیش بورڈ'], ['What each department earned, and from how many slips.', 'ہر شعبے کی آمدن اور رسیدوں کی تعداد۔']],
      ['hms-receipt', ['Receipt entry', 'رسید کا اندراج'], ['One form for every book.', 'ہر رسید بک کے لیے ایک ہی فارم۔']],
      ['hms-dayclose', ['Counter day close', 'دن بند کرنا'], ['Cash expected against cash counted.', 'متوقع رقم اور گنی ہوئی رقم آمنے سامنے۔']],
      ['hms-lab', ['Laboratory', 'لیبارٹری'], ['Paid tests waiting for a sample. The patients shown are invented.', 'نمونے کے منتظر ٹیسٹ۔ دکھائے گئے مریض فرضی ہیں۔']],
      ['hms-beds', ['Bed board', 'بیڈ بورڈ'], ['Every ward and room at a glance.', 'ہر وارڈ اور کمرہ ایک نظر میں۔']],
      ['hms-profit', ['Profit and loss', 'نفع نقصان'], ['Built from the day’s receipts.', 'روز کی رسیدوں سے خود بنتا ہے۔']],
      ['hms-health', ['Health check', 'صحت کی جانچ'], ['Nine checks that catch what people miss.', 'نو جانچیں جو چھپی غلطی پکڑتی ہیں۔']],
    ],
    videos: ['hms-intro', 'wnVT7GCkC3E', 'TY3ydqKFYO8'],
  },
  {
    id: 'pakwan', file: 'pakwan.html', short: ['Pakwan and catering', 'پکوان اور کیٹرنگ'],
    name: ['Pakwan and Catering Software', 'پکوان سینٹر اور کیٹرنگ سافٹ ویئر'],
    line: ['Say how many deghs. The ingredients, the kitchen sheet, the bill and the profit are ready.',
      'صرف دیگوں کی تعداد بتائیں۔ سامان، کچن کی شیٹ، بل اور منافع تیار۔'],
    about: ['Made for pakwan centres that cook for weddings and events, including orders where the customer brings the meat or rice.',
      'شادی اور تقریبات کا کھانا پکانے والے پکوان سینٹروں کے لیے، چاہے گوشت یا چاول گاہک خود لائے۔'],
    ask: ['the Pakwan and Catering Software', 'پکوان سینٹر سافٹ ویئر'],
    flowTitle: ['A wedding order, start to finish', 'شادی کا ایک آرڈر، شروع سے آخر تک'],
    flow: [
      [['Quotation', 'کوٹیشن'], ['Choose the dishes and deghs. The rate is per degh, per kg or itemised.', 'ڈشیں اور دیگیں چنیں۔ ریٹ فی دیگ، فی کلو یا سامان کے حساب سے۔']],
      [['Advance and confirm', 'ایڈوانس اور پکا آرڈر'], ['The advance is receipted, and what is missing goes to the purchase list.', 'ایڈوانس کی رسید بنتی ہے، اور جو سامان کم ہو وہ خریداری میں چلا جاتا ہے۔']],
      [['Kitchen and delivery', 'کچن اور ڈیلیوری'], ['The kitchen sheet lists every ingredient. The challan goes with the deghs.', 'کچن شیٹ میں ہر چیز کا وزن۔ دیگوں کے ساتھ چالان۔']],
      [['Bill and profit', 'بل اور منافع'], ['The bill sets the advance off, and the order shows what it really earned.', 'بل سے ایڈوانس کٹ جاتا ہے، اور آرڈر کا اصل منافع سامنے آ جاتا ہے۔']],
    ],
    features: [
      [['Orders', 'آرڈر'], [['Full catering, or cooking only', 'مکمل کیٹرنگ یا صرف پکوائی'], ['The customer’s own meat and rice kept apart', 'گاہک کا اپنا گوشت اور چاول الگ'], ['Orders found by event date', 'تقریب کی تاریخ سے آرڈر'], ['An order spoken aloud, with the optional AI assistant', 'بول کر آرڈر، اختیاری اے آئی معاون کے ساتھ']]],
      [['Kitchen', 'کچن'], [['A recipe for one degh, multiplied for the order', 'ایک دیگ کی ترکیب سے پورے آرڈر کا سامان'], ['Planned, issued, returned and wasted', 'منصوبہ، جاری، واپس اور ضائع'], ['Utensils lent and returned', 'کرائے کے برتن، گئے اور آئے']]],
      [['Buying and stock', 'خریداری اور اسٹاک'], [['Purchases by supplier', 'سپلائر کے حساب سے خریداری'], ['Warning when an item runs low', 'سامان کم ہونے پر اطلاع'], ['Rate list with its history', 'ریٹ لسٹ اور پرانے ریٹ']]],
      [['Staff and money', 'عملہ اور رقم'], [['Monthly, daily, per-degh and contract pay', 'ماہانہ، دیہاڑی، فی دیگ اور ٹھیکہ'], ['Cash, bank and Easypaisa', 'نقد، بینک اور ایزی پیسہ'], ['Profit for each order and dish', 'ہر آرڈر اور ہر ڈش کا منافع']]],
      [['Easy to use', 'استعمال میں آسان'], [['Every screen in Urdu or English', 'ہر سکرین اردو یا انگریزی میں'], ['The day’s summary copied for WhatsApp', 'دن کا خلاصہ واٹس ایپ کے لیے تیار'], ['Help and Urdu videos for the staff', 'عملے کے لیے مدد اور اردو ویڈیوز']]],
    ],
    shots: [
      ['pakwan-order', ['Order', 'آرڈر'], ['Dishes, deghs, and the ingredients of each.', 'ڈشیں، دیگیں اور ہر ایک کا سامان۔']],
      ['pakwan-today', ['Today', 'آج کا کام'], ['What is due, what is late, what came in.', 'آج کیا دینا ہے، کیا لیٹ ہے، کتنا آیا۔']],
      ['pakwan-kitchen', ['Kitchen', 'کچن'], ['Planned against actually used.', 'منصوبہ اور اصل خرچ۔']],
      ['pakwan-bill', ['Bill', 'بل'], ['The advance is already taken off.', 'ایڈوانس پہلے ہی کٹا ہوا۔']],
      ['pakwan-stock', ['Stock in hand', 'موجود اسٹاک'], ['Quantity and value of every ingredient.', 'ہر چیز کی مقدار اور قیمت۔']],
      ['pakwan-profit', ['Profit by order', 'آرڈر کا منافع'], ['Cost, sale and margin side by side.', 'لاگت، فروخت اور بچت ساتھ ساتھ۔']],
      ['pakwan-salary', ['Salary sheet', 'تنخواہ شیٹ'], ['Attendance and advances already counted.', 'حاضری اور ایڈوانس شامل۔']],
    ],
    videos: ['pakwan-tutorial', 'yM8WtukdhB0'],
  },
  {
    id: 'solar', file: 'solar.html', short: ['Solar', 'سولر'],
    name: ['Solar Management System', 'سولر مینجمنٹ سسٹم'],
    line: ['Quote per watt, install, collect the instalments, and stand behind the warranty from one program.',
      'فی واٹ کوٹیشن، تنصیب، قسطوں کی وصولی اور وارنٹی، سب ایک ہی پروگرام سے۔'],
    about: ['For solar dealers and installers. It understands panels priced per watt, inverters priced per piece, and deals paid over months.',
      'سولر ڈیلرز اور انسٹالرز کے لیے۔ پینل فی واٹ، انورٹر فی عدد، اور مہینوں میں ادا ہونے والی ڈیل، سب سمجھتا ہے۔'],
    ask: ['the Solar Management System', 'سولر مینجمنٹ سسٹم'],
    flowTitle: ['A deal, from quote to warranty', 'ایک ڈیل، کوٹیشن سے وارنٹی تک'],
    flow: [
      [['Quotation', 'کوٹیشن'], ['System size, items and payment terms on one printed proposal.', 'سسٹم کا سائز، سامان اور ادائیگی کی شرطیں ایک پرنٹ پر۔']],
      [['Deal', 'ڈیل'], ['The quotation becomes the invoice. Total watts and price are worked out.', 'کوٹیشن ہی بل بن جاتی ہے۔ کل واٹ اور رقم خود نکلتی ہے۔']],
      [['Installation', 'تنصیب'], ['Supervisor, start date and progress, recorded against the deal.', 'سپروائزر، تاریخ اور کام کی رفتار، اُسی ڈیل کے ساتھ۔']],
      [['Payment and warranty', 'ادائیگی اور وارنٹی'], ['Instalments fall due with a reminder. A claim is traced by serial number.', 'قسط کی یاد دہانی آتی ہے۔ کلیم سیریل نمبر سے ملتا ہے۔']],
    ],
    features: [
      [['Sales', 'فروخت'], [['Price per watt or per unit', 'ریٹ فی واٹ یا فی عدد'], ['Quotation turned into a deal', 'کوٹیشن سے ڈیل'], ['Payment schedule', 'قسطوں کا شیڈول']]],
      [['Site work', 'سائٹ کا کام'], [['Installation tracking', 'تنصیب کی نگرانی'], ['Contractor contracts', 'ٹھیکیدار کے معاہدے'], ['Warranty claims by serial number', 'سیریل نمبر سے وارنٹی کلیم']]],
      [['Purchase', 'خریداری'], [['Supplier bills with freight kept apart', 'سپلائر کا بل، کرایہ الگ'], ['Supplier payments against each bill', 'ہر بل کے مقابل ادائیگی'], ['Serial numbers', 'سیریل نمبر']]],
      [['Running the business', 'کاروبار چلانا'], [['Vehicles: fuel, oil change, repairs', 'گاڑیاں: پیٹرول، آئل، مرمت'], ['Salaries and staff advances', 'تنخواہیں اور ایڈوانس'], ['Alerts for what is due', 'واجب کاموں کی یاد دہانی']]],
      [['Accounts', 'کھاتے'], [['Cash book and bank book', 'کیش بک اور بینک بک'], ['Receivable, invoice by invoice', 'بل کے حساب سے بقایا'], ['Trial balance, profit and loss, balance sheet', 'ٹرائل بیلنس، نفع نقصان، بیلنس شیٹ'], ['Amounts written in lakh and crore', 'رقم لاکھ اور کروڑ میں']]],
    ],
    shots: [
      ['solar-deal', ['Deal', 'ڈیل'], ['43.2 kW priced per watt, total worked out.', '43.2 کلو واٹ، ریٹ فی واٹ، رقم خود تیار۔']],
      ['solar-outstanding', ['Receivable', 'بقایا رقم'], ['Every customer, invoice by invoice.', 'ہر گاہک، ہر بل کے حساب سے۔']],
      ['solar-purchase', ['Purchase', 'خریداری'], ['500 panels, freight on its own line.', '500 پینل، کرایہ الگ خانے میں۔']],
      ['solar-cash', ['Cash book', 'کیش بک'], ['Where the money came from and went.', 'رقم کہاں سے آئی، کہاں گئی۔']],
      ['solar-trial', ['Trial balance', 'ٹرائل بیلنس'], ['It says so itself when the books agree.', 'حساب برابر ہو تو خود بتاتا ہے۔']],
      ['solar-products', ['Products', 'سامان کی فہرست'], ['Watts, warranty and serial numbers.', 'واٹ، وارنٹی اور سیریل نمبر۔']],
    ],
    videos: ['solar-intro'],
  },
];

// kind: base, design, web, money, lang
export const courseKinds = [
  ['base', ['Computer basics', 'کمپیوٹر کی بنیاد']], ['design', ['Design and video', 'ڈیزائن اور ویڈیو']],
  ['web', ['Web and coding', 'ویب اور کوڈنگ']], ['money', ['Business and earning', 'کاروبار اور کمائی']],
  ['lang', ['English and school', 'انگریزی اور اسکول']],
];
export const courses = [
  { id: 'dit', kind: 'base', key: 'DIT', name: ['DIT: Diploma in Information Technology', 'ڈی آئی ٹی: ڈپلومہ ان انفارمیشن ٹیکنالوجی'], time: ['1 year', '1 سال'], parts: ['MS Office', 'Typing', 'Web designing', 'Graphic designing', 'Internet and email', 'Freelancing'] },
  { id: 'acit', kind: 'base', key: 'ACIT', name: ['ACIT: Advanced Diploma in IT', 'اے سی آئی ٹی: ایڈوانس ڈپلومہ'], time: ['6 months', '6 مہینے'], parts: ['MS Office', 'Graphic designing', 'Internet and email', 'IT tools'] },
  { id: 'cit', kind: 'base', key: 'CIT', name: ['CIT: Certificate in Information Technology', 'سی آئی ٹی: سرٹیفکیٹ ان انفارمیشن ٹیکنالوجی'], parts: ['Computer basics', 'MS Office', 'Typing', 'Internet and email'] },
  { id: 'office', kind: 'base', key: 'W', name: ['MS Office with typing', 'ایم ایس آفس اور ٹائپنگ'], parts: ['Word', 'Excel', 'PowerPoint', 'Access basics', 'Typing practice'] },
  { id: 'excel', kind: 'base', key: 'X', name: ['Advanced Excel', 'ایڈوانس ایکسل'], parts: ['Advanced formulas', 'Data analysis', 'Dashboards'] },
  { id: 'dataentry', kind: 'base', key: 'Tab', name: ['Data entry and IT tools', 'ڈیٹا انٹری اور آئی ٹی ٹولز'], parts: ['Data entry', 'Typing speed', 'Internet and email', 'IT tools'] },
  { id: 'graphic', kind: 'design', key: 'Ps', name: ['Graphic designing', 'گرافک ڈیزائننگ'], time: ['4 months', '4 مہینے'], parts: ['Photoshop', 'Illustrator', 'CorelDRAW', 'InPage', 'Canva', 'Logos and branding'] },
  { id: 'video', kind: 'design', key: 'Pr', name: ['Video editing and 2D animation', 'ویڈیو ایڈیٹنگ اور ٹو ڈی اینیمیشن'], time: ['3 months', '3 مہینے'], parts: ['Premiere Pro', 'After Effects', 'CapCut', 'Filmora', 'Camtasia', 'Cartoon animation'] },
  { id: 'web', kind: 'web', key: '</>', name: ['Web designing', 'ویب ڈیزائننگ'], time: ['4 months', '4 مہینے'], parts: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'Responsive pages'] },
  { id: 'css', kind: 'web', key: '#', name: ['CSS 3 and Flexbox with real projects', 'سی ایس ایس 3 اور فلیکس باکس، اصل پروجیکٹس کے ساتھ'], time: ['2 months', '2 مہینے'], parts: ['CSS 3', 'Flexbox', 'Page layouts', 'Real projects'] },
  { id: 'fullstack', kind: 'web', key: '{ }', name: ['Full stack web development', 'فل اسٹیک ویب ڈیولپمنٹ'], time: ['4 months', '4 مہینے'], parts: ['HTML and CSS', 'JavaScript', 'React', 'Node', 'Databases'] },
  { id: 'wordpress', kind: 'web', key: 'Wp', name: ['Websites with WordPress', 'ورڈپریس سے ویب سائٹ'], parts: ['Themes', 'Plugins', 'Online store', 'No coding needed'] },
  { id: 'python', kind: 'web', key: 'Py', name: ['Python for beginners', 'پائتھن، نئے طلبہ کے لیے'], parts: ['Fundamentals', 'Input and output', 'Conditions', 'Practical programs'] },
  { id: 'university', kind: 'web', key: 'C++', name: ['Help for BS CS, SE and IT students', 'بی ایس سی ایس، ایس ای اور آئی ٹی کے طلبہ کی مدد'], parts: ['C and C++', 'Python', 'Java', 'Web development', 'Semester projects', 'Lab assignments'] },
  { id: 'marketing', kind: 'money', key: 'Ad', name: ['Digital marketing', 'ڈیجیٹل مارکیٹنگ'], parts: ['Social media marketing', 'SEO', 'Google Ads', 'Content creation'] },
  { id: 'freelancing', kind: 'money', key: 'SEO', name: ['Freelancing with SEO', 'فری لانسنگ اور ایس ای او'], parts: ['Freelancing skills', 'SEO', 'Online earning'] },
  { id: 'youtube', kind: 'money', key: '▶', name: ['YouTube master training', 'یوٹیوب ماسٹر ٹریننگ'], parts: ['Channel set-up', 'Making videos', 'Growing a channel'] },
  { id: 'affiliate', kind: 'money', key: '%', name: ['Affiliate marketing', 'ایفیلی ایٹ مارکیٹنگ'], parts: ['Choosing products', 'Promotion', 'Online income'] },
  { id: 'accounting', kind: 'money', key: 'Rs', name: ['Computerised accounting', 'کمپیوٹرائزڈ اکاؤنٹنگ'], parts: ['Bills and invoices', 'Customer and supplier ledgers', 'Day book and cash book', 'Profit and loss'] },
  { id: 'english', kind: 'lang', key: 'En', name: ['English language', 'انگلش لینگویج'], parts: ['Speaking', 'Grammar', 'Vocabulary', 'Pronunciation', 'Interview preparation', 'IELTS basics'] },
  { id: 'coaching', kind: 'lang', key: 'IX', name: ['Coaching classes', 'کوچنگ کلاسز'], parts: ['Up to class VII, all subjects', 'Classes IX and X', 'F.Sc', 'English, Maths, Science', 'Computer, Urdu, Islamiat'] },
  { id: 'kids', kind: 'lang', key: '6+', name: ['Kids’ language and technology camp', 'بچوں کا لینگویج اور ٹیکنالوجی کیمپ'], time: ['Ages 6 to 15', 'عمر 6 سے 15 سال'], parts: ['MS Office for kids', 'Canva designing', 'Basic coding and logic', 'Fun projects'] },
];

export const services = [
  [['Business software for Windows', 'ونڈوز کے لیے کاروباری سافٹ ویئر'], ['Billing, stock, accounts and reports built around the way you already work. It runs on your own computer or office network.', 'بلنگ، اسٹاک، کھاتے اور رپورٹیں، آپ کے اپنے طریقۂ کار کے مطابق۔ آپ کے کمپیوٹر یا دفتر کے نیٹ ورک پر چلتا ہے۔'], ['VB.NET and C#', 'SQL Server', 'DevExpress'], ['business software', 'کاروباری سافٹ ویئر']],
  [['Websites and web apps', 'ویب سائٹ اور ویب ایپ'], ['From a one-page introduction to an online store or a school portal.', 'ایک صفحے کے تعارف سے لے کر آن لائن اسٹور یا اسکول پورٹل تک۔'], ['ASP.NET Core', 'React', 'WordPress'], ['a website', 'ویب سائٹ']],
  [['Mobile apps', 'موبائل ایپ'], ['Android apps for your customers or your staff.', 'آپ کے گاہکوں یا عملے کے لیے اینڈرائیڈ ایپ۔'], ['Android'], ['a mobile app', 'موبائل ایپ']],
  [['Logo and brand design', 'لوگو اور برانڈ ڈیزائن'], ['Logo, colours, posters, billboards and visiting cards that belong together.', 'لوگو، رنگ، پوسٹر، بل بورڈ اور وزٹنگ کارڈ، سب ایک انداز میں۔'], ['Photoshop', 'Illustrator', 'CorelDRAW', 'InPage'], ['logo and brand design', 'لوگو اور ڈیزائن']],
  [['Promo and training videos', 'پرومو اور ٹریننگ ویڈیو'], ['Urdu voice, real screens, clear captions. The videos on this site were made here.', 'اردو آواز، اصل سکرینیں، صاف تحریر۔ اس سائٹ کی ویڈیوز بھی یہیں بنی ہیں۔'], ['Premiere Pro', 'Camtasia'], ['a promo video', 'پرومو ویڈیو']],
  [['Support and staff training', 'سپورٹ اور عملے کی تربیت'], ['Installation, data backup, new reports, and lessons for the people who will use it.', 'تنصیب، بیک اپ، نئی رپورٹیں، اور جو لوگ استعمال کریں گے اُن کی تربیت۔'], ['Installation', 'Backup', 'Training'], ['software support', 'سافٹ ویئر سپورٹ']],
];
export const steps = [
  [['Tell me the work', 'کام بتائیں'], ['Send a WhatsApp message or a voice note, in Urdu or Sindhi if you like.', 'واٹس ایپ پر پیغام یا وائس نوٹ بھیجیں، اردو یا سندھی میں۔']],
  [['See a demo', 'ڈیمو دیکھیں'], ['Look at a similar program running before you decide anything.', 'فیصلے سے پہلے ملتا جلتا پروگرام چلتا ہوا دیکھیں۔']],
  [['It is built around you', 'آپ کے مطابق تیاری'], ['Your forms, your rates, your bill format.', 'آپ کے فارم، آپ کے ریٹ، آپ کے بل کا انداز۔']],
  [['Installed and taught', 'تنصیب اور تربیت'], ['Set up on your computers, your staff trained, and support afterwards.', 'آپ کے کمپیوٹر پر تنصیب، عملے کی تربیت، اور بعد میں بھی مدد۔']],
];
// software.html: the parts a business can ask for. picture, name, text
export const parts = [
  ['pakwan-bill', ['Bills and sales', 'بل اور فروخت'], ['The bill is printed at the counter, the advance is taken off, and the customer’s old bills stay in one place.', 'کاؤنٹر پر بل چھپتا ہے، ایڈوانس خود کٹ جاتا ہے، اور گاہک کے پرانے بل ایک ہی جگہ رہتے ہیں۔']],
  ['pakwan-stock', ['Stock', 'اسٹاک'], ['How much is left, what it is worth, and a warning when an item runs low.', 'کتنا سامان باقی ہے، کتنے کا ہے، اور کم ہونے پر اطلاع۔']],
  ['solar-outstanding', ['Credit and recovery', 'ادھار اور وصولی'], ['Who owes how much, bill by bill.', 'کس گاہک سے کتنی رقم لینی ہے، ہر بل کے حساب سے۔']],
  ['pakwan-salary', ['Staff and salaries', 'عملہ اور تنخواہیں'], ['Attendance and advances are already counted in the salary sheet.', 'تنخواہ شیٹ میں حاضری اور ایڈوانس پہلے سے شامل ہوتے ہیں۔']],
  ['hms-profit', ['Accounts and profit', 'کھاتے اور منافع'], ['Cash book, ledgers, and profit and loss, made from the daily entries.', 'کیش بک، کھاتے اور نفع نقصان، روز کے اندراج سے خود تیار۔']],
  ['hms-dayclose', ['Day close and rights', 'دن بند کرنا اور اختیارات'], ['Cash expected against cash counted. Each person sees only the screens you allow.', 'دراز میں کتنی رقم ہونی چاہیے اور کتنی نکلی۔ ہر ملازم صرف وہی سکرین دیکھے جس کی آپ اجازت دیں۔']],
];
export const answers = [
  [['What will it cost?', 'خرچہ کتنا ہوگا؟'], ['It depends on which parts you need. Tell me the work on WhatsApp and I will tell you the price before anything starts.', 'یہ اس پر ہے کہ آپ کو کون سے حصے چاہئیں۔ واٹس ایپ پر اپنا کام بتائیں، قیمت کام شروع ہونے سے پہلے بتا دی جائے گی۔']],
  [['Does it need the internet?', 'کیا انٹرنیٹ ضروری ہے؟'], ['No. The Windows software runs on your own computer or office network.', 'نہیں۔ ونڈوز سافٹ ویئر آپ کے اپنے کمپیوٹر یا دفتر کے نیٹ ورک پر چلتا ہے۔']],
  [['Will my staff be able to use it?', 'کیا میرا عملہ اسے چلا لے گا؟'], ['Yes. It is made around your own forms and bill, and your staff are trained when it is installed.', 'جی ہاں۔ یہ آپ ہی کے فارم اور بل کے مطابق بنتا ہے، اور لگاتے وقت عملے کو سکھایا جاتا ہے۔']],
  [['Is my data safe?', 'کیا میرا ڈیٹا محفوظ رہے گا؟'], ['The data stays on your computer, with backup and restore, and a password for each user.', 'ڈیٹا آپ کے اپنے کمپیوٹر پر رہتا ہے، بیک اپ اور بحالی کے ساتھ، اور ہر صارف کا الگ پاس ورڈ۔']],
];

// other software already delivered: title, text, client, logo
export const work = [
  [['Flour mill software', 'آٹا چکی سافٹ ویئر'], ['Wheat booking, grinding, delivery, token slips, customer ledger and cash.', 'گندم کی بکنگ، پسائی، ڈیلیوری، ٹوکن، گاہک کا کھاتہ اور کیش۔'], 'Perfect Aata Chaki', 'client-perfect'],
  [['Pharmacy and distribution', 'فارمیسی اور ڈسٹری بیوشن'], ['Sales, purchases, stock, expiry alerts, ledger and cash flow.', 'فروخت، خریداری، اسٹاک، ایکسپائری کی اطلاع، کھاتہ اور کیش۔'], 'Shaheen Medical Store', 'client-shaheen'],
  [['Medical store billing', 'میڈیکل اسٹور بلنگ'], ['Fast billing and stock for a busy counter.', 'مصروف کاؤنٹر کے لیے تیز بلنگ اور اسٹاک۔'], 'Welcome Medical Store', 'client-welcome'],
  [['School management', 'اسکول مینجمنٹ'], ['Fee slips, fee record and balances, character certificates and testimonials.', 'فیس چالان، فیس ریکارڈ اور بقایا، کریکٹر سرٹیفکیٹ۔'], 'Haji Roshan Din School', 'client-hrd'],
  [['Clinic and OPD', 'کلینک اور او پی ڈی'], ['Patient registration, slips and medical history.', 'مریض کی رجسٹریشن، پرچی اور میڈیکل ہسٹری۔'], 'Areeb Bone Care', 'client-areeb'],
  [['Point of sale and billing', 'پوائنٹ آف سیل اور بلنگ'], ['Sales, purchase, stock and ledgers for wholesale and retail.', 'ہول سیل اور ریٹیل کے لیے فروخت، خریداری، اسٹاک اور کھاتے۔'], 'Hamza Electric', 'client-hamza'],
];

export const reviews = [
  ['Naveed', 'I went from a beginner to a confident designer. The way they explain complex tools in simple Urdu and Sindhi is very helpful.'],
  ['Orangzaib', 'I learned not just how to code, but how to build professional software like POS systems. Best IT training in Tando Adam!'],
  ['Muddasir Saand', 'From Graphic Design to Backend Development, the focus is always on creating “Products, Not Just Art.”'],
  ['Salman Soomro', 'His 25 years of experience turned complex coding into simple, logical steps. I gained the skills to build professional-grade software!'],
];

// own files live in docs/media; the others are ids on the YouTube channel
export const videos = {
  'technode-lab': { t: ['Inside the TechNode lab', 'ٹیکنوڈ کی لیب میں ایک نظر'], d: '0:45', g: 'promo' },
  'technode-promo': { t: ['TechNode Computer Education', 'ٹیکنوڈ کمپیوٹر ایجوکیشن'], d: '2:18', g: 'promo' },
  'software-promo': { t: ['Software for your business', 'آپ کے کاروبار کا سافٹ ویئر'], d: '0:43', g: 'promo' },
  'hms-intro': { t: ['Hospital system: introduction', 'ہسپتال سسٹم: تعارف'], d: '2:01', g: 'promo' },
  'pakwan-tutorial': { t: ['Pakwan software: full lesson', 'پکوان سافٹ ویئر: مکمل سبق'], d: '11:33', g: 'promo' },
  'solar-intro': { t: ['Solar system: introduction', 'سولر سسٹم: تعارف'], d: '0:59', g: 'promo' },
  yM8WtukdhB0: { t: ['Catering system management', 'کیٹرنگ سسٹم مینجمنٹ'], g: 'demo' },
  bNpl4qjP3_g: { t: ['POS: point of sale', 'پی او ایس: پوائنٹ آف سیل'], g: 'demo' },
  eogw05LF6cA: { t: ['POS and business accounting', 'پی او ایس اور کاروباری کھاتے'], g: 'demo' },
  va4gm5gVwqI: { t: ['Billing for shops and distributors', 'دکان اور ڈسٹری بیوٹر کی بلنگ'], g: 'demo' },
  wnVT7GCkC3E: { t: ['Hospital token and OPD receipts', 'ہسپتال ٹوکن اور او پی ڈی رسید'], g: 'demo' },
  TY3ydqKFYO8: { t: ['Hospital lab test app', 'ہسپتال لیب ٹیسٹ ایپ'], g: 'demo' },
  dhh_mLLNjLA: { t: ['Property registry in two minutes', 'دو منٹ میں رجسٹری تیار'], g: 'demo' },
  TT_m9yx7EwY: { t: ['MS Word: tables, part 1', 'ایم ایس ورڈ: ٹیبل، حصہ 1'], g: 'lesson' },
  JcBhdT7lBGM: { t: ['MS Word: tables, part 2', 'ایم ایس ورڈ: ٹیبل، حصہ 2'], g: 'lesson' },
  hrOXqdNy1FU: { t: ['Useful Windows shortcut keys', 'ونڈوز کی کارآمد شارٹ کٹ کیز'], g: 'lesson' },
};

// The written guides. Their pages are pictures in docs/guide-pages, made in tools/guides; the contents lists are in src/guides.json.
// [id, product, language of the guide, [name], [what it answers], YouTube video]
export const guides = [
  ['pakwan-manual', 'pakwan', 'ur', ['Complete manual', 'مکمل ہدایت نامہ'], ['Every screen step by step: setup, order, advance, kitchen, bill, staff, reports and backup.', 'ہر سکرین قدم بہ قدم: تیاری، آرڈر، ایڈوانس، کچن، بل، عملہ، رپورٹیں اور بیک اپ۔'], 'RQvLYyU6ai4'],
  ['pakwan-steps', 'pakwan', 'ur', ['Learn the program in seven days', 'سات دن میں پورا پروگرام سیکھیں'], ['Nine short lessons to learn alone, and which report to open when.', 'اکیلے سیکھنے کے لیے نو چھوٹے سبق، اور کون سی رپورٹ کب دیکھیں۔'], 'ywwpVgk6gHk'],
  ['pakwan-orders', 'pakwan', 'ur', ['Twelve order examples', 'آرڈر کی 12 مثالیں'], ['Full catering, cooking only, the customer’s own meat, pickup, delivery, and rates per degh, kg, mann or plate.', 'مکمل کیٹرنگ، صرف پکوائی، گاہک کا اپنا سامان، پک اپ، ڈیلیوری، اور ریٹ فی دیگ، کلو، من یا پلیٹ۔'], 'uCFnvjJLgSE'],
  ['pakwan-settings', 'pakwan', 'ur', ['The settings, line by line', 'سیٹنگز، ایک ایک لائن'], ['What every setting does, and the four things never to do.', 'ہر سیٹنگ کیا کرتی ہے، اور وہ چار کام جو کبھی نہ کریں۔'], '0OaVbvzz1WQ'],
  ['pakwan-faq', 'pakwan', 'ur', ['145 questions answered', '145 سوالوں کے جواب'], ['Can the program do this? Customers, orders, bills, suppliers, stock, staff and profit.', 'کیا پروگرام یہ کر سکتا ہے؟ گاہک، آرڈر، بل، سپلائر، اسٹاک، عملہ اور منافع۔'], 'rnTjKD-IKOY'],
  ['pakwan-help-ur', 'pakwan', 'ur', ['Quick help in Urdu', 'فوری مدد، اردو میں'], ['Each job in four or five lines.', 'ہر کام چار پانچ سطروں میں۔'], 'JIyoEWQhV9o'],
  ['pakwan-help-en', 'pakwan', 'en', ['Quick help in English', 'فوری مدد، انگریزی میں'], ['Each job in four or five lines.', 'ہر کام چار پانچ سطروں میں، انگریزی میں۔'], 'z87mcfSndTc'],
  ['hms-manual', 'hms', 'ur', ['Complete manual', 'مکمل ہدایت نامہ'], ['Every screen and every box, with pictures: reception, OPD, laboratory, wards, accounts, setup and reports.', 'ہر سکرین اور ہر خانہ، تصویروں کے ساتھ: ریسپشن، او پی ڈی، لیبارٹری، وارڈ، کھاتے، ترتیب اور رپورٹیں۔'], 'wnVT7GCkC3E'],
  ['hms-day-close', 'hms', 'ur', ['Closing the counter’s day', 'کاؤنٹر کا دن بند کرنا'], ['Expected cash, counted cash, and what to do when they differ.', 'دراز میں کتنا ہونا چاہیے، کتنا گنا گیا، اور فرق آئے تو کیا کریں۔'], 'wnVT7GCkC3E'],
  ['hms-rate-typing', 'hms', 'ur', ['Typing a rate at the counter', 'کاؤنٹر پر ریٹ لکھنا'], ['Plaster and other services whose price changes, and the report that watches them.', 'پلستر جیسی سروس جس کا ریٹ بدلتا ہے، اور اس کی نگرانی کی رپورٹ۔'], 'wnVT7GCkC3E'],
  ['hms-rates', 'hms', 'ur', ['Services and their rates', 'سروس اور ریٹ ماسٹر'], ['A new service, a new rate, day and night prices, and discounts.', 'نئی سروس، نیا ریٹ، دن اور رات کی قیمت، اور رعایت۔']],
  ['hms-doctor-fee', 'hms', 'ur', ['Doctor’s fee and share', 'ڈاکٹر کی فیس اور حصہ'], ['Fee by shift, percent or fixed share, schedule and settlement.', 'شفٹ کے حساب سے فیس، فیصد یا مقررہ حصہ، شیڈول اور سیٹلمنٹ۔']],
  ['hms-settlement', 'hms', 'ur', ['Settling with a doctor', 'ڈاکٹر کا حساب'], ['Work out the share, deduct, pay in part, post and cancel, with five examples.', 'حصہ نکالنا، کٹوتی، آدھی ادائیگی، پوسٹ اور منسوخ، پانچ مثالوں کے ساتھ۔']],
  ['hms-salary', 'hms', 'ur', ['Salaries in five steps', 'تنخواہ، پانچ قدموں میں'], ['Staff list, advances, the month’s sheet, print and post.', 'ملازموں کی فہرست، ایڈوانس، مہینے کی شیٹ، پرنٹ اور پوسٹ۔']],
];
