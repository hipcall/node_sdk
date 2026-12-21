# Hipcall Node.js SDK (`@hipcall/sdk`)

> **Dil / Language:** [English (`README.md`)](./README.md) | **Türkçe**

[Hipcall](https://www.hipcall.com.tr) REST API v3 için TypeScript ve Node.js ile geliştirilmiş resmi SDK kütüphanesi.

> Tarayıcı üzerinden WebRTC ve SIP ile sesli telefon görüşmesi yapmak için [**Hipcall WebRTC SDK (`@hipcall/webrtc-sdk`)**](https://github.com/hipcall/node_webrtc_sdk) deposuna göz atın.

## Kurulum

```bash
npm install @hipcall/sdk
# veya
yarn add @hipcall/sdk
# veya
pnpm add @hipcall/sdk
```

## Hızlı Başlangıç

`HipcallClient` (veya `Client`) sınıfını içe aktarın ve Hipcall API anahtarınızla başlatın:

```ts
import { HipcallClient } from '@hipcall/sdk';

const client = new HipcallClient({
  apiKey: process.env.HIPCALL_API_TOKEN!,
  // 'tr' = https://use.hipcall.com.tr, 'global' (varsayılan) = https://use.hipcall.com
  region: 'tr',
});

// Son çağrıları listele
const calls = await client.getCalls(10, 0);
console.log(calls.data);

// Click-to-Call giden arama başlat (Call & Bridge)
const bridge = await client.callAndBridge(
  4200,
  '+905300000000',
  true,
  true,
  'Destek Ekibi'
);
console.log('Çağrı UUID:', bridge.data.id);

// Yeni görev (Task) oluştur
const task = await client.createTask({
  name: 'Müşteri geri dönüşü',
  description: 'Fatura detayı için tekrar aranacak',
  priority: 'high',
});
console.log('Oluşturulan görev ID:', task.data.id);
```

### Bölgeler

| `region` | Adres |
| :--- | :--- |
| `'global'` (varsayılan) | `https://use.hipcall.com` |
| `'tr'` | `https://use.hipcall.com.tr` |

Varsayılan bölge `global` olduğu için Türkiye hesaplarında `region: 'tr'` verin. `baseUrl` verirseniz `region` yerine o adres kullanılır.

İstemci üzerinde hem `camelCase` (`client.getCalls()`) hem de `snake_case` (`client.get_calls()`) metot isimlendirmeleri desteklenir.

## Hata Yönetimi

SDK, API'den dönen HTTP hata durumlarını özel hata sınıflarına dönüştürür:

```ts
import {
  HipcallClient,
  BadRequestException,
  UnauthorizedException,
  NotFoundException,
  UnprocessableEntityException,
  HipcallAPIException,
} from '@hipcall/sdk';

const client = new HipcallClient(process.env.HIPCALL_API_TOKEN!);

try {
  const user = await client.getUser(999999);
} catch (err) {
  if (err instanceof NotFoundException) {
    console.error('Kullanıcı bulunamadı:', err.message);
  } else if (err instanceof UnauthorizedException) {
    console.error('Geçersiz API anahtarı');
  } else if (err instanceof UnprocessableEntityException) {
    console.error('Doğrulama hataları:', err.errors);
  } else if (err instanceof BadRequestException) {
    console.error('Hatalı istek:', err.detail);
  } else if (err instanceof HipcallAPIException) {
    console.error(`API hatası (${err.statusCode}):`, err.content);
  }
}
```

## Desteklenen Modüller

Hipcall REST API v3'teki **215** uç noktanın tamamını (%100 OpenAPI uyumlu) kapsar:

- [x] Görevler (`getTasks`, `createTask`, `getTask`, `updateTask`, `replaceTask`, yorumlar ve etiketler)
- [x] Telefon sistemi - çağrılar (`getCalls`, `getCall`, `callAndBridge`, `createAnnouncementCall`, `getCallDeal`, `setCallDeal`, `createCallCard`, `getCallCards`, yorumlar, etiketler ve çağrı sonuçları)
- [x] Telefon sistemi - dahililer, SIP bağlantıları ve hızlı aramalar (`getExtensions`, `callExtension`, `getSipConnections`, `createSipConnection`, `resetSipConnectionPassword`, `getSpeedDials`, `createSpeedDial`)
- [x] Telefon sistemi - karşılama anonsları, numaralar, takımlar, kullanıcılar ve sesli mesajlar (`getGreetings`, `getNumbers`, `getNumberOfferings`, `getTeams`, `getUsers`, `updateUser`, `replaceUser`, `getVoicemails`)
- [x] Çağrı merkezi & Rehber (`getContacts`, `createContact`, `replaceContact`, `getCompanies`, `createCompany`, `replaceCompany`, `lookupByPhone`, `lookupByEmail`, `lookupByLinkedin`, `lookupByWebsite`, izinler ve özel alanlar)
- [x] Gelen kutusu (`getInboxes`, `replaceInbox`, `getConversations`, `replaceConversation`, `sendTextMessage`, `sendTemplateMessage`)
- [x] Satış & Ödemeler (`getDeals`, `createDeal`, `updateDeal`, `setDealStage`, `markDealWon`, `markDealLost`, `reopenDeal`, `setDealLineItems`, `endDealLineItemEarly`, `cancelDealLineItemEarlyEnd`, `setDealPaymentTerms`, `setDealAutomaticActions`, `endDeal`, `getDealPayments`, `createDealPayment`, `refundDealPayment`, `voidDealPayment`, `getDealPaymentSchedule`, `getPayments`, `getPipelines`, `getProducts`, `getProductCategories`, `createCustomerPortalSession`)
- [x] Geri Bildirim / Fikirler (`getIdeas`, `createIdea`, `getIdea`, `updateIdea`, `voteIdea`, `createIdeaComment`, `setIdeaStatus`, `mergeIdea`, `linkIdeaTicket`, `unlinkIdeaTicket`, `getIdeaAnnouncements`, `createIdeaAnnouncement`, `publishIdeaAnnouncement`)
- [x] Webhook'lar (`getWebhooks`, `createWebhook`, `updateWebhook`, `deleteWebhook`, `rotateWebhookSecret`, `testWebhook`, `getWebhookDeliveries`, `resendWebhookDelivery`, `resendFailedWebhookDeliveries`, `getWebhookEventTypes`)
- [x] Aktiviteler (`createActivity`, `getMyActivities`, `getMyActivitiesLastSeen`, `setMyActivitiesLastSeen`, `getActivityTypes`, `getContactActivities`, `getCompanyActivities`, `getDealActivities`)
- [x] Bilgi bankası ve Medya (`getContents`, `getContentCategories`, `createContentCategory`, `reorderContentCategories`, `getContentArticles`, `createContentArticle`, `upsertContentArticleByKey`, `publishArticle`, çalışma kopyaları, inceleme gönderimleri, `getMediaList`, `uploadMedia`, `getMedia`, `getMediaUsages`)
- [x] Hesap, Markalar ve Uygulama Kurulumları (`getProfile`, `getProfileTodayStats`, `createSipToken`, `getBrands`, `getBrand`, `updateAppInstallationSettings`, mobil cihazlar ve bildirim anahtarları)

## Geliştirme ve Test

```bash
# Bağımlılıkları yükle
npm install

# TypeScript derlemesi
npm run build

# Testleri çalıştır
npm test
```

## Tüm Hipcall Kütüphaneleri (All Hipcall Libraries)

- [HipcallNodeSdk](https://github.com/hipcall/node_sdk) - TypeScript/Node.js için resmi Hipcall API SDK'sı.
- [HipcallNodeWebrtcSdk](https://github.com/hipcall/node_webrtc_sdk) - JavaScript/TypeScript için resmi Hipcall WebRTC & SIP SDK'sı.
- [HipcallPythonSdk](https://github.com/hipcall/python_sdk) - Python için resmi Hipcall API SDK'sı.
- [HipcallDotnetSdk](https://github.com/Fabsava/hipcall-sdk-dotnet) - C# / .NET için Hipcall API v3 SDK'sı.
- [HipcallSdk](https://github.com/hipcall/elixir_sdk) - Elixir için resmi Hipcall API SDK'sı.
- [HipcallRubySdk](https://github.com/hipcall/ruby-sdk) - Ruby için resmi Hipcall API SDK'sı.
- [HipcallPhpSdk](https://github.com/hipcall/php_sdk) - PHP için resmi Hipcall API SDK'sı.

## Dokümantasyon ve MCP

- **Hipcall Developers Knowledgebase (EN):** [https://developers.hipcall.com](https://developers.hipcall.com)
- **Hipcall Developers Knowledgebase (TR):** [https://developers.hipcall.com.tr](https://developers.hipcall.com.tr)
- **Bilgi Bankasını MCP ile Yapay Zekaya Bağlayın (Claude, ChatGPT, Cursor, VS Code vb.):**
  - **EN Rehberi:** [https://developers.hipcall.com/kb-mcp](https://developers.hipcall.com/kb-mcp) (MCP URL: `https://developers.hipcall.com/mcp`)
  - **TR Rehberi:** [https://developers.hipcall.com.tr/kb-mcp](https://developers.hipcall.com.tr/kb-mcp) (MCP URL: `https://developers.hipcall.com.tr/mcp`)
- [Hipcall](https://www.hipcall.com.tr) — Bulut santral, çağrı merkezi ve CRM platformu.

## Lisans

[MIT](./LICENSE)

---

Developed by [Hipcall](https://www.hipcall.com.tr) • [Hipcall Geliştirici Portalı](https://developers.hipcall.com.tr)
