import { bootstrapApplication } from '@angular/platform-browser';//angular/platform-browser-> Angular'ın tarayıcı (browser) üzerinde çalışmasını sağlayan çekirdek kütüphanesidir.
import { App } from './app/app';//'./app/app' → src/app/app.ts Yani şunu demek src klasörü içindeki app klasöründe bulunan app.ts dosyasının içindeki App sınıfını içeri al.”
import { provideAnimations } from '@angular/platform-browser/animations';//Toastr kutuları animasyonla çıkarmak için bu kütühane kullanılıyor.
import { provideHttpClient } from '@angular/common/http';//Bu satır, Angular'a HTTP istekleri yapabilmesini sağlar.
import { provideToastr } from 'ngx-toastr';//Bu satır, uygulamaya Toastr bildirimlerini kullanabilme yeteneği kazandırır.
/*
Angular, bir sınıfın (örneğin App) içine ihtiyaç duyduğu nesneleri (örneğin HttpClient, ToastrService) otomatik olarak yerleştirir.
Bu işleme Dependency Injection (Bağımlılık Enjeksiyonu) denir.

Yani:
Injection	 -->Angular'ın bir class'ın içine servisleri yerleştirmesi
Dependency -->O sınıfın dışarıdan ihtiyaç duyduğu şey
Provider   -->O servisin nasıl ve nereden geleceğini Angular’a söyleyen şey
*/
bootstrapApplication(App, //Bu kısım Angular uygulamanın başlatılırken hangi servisleri, özellikleri kullanacağını belirleyen yapı.
{
  providers: [//Uygulama başlarken kullanılacak servisleri buraya tanımla.
    provideHttpClient(),//Angular’a HTTP istekleri yapma yeteneği verir.
    provideAnimations(),//Angular’da animasyonları aktifleştirir.[ngx-toastr,Angular Material(Modal pencereler (dialog) açılırken fade, slide, scale gibi animasyonlar içerir.),CSS animasyonları]Bildirim kutuları (toast) ekranda kayarak gelir, yavaşça kapanır.Bunlar birer animasyondur.Eğer provideAnimations() olmazsa, bu görsel efektler ya çalışmaz ya da hata verir.
    provideToastr({//modülünü aktif eder ve varsayılan pozisyonu belirler.
      positionClass: 'toast-top-right' // Bildirimler sağ üst köşede çıksın.
 })
    ]
}).catch(err => console.error(err));//Eğer uygulama başlarken hata olursa, bunu konsola yazdır.
/* 
----------UYGULAMANIN MİMARİSİ:-----
1)MAİN.TS
*Yani ekranda gördüğün şey app.html’dir
*bootsrapApplication(App,appConfig) der ve uygulamayı ayağa kaldırır.

    -->bootsrapApplication:Uygulamayı başlatan fonksiyon.
    bootstrapApplication(App, appConfig) şuna benzer:
    “Angular’a diyoruz ki:
     Bu uygulamayı başlat,
     Başlangıç bileşeni olarak App’i kullan,
     Ayarları da appConfig’ten al.”

    ---><app-root>Bu, senin ana component’inin (App) HTML'deki karşılığıdır.
     Yani şunu demek gibi:
    "Buraya App component'ini yerleştir!"

    !!ÖZETLE:
      1-Senin main.ts dosyan App component’ini başlatır:
      bootstrapApplication(App, appConfig)

      2-App component’i selector tanımlar:
      @Component({
        selector: 'app-root',
        ...
      })

      3-Angular, index.html içinde bu etiketi arar:
      <body>
        <app-root></app-root>
      </body>
      Angular şunu yapar:
      -app-root etiketini bulur.
      -Onun yerine App component’in HTML’ini yerleştirir (app.html dosyasındaki içerik).(çünkü app.html demek app-root demek)
      -Yani ekranda gördüğün şey app.html’dir

2. APP.TS
*App sınıfı @Component ile işaretlenmiş.
*HTML şablonu: app.html, CSS’i: app.css.
*Uygulamanın merkezidir.
*Senin durumunda: Şehir Seç modalını açan, seçilen şehre göre hava durumu getiren yer burası.

3.CITY-SELECTOR.TS
*Şehir Seçme Component’i (Modal)
*Kullanıcıya şehir listesi gösterir.
*Şehir seçildiğinde App component’ine şehri geri gönderir (muhtemelen MatDialog üzerinden).
*Bu component App içinde kullanılmak için var.

4.WEATHER.TS
*Service (Veri Kaynağı Katmanı) 
*OpenWeatherMap API’sine istek atar.(API'den veri çeker)
*getWeatherByCity() gibi metodlar içerir.
*App bileşeni bu servisi çağırarak gerçek zamanlı hava durumunu getirir.
*Yani: bileşen API çağrısı yapmaz, servis yapar.

5.APP.HTML
*Ana Component’in Arayüzü
*Şehir seç butonu,
*Şehir seçilince hava durumu gösteren kart yapısı,
*Geri dön, yenile gibi butonlar bulunur.
*app.ts ile birlikte çalışır.

6.CITY-SELECTOR.HTML
*Kullanıcı arama yapabilir.
*Tüm şehirleri liste halinde gösterir.
*Seç butonuna tıklanınca bir şehir geri gönderilir.

7.APP.CS VE CITY-SELECTOR.CSS
*Her component kendi stilini tanımlar.
*app.css: ana ekranın görünümü,
*city-selector.css: modal’ın görünümü için kullanılır.



!!ÖZETLE
1-Angular, main.ts’te App’i başlatır.

2-App’in selector’ü 'app-root' olduğu için index.html’deki <app-root>’u bulur.

3-Ve app.html içeriğini onun yerine koyar.

4-app.html sayfa yüklendiğinde görünür.
Kullanıcının gördüğü ilk ekrandır.
İçinde “Şehir Seç” butonu vardır.

5-Kullanıcı “Şehir Seç” butonuna tıklayınca
app.ts dosyasındaki openCitySelector() fonksiyonu çalışır.

6-Bu fonksiyon bir modal pencere açar.
Açılan pencere city-selector component’idir.

7-Modal ekranda şehirleri listeler.
Kullanıcı şehir araması yapabilir ve “Seç” butonuna tıklar.

8-Seçilen şehir, app.ts component’ine geri gönderilir.
Artık selectedCity değişkeni dolar.

9-Ardından fetchWeather() fonksiyonu çalışır.
Bu fonksiyon weather.ts içindeki servisi kullanır.

10- weather.ts, seçilen şehirle birlikte API'ye istek atar.
Örneğin: “Ankara” için hava durumu verisi gelir.

11- Gelen veri weatherData değişkenine atanır.
Bu veri sıcaklık, açıklama, ikon gibi bilgileri içerir.

12-app.html içinde *ngIf="weatherData" kontrolü vardır.
Veri geldiği için artık hava durumu kartı görünür.

-->Sonuçta gelen veriler tekrar app.html içinde gösterilir.
*/ 


