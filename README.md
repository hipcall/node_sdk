# Hipcall Node.js SDK (`@hipcall/sdk`)

> **Language / Dil:** **English** | [Türkçe (`README_TR.md`)](./README_TR.md)

Official [Hipcall](https://www.hipcall.com) REST API Wrapper written in TypeScript for Node.js.

> Looking for the browser WebRTC & SIP softphone SDK? See [**Hipcall WebRTC SDK (`@hipcall/webrtc-sdk`)**](https://github.com/hipcall/node_webrtc_sdk).

## Installation

```bash
npm install @hipcall/sdk
# or
yarn add @hipcall/sdk
# or
pnpm add @hipcall/sdk
```

## Quick Start

Import `HipcallClient` (or `Client`) and initialize it with your Hipcall API token:

```ts
import { HipcallClient } from '@hipcall/sdk';

const client = new HipcallClient({
  apiKey: process.env.HIPCALL_API_TOKEN!,
  // Optional: 'global' (default) = https://use.hipcall.com, 'tr' = https://use.hipcall.com.tr
  region: 'global',
});

// List recent calls
const calls = await client.getCalls(10, 0);
console.log(calls.data);

// Initiate an outbound click-to-call (Call & Bridge)
const bridge = await client.callAndBridge(
  4200,
  '+905300000000',
  true,
  true,
  'Support Team'
);
console.log('Call UUID:', bridge.data.id);

// Create a task
const task = await client.createTask({
  name: 'Follow up with customer',
  description: 'Call back regarding invoice',
  priority: 'high',
});
console.log('Created task ID:', task.data.id);
```

### Regions

| `region` | Base address |
| :--- | :--- |
| `'global'` (default) | `https://use.hipcall.com` |
| `'tr'` | `https://use.hipcall.com.tr` |

Pass `baseUrl` to use any other address; it overrides `region`.

Both `camelCase` (`client.getCalls()`) and `snake_case` (`client.get_calls()`) method names are supported on the client instance.

## Error Handling

The SDK maps HTTP error responses to typed exception classes:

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
    console.error('User not found:', err.message);
  } else if (err instanceof UnauthorizedException) {
    console.error('Invalid API key');
  } else if (err instanceof UnprocessableEntityException) {
    console.error('Validation errors:', err.errors);
  } else if (err instanceof BadRequestException) {
    console.error('Bad request:', err.detail);
  } else if (err instanceof HipcallAPIException) {
    console.error(`API error (${err.statusCode}):`, err.content);
  }
}
```

## Supported Modules & Roadmap

Covers all **215** Hipcall REST API v3 endpoints (100% OpenAPI coverage):

- [x] Task (`getTasks`, `createTask`, `getTask`, `updateTask`, `replaceTask`, comments & tags)
- [x] Phone system - calls (`getCalls`, `getCall`, `callAndBridge`, `createAnnouncementCall`, `getCallDeal`, `setCallDeal`, `createCallCard`, `getCallCards`, comments, tags & dispositions)
- [x] Phone system - extensions, SIP connections & speed dials (`getExtensions`, `callExtension`, `getSipConnections`, `createSipConnection`, `resetSipConnectionPassword`, `getSpeedDials`, `createSpeedDial`)
- [x] Phone system - greetings, numbers, teams, users & voicemails (`getGreetings`, `getNumbers`, `getNumberOfferings`, `getTeams`, `getUsers`, `updateUser`, `replaceUser`, `getVoicemails`)
- [x] Contact centre (`getContacts`, `createContact`, `replaceContact`, `getCompanies`, `createCompany`, `replaceCompany`, `lookupByPhone`, `lookupByEmail`, `lookupByLinkedin`, `lookupByWebsite`, consents & custom fields)
- [x] Inbox (`getInboxes`, `replaceInbox`, `getConversations`, `replaceConversation`, `sendTextMessage`, `sendTemplateMessage`)
- [x] Sales (`getDeals`, `createDeal`, `updateDeal`, `setDealStage`, `markDealWon`, `markDealLost`, `reopenDeal`, `setDealLineItems`, `endDealLineItemEarly`, `cancelDealLineItemEarlyEnd`, `setDealPaymentTerms`, `setDealAutomaticActions`, `endDeal`, `getDealPayments`, `createDealPayment`, `refundDealPayment`, `voidDealPayment`, `getDealPaymentSchedule`, `getPayments`, `getPipelines`, `getProducts`, `getProductCategories`, `createCustomerPortalSession`)
- [x] Feedback (`getIdeas`, `createIdea`, `getIdea`, `updateIdea`, `voteIdea`, `createIdeaComment`, `setIdeaStatus`, `mergeIdea`, `linkIdeaTicket`, `unlinkIdeaTicket`, `getIdeaAnnouncements`, `createIdeaAnnouncement`, `publishIdeaAnnouncement`)
- [x] Webhooks (`getWebhooks`, `createWebhook`, `updateWebhook`, `deleteWebhook`, `rotateWebhookSecret`, `testWebhook`, `getWebhookDeliveries`, `resendWebhookDelivery`, `resendFailedWebhookDeliveries`, `getWebhookEventTypes`)
- [x] Activities (`createActivity`, `getMyActivities`, `getMyActivitiesLastSeen`, `setMyActivitiesLastSeen`, `getActivityTypes`, `getContactActivities`, `getCompanyActivities`, `getDealActivities`)
- [x] Knowledge base & Media (`getContents`, `getContentCategories`, `createContentCategory`, `reorderContentCategories`, `getContentArticles`, `createContentArticle`, `upsertContentArticleByKey`, `publishArticle`, working copies, submissions, `getMediaList`, `uploadMedia`, `getMedia`, `getMediaUsages`)
- [x] Account & App Installations (`getProfile`, `getProfileTodayStats`, `createSipToken`, `getBrands`, `getBrand`, `updateAppInstallationSettings`, mobile devices & push tokens)

## Development

```bash
# Install dependencies
npm install

# Type-check and build
npm run build

# Run test suite
npm test
```

## All Hipcall Libraries

- [HipcallNodeSdk](https://github.com/hipcall/node_sdk) - Official Hipcall API Wrapper written in TypeScript/Node.js.
- [HipcallNodeWebrtcSdk](https://github.com/hipcall/node_webrtc_sdk) - Official Hipcall WebRTC & SIP JavaScript/TypeScript SDK.
- [HipcallPythonSdk](https://github.com/hipcall/python_sdk) - Official Hipcall API Wrapper written in Python.
- [HipcallDotnetSdk](https://github.com/hipcall/dotnet-sdk) - Official Hipcall API Wrapper written in C# / .NET.
- [HipcallSdk](https://github.com/hipcall/elixir_sdk) - Official Hipcall API Wrapper written in Elixir.
- [HipcallRubySdk](https://github.com/hipcall/ruby-sdk) - Official Hipcall API Wrapper written in Ruby.
- [HipcallPhpSdk](https://github.com/hipcall/php_sdk) - Official Hipcall API Wrapper written in PHP.

## Documentation & MCP

- **Hipcall Developers Knowledgebase (EN):** [https://developers.hipcall.com](https://developers.hipcall.com)
- **Hipcall Developers Knowledgebase (TR):** [https://developers.hipcall.com.tr](https://developers.hipcall.com.tr)
- **Connect Knowledgebase to AI via MCP (Claude, ChatGPT, Cursor, VS Code, etc.):**
  - **EN Guide:** [https://developers.hipcall.com/kb-mcp](https://developers.hipcall.com/kb-mcp) (MCP URL: `https://developers.hipcall.com/mcp`)
  - **TR Guide:** [https://developers.hipcall.com.tr/kb-mcp](https://developers.hipcall.com.tr/kb-mcp) (MCP URL: `https://developers.hipcall.com.tr/mcp`)
- [Hipcall](https://www.hipcall.com) — Cloud phone system, contact centre, and CRM platform.

## License

[MIT](./LICENSE)

---

Developed by [Hipcall](https://www.hipcall.com) • [Hipcall Developers](https://developers.hipcall.com)
