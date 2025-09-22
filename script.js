const navlinks=document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton=document.getElementById("menu-open-button");
const menuCloseButton=document.getElementById("menu-close-button");


menuOpenButton.addEventListener("click",()=>{
  document.body.classList.toggle("show-mobile-menu")  
})

menuCloseButton.addEventListener("click",()=>menuOpenButton.click());

navlinks.forEach(link=>{
    link.addEventListener("click",()=>menuOpenButton.click());
  })


  document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact-form");
  
    form.addEventListener("submit", function (e) {
      e.preventDefault();
  
      const name = form.querySelector('input[placeholder="Your Name"]').value;
      const email = form.querySelector('input[placeholder="Your Email"]').value;
      const message = form.querySelector('textarea[placeholder="Your Message"]').value;
  
      const subject = encodeURIComponent(`New message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nMessage:\n${message}`);
  
      const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=emazimportexport@gmail.com&su=${subject}&body=${body}`;

  
      window.open(gmailURL, "_blank");
    });
  });
  

  const blogSwiper = new Swiper('.blog-images', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets:true,
    },
    breakpoints: {
      640: { slidesPerView: 1 },
      768: { slidesPerView: 3 },
      1024: { slidesPerView: 3 },
      1440: {slidesPerView: 3 },
    }
  });

  let translations={
    english: {
      a1:"Emaz Import And Export PLC",
      a2:"We Stand For Solution!",
      a3:"Welcome to EMAZ Import and Export PLC Empowering Ethiopia’sfuture through accessible innovation.At EMAZ, we’re committed to making opportunity accessible to everyone.. That’s why we import essential machinery for agriculture,construction, food processing, and small-scale manufacturing and make it affordable through innovative financing.",
  
      a5:"Who We Are",
      a6:"EMAZ Import and Export PLC is a visionary Ethiopian enterprise dedicated to uplifting youth and marginalized communities. We import essential machinery and offer innovative financing to help entrepreneurs thrive.",
      a7:"Mission",
      a8:"To empower Ethiopian youth and marginalized communities by promoting entrepreneurial thinking through access to affordable, productivity-enhancing machinery.",
      a9:"Vision",
      a10:"To become the leading machinery import and empowerment hub in East Africa by 2030",
      
      a12:"Power Your Potential Modern tractors built for Ethiopia’s fields and farming dreams.Durable, efficient, and ready for rugged terrain. Affordable financing tailored for entrepreneurs and cooperatives. Boost yields, save time, and grow your agribusiness.",
      a13:"Build the Future, Brick by Brick High-efficiency machines designed for Ethiopia’s growing cities. Durable, fast, and perfect for small-scale manufacturers. Flexible financing to turn your construction dreams into reality. Create jobs, shape communities, and lay strong foundations.",
      a14:"Mix Strength Into Every Project Reliable concrete mixers built for Ethiopia’s construction needs. Engineered for speed, consistency, and long-term durability. Ideal for contractors, cooperatives, and small-scale builders. Affordable financing to help you scale with confidence.",
      a15:"Tradition Meets Technology Automated injera makers for fast, consistent, and hygienic results. Designed for home entrepreneurs, cafés, and cooperatives. Save time, reduce waste, and scale your injera production. Affordable financing to turn culinary passion into profit.",
      a16:"Stitch Success Into Every Seam Reliable sewing machines for startups, cooperatives, and creatives. Built for speed, precision, and long-lasting performance. Perfect for fashion, tailoring, and home-based businesses. Accessible financing to help you launch or expand with ease.",
      a17:"Craft Your Vision with Precision Essential woodworking tools for artisans, builders, and startups. Engineered for accuracy, durability, and creative freedom. Perfect for furniture making, cabinetry, and custom design. Flexible financing to help you shape your business with confidence.",
      a18:"Turn Waste into Wealth Eco-friendly egg tray machines designed for Ethiopia’s agricultural and packaging sectors. Built for efficiency, sustainability, and high-volume output. Ideal for poultry farms, cooperatives, and recycling startups. Flexible financing available to help you launch or expand your production with confidence and purpose.",
      a19:"Forge Strength with Every Strike Precision-engineered nail making machines designed for Ethiopia’s builders, manufacturers, and entrepreneurs. Built for high quality and industrial-grade durability. Ideal for furniture production, construction, packaging, and metalwork. Flexible financing available to help you scale your business and hammer out success with confidence.",
      a20:"Grind Profit with Every Jar High-performance peanut butter machines built for Ethiopia’s food producers, cooperatives, and startups. Designed for smooth, consistent output from peanuts, almonds, sesame, and other oil-rich seeds. Ideal for retail shops, spice vendors, and small-scale manufacturing. Durable stainless steel construction, easy-to-clean design, and flexible financing options help you turn raw ingredients into market-ready products with confidence and efficiency.",
      a21:"Rise to the Occasion Professional-grade bakery machines designed for Ethiopia’s growing food industry. Whether you're baking bread, pastries, or injera, our machines deliver consistent results, high output, and easy operation. From dough mixers to rack ovens and proofers, each unit is built for durability, hygiene, and energy efficiency. Perfect for startups, cooperatives, and expanding bakeries looking to scale production without compromising quality.",
      a22:"Power Your Progress Reliable generators built for Ethiopia’s diverse energy needs—from small shops to large-scale operations. Whether you're running a bakery, a construction site, or a remote farm, our generators keep your business moving when the grid doesn’t.",
      a23:"Shape Ideas into Profits Precision-engineered machines for mass-producing plastic household goods. Ideal for manufacturers, startups, and cooperatives ready to scale production with speed, accuracy, and repeatability.",
      a24:"it’s your gateway to building a beverage brand, packaging empire, or supply chain independence. Our PET blow molding systems transform plastic preforms into crystal-clear bottles ready for water, juice, or carbonated drinks.",
      a25:"Build Comfort. Build Profit. This machine makes mattresses, sofas, insulation panels, packaging cushions, and profit margins. Designed for Ethiopian manufacturers ready to scale, our foam production systems combine chemical precision with industrial muscle.",
      a26:"Print Ideas into Reality—Layer by Layer This isn’t just a printer—it’s a factory on your desktop. Our industrial-grade 3D printing machines turn digital designs into real-world objects using plastic, resin, or metal. Whether you're prototyping parts, crafting tools, or launching a product line, this machine gives you full control over shape, speed, and precision.",
      a27:"Craft Light. Scale Production. Built for producers who want more than handmade batches, this machine brings consistency, volume, and design flexibility to candle making. Whether you're supplying hotels, religious centers, or retail shelves, it helps you meet demand without compromising quality.",
      a28:"Print Bold. Print Local. This machine brings your designs to life—on fabric, paper, plastic, and more. Whether you're producing branded t-shirts, packaging, or promotional materials, a screen printing press gives you full control over color, layout, and repeatability.",
      a29:"Precision Engineering for Everyday Fasteners This machine turns raw materials into high-quality nylon zippers used in clothing, bags, tents, and more. Built for manufacturers who value consistency, automation, and scalable output, it handles multiple steps in one streamlined process.",
      blog_text:"Welcome to the official blog of EMAZ Import & Export PLC—where innovation meets impact. This space is dedicated to sharing the ideas, stories, and expertise that drive our mission: making essential machinery accessible to Ethiopia’s entrepreneurs, farmers, and builders.The economic activities we are involved in are:",
      a31:"AGRICULTURE",
      a32:"EMAZ empowers Ethiopian farmers with durable, terrain-ready tractors designed for local agricultural needs.",
      a33:"FOOD PROCESSING" ,
      a34:"EMAZ supports Ethiopia’s food sector with efficient, hygienic processing machinery tailored for small-scale producers.",
      a35:"CONSTRUCTION",
      a36:"EMAZ delivers reliable construction materials and equipment for Ethiopia’s growing infrastructure needs.",
      a37:"MANUFACTURING",
      a38:"EMAZ equips Ethiopia’s makers with machinery for brickwork, woodworking, sewing, and more—built for precision and durability." ,
      a39:"LOGISTICS",
      a40:"EMAZ streamlines delivery of essential machinery across Ethiopia—fast, secure, and reliable.",
      a41:"TEXTILE AND GARMENT" ,
      a42:"EMAZ supplies high-performance sewing machines for Ethiopia’s fashion startups, cooperatives, and home-based creators."
      
    },
    amharic:{
      a1:"ኢማዝ አስመጪ እና ላኪ ኃ/የተ/የግ/ማህበር ",
      a2:"ለመፍትሄው እንቆማለን!",
      a3:"እንኳን ወደ ኤማዝ አስመጪ እና ላኪ ኃ/የተ/የግ/ማህበር በደህና መጡ የኢትዮጵያን እጣ ፈንታ በተደራሽ ፈጠራ በማጎልበት።በኤማዝ ለሁሉም ሰው ተደራሽ ለማድረግ ቁርጠኞች ነን።ለዚህም ነው ለግብርና፣ለግንባታ፣ለምግብ ማቀነባበሪያ እና ለአነስተኛ ደረጃ ማምረቻ አስፈላጊ የሆኑ ማሽነሪዎችን እናስመጣለን እና በፈጠራ ፋይናንሲንግ ተመጣጣኝ እናደርገዋለን።",
      a5:"ማን ነን",
      a6:"ኢማዝ አስመጪና ላኪ ኃ/የተ/የግ/ማህበር ወጣቶችን እና የተገለሉ ማህበረሰቦችን ለማንቃት የተነደፈ ባለ ራዕይ የኢትዮጵያ ድርጅት ነው። አስፈላጊ የሆኑ ማሽነሪዎችን እናስመጣለን እና ስራ ፈጣሪዎች እንዲበለፅጉ የሚያግዝ ፈጠራ የገንዘብ ድጋፍ እናቀርባለን።",
      a7:"ተልዕኮ",
      a8:"በተመጣጣኝ ዋጋ ምርታማነትን የሚያጎለብቱ ማሽነሪዎችን በማግኝት የስራ ፈጠራ አስተሳሰብን በማሳደግ የኢትዮጵያ ወጣቶችን እና የተገለሉ ማህበረሰቦችን ማብቃት።",
      a9:"ራዕይ",
      a10:"በ2030 በምስራቅ አፍሪካ ቀዳሚ የማሽነሪዎች የማስመጣት እና የማብቃት ማዕከል ለመሆን።",
      a12:"ዘመናዊ ትራክተሮች ለኢትዮጵያ እርሻዎች እና ለእርሻ ህልሞች ተሠርተዋል ። ዘላቂ ፣ ቀልጣፋ እና ለገጣማ መሬት ዝግጁ። ለስራ ፈጣሪዎች እና ለህብረት ስራ ማህበራት የተዘጋጀ ተመጣጣኝ ፋይናንስ። ምርትን ያሳድጉ፣ ጊዜ ይቆጥቡ እና የግብርና ስራዎን ያሳድጉ።",
      a13:"ኢትዮጵያ እያደጉ ላሉት ከተሞች የተነደፉ ከፍተኛ ብቃት ያላቸው ማሽኖች። ዘላቂ ፣ ፈጣን እና ለአነስተኛ ደረጃ አምራቾች ፍጹም። የግንባታ ህልሞችዎን ወደ እውነታ ለመቀየር ተለዋዋጭ ፋይናንስ። ስራዎችን ይፍጠሩ፣ ማህበረሰቦችን ይቅረጹ እና ጠንካራ መሰረት ይጣሉ።",
      a14:"ጥንካሬን ወደ እያንዳንዱ ፕሮጀክት ቀላቅሉባት ለኢትዮጵያ የግንባታ ፍላጎቶች የተገነቡ አስተማማኝ የኮንክሪት ማቀነባበሪያዎች። ለፍጥነት፣ ወጥነት እና የረዥም ጊዜ የመቆየት ምህንድስና። ለኮንትራክተሮች፣ ለህብረት ስራ ማህበራት እና ለአነስተኛ ደረጃ ግንበኞች ተስማሚ። በልበ ሙሉነት ለመለካት የሚያግዝ ተመጣጣኝ ፋይናንስ።",
      a15:"ለፈጣን ፣ ተከታታይ እና ንፅህና ውጤቶች አውቶማቲክ ኢንጄራ ሰሪዎች። ለቤት ሥራ ፈጣሪዎች፣ ለካፌዎች እና ለኅብረት ሥራ ማህበራት የተነደፈ። ጊዜ ይቆጥቡ፣ ብክነትን ይቀንሱ እና የኢንጄራ ምርትን ያሳድጉ። የምግብ ፍላጎትን ወደ ትርፍ ለመቀየር ተመጣጣኝ ፋይናንስ።",
      a16:"ስኬት በእያንዳንዱ ስፌት ውስጥ ስፌት ለጀማሪዎች፣ የህብረት ስራ ማህበራት እና ለፈጠራዎች አስተማማኝ የልብስ ስፌት ማሽኖች። ለፍጥነት ፣ ለትክክለኛነት እና ለረጅም ጊዜ አፈፃፀም የተሰራ። ለፋሽን፣ ልብስ ስፌት እና ቤት-ተኮር ንግዶች ፍጹም። በቀላሉ ለማስጀመር ወይም ለማስፋት የሚረዳዎ ተደራሽ ፋይናንስ።",
      a17:"ለዕደ-ጥበብ ባለሙያዎች፣ ግንበኞች እና ጅማሪዎች ራዕይዎን በትክክለኛ አስፈላጊ የእንጨት ሥራ ይሠሩ። ለትክክለኛነት፣ ለጥንካሬ እና ለፈጠራ ነፃነት የተነደፈ። ለቤት ዕቃዎች ማምረቻ፣ ለካቢኔ ዕቃዎች እና ለብጁ ዲዛይን ፍጹም። ንግድዎን በድፍረት እንዲቀርጹ ለማገዝ ተለዋዋጭ ፋይናንስ።",
      a18:"ቆሻሻን ለኢትዮጵያ የግብርና እና ማሸጊያ ዘርፎች የተነደፉ ለሀብት ኢኮ ተስማሚ የእንቁላል ትሪ ማሽኖችን ይለውጡ። ለቅልጥፍና፣ ለዘላቂነት እና ለከፍተኛ መጠን ውፅዓት የተሰራ። ለዶሮ እርባታ፣ የህብረት ስራ ማህበራት እና እንደገና ጥቅም ላይ የሚውሉ ጅምሮች ተስማሚ። በራስ መተማመን እና ዓላማ ምርትዎን ለማስጀመር ወይም ለማስፋት የሚረዳ ተለዋዋጭ ፋይናንስ አለ።",
      a19:"ከእያንዳንዱ አድማ ጋር ጥንካሬን ይፍጠሩ ትክክለኛነት-የምህንድስና የጥፍር ማምረቻ ማሽኖች ለኢትዮጵያ ግንበኞች፣ አምራቾች እና ስራ ፈጣሪዎች። ለከፍተኛ ጥራት እና ለኢንዱስትሪ ደረጃ ዘላቂነት የተሰራ። ለቤት ዕቃዎች ማምረቻ, ግንባታ, ማሸግ እና የብረታ ብረት ስራዎች ተስማሚ. ንግድዎን ከፍ ለማድረግ እና ስኬትን በልበ ሙሉነት ለመምታት የሚያስችል ተለዋዋጭ ፋይናንስ ይገኛል።",
      a20:"በእያንዳንዱ ማሰሮ ትርፉን መፍጨት ለኢትዮጵያ ምግብ አምራቾች፣ ህብረት ስራ ማህበራት እና ጀማሪዎች የተሰሩ ከፍተኛ አፈጻጸም ያላቸው የኦቾሎኒ ቅቤ ማሽኖች። ከኦቾሎኒ፣ ለውዝ፣ ሰሊጥ እና ሌሎች በዘይት የበለጸጉ ዘሮች ወጥ የሆነ ወጥ የሆነ ምርት ለማግኘት የተነደፈ። ለችርቻሮ መሸጫ ሱቆች፣ የቅመማ ቅመም አቅራቢዎች እና ለአነስተኛ ደረጃ ማምረቻዎች ተስማሚ። የሚበረክት አይዝጌ ብረት ግንባታ፣ ለማፅዳት ቀላል የሆነ ዲዛይን፣ እና ተለዋዋጭ የፋይናንስ አማራጮች በራስ መተማመን እና ቅልጥፍና ባለው ጥሬ ዕቃዎችን ወደ ገበያ ዝግጁ ምርቶች እንዲቀይሩ ያግዝዎታል።",
      a22:"ለኢትዮጵያ የተለያዩ የሃይል ፍላጎቶች የተገነቡ አስተማማኝ ጀነሬተሮች - ከትናንሽ ሱቆች እስከ ትላልቅ ስራዎች። ዳቦ መጋገሪያ፣ የግንባታ ቦታ ወይም የርቀት እርሻ እያስኬዱ ከሆነ የእኛ ማመንጫዎች ፍርግርግ በማይሰራበት ጊዜ ንግድዎን እንዲንቀሳቀስ ያደርጋሉ።",
      a21:"ለኢትዮጵያ እያደገ ለሚሄደው የምግብ ኢንዱስትሪ የተነደፉ ፕሮፌሽናል ደረጃ ያላቸው የዳቦ መጋገሪያ ማሽኖች ወደ ላይ ይነሱ። ዳቦ፣ መጋገሪያ ወይም እንጀራ እየጋገርክ ከሆነ ማሽኖቻችን ወጥ የሆነ ውጤት፣ ከፍተኛ ምርት እና ቀላል አሰራር ያቀርባሉ። ከዳውድ ማደባለቅ እስከ መደርደሪያ ምድጃዎች እና ማረሚያዎች እያንዳንዱ ክፍል ለጥንካሬ፣ ለንፅህና እና ለኃይል ቆጣቢነት ተገንብቷል። ለጀማሪዎች፣ ለኅብረት ሥራ ማኅበራት እና ለዳቦ መጋገሪያዎች በማስፋፋት ላይ ያሉ መጋገሪያዎች ጥራትን ሳይጎዳ ምርትን ለማሳደግ ተስማሚ።",
      a23:"በጅምላ ለማምረት የፕላስቲክ የቤት እቃዎች ትክክለኛ-ምህንድስና ማሽኖችን ቅረጽ። በፍጥነት፣ በትክክለኛነት እና በተደጋጋሚነት ምርትን ለመለካት ዝግጁ ለሆኑ አምራቾች፣ ጀማሪዎች እና የህብረት ስራ ማህበራት ተስማሚ።",
      a24:"የመጠጥ ብራንድ፣ የማሸጊያ ኢምፓየር ወይም የአቅርቦት ሰንሰለት ነፃነትን ለመገንባት የእርስዎ መግቢያ ነው። የኛ የPET ምት የሚቀርጸው ስርዓታችን የፕላስቲክ ቅድመ ቅርጾችን ለውሃ፣ ጭማቂ ወይም ካርቦናዊ መጠጦች ዝግጁ ወደ ክሪስታል-ግልጽ ጠርሙሶች ይቀይራል።",
      a25:"ማጽናኛን ይገንቡ. ትርፍ ይገንቡ። ይህ ማሽን ፍራሾችን፣ ሶፋዎችን፣ የኢንሱሌሽን ፓነሎችን፣ የማሸጊያ ትራስን እና የትርፍ ህዳጎችን ይሰራል። ለመለካት ዝግጁ ለሆኑ ኢትዮጵያውያን አምራቾች የተነደፈው የአረፋ ማምረቻ ስርዓታችን የኬሚካል ትክክለኛነትን ከኢንዱስትሪ ጡንቻ ጋር ያጣምራል።",
      a26:"ሃሳቦችን ወደ እውነታ አትም - ንብርብር በንብርብር ይህ አታሚ ብቻ አይደለም - በዴስክቶፕዎ ላይ ያለ ፋብሪካ ነው። የእኛ የኢንዱስትሪ ደረጃ 3D ማተሚያ ማሽነሪዎች ዲጂታል ዲዛይኖችን ፕላስቲክን፣ ሙጫ ወይም ብረትን በመጠቀም ወደ ተጨባጭ ነገሮች ይለውጣሉ። ክፍሎችን በፕሮቶታይፕ እየሠራህ፣ እየሠራህ የምትሠራ መሣሪያዎች ወይም የምርት መስመር እየጀመርክ፣ ይህ ማሽን በቅርጽ፣ ፍጥነት እና ትክክለኛነት ላይ ሙሉ ቁጥጥር ይሰጥሃል።",
      a27:"የእጅ ሥራ ብርሃን. ልኬት ማምረት. በእጅ ከተሠሩ ባች በላይ ለሚፈልጉ አምራቾች የተገነባው ይህ ማሽን ሻማ ለመሥራት ወጥነት፣ ድምጽ እና የንድፍ ተለዋዋጭነትን ያመጣል። ሆቴሎችን፣ የሀይማኖት ማእከላትን ወይም የችርቻሮ መደርደሪያን እያቀረቡ፣ ጥራቱን ሳይጎዳ ፍላጎትን ለማሟላት ያግዝዎታል።",
      a28:"ይህ ማሽን የእርስዎን ንድፎች በጨርቃ ጨርቅ፣ በወረቀት፣ በፕላስቲክ እና በሌሎችም ነገሮች ላይ ያመጣል። የምርት ስም ያላቸው ቲሸርቶችን፣ ማሸጊያዎችን ወይም የማስተዋወቂያ ቁሳቁሶችን እያመረትክ ቢሆንም፣ የስክሪን ማተሚያ በቀለም፣ አቀማመጥ እና ተደጋጋሚነት ላይ ሙሉ ቁጥጥር ይሰጥሃል።",
      a29:"ይህ ማሽን ጠንካራ የኒሎን ዚፐሮች ከጥሬ ዕቃዎች ይሠራል. ዚፐሮች በልብስ, ቦርሳዎች, ድንኳኖች እና ሌሎች ምርቶች ውስጥ ያገለግላሉ. ፈጣን፣ አስተማማኝ እና መጠነ ሰፊ ምርት ለሚፈልጉ ፋብሪካዎች የተሰራ ነው። ማሽኑ በአንድ ለስላሳ ሂደት ውስጥ ብዙ ደረጃዎችን ያከናውናል.",
      a30:"እንኳን ወደ ኤማዝ አስመጪ እና ላኪ PLC ይፋዊ ብሎግ-ኢኖቬሽን ተፅእኖን የሚያሟላ። ይህ ቦታ ተልእኳችንን የሚያራምዱ ሀሳቦችን ፣ ታሪኮችን እና እውቀቶችን ለመለዋወጥ የተነደፈ ነው፡ አስፈላጊ ማሽነሪዎችን ለኢትዮጵያ ስራ ፈጣሪዎች፣ ገበሬዎች እና ግንበኞች ተደራሽ ማድረግ። የምንሳተፍባቸው ኢኮኖሚያዊ እንቅስቃሴዎች፡-",
      a31:"ግብርና",
      a32:"ኤማዝ ለኢትዮጵያውያን ገበሬዎች ለአካባቢው የግብርና ፍላጎቶች የተነደፉ ዘላቂ እና ለመሬት አቀማመጥ ዝግጁ የሆኑ ትራክተሮችን ያበረታታል።",
      a33:"ምግብ ማቀነባበሪያ",
      a34:"ኤማዝ የኢትዮጵያን የምግብ ዘርፍ ለአነስተኛ አምራቾች በተዘጋጁ ቀልጣፋና ንጽህና ማቀነባበሪያ ማሽነሪዎችን ይደግፋል።",
      a35:"ግንባታ",
      a36:"ኤማዝ ኢትዮጵያ እያደገች ላላት የመሠረተ ልማት ፍላጎቶች አስተማማኝ የግንባታ ቁሳቁሶችን እና ቁሳቁሶችን አቀረበ።",
      a37:"ማምረት",
      a38:"ኤማዝ ለኢትዮጵያ ሰሪዎች ለጡብ ሥራ፣ ለእንጨት ሥራ፣ ለስፌት እና ለሌሎችም ማሽነሪዎችን ያስታጥቃቸዋል—ለትክክለኛ እና ዘላቂነት።",
      a39:"ሎጂስቲክስ",
      a40:"ኤማዝ በመላው ኢትዮጵያ አስፈላጊ የሆኑ ማሽኖችን በፍጥነት፣ደህንነቱ የተጠበቀ እና አስተማማኝ አቅርቦትን ያመቻቻል።",
      a41:"ጨርቃ ጨርቅ እና ልብስ",
      a42:"ኤማዝ ለኢትዮጵያ ፋሽን ጅምር ጀማሪዎች፣ የህብረት ስራ ማህበራት እና ቤት ተኮር ፈጣሪዎች ከፍተኛ አፈጻጸም ያላቸውን የልብስ ስፌት ማሽኖች ያቀርባል።"

    }
  }
  
  const languageselector=document.querySelector("select")
  let a1=document.getElementById("a1")
  let a2=document.getElementById("a2")
  let a3=document.getElementById("a3")
  let a5=document.getElementById("a5")
  let a6=document.getElementById("a6")
  let a7=document.getElementById("a7")
  let a8=document.getElementById("a8")
  let a9=document.getElementById("a9")
  let a10=document.getElementById("a10")
  let a12=document.getElementById("a12")
  let a13=document.getElementById("a13")
  let a14=document.getElementById("a14")
  let a15=document.getElementById("a15")
  let a16=document.getElementById("a16")
  let a17=document.getElementById("a17")
  let a18=document.getElementById("a18")
  let a19=document.getElementById("a19")
  let a20=document.getElementById("a20")
  let a21=document.getElementById("a21")
  let a22=document.getElementById("a22")
  let a23=document.getElementById("a23")
  let a24=document.getElementById("a24")
  let a25=document.getElementById("a25")
  let a26=document.getElementById("a26")
  let a27=document.getElementById("a27")
  let a28=document.getElementById("a28")
  let a29=document.getElementById("a29")
  let blog_text=document.getElementById("blog_text")
  let a31=document.getElementById("a31")
  let a32=document.getElementById("a32")
  let a33=document.getElementById("a33")
  let a34=document.getElementById("a34")
  let a35=document.getElementById("a35")
  let a36=document.getElementById("a36")
  let a37=document.getElementById("a37")
  let a38=document.getElementById("a38")
  let a39=document.getElementById("a39")
  let a40=document.getElementById("a40")
  let a41=document.getElementById("a41")
  let a42=document.getElementById("a42")
 languageselector.addEventListener("change",( event)=>{
  setLanguage(event.target.value)
 })
const setLanguage=(language)=>{
  if(language=="english"){
    a1.innerText=translations.english.a1;
    a2.innerText=translations.english.a2;
    a3.innerText=translations.english.a3;
    a5.innerText=translations.english.a5;
    a6.innerText=translations.english.a6;
    a7.innerText=translations.english.a7;
    a8.innerText=translations.english.a8;
    a9.innerText=translations.english.a9;
    a10.innerText=translations.english.a10;
    a12.innerText=translations.english.a12;
    a13.innerText=translations.english.a13;
    a14.innerText=translations.english.a14;
    a15.innerText=translations.english.a15;
    a16.innerText=translations.english.a16;
    a17.innerText=translations.english.a17;
    a18.innerText=translations.english.a18;
    a19.innerText=translations.english.a19;
    a20.innerText=translations.english.a20;
    a21.innerText=translations.english.a21;
    a22.innerText=translations.english.a22;
    a23.innerText=translations.english.a23;
    a24.innerText=translations.english.a24;
    a25.innerText=translations.english.a25;
    a26.innerText=translations.english.a26;
    a27.innerText=translations.english.a27;
    a28.innerText=translations.english.a28;
    a29.innerText=translations.english.a29;
    blog_text.innerText=translations.english.blog_text;
    a31.innerText=translations.english.a31;
    a32.innerText=translations.english.a32;
    a33.innerText=translations.english.a33;
    a34.innerText=translations.english.a34;
    a35.innerText=translations.english.a35;
    a36.innerText=translations.english.a36;
    a37.innerText=translations.english.a37;
    a38.innerText=translations.english.a38;
    a39.innerText=translations.english.a39;
    a40.innerText=translations.english.a40;
    a41.innerText=translations.english.a41;
    a42.innerText=translations.english.a42;
  }
  else if(language=="amharic"){
    a1.innerText=translations.amharic.a1;
    a2.innerText=translations.amharic.a2;
    a3.innerText=translations.amharic.a3;
    a5.innerText=translations.amharic.a5;
    a6.innerText=translations.amharic.a6;
    a7.innerText=translations.amharic.a7;
    a8.innerText=translations.amharic.a8;
    a9.innerText=translations.amharic.a9;
    a10.innerText=translations.amharic.a10;
    a12.innerText=translations.amharic.a12;
    a13.innerText=translations.amharic.a13;
    a14.innerText=translations.amharic.a14;
    a15.innerText=translations.amharic.a15;
    a16.innerText=translations.amharic.a16;
    a17.innerText=translations.amharic.a17;
    a18.innerText=translations.amharic.a18;
    a19.innerText=translations.amharic.a19;
    a20.innerText=translations.amharic.a20;
    a21.innerText=translations.amharic.a21;
    a22.innerText=translations.amharic.a22;
    a23.innerText=translations.amharic.a23;
    a24.innerText=translations.amharic.a24;
    a25.innerText=translations.amharic.a25;
    a26.innerText=translations.amharic.a26;
    a27.innerText=translations.amharic.a27;
    a28.innerText=translations.amharic.a28;
    a29.innerText=translations.amharic.a29;
    blog_text.innerText=translations.amharic.blog_text;
    a31.innerText=translations.amharic.a31;
    a32.innerText=translations.amharic.a32;
    a33.innerText=translations.amharic.a33;
    a34.innerText=translations.amharic.a34;
    a35.innerText=translations.amharic.a35;
    a36.innerText=translations.amharic.a36;
    a37.innerText=translations.amharic.a37;
    a38.innerText=translations.amharic.a38;
    a39.innerText=translations.amharic.a39;
    a40.innerText=translations.amharic.a40;
    a41.innerText=translations.amharic.a41;
    a42.innerText=translations.amharic.a42; 
  }
}
  