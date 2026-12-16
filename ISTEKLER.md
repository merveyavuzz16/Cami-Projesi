# Cami Bakım ve Arıza Talep Takibi — İstekler
 
## Amaç
İlçe müftülüğündeki personel, camilerden gelen bakım ve arıza taleplerini telefon notları ve kâğıt listeler yerine tek bir sayfadan girip takip etsin.
 
## Kullanıcı hikâyeleri ve kabul ölçütleri
 
### Hikâye 1 — Talep girme
Müftülük personeli olarak, bir camiden gelen arıza talebini forma girmek istiyorum; böylece talepler dağınık notlarda kaybolmaz.
- Caminin adı, mahalle, arıza türü (Elektrik, Su ve tesisat, Isıtma, Ses sistemi, Çatı ve yapı, Diğer), öncelik (Acil, Normal, Düşük) ve açıklama girilebilir.
- "Talebi ekle"ye basınca talep listeye eklenir ve form temizlenir.
 
### Hikâye 2 — Talepleri görme
Müftülük personeli olarak, girilen talepleri liste hâlinde görmek istiyorum; böylece hangi camide ne iş olduğunu bilirim.
- Her talepte cami adı, mahalle, arıza türü, öncelik ve giriş tarihi görünür.
- Acil talepler listenin en üstünde ve "Acil" etiketiyle görünür.
 
### Hikâye 3 — Durumu takip etme
Müftülük personeli olarak, bir talebi "Tamamlandı" olarak işaretlemek istiyorum; böylece bekleyen işleri ayırt ederim.
- Her talebin yanında durum değiştirme düğmesi vardır.
- Sayfanın üstünde toplam, bekleyen ve tamamlanan talep sayıları görünür.
- Listeyi "Tümü / Bekliyor / Tamamlandı" olarak süzebilirim.
 
### Hikâye 4 — Hatalı girişi önleme
Müftülük personeli olarak, eksik bilgiyle talep oluşturamamak istiyorum; böylece eksik kayıt oluşmaz.
- Cami adı, mahalle ya da arıza türü boşken "Talebi ekle"ye basılırsa talep eklenmez ve yazılı bir uyarı çıkar.
- Açıklama en fazla 300 karakterdir; kalan karakter sayısı görünür.
- Tüm alanların görünür bir etiketi vardır ve form yalnızca klavyeyle doldurulabilir.
 
## Kısıtlar
- Vite + React; JavaScript (.jsx); ek paket kullanılmaz.
- Tüm metinler Türkçe.
- Kişisel veri alınmaz (ad soyad, telefon yok). Veri hiçbir yere kaydedilmez; sayfa yenilenince silinir.
 
## Plan (onaylanmış)
- `Baslik`: sayfa başlığı ve kısa açıklama
- `OzetSayac`: toplam, bekleyen, tamamlanan sayıları
- `TalepFormu`: yeni talep formu ve uyarılar
- `TalepListesi`: taleplerin listesi
- `TalepKarti`: tek bir talebin kartı ve durum düğmesi
- `TalepFiltresi`: Tümü / Bekliyor / Tamamlandı süzgeci (Adım 4'te eklenir)
- `App`: talepleri tutar, bileşenleri bir araya getirir