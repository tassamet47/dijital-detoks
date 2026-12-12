// Dijital Detoks — içerik dosyası
// Görevleri, yansıma sorularını ve ipuçlarını buradan düzenleyebilirsin.
// Not: İlk 30 görevin sırası eski sürümle aynı kalmalı (eski kayıtlar bu sıraya göre okunur).

// t: görev, d: açıklama, et: kolay versiyon, ed: kolay versiyon açıklaması
const TASKS = [
  {t:"Yemekte telefonu başka odada bırak", d:"Öğünlerinden en az birini telefonunu başka bir odaya koyarak sadece yemeğine odaklanıp geçir.", et:"İlk 5 dakika telefonsuz ye", ed:"Yemeğe oturduğun ilk 5 dakika boyunca telefonuna hiç dokunma."},
  {t:"Sabah ilk 30 dakika ekransız uyan", d:"Uyandıktan sonraki ilk yarım saatte bildirimlere veya sosyal medyaya bakmadan güne başla.", et:"Sabah ilk 10 dakika telefona bakma", ed:"Gözlerini açtıktan sonra en az 10 dakika telefonu eline alma."},
  {t:"Uyumadan 45 dakika önce ekranı kapat", d:"Yatağa girmeden 45 dakika önce telefonu şarja takıp kitap veya sakin bir müzikle dinlen.", et:"Uyumadan 15 dakika önce ekranı bırak", ed:"Uyku öncesi son 15 dakikayı ekransız geçir."},
  {t:"Gereksiz 5 uygulamanın bildirimini kapat", d:"Ayarlar'a girip seni gereksiz yere bölen en az 5 uygulamanın bildirim iznini kapat.", et:"1 uygulamanın bildirimini kapat", ed:"Seni en çok dağıtan tek bir uygulamanın bildirimlerini sustur."},
  {t:"1 saat boyunca telefonu 'Rahatsız Etme'ye al", d:"Çalışırken veya dinlenirken 1 saat kesintisiz odaklanmak için Rahatsız Etme modunu aç.", et:"20 dakika 'Rahatsız Etme' modunu aç", ed:"Kısa bir iş veya okuma süresince bildirimleri 20 dakika durdur."},
  {t:"Tuvalete ve banyoya telefon götürme", d:"Gün boyunca tuvalet ve banyoya girerken telefonunu dışarıda bırak.", et:"Sabah banyoya telefonsuz gir", ed:"En azından günün ilk yarısında banyoya telefon götürme."},
  {t:"Sosyal medya olmadan bir yürüyüş yap", d:"Kulaklık veya ekran olmadan 20 dakika dışarıda yürüyüp çevreni gözlemle.", et:"10 dakika telefonsuz hava al", ed:"Kapının önüne çık veya balkonda 10 dakika ekransız nefes al."},
  {t:"Ana ekrandaki dikkat dağıtıcı uygulamaları klasöre taşı", d:"Sosyal medya ve oyun ikonlarını ilk sayfadan kaldırıp ikinci sayfadaki bir klasöre gizle.", et:"En çok açtığın 1 uygulamayı ana ekrandan kaldır", ed:"El alışkanlığıyla tıkladığın bir uygulamayı arka sayfaya taşı."},
  {t:"Bir sohbeti mesaj yerine sesle veya yüz yüze yap", d:"Uzun uzun yazışmak yerine sevdiğin birini ara ya da yanında biriyle sohbet et.", et:"5 dakika mesajlaşmaya ara ver", ed:"Bir sohbette hemen yanıt vermek yerine kısa bir mola ver."},
  {t:"Telefonunu siyah-beyaz (gri tonlama) moda al", d:"Renklerin cazibesini azaltmak için 2 saatliğine ekranı gri tonlamaya çevir.", et:"30 dakika gri tonlama dene", ed:"Ekranı yarım saatliğine siyah-beyaz yapıp farkı gözlemle."},
  {t:"Çay veya kahve molasını ekransız iç", d:"İçeceğini yudumlarken video izleme veya akış kaydırma; sadece tadına odaklan.", et:"İlk 5 yudumu telefonsuz iç", ed:"Kahveni veya çayını içerken ilk birkaç dakika telefona bakma."},
  {t:"Kullanmadığın 3 uygulamayı sil", d:"Telefonunda yer kaplayan ve son 1 aydır işine yaramayan 3 uygulamayı kaldır.", et:"1 gereksiz uygulamayı sil", ed:"Artık kullanmadığın tek bir uygulamayı silerek dijital alan aç."},
  {t:"Yatak odası dışında şarj et", d:"Gece telefonunu yatak odanın dışında bir prizde şarj et, alarm için saat kullan.", et:"Telefonu yatağından 2 metre uzağa koy", ed:"Gece yatarken telefonunu uzanamayacağın bir masaya bırak."},
  {t:"Takip ettiğin 10 hesabı gözden geçir", d:"Sana iyi hissettirmeyen veya sürekli tüketim tetikleyen 10 hesabı takipten çık.", et:"3 hesabı sessize al veya takipten çık", ed:"Akışını sakinleştirmek için 3 hesabı sessize al."},
  {t:"Toplu taşımada veya beklerken ekrana bakma", d:"Sıra beklerken veya yolculukta telefon çıkarmak yerine etrafı izle ya da düşün.", et:"Bugün bir bekleme anında telefon çıkarma", ed:"Kısa bir bekleme süresini cebindeki telefona uzanmadan geçir."},
  {t:"Bir hobine 30 dakika ekransız zaman ayır", d:"Çizim, yemek, enstrüman, bitki bakımı veya bulmaca gibi fiziksel bir uğraşa odaklan.", et:"10 dakika ellerinle bir şey yap", ed:"Kısa bir süre kağıt-kalem veya fiziksel bir uğraşla ilgilen."},
  {t:"E-posta ve mesaj kutunu tek bir saatte kontrol et", d:"Sürekli yenilemek yerine öğleden sonra belirlediğin tek bir 15 dakikada yanıtla.", et:"2 saat boyunca mesaj kutunu açma", ed:"İki saatlik bir blokta sadece acil aramalara açık kal."},
  {t:"Akşam yemeğinden sonra 'dijital gün batımı' yap", d:"Akşam 21.00'den sonra iş ve haber akışlarına bakmayı tamamen bırak.", et:"22.00'den sonra haber ve sosyal medyayı kapat", ed:"Gece saatlerinde gündem ve sosyal medya akışından uzak dur."},
  {t:"Fiziksel bir deftere 3 cümle yaz", d:"Not uygulaması yerine kağıt ve kalemle günün nasıl geçtiğini veya planını yaz.", et:"Kağıda tek bir hatırlatma yaz", ed:"Bugünkü bir işini telefon yerine küçük bir kağıda not al."},
  {t:"Otomatik video oynatmayı kapat", d:"Kullandığın sosyal medya ve video uygulamalarında otomatik oynatma ayarını kapat.", et:"1 uygulamada otomatik oynatmayı kapat", ed:"En çok video izlediğin uygulamada otomatik geçişi durdur."},
  {t:"Arkadaş buluşmasında telefonları masaya koyma", d:"Biriyle sohbet ederken telefonunu çantanda veya cebinde tut.", et:"Sohbetin ilk 15 dakikasında telefonu kaldırma", ed:"Karşındaki kişiyle konuşurken telefonunu ters çevirip kenara koy."},
  {t:"Ekran süresi istatistiklerini incele ve sınır koy", d:"Telefonunun ekran süresi menüsüne bakıp en çok vakit alan uygulamaya günlük sınır ekle.", et:"Bugünkü ekran sürene sadece göz at", ed:"Farkındalık için en çok hangi uygulamada vakit geçirdiğine bak."},
  {t:"Kısa video (Reels/Shorts) izlemeden 1 gün geçir", d:"Bugün boyunca sonsuz kaydırmalı kısa video akışlarına hiç girme.", et:"Akşama kadar kısa video izleme", ed:"Günün büyük bölümünde kısa video sekmesini açmadan dur."},
  {t:"Gözlerini 20-20-20 kuralıyla dinlendir", d:"Bilgisayar veya telefon başında her 20 dakikada bir 20 saniye uzağa bak.", et:"Şimdi 1 dakika gözlerini dinlendir", ed:"Ekrandan başını kaldırıp pencereden uzağa veya yeşilliğe bak."},
  {t:"Bir kitaptan en az 15 sayfa oku", d:"Dijital makaleler yerine basılı bir kitaptan veya dergiden 15 sayfa oku.", et:"Basılı bir şeyden 5 sayfa oku", ed:"Telefonu kenara koyup elindeki kitaptan 5 sayfa ilerle."},
  {t:"Gereksiz WhatsApp/sohbet gruplarını sessize al", d:"Sürekli bildirim atan aktif grupları 1 yıl veya süresiz sessize al.", et:"1 sohbet grubunu sessize al", ed:"Bugün seni en çok bölen sohbet grubunu sessize çek."},
  {t:"Güneş ışığında telefonsuz 15 dakika otur", d:"Gün içinde açık havada veya pencere kenarında sadece ışığı hissederek dinlen.", et:"5 dakika pencere kenarında mola ver", ed:"Telefonu masada bırakıp 5 dakika dışarıyı seyret."},
  {t:"Telefonunu başka odada bırakıp film veya dizi izle", d:"İkinci ekran alışkanlığını kırmak için izlerken elinde telefon tutma.", et:"Bir videoyu telefonuna bakmadan izle", ed:"İzlediğin içeriğe odaklan, yan sekmede başka şeye geçme."},
  {t:"Hafta sonu sabahını tamamen çevrimdışı geçir", d:"Öğlene kadar Wi-Fi ve mobil veriyi kapatıp kendi temponda bir sabah yaşa.", et:"2 saatliğine interneti kapat", ed:"Günün uygun bir vaktinde 2 saat çevrimdışı kalmayı dene."},
  {t:"Detoks deneyimini değerlendir", d:"Bugün 1 saat tamamen ekransız kal ve şimdiye kadar sana en iyi gelen alışkanlığı not et.", et:"Kendine en iyi gelen 1 kuralı seç", ed:"Bundan sonra sürdürmek istediğin tek bir dijital detoks kuralını yaz."},
  // ---- Yeni görevler ----
  {t:"Telefon kilit ekranına bir soru koy", d:"Kilit ekranı duvar kâğıdını 'Gerçekten şimdi mi?' gibi bir soruyla değiştir; her açışta bir an dur.", et:"Bildirim önizlemelerini kapat", ed:"Kilit ekranında mesaj içeriklerinin görünmesini kapat; merakla açma azalır."},
  {t:"Sosyal medyadan bir gün tamamen çıkış yap", d:"Sosyal medya uygulamalarından çıkış yap; girmek için her seferinde şifre yazmak zorunda kal.", et:"En çok kullandığın uygulamadan çıkış yap", ed:"Tek bir uygulamadan çıkış yaparak otomatik girişi engelle."},
  {t:"Ekranlı alarm yerine sessiz uyan", d:"Alarmı çaldığında kapat ve telefonu sabah rutinin bitene kadar eline alma.", et:"Alarmdan sonra 5 dakika telefona dokunma", ed:"Alarmı kapattıktan sonra 5 dakika boyunca başka hiçbir şeye bakma."},
  {t:"Bir saat boyunca bilgisayarda tek sekmeyle çalış", d:"Tarayıcıda yalnızca işinle ilgili tek bir sekme açık kalsın; diğerlerini kapat.", et:"20 dakika tek sekmeyle çalış", ed:"Kısa bir iş için yalnızca bir sekme açık tut."},
  {t:"Telefonsuz bir alışveriş ya da ayak işi yap", d:"Markete veya kısa bir işe telefonunu evde bırakarak git.", et:"Kısa bir yürüyüşe telefonsuz çık", ed:"5–10 dakikalık bir yürüyüşte telefonunu evde bırak."},
  {t:"Uygulamalara günlük süre sınırı koy", d:"En çok vakit geçirdiğin 2 uygulamaya günlük 30 dakikalık sınır tanımla.", et:"Tek bir uygulamaya sınır koy", ed:"Seni en çok tutan uygulamaya günlük bir süre sınırı ekle."},
  {t:"Bugün hiçbir şeyi fotoğraflama, sadece yaşa", d:"Güzel bir an gördüğünde telefonu çıkarmak yerine onu sadece gözlerinle kaydet.", et:"Bir anı fotoğraflamadan izle", ed:"Bugün en az bir kez fotoğraf çekmek yerine sadece seyret."},
  {t:"Sabah planını kağıda yap", d:"Günün yapılacaklarını telefona bakmadan bir kâğıda yaz ve gün boyu onu kullan.", et:"Günün en önemli 1 işini kağıda yaz", ed:"Telefonu açmadan önce bugünkü tek önemli işini belirle."},
  {t:"Biriyle göz göze, telefonsuz 20 dakika konuş", d:"Ailenden ya da arkadaşlarından biriyle telefonsuz, kesintisiz bir sohbet yap.", et:"5 dakika telefonsuz sohbet et", ed:"Yanındaki biriyle kısa ama tam dikkatle konuş."},
  {t:"Haber uygulamalarını bir gün açma", d:"Gündemi bugün takip etme; önemli bir şey olursa zaten sana ulaşacak.", et:"Haberlere yalnızca bir kez bak", ed:"Gün içinde haberlere tek bir sefer, sınırlı süre bak."},
  {t:"Telefonu bir çekmeceye koyarak çalış", d:"Odaklanman gereken bir işte telefonu görünmeyecek şekilde çekmeceye ya da çantaya koy.", et:"Telefonu ters çevir ve uzağa koy", ed:"Çalışırken telefonu ekranı aşağı bakacak şekilde kol mesafesinin dışına koy."},
  {t:"Bir oyunu ya da zaman öldüren uygulamayı sil", d:"Boş anlarda elinin otomatik gittiği bir oyunu ya da uygulamayı telefonundan kaldır.", et:"O uygulamayı bir klasörün en arkasına sakla", ed:"Silmeye hazır değilsen, ulaşmayı zorlaştırmak için gizle."},
  {t:"Yemekten sonra 15 dakika ekransız dinlen", d:"Öğle ya da akşam yemeğinden sonra telefona uzanmadan kısa bir mola ver.", et:"Yemekten sonra 5 dakika ekransız otur", ed:"Yemeğin ardından birkaç dakika sadece dinlen."},
  {t:"Bildirim özetini ya da odak modunu kur", d:"Bildirimleri günde 2–3 kez toplu gelecek şekilde ayarla ya da bir 'İş' odak modu oluştur.", et:"Bir uygulamanın bildirimlerini 'sessiz teslim' yap", ed:"Bildirimler gelsin ama ses ve titreşimle seni bölmesin."},
  {t:"Ekransız bir akşam etkinliği planla", d:"Kutu oyunu, yemek yapma, yürüyüş ya da bulmaca gibi ekransız bir akşam geçir.", et:"Akşam 30 dakika ekransız bir şey yap", ed:"Akşamın yarım saatini ekransız bir uğraşa ayır."},
  {t:"Uyku öncesi 10 dakika esneme ya da nefes yap", d:"Yatmadan önce ekran yerine hafif esneme veya nefes egzersiziyle gevşe.", et:"Yatmadan önce 2 dakika derin nefes al", ed:"Telefonu bırakıp yatakta yavaşça 10 derin nefes al."},
  {t:"Bugün 'sadece bakacağım' demeyi yakala", d:"Telefona uzandığın her an kendine 'Neden açıyorum?' diye sor; cevap yoksa bırak.", et:"3 kez telefona uzanmadan önce dur", ed:"Gün içinde en az üç kez telefonu açmadan önce bir an dur ve sor."},
  {t:"Dijital düzenleme: fotoğraf ve dosya temizliği", d:"Ekrana bakarak geçireceğin 15 dakikayı gereksiz ekran görüntülerini ve dosyaları silmeye ayır.", et:"10 gereksiz ekran görüntüsünü sil", ed:"Galeride biriken ekran görüntülerinden 10 tanesini temizle."}
];

// Akşam yansıması soruları
const REFLECTIONS = [
  "Bugün telefona en çok hangi anlarda uzandın?",
  "Ekransız geçirdiğin anlardan hangisi sana en iyi geldi?",
  "Bugün telefon yerine neye vakit ayırdın?",
  "Telefonu elinden bıraktığında ne hissettin?",
  "Bugün hangi bildirim seni gereksiz yere böldü?",
  "Sıkıldığında telefon yerine ne yapabilirdin?",
  "Bugün kimseyle telefonsuz, gerçekten sohbet ettin mi?",
  "Kaydırırken geçen zamanı fark ettiğin bir an oldu mu?",
  "Yarın ekranı azaltmak için tek bir şey değiştirecek olsan ne olurdu?",
  "Bugün seni en çok dinlendiren şey neydi?",
  "Telefonsuz kaldığında aklına neler geldi?",
  "Bugün hangi uygulama sana zaman kazandırdı, hangisi kaybettirdi?",
  "Uyumadan önce ekrana bakmasaydın akşamın nasıl farklı olurdu?",
  "Bugün kendinle gurur duyduğun küçük bir an neydi?",
  "Telefonu kontrol etme isteği geldiğinde gerçekte neye ihtiyacın vardı?",
  "Bugün etrafında ilk kez fark ettiğin bir şey oldu mu?",
  "Hangi saatler telefonsuz geçince günün daha verimli oldu?",
  "Bugün birine mesaj yerine sesle ulaşsan ne değişirdi?",
  "Detoks yolculuğunda şimdiye kadar en çok neyi değiştirdin?",
  "Bugün kendine nasıl bir iyilik yaptın?"
];

// "Biliyor muydun?" ipuçları
const TIPS = [
  "Telefonun sadece masada durması bile dikkati böler. Başka odaya koymak odaklanmayı belirgin şekilde artırır.",
  "Bir bildirim seni böldüğünde işe tam olarak dönmen dakikalar sürebilir. Bildirimleri toplu almak bu kaybı azaltır.",
  "Gri tonlama, uygulamaların renkli 'ödül' etkisini zayıflatır; birçok kişi ekrana daha az uzandığını fark eder.",
  "Uyumadan önceki ekran ışığı ve içerik, uykuya dalmayı zorlaştırabilir. Son yarım saat ekransız kalmak iyi bir başlangıç.",
  "Sonsuz kaydırma bilinçli olarak 'durma noktası' olmadan tasarlanır. Süre sınırları bu noktayı sana geri verir.",
  "Telefona uzanma isteği genellikle bir dalga gibidir: 1–2 dakika beklersen çoğu zaman kendiliğinden geçer.",
  "Sıkılmak beyin için kötü değil. Boş anlar, yaratıcı fikirlerin ve dinlenmenin ortaya çıktığı zamanlardır.",
  "Uygulamayı ana ekrandan kaldırmak, açmak için gereken tek bir ekstra adım bile kullanımı azaltabilir.",
  "Yüz yüze sohbette masadaki telefon, konuşmanın derinliğini ve yakınlık hissini azaltabilir.",
  "Ekran süreni ölçmek, onu azaltmanın ilk adımıdır. Ne ölçülürse o fark edilir.",
  "Gözlerin için 20-20-20 kuralı: her 20 dakikada bir, 20 saniye boyunca 6 metre uzağa bak.",
  "Sabah ilk iş telefona bakmak, günün gündemini başkalarının belirlemesine izin vermek demektir.",
  "Alışkanlıklar 'tetikleyici → davranış → ödül' döngüsüyle çalışır. Tetikleyiciyi (bildirim, görünür ikon) kaldırmak en kolay yoldur.",
  "Doğada geçirilen kısa süreler bile zihinsel yorgunluğu azaltır. Telefonsuz kısa bir yürüyüş bile fark yaratır.",
  "Küçük ama her gün yapılan değişiklikler, büyük ama tek seferlik kararlardan daha kalıcıdır."
];

// Ruh hali ölçeği (akşam yansıması)
const MOODS = [["😣","Zor"],["😕","Yorgun"],["😐","İdare eder"],["🙂","İyi"],["😄","Harika"]];

// Odak süresi seçenekleri (dakika)
const FOCUS_STEP = [5,10,15];
const FOCUS_FREE = [5,10,15,25,45];

// Günlük ekran süresi hedefi seçenekleri (dakika)
const GOALS = [[120,"2 sa"],[180,"3 sa"],[240,"4 sa"],[300,"5 sa"]];
