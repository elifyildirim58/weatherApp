import { Component } from '@angular/core';//@Component kullanabilmek için Angular çekirdeğinden içeri alınır.Component = HTML, CSS ve mantığı bir araya getiren yapı.
import { MatDialog, MatDialogModule } from '@angular/material/dialog';//Modal (açılır pencere) sistemini kullanmak için Angular Material'dan iki şey alıyoruz:MatDialog: Modal açma, kapama gibi işlemleri yapar (servistir).MatDialogModule: Modal'ın sistemde çalışmasını sağlayan modüldür.
import { CitySelectorComponent } from './city-selector/city-selector';//Şehirleri listeleyen modal bileşeni bu component’tir.Kullanıcının şehir seçmesini sağlar.Olmasaydı: openCitySelector() fonksiyonu bu component'i kullanamaz, modal çalışmazdı.
import { WeatherService } from './services/weather';//Hava durumu verisini çeken servis bu dosyadadır. API'ye istek atar, getWeatherByCity() fonksiyonunu sağlar.Olmasaydı: Hava durumu çekilemezdi, this.weatherService.getWeatherByCity(...) hata verirdi.
import { CommonModule } from '@angular/common';//*ngIf, *ngFor gibi temel yapılar için Angular’ın ortak modülüdür.
import { ToastrModule, ToastrService } from 'ngx-toastr';// Toastr bildirimleri için gerekli modül ve servis.ToastrModule: Kullanılabilir hale getirir.ToastrService: Başarı/uyarı/hata mesajlarını gösterir.

@Component({
  selector: 'app-root',//selector:Angular'da bir component'in HTML'de nasıl çağrılacağını belirleyen isimdir.Yani bu component HTML'de <app-root></app-root> etiketiyle kullanılır.
  standalone: true,//Bu component tek başına çalışabilir, bir NgModule'e bağlı olmak zorunda değildir demek.
  imports: [//	Kullanacağı modül/component’ler burada tanımlanır.
    CommonModule,//*ngIf, *ngFor, ngClass, ngStyle gibi yapılar bu modülde bulunur
    MatDialogModule,//Angular Material'ın modal (dialog) kutularını çalıştırmak için kullanılır.
    CitySelectorComponent,//Kullanıcının şehir seçmesini sağlar (modal içinde) ve eğer olmasaydı openCitySelector() fonksiyonu component’i açamazdı.
    ToastrModule,//ngx-toastr kütüphanesinin Angular tarafında kullanılmasını sağlar.Yani bildirim mesajlarını (this.toastr.success(...) gibi) gösterebilmek için bu modül gerekir.
  ],

  templateUrl: './app.html',//Yani App component’i ekrana ne gösterecek? → Bu sorunun cevabı app.html dosyasındadır.(Bu dosyada genellikle şu öğeler olur:Butonlar,Div’ler,*ngIf, *ngFor yapıları,Şehir seçme butonu, hava durumu kartı vs.)Şehir Seçme Modalı hariç kısım
  styleUrl: './app.css'//app.html css'i.
})

export class App {//Bu satır App adında bir sınıf tanımlar.
  selectedCity: string | null = null;//Bu değişken, kullanıcının seçtiği şehir adını tutar.Kullanıcı modal’dan bir şehir seçtiğinde bu değişkene atanır.Türü string ya da null olabilir.İlk değer olarak null verilmiş → çünkü sayfa ilk açıldığında şehir seçilmemiştir.
  weatherData: any = null;// Bu değişken, seçilen şehir için gelen hava durumu bilgisini saklar.fetchWeather(city) fonksiyonu bu değişkene veri yazar.HTML’de şu şekilde kullanılır: weatherData.main.temp, weatherData.weather[0].description vs.Türü any — çünkü API'den gelen veri karmaşık bir objedir.(Any:her türlü veri tipini kabul edebileceğin)
  constructor(//Bu yapı, class ilk oluşturulduğunda çalışan özel bir fonksiyondur.
    private dialog: MatDialog,//MatDialog servisi, Angular Material'ın modal açma sistemidir.
    private weatherService: WeatherService,// Kendi yazdığın servis → API’ye istek atmak için kullanılır.
    private toastr: ToastrService// Toastr servisi → kullanıcıya bildirim (toast) göstermek için kullanılır.
  ) {}

  openCitySelector() {//Bu bir component fonksiyonu.Kullanıcı “Şehir Seç” butonuna bastığında çağrılır.HTML tarafında şöyle bağlanır:<button (click)="openCitySelector()">Şehir Seç</button>
    const dialogRef = this.dialog.open(CitySelectorComponent, {//Angular Material'ın MatDialog servisi--.open(...): modal pencere açar.--CitySelectorComponent: açılacak pencere bu component olacak.
      width: '400px'// pencerenin genişliği ayarlanıyor
    });

    dialogRef.afterClosed().subscribe((city: string) => {//Bu satır: modal kapandıktan sonra ne yapılacağını belirler.--dialogRef artık o açılan pencereye (modal’a) erişim sağlar.--.afterClosed()Modal kapandığında çalışır.--subscribe(...) → gelen değeri dinler.--(city: string) → modal kapanırken gönderilen değerdir (seçilen şehir)
      if (city) {//Eğer gelen değer boş değilse (null değilse), yani bir şehir seçildiyse:
        this.selectedCity = city;//Seçilen şehir kaydedilir.
        this.fetchWeather(city);//O şehir için API’den veri alınır.
      }
    });
  }

  fetchWeather(city: string) {//Seçilen şehir için hava durumu verisini API’den al, weatherData değişkenine kaydet. --city: string dışarıdan aldığı parametredir, yani şehir adını bekler.
    this.weatherService.getWeatherByCity(city).subscribe(data => {//getWeatherByCity(city) → API’den hava durumu verisini alır.--subscribe Bu, gelen veriyi dinlemek ve almak için kullanılır.
      this.weatherData = data;//Gelen JSON cevabı weatherData değişkenine atar.
    });
  }

  resetCity() {//Seçilen şehri ve hava durumu verisini sıfırlama.Yani: ekranı temizleyip yeniden şehir seçmeyi mümkün kılmak
    this.selectedCity = null;// Kullanıcının seçtiği şehir bilgisini sıfırlar.*ngIf="selectedCity" gibi HTML kontrollerinde bu false olur ve o alan gizlenir.Arayüzde seçilen şehrin adı artık görünmez.
    this.weatherData = null;//Daha önce API’den gelen hava durumu verisi weatherData içine kaydedilmişti.Bu satırla o veri sıfırlanır → hiçbir veri gösterilmez hale gelir.
  }//app.html içinde bir geri butonuna basınca bu fonksiyon çağrılıyor.

 refreshWeather() {//Kullanıcının ekranı yenile (🔁) butonuna basarak,seçili şehir için hava durumu verisini tekrar çekmesini sağlar ve başarı bildirimi gösterir.
  if (this.selectedCity) {//Eğer şehir seçildiyse 
    this.fetchWeather(this.selectedCity);// Daha önce seçilmiş şehir için hava durumu verisini yeniden çeker.Bu, API’ye tekrar istek atar.Daha güncel veri alınır (örneğin sıcaklık değişmiş olabilir).
    this.toastr.success('Hava durumu verileri yenilendi!', 'Yenilendi');// Kullanıcıya küçük bir “başarı bildirimi” gösterir.
  }
}
  getCustomWeatherIcon(): string {//API’den gelen hava durumu açıklamasına göre uygun bir ikon (resim dosyası) döndürmek.Bu fonksiyon bir dosya yolu döndürür → "assets/..."Yani bir resim dosyasının yolu, bu da bir string’dir.
  const desc = this.weatherData?.weather[0]?.description?.toLowerCase() || '';// Bu satır, hava durumunun açıklamasını alır ve küçük harfe çevirir.this.weatherData: API’den gelen JSON nesnesi?.: Optional chaining – eğer weatherData yoksa hata vermemesi içinweather[0].description: açıklama örneği → "açık", "hafif yağmur", "parçalı bulutlu".toLowerCase(): Küçük harfe çevirir → "Açık" → "açık"|| '': Eğer tanımsızsa boş string ver

  if (desc.includes('açık')) return 'assets/weather-icons/sun.png';//Eğer açıklama içinde "açık" kelimesi geçiyorsa → güneş ikonu göster
  if (desc.includes('bulut')) return 'assets/weather-icons/cloudy.png';
  if (desc.includes('yağmur')) return 'assets/weather-icons/rainy.png';
  if (desc.includes('kar')) return 'assets/weather-icons/snow.png';

  return 'assets/weather-icons/unknown.png'; // Yukarıdaki kelimelerin hiçbiri açıklamada yoksa → bilinmeyen/resimsiz hava
}
}
/*
OBSERVABLE:İşte kargocuyu “takip etme” işlemi.
SUBSCRIBE:Kargo geldiğinde sana bildirim geliyor.
YANİ:
Çünkü Angular’ın HttpClient istekleri asenkron çalışır.
Bu yüzden get() gibi metodlar hemen sonucu vermez, bir "veri akışı" döner (Observable).
Sen .subscribe(...) ile:
“Veri geldiğinde şunu yap” diyorsun.
*/