import { resolveBaseAddress, type HipcallRegion } from "./constants.js";
import {
  BadRequestException,
  EXCEPTION_MAP,
  HipcallAPIException,
  NotFoundException,
  UnauthorizedException,
  UnprocessableEntityException,
} from "./exceptions.js";
import type {
  AttributionCreate,
  AttributionResponse,
  CallAndBridgeResponse,
  CallDetailResponse,
  CallListResponse,
  CardCreate,
  CardListResponse,
  CardResponse,
  CommentCreate,
  CommentListResponse,
  CommentResponse,
  CompanyCreate,
  CompanyListResponse,
  CompanyResponse,
  CompanyUpdate,
  ConsentCreate,
  ConsentListResponse,
  ConsentResponse,
  ContactCenterAttributesResponse,
  ContactCreate,
  ContactListResponse,
  ContactResponse,
  ContactUpdate,
  ConversationListResponse,
  ConversationResponse,
  ConversationUpdate,
  CustomFieldDefinitionListResponse,
  DealListResponse,
  DealResponse,
  DispositionListResponse,
  DispositionOnCallResponse,
  DispositionUpdate,
  EmailListResponse,
  EmailRequest,
  EmployeeSizeListResponse,
  ExtensionCall,
  ExtensionCallCreate,
  ExtensionListResponse,
  ExtensionResponse,
  GreetingListResponse,
  GreetingResponse,
  InboxListResponse,
  InboxResponse,
  InboxUpdate,
  LifeCycleListResponse,
  LookupByEmailResponse,
  LookupByPhoneResponse,
  MessageListResponse,
  MessageResponse,
  MobileDevice,
  MobileDeviceCreate,
  MobileDeviceDeleteResponse,
  MobileDeviceUpdate,
  MobileDeviceUpdateResponse,
  NumberListResponse,
  NumberResponse,
  PhoneListResponse,
  PhoneRequest,
  ProcedureListResponse,
  ProcedureResponse,
  ProfileResponse,
  PushTokenCreate,
  PushTokenResponse,
  SectorListResponse,
  SipTokenCreate,
  SipTokenResponse,
  SourceListResponse,
  TagCreate,
  TagListResponse,
  TagResponse,
  TaskCreate,
  TaskDetailResponse,
  TaskListResponse,
  TaskResponse,
  TaskUpdate,
  TeamListResponse,
  TeamResponse,
  TemplateMessageCreate,
  TemplateMessageResponse,
  TextMessageCreate,
  TodayStatsResponse,
  UserListResponse,
  UserResponse,
  UserUpdate,
  VoicemailListResponse,
  VoicemailResponse,
  CreateActivityRequest,
  CreateActivityResponse,
  CreateAnnouncementCallRequest,
  CreateAnnouncementCallResponse,
  CreateContentArticleRequest,
  CreateContentArticleResponse,
  CreateContentCategoryRequest,
  CreateContentCategoryResponse,
  CreateCustomerPortalSessionRequest,
  CreateCustomerPortalSessionResponse,
  CreateDealPaymentRequest,
  CreateDealPaymentResponse,
  CreateDealRequest,
  CreateDealResponse,
  CreateSipConnectionRequest,
  CreateSipConnectionResponse,
  CreateSpeedDialRequest,
  CreateSpeedDialResponse,
  CreateWebhookRequest,
  CreateWebhookResponse,
  DecideDealPaymentRefundServiceRequest,
  DecideDealPaymentRefundServiceResponse,
  EndDealRequest,
  EndDealResponse,
  FindContentArticleTextMatchesRequest,
  FindContentArticleTextMatchesResponse,
  FulfillDealPaymentScheduleItemRequest,
  FulfillDealPaymentScheduleItemResponse,
  FulfillPaymentRequest,
  FulfillPaymentResponse,
  GetActivityTypesResponse,
  GetArticleResponse,
  GetArticleWorkingCopyResponse,
  GetBrandResponse,
  GetBrandsResponse,
  GetCallDealResponse,
  GetCompanyActivitiesParams,
  GetCompanyActivitiesResponse,
  GetContactActivitiesParams,
  GetContactActivitiesResponse,
  GetContentArticlesParams,
  GetContentArticlesResponse,
  GetContentCategoriesResponse,
  GetContentResponse,
  GetContentsResponse,
  GetDealActivitiesParams,
  GetDealActivitiesResponse,
  GetDealCustomFieldsParams,
  GetDealCustomFieldsResponse,
  GetDealPaymentScheduleParams,
  GetDealPaymentScheduleResponse,
  GetDealPaymentsParams,
  GetDealPaymentsResponse,
  GetMediaListParams,
  GetMediaListResponse,
  GetMediaResponse,
  GetMediaUsagesResponse,
  GetMyActivitiesLastSeenResponse,
  GetMyActivitiesParams,
  GetMyActivitiesResponse,
  GetNumberOfferingsParams,
  GetNumberOfferingsResponse,
  GetPaymentsParams,
  GetPaymentsResponse,
  GetPipelinesResponse,
  GetProductCategoriesParams,
  GetProductCategoriesResponse,
  GetProductResponse,
  GetProductsParams,
  GetProductsResponse,
  GetSipConnectionResponse,
  GetSipConnectionsParams,
  GetSipConnectionsResponse,
  GetSpeedDialResponse,
  GetSpeedDialsParams,
  GetSpeedDialsResponse,
  GetWebhookDeliveriesParams,
  GetWebhookDeliveriesResponse,
  GetWebhookDeliveryResponse,
  GetWebhookEventTypesResponse,
  GetWebhookResponse,
  GetWebhooksResponse,
  LookupByLinkedinParams,
  LookupByLinkedinResponse,
  LookupByWebsiteParams,
  LookupByWebsiteResponse,
  MarkDealLostRequest,
  MarkDealLostResponse,
  MarkDealWonRequest,
  MarkDealWonResponse,
  PublishArticleRequest,
  PublishArticleResponse,
  RefundDealPaymentRequest,
  RefundDealPaymentResponse,
  RemoveDealEndRequest,
  RemoveDealEndResponse,
  ReopenDealRequest,
  ReopenDealResponse,
  ReorderCategoryArticlesRequest,
  ReorderCategoryArticlesResponse,
  ReorderContentCategoriesRequest,
  ReorderContentCategoriesResponse,
  ReplaceCompanyRequest,
  ReplaceCompanyResponse,
  ReplaceContactRequest,
  ReplaceContactResponse,
  ReplaceConversationRequest,
  ReplaceConversationResponse,
  ReplaceInboxRequest,
  ReplaceInboxResponse,
  ReplaceTaskRequest,
  ReplaceTaskResponse,
  ReplaceUserRequest,
  ReplaceUserResponse,
  ResendFailedWebhookDeliveriesRequest,
  ResendFailedWebhookDeliveriesResponse,
  ResendWebhookDeliveryResponse,
  ResetSipConnectionPasswordResponse,
  RotateWebhookSecretResponse,
  SetCallDealRequest,
  SetCallDealResponse,
  SetDealLineItemsRequest,
  SetDealLineItemsResponse,
  SetDealPaymentSchedulePriorAnswerRequest,
  SetDealPaymentSchedulePriorAnswerResponse,
  SetDealStageRequest,
  SetDealStageResponse,
  SetMyActivitiesLastSeenRequest,
  SetMyActivitiesLastSeenResponse,
  SubmitArticleRequest,
  SubmitArticleResponse,
  TestWebhookResponse,
  UpdateAppInstallationSettingsRequest,
  UpdateAppInstallationSettingsResponse,
  UpdateArticleRequest,
  UpdateArticleResponse,
  UpdateArticleWorkingCopyRequest,
  UpdateArticleWorkingCopyResponse,
  UpdateCategoryRequest,
  UpdateCategoryResponse,
  UpdateDealEndRequest,
  UpdateDealEndResponse,
  UpdateDealPaymentScheduleItemRequest,
  UpdateDealPaymentScheduleItemResponse,
  UpdateDealRequest,
  UpdateDealResponse,
  UpdateSipConnectionRequest,
  UpdateSipConnectionResponse,
  UpdateSpeedDialRequest,
  UpdateSpeedDialResponse,
  UpdateWebhookRequest,
  UpdateWebhookResponse,
  UploadMediaRequest,
  UploadMediaResponse,
  UpsertContentArticleByKeyRequest,
  UpsertContentArticleByKeyResponse,
  VoidDealPaymentRequest,
  VoidDealPaymentResponse,
  CancelDealLineItemEarlyEndRequest,
  CancelDealLineItemEarlyEndResponse,
  CreateIdeaAnnouncementRequest,
  CreateIdeaAnnouncementResponse,
  CreateIdeaCommentRequest,
  CreateIdeaCommentResponse,
  CreateIdeaRequest,
  CreateIdeaResponse,
  EndDealLineItemEarlyRequest,
  EndDealLineItemEarlyResponse,
  GetIdeaAnnouncementsParams,
  GetIdeaAnnouncementsResponse,
  GetIdeaResponse,
  GetIdeasParams,
  GetIdeasResponse,
  LinkIdeaTicketRequest,
  LinkIdeaTicketResponse,
  MergeIdeaRequest,
  MergeIdeaResponse,
  PublishIdeaAnnouncementRequest,
  PublishIdeaAnnouncementResponse,
  SetDealAutomaticActionsRequest,
  SetDealAutomaticActionsResponse,
  SetDealPaymentTermsRequest,
  SetDealPaymentTermsResponse,
  SetIdeaStatusRequest,
  SetIdeaStatusResponse,
  UnlinkIdeaTicketResponse,
  UpdateIdeaRequest,
  UpdateIdeaResponse,
  VoteIdeaRequest,
  VoteIdeaResponse,
} from "./models.js";

export interface HipcallClientOptions {
  apiKey: string;
  /** "global" (default) = https://use.hipcall.com, "tr" = https://use.hipcall.com.tr */
  region?: HipcallRegion;
  /** Overrides the region address when set. */
  baseUrl?: string;
  fetch?: typeof fetch;
}

export class HipcallBaseClient {
  public readonly apiKey: string;
  public readonly api_key: string;
  public readonly baseUrl: string;
  public readonly base_url: string;
  protected readonly fetchFn: typeof fetch;

  constructor(
    apiKeyOrOptions: string | HipcallClientOptions,
    baseUrl?: string | null,
    customFetch?: typeof fetch
  ) {
    if (typeof apiKeyOrOptions === "object" && apiKeyOrOptions !== null) {
      if (!apiKeyOrOptions.apiKey) {
        throw new Error("API key must be provided.");
      }
      this.apiKey = apiKeyOrOptions.apiKey;
      this.baseUrl = resolveBaseAddress(apiKeyOrOptions.baseUrl, apiKeyOrOptions.region);
      this.fetchFn = apiKeyOrOptions.fetch ?? globalThis.fetch.bind(globalThis);
    } else {
      if (!apiKeyOrOptions) {
        throw new Error("API key must be provided.");
      }
      this.apiKey = apiKeyOrOptions;
      this.baseUrl = resolveBaseAddress(baseUrl);
      this.fetchFn = customFetch ?? globalThis.fetch.bind(globalThis);
    }
    this.api_key = this.apiKey;
    this.base_url = this.baseUrl;
  }

  public getDefaultHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.apiKey}`,
      "Content-Type": "application/json",
    };
  }

  public get_default_headers(): Record<string, string> {
    return this.getDefaultHeaders();
  }

  public static handleResponse(statusCode: number, content: any = null): any {
    if (statusCode === 200 || statusCode === 201) {
      return content;
    }
    if (statusCode === 204) {
      return content || {};
    }
    const ExcClass = EXCEPTION_MAP[statusCode] || HipcallAPIException;
    throw new ExcClass(statusCode, content);
  }

  public static handle_response(statusCode: number, content: any = null): any {
    return HipcallBaseClient.handleResponse(statusCode, content);
  }

  public static loadJson(text: string): any {
    if (!text) {
      return null;
    }
    try {
      return JSON.parse(text);
    } catch {
      return { raw: text };
    }
  }

  public static load_json(text: string): any {
    return HipcallBaseClient.loadJson(text);
  }

  public static buildParams(params: Record<string, any>): Record<string, string> {
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(params)) {
      if (v === undefined || v === null) continue;
      if (typeof v === "object" && !Array.isArray(v)) {
        for (const [subKey, subVal] of Object.entries(v)) {
          if (subVal === undefined || subVal === null) continue;
          const fullKey = `${k}[${subKey}]`;
          if (Array.isArray(subVal)) {
            out[fullKey] = subVal.join(",");
          } else {
            out[fullKey] = typeof subVal === "boolean" ? String(subVal).toLowerCase() : String(subVal);
          }
        }
      } else if (Array.isArray(v)) {
        out[k] = v.join(",");
      } else {
        out[k] = typeof v === "boolean" ? String(v).toLowerCase() : String(v);
      }
    }
    return out;
  }

  public static build_params(params: Record<string, any>): Record<string, string> {
    return HipcallBaseClient.buildParams(params);
  }

  public static cleanBody(obj: any): Record<string, any> {
    if (!obj || typeof obj !== "object") {
      return {};
    }
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(obj)) {
      if (v !== undefined) {
        out[k] = v;
      }
    }
    return out;
  }

  public getCallDetailUrl(callId: string): string {
    return `${this.baseUrl}/api/v3/calls/${callId}`;
  }
  public get_call_detail_url(call_id: string): string {
    return this.getCallDetailUrl(call_id);
  }

  public getCallListUrl(): string {
    return `${this.baseUrl}/api/v3/calls`;
  }
  public get_call_list_url(): string {
    return this.getCallListUrl();
  }

  public getCallAndBridgeUrl(userId: number | string): string {
    return `${this.baseUrl}/api/v3/users/${userId}/call`;
  }
  public get_call_and_bridge_url(user_id: number | string): string {
    return this.getCallAndBridgeUrl(user_id);
  }

  public getTaskListUrl(): string {
    return `${this.baseUrl}/api/v3/tasks`;
  }
  public get_task_list_url(): string {
    return this.getTaskListUrl();
  }

  public getTaskDetailUrl(taskId: number | string): string {
    return `${this.baseUrl}/api/v3/tasks/${taskId}`;
  }
  public get_task_detail_url(task_id: number | string): string {
    return this.getTaskDetailUrl(task_id);
  }

  protected async request<T>(
    method: string,
    url: string,
    options?: { params?: Record<string, string>; json?: any }
  ): Promise<T> {
    let fullUrl = url;
    if (options?.params && Object.keys(options.params).length > 0) {
      const qs = new URLSearchParams(options.params).toString();
      fullUrl = `${url}?${qs}`;
    }
    const init: RequestInit = {
      method,
      headers: this.getDefaultHeaders(),
    };
    if (options?.json !== undefined && method !== "GET" && method !== "DELETE") {
      init.body = JSON.stringify(options.json);
    }
    const response = await this.fetchFn(fullUrl, init);
    const text = await response.text();
    const data = HipcallBaseClient.handleResponse(
      response.status,
      HipcallBaseClient.loadJson(text)
    );
    return (method === "DELETE" && response.status === 204 ? undefined : data) as T;
  }
}

export class Client extends HipcallBaseClient {

  /**
   * Execute get_call request.
   */
  public async get_call(call_id: string, date: string): Promise<CallDetailResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}`;
    const params = HipcallBaseClient.buildParams({ "date": date });
    return this.request<CallDetailResponse>("GET", url, { params });
  }

  public async getCall(call_id: string, date: string): Promise<CallDetailResponse> {
    return this.get_call(call_id, date);
  }

  /**
   * Execute get_calls request.
   */
  public async get_calls(limit: number = 10, offset: number = 0, q?: string | null, sort: string = "started_at.desc", started_at_gte?: string | null, started_at_lte?: string | null, missing_call?: boolean | null, direction?: string | null, call_duration_gte?: number | null, call_duration_lte?: number | null, user_id?: number | null, team_id?: number | null): Promise<CallListResponse> {
    const url = `${this.baseUrl}/api/v3/calls`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "sort": sort, "q": q, "started_at[gte]": started_at_gte, "started_at[lte]": started_at_lte, "missing_call[eq]": missing_call, "direction[eq]": direction, "call_duration[gte]": call_duration_gte, "call_duration[lte]": call_duration_lte, "user_id[eq]": user_id, "team_id[eq]": team_id });
    return this.request<CallListResponse>("GET", url, { params });
  }

  public async getCalls(limit: number = 10, offset: number = 0, q?: string | null, sort: string = "started_at.desc", started_at_gte?: string | null, started_at_lte?: string | null, missing_call?: boolean | null, direction?: string | null, call_duration_gte?: number | null, call_duration_lte?: number | null, user_id?: number | null, team_id?: number | null): Promise<CallListResponse> {
    return this.get_calls(limit, offset, q, sort, started_at_gte, started_at_lte, missing_call, direction, call_duration_gte, call_duration_lte, user_id, team_id);
  }

  /**
   * Execute call_and_bridge request.
   */
  public async call_and_bridge(user_id: number, callee_number: string, ring_user_first: boolean = true, call_masking?: boolean | null, call_masking_name?: string | null): Promise<CallAndBridgeResponse> {
    const url = `${this.baseUrl}/api/v3/users/${user_id}/call`;
    const payload: Record<string, any> = { callee_number: callee_number, ring_user_first: ring_user_first };
    if (call_masking !== undefined && call_masking !== null) { payload.call_masking = call_masking; }
    if (call_masking_name !== undefined && call_masking_name !== null) { payload.call_masking_name = call_masking_name; }
    return this.request<CallAndBridgeResponse>("POST", url, { json: payload });
  }

  public async callAndBridge(user_id: number, callee_number: string, ring_user_first: boolean = true, call_masking?: boolean | null, call_masking_name?: string | null): Promise<CallAndBridgeResponse> {
    return this.call_and_bridge(user_id, callee_number, ring_user_first, call_masking, call_masking_name);
  }

  /**
   * Execute get_tasks request.
   */
  public async get_tasks(limit: number = 10, offset: number = 0, q?: string | null, sort: string = "id.asc", assign_to_user_id?: number | null, done?: boolean | null): Promise<TaskListResponse> {
    const url = `${this.baseUrl}/api/v3/tasks`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "sort": sort, "q": q, "assign_to_user_id[eq]": assign_to_user_id, "done[eq]": done });
    return this.request<TaskListResponse>("GET", url, { params });
  }

  public async getTasks(limit: number = 10, offset: number = 0, q?: string | null, sort: string = "id.asc", assign_to_user_id?: number | null, done?: boolean | null): Promise<TaskListResponse> {
    return this.get_tasks(limit, offset, q, sort, assign_to_user_id, done);
  }

  /**
   * Execute create_task request.
   */
  public async create_task(task: TaskCreate): Promise<TaskResponse> {
    const url = `${this.baseUrl}/api/v3/tasks`;
    const payload = { data: HipcallBaseClient.cleanBody(task) };
    return this.request<TaskResponse>("POST", url, { json: payload });
  }

  public async createTask(task: TaskCreate): Promise<TaskResponse> {
    return this.create_task(task);
  }

  /**
   * Execute get_task request.
   */
  public async get_task(task_id: number): Promise<TaskDetailResponse> {
    const url = `${this.baseUrl}/api/v3/tasks/${task_id}`;
    return this.request<TaskDetailResponse>("GET", url);
  }

  public async getTask(task_id: number): Promise<TaskDetailResponse> {
    return this.get_task(task_id);
  }

  /**
   * Update a task.
   */
  public async update_task(task_id: number, body: TaskUpdate): Promise<TaskResponse> {
    const url = `${this.baseUrl}/api/v3/tasks/${task_id}`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<TaskResponse>("PATCH", url, { json: payload });
  }

  public async updateTask(task_id: number, body: TaskUpdate): Promise<TaskResponse> {
    return this.update_task(task_id, body);
  }

  /**
   * List comments on a task.
   */
  public async get_task_comments(task_id: number, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    const url = `${this.baseUrl}/api/v3/tasks/${task_id}/comments`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<CommentListResponse>("GET", url, { params });
  }

  public async getTaskComments(task_id: number, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    return this.get_task_comments(task_id, limit, offset, q, sort);
  }

  /**
   * Add a comment to a task.
   */
  public async create_task_comment(task_id: number, body: CommentCreate): Promise<CommentResponse> {
    const url = `${this.baseUrl}/api/v3/tasks/${task_id}/comments`;
    const payload = { data: HipcallBaseClient.cleanBody(body) };
    return this.request<CommentResponse>("POST", url, { json: payload });
  }

  public async createTaskComment(task_id: number, body: CommentCreate): Promise<CommentResponse> {
    return this.create_task_comment(task_id, body);
  }

  /**
   * List tags on a task.
   */
  public async get_task_tags(task_id: number, limit: number = 10, offset: number = 0): Promise<TagListResponse> {
    const url = `${this.baseUrl}/api/v3/tasks/${task_id}/tags`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset });
    return this.request<TagListResponse>("GET", url, { params });
  }

  public async getTaskTags(task_id: number, limit: number = 10, offset: number = 0): Promise<TagListResponse> {
    return this.get_task_tags(task_id, limit, offset);
  }

  /**
   * Add a tag to a task.
   */
  public async add_task_tag(task_id: number, body: TagCreate): Promise<TagResponse> {
    const url = `${this.baseUrl}/api/v3/tasks/${task_id}/tags`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<TagResponse>("POST", url, { json: payload });
  }

  public async addTaskTag(task_id: number, body: TagCreate): Promise<TagResponse> {
    return this.add_task_tag(task_id, body);
  }

  /**
   * Remove a tag from a task.
   */
  public async delete_task_tag(task_id: number, tag_id: number): Promise<null> {
    const url = `${this.baseUrl}/api/v3/tasks/${task_id}/tags/${tag_id}`;
    return this.request<null>("DELETE", url);
  }

  public async deleteTaskTag(task_id: number, tag_id: number): Promise<null> {
    return this.delete_task_tag(task_id, tag_id);
  }

  /**
   * List comments on a call.
   */
  public async get_call_comments(call_id: string, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/comments`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<CommentListResponse>("GET", url, { params });
  }

  public async getCallComments(call_id: string, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    return this.get_call_comments(call_id, limit, offset, q, sort);
  }

  /**
   * Add a comment to a call.
   */
  public async create_call_comment(call_id: string, body: CommentCreate): Promise<CommentResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/comments`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<CommentResponse>("POST", url, { json: payload });
  }

  public async createCallComment(call_id: string, body: CommentCreate): Promise<CommentResponse> {
    return this.create_call_comment(call_id, body);
  }

  /**
   * List tags on a call.
   */
  public async get_call_tags(call_id: string, limit: number = 10, offset: number = 0): Promise<TagListResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/tags`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset });
    return this.request<TagListResponse>("GET", url, { params });
  }

  public async getCallTags(call_id: string, limit: number = 10, offset: number = 0): Promise<TagListResponse> {
    return this.get_call_tags(call_id, limit, offset);
  }

  /**
   * Add a tag to a call.
   */
  public async add_call_tag(call_id: string, body: TagCreate): Promise<TagResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/tags`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<TagResponse>("POST", url, { json: payload });
  }

  public async addCallTag(call_id: string, body: TagCreate): Promise<TagResponse> {
    return this.add_call_tag(call_id, body);
  }

  /**
   * Remove a tag from a call.
   */
  public async delete_call_tag(call_id: string, tag_id: number): Promise<null> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/tags/${tag_id}`;
    return this.request<null>("DELETE", url);
  }

  public async deleteCallTag(call_id: string, tag_id: number): Promise<null> {
    return this.delete_call_tag(call_id, tag_id);
  }

  /**
   * List cards sent during a call.
   */
  public async get_call_cards(call_id: string): Promise<CardListResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/cards`;
    return this.request<CardListResponse>("GET", url);
  }

  public async getCallCards(call_id: string): Promise<CardListResponse> {
    return this.get_call_cards(call_id);
  }

  /**
   * Send a card to a live call.
   */
  public async create_call_card(call_id: string, body: CardCreate): Promise<CardResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/cards`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<CardResponse>("POST", url, { json: payload });
  }

  public async createCallCard(call_id: string, body: CardCreate): Promise<CardResponse> {
    return this.create_call_card(call_id, body);
  }

  /**
   * Get the disposition set on a call.
   */
  public async get_call_disposition(call_id: string): Promise<DispositionOnCallResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/disposition`;
    return this.request<DispositionOnCallResponse>("GET", url);
  }

  public async getCallDisposition(call_id: string): Promise<DispositionOnCallResponse> {
    return this.get_call_disposition(call_id);
  }

  /**
   * Set or replace a call's disposition.
   */
  public async set_call_disposition(call_id: string, body: DispositionUpdate): Promise<DispositionOnCallResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/disposition`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<DispositionOnCallResponse>("PUT", url, { json: payload });
  }

  public async setCallDisposition(call_id: string, body: DispositionUpdate): Promise<DispositionOnCallResponse> {
    return this.set_call_disposition(call_id, body);
  }

  /**
   * List call dispositions.
   */
  public async get_dispositions(direction?: string | null, outcome?: string | null, active?: boolean | null, call_uuid?: string | null): Promise<DispositionListResponse> {
    const url = `${this.baseUrl}/api/v3/dispositions`;
    const params = HipcallBaseClient.buildParams({ "direction": direction, "outcome": outcome, "active": active, "call_uuid": call_uuid });
    return this.request<DispositionListResponse>("GET", url, { params });
  }

  public async getDispositions(direction?: string | null, outcome?: string | null, active?: boolean | null, call_uuid?: string | null): Promise<DispositionListResponse> {
    return this.get_dispositions(direction, outcome, active, call_uuid);
  }

  /**
   * List extensions.
   */
  public async get_extensions(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<ExtensionListResponse> {
    const url = `${this.baseUrl}/api/v3/extensions`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<ExtensionListResponse>("GET", url, { params });
  }

  public async getExtensions(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<ExtensionListResponse> {
    return this.get_extensions(limit, offset, q, sort);
  }

  /**
   * Get an extension by ID.
   */
  public async get_extension(extension_id: number): Promise<ExtensionResponse> {
    const url = `${this.baseUrl}/api/v3/extensions/${extension_id}`;
    return this.request<ExtensionResponse>("GET", url);
  }

  public async getExtension(extension_id: number): Promise<ExtensionResponse> {
    return this.get_extension(extension_id);
  }

  /**
   * Place an outbound call from an extension.
   */
  public async call_extension(extension_id: number, body: ExtensionCallCreate): Promise<ExtensionCall> {
    const url = `${this.baseUrl}/api/v3/extensions/${extension_id}/call`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<ExtensionCall>("POST", url, { json: payload });
  }

  public async callExtension(extension_id: number, body: ExtensionCallCreate): Promise<ExtensionCall> {
    return this.call_extension(extension_id, body);
  }

  /**
   * List greetings.
   */
  public async get_greetings(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<GreetingListResponse> {
    const url = `${this.baseUrl}/api/v3/greetings`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<GreetingListResponse>("GET", url, { params });
  }

  public async getGreetings(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<GreetingListResponse> {
    return this.get_greetings(limit, offset, q, sort);
  }

  /**
   * Get a greeting by ID.
   */
  public async get_greeting(greeting_id: number): Promise<GreetingResponse> {
    const url = `${this.baseUrl}/api/v3/greetings/${greeting_id}`;
    return this.request<GreetingResponse>("GET", url);
  }

  public async getGreeting(greeting_id: number): Promise<GreetingResponse> {
    return this.get_greeting(greeting_id);
  }

  /**
   * List phone numbers.
   */
  public async get_numbers(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<NumberListResponse> {
    const url = `${this.baseUrl}/api/v3/numbers`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<NumberListResponse>("GET", url, { params });
  }

  public async getNumbers(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<NumberListResponse> {
    return this.get_numbers(limit, offset, q, sort);
  }

  /**
   * Get a phone number by ID.
   */
  public async get_number(number_id: number): Promise<NumberResponse> {
    const url = `${this.baseUrl}/api/v3/numbers/${number_id}`;
    return this.request<NumberResponse>("GET", url);
  }

  public async getNumber(number_id: number): Promise<NumberResponse> {
    return this.get_number(number_id);
  }

  /**
   * List teams.
   */
  public async get_teams(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<TeamListResponse> {
    const url = `${this.baseUrl}/api/v3/teams`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<TeamListResponse>("GET", url, { params });
  }

  public async getTeams(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<TeamListResponse> {
    return this.get_teams(limit, offset, q, sort);
  }

  /**
   * Get a team by ID.
   */
  public async get_team(team_id: number): Promise<TeamResponse> {
    const url = `${this.baseUrl}/api/v3/teams/${team_id}`;
    return this.request<TeamResponse>("GET", url);
  }

  public async getTeam(team_id: number): Promise<TeamResponse> {
    return this.get_team(team_id);
  }

  /**
   * List voicemails.
   */
  public async get_voicemails(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<VoicemailListResponse> {
    const url = `${this.baseUrl}/api/v3/voicemails`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<VoicemailListResponse>("GET", url, { params });
  }

  public async getVoicemails(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<VoicemailListResponse> {
    return this.get_voicemails(limit, offset, q, sort);
  }

  /**
   * Get a voicemail by ID.
   */
  public async get_voicemail(voicemail_id: number): Promise<VoicemailResponse> {
    const url = `${this.baseUrl}/api/v3/voicemails/${voicemail_id}`;
    return this.request<VoicemailResponse>("GET", url);
  }

  public async getVoicemail(voicemail_id: number): Promise<VoicemailResponse> {
    return this.get_voicemail(voicemail_id);
  }

  /**
   * List users.
   */
  public async get_users(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<UserListResponse> {
    const url = `${this.baseUrl}/api/v3/users`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<UserListResponse>("GET", url, { params });
  }

  public async getUsers(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<UserListResponse> {
    return this.get_users(limit, offset, q, sort);
  }

  /**
   * Get a user by ID.
   */
  public async get_user(user_id: number): Promise<UserResponse> {
    const url = `${this.baseUrl}/api/v3/users/${user_id}`;
    return this.request<UserResponse>("GET", url);
  }

  public async getUser(user_id: number): Promise<UserResponse> {
    return this.get_user(user_id);
  }

  /**
   * Update a user.
   */
  public async update_user(user_id: number, body: UserUpdate): Promise<UserResponse> {
    const url = `${this.baseUrl}/api/v3/users/${user_id}`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<UserResponse>("PATCH", url, { json: payload });
  }

  public async updateUser(user_id: number, body: UserUpdate): Promise<UserResponse> {
    return this.update_user(user_id, body);
  }

  /**
   * Get today's statistics for a user.
   */
  public async get_user_today_stats(user_id: number): Promise<TodayStatsResponse> {
    const url = `${this.baseUrl}/api/v3/users/${user_id}/stats/today`;
    return this.request<TodayStatsResponse>("GET", url);
  }

  public async getUserTodayStats(user_id: number): Promise<TodayStatsResponse> {
    return this.get_user_today_stats(user_id);
  }

  /**
   * Get the authenticated user's profile.
   */
  public async get_profile(): Promise<ProfileResponse> {
    const url = `${this.baseUrl}/api/v3/profile`;
    return this.request<ProfileResponse>("GET", url);
  }

  public async getProfile(): Promise<ProfileResponse> {
    return this.get_profile();
  }

  /**
   * Get today's statistics for the caller.
   */
  public async get_profile_today_stats(): Promise<TodayStatsResponse> {
    const url = `${this.baseUrl}/api/v3/profile/stats/today`;
    return this.request<TodayStatsResponse>("GET", url);
  }

  public async getProfileTodayStats(): Promise<TodayStatsResponse> {
    return this.get_profile_today_stats();
  }

  /**
   * List contacts.
   */
  public async get_contacts(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<ContactListResponse> {
    const url = `${this.baseUrl}/api/v3/contacts`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<ContactListResponse>("GET", url, { params });
  }

  public async getContacts(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<ContactListResponse> {
    return this.get_contacts(limit, offset, q, sort);
  }

  /**
   * Create a contact.
   */
  public async create_contact(body: ContactCreate): Promise<ContactResponse> {
    const url = `${this.baseUrl}/api/v3/contacts`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<ContactResponse>("POST", url, { json: payload });
  }

  public async createContact(body: ContactCreate): Promise<ContactResponse> {
    return this.create_contact(body);
  }

  /**
   * Get a contact by ID.
   */
  public async get_contact(contact_id: number): Promise<ContactResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}`;
    return this.request<ContactResponse>("GET", url);
  }

  public async getContact(contact_id: number): Promise<ContactResponse> {
    return this.get_contact(contact_id);
  }

  /**
   * Update a contact.
   */
  public async update_contact(contact_id: number, body: ContactUpdate): Promise<ContactResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<ContactResponse>("PATCH", url, { json: payload });
  }

  public async updateContact(contact_id: number, body: ContactUpdate): Promise<ContactResponse> {
    return this.update_contact(contact_id, body);
  }

  /**
   * Get a contact by external ID.
   */
  public async get_contact_by_external_id(external_id: string): Promise<ContactResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/by-external-id/${external_id}`;
    return this.request<ContactResponse>("GET", url);
  }

  public async getContactByExternalId(external_id: string): Promise<ContactResponse> {
    return this.get_contact_by_external_id(external_id);
  }

  /**
   * Assign a contact to a user. Pass None to unassign.
   */
  public async assign_contact(contact_id: number, assign_to_user_id?: number | null): Promise<ContactResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/assign`;
    const payload: Record<string, any> = { assign_to_user_id: assign_to_user_id };
    return this.request<ContactResponse>("PATCH", url, { json: payload });
  }

  public async assignContact(contact_id: number, assign_to_user_id?: number | null): Promise<ContactResponse> {
    return this.assign_contact(contact_id, assign_to_user_id);
  }

  /**
   * List contact custom field definitions.
   */
  public async get_contact_custom_fields(active?: boolean | null): Promise<CustomFieldDefinitionListResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/custom-fields`;
    const params = HipcallBaseClient.buildParams({ "active": active });
    return this.request<CustomFieldDefinitionListResponse>("GET", url, { params });
  }

  public async getContactCustomFields(active?: boolean | null): Promise<CustomFieldDefinitionListResponse> {
    return this.get_contact_custom_fields(active);
  }

  /**
   * List comments on a contact.
   */
  public async get_contact_comments(contact_id: number, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/comments`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<CommentListResponse>("GET", url, { params });
  }

  public async getContactComments(contact_id: number, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    return this.get_contact_comments(contact_id, limit, offset, q, sort);
  }

  /**
   * Add a comment to a contact.
   */
  public async create_contact_comment(contact_id: number, body: CommentCreate): Promise<CommentResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/comments`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<CommentResponse>("POST", url, { json: payload });
  }

  public async createContactComment(contact_id: number, body: CommentCreate): Promise<CommentResponse> {
    return this.create_contact_comment(contact_id, body);
  }

  /**
   * List a contact's consent history.
   */
  public async get_contact_consents(contact_id: number): Promise<ConsentListResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/consent`;
    return this.request<ConsentListResponse>("GET", url);
  }

  public async getContactConsents(contact_id: number): Promise<ConsentListResponse> {
    return this.get_contact_consents(contact_id);
  }

  /**
   * Record advertising consent on a contact.
   */
  public async create_contact_consent(contact_id: number, body: ConsentCreate): Promise<ConsentResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/consent`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<ConsentResponse>("POST", url, { json: payload });
  }

  public async createContactConsent(contact_id: number, body: ConsentCreate): Promise<ConsentResponse> {
    return this.create_contact_consent(contact_id, body);
  }

  /**
   * Add email addresses to a contact.
   */
  public async add_contact_emails(contact_id: number, body: EmailRequest): Promise<EmailListResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/emails`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<EmailListResponse>("POST", url, { json: payload });
  }

  public async addContactEmails(contact_id: number, body: EmailRequest): Promise<EmailListResponse> {
    return this.add_contact_emails(contact_id, body);
  }

  /**
   * Remove an email address from a contact.
   */
  public async delete_contact_email(contact_id: number, email: string): Promise<null> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/emails/${email}`;
    return this.request<null>("DELETE", url);
  }

  public async deleteContactEmail(contact_id: number, email: string): Promise<null> {
    return this.delete_contact_email(contact_id, email);
  }

  /**
   * Add phone numbers to a contact.
   */
  public async add_contact_phones(contact_id: number, body: PhoneRequest): Promise<PhoneListResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/phones`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<PhoneListResponse>("POST", url, { json: payload });
  }

  public async addContactPhones(contact_id: number, body: PhoneRequest): Promise<PhoneListResponse> {
    return this.add_contact_phones(contact_id, body);
  }

  /**
   * Remove a phone number from a contact.
   */
  public async delete_contact_phone(contact_id: number, number: string): Promise<null> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/phones/${number}`;
    return this.request<null>("DELETE", url);
  }

  public async deleteContactPhone(contact_id: number, number: string): Promise<null> {
    return this.delete_contact_phone(contact_id, number);
  }

  /**
   * List tags on a contact.
   */
  public async get_contact_tags(contact_id: number, limit: number = 10, offset: number = 0): Promise<TagListResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/tags`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset });
    return this.request<TagListResponse>("GET", url, { params });
  }

  public async getContactTags(contact_id: number, limit: number = 10, offset: number = 0): Promise<TagListResponse> {
    return this.get_contact_tags(contact_id, limit, offset);
  }

  /**
   * Add a tag to a contact.
   */
  public async add_contact_tag(contact_id: number, body: TagCreate): Promise<TagResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/tags`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<TagResponse>("POST", url, { json: payload });
  }

  public async addContactTag(contact_id: number, body: TagCreate): Promise<TagResponse> {
    return this.add_contact_tag(contact_id, body);
  }

  /**
   * Remove a tag from a contact.
   */
  public async delete_contact_tag(contact_id: number, tag_id: number): Promise<null> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/tags/${tag_id}`;
    return this.request<null>("DELETE", url);
  }

  public async deleteContactTag(contact_id: number, tag_id: number): Promise<null> {
    return this.delete_contact_tag(contact_id, tag_id);
  }

  /**
   * List companies.
   */
  public async get_companies(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CompanyListResponse> {
    const url = `${this.baseUrl}/api/v3/companies`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<CompanyListResponse>("GET", url, { params });
  }

  public async getCompanies(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CompanyListResponse> {
    return this.get_companies(limit, offset, q, sort);
  }

  /**
   * Create a company.
   */
  public async create_company(body: CompanyCreate): Promise<CompanyResponse> {
    const url = `${this.baseUrl}/api/v3/companies`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<CompanyResponse>("POST", url, { json: payload });
  }

  public async createCompany(body: CompanyCreate): Promise<CompanyResponse> {
    return this.create_company(body);
  }

  /**
   * Get a company by ID.
   */
  public async get_company(company_id: number): Promise<CompanyResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}`;
    return this.request<CompanyResponse>("GET", url);
  }

  public async getCompany(company_id: number): Promise<CompanyResponse> {
    return this.get_company(company_id);
  }

  /**
   * Update a company.
   */
  public async update_company(company_id: number, body: CompanyUpdate): Promise<CompanyResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<CompanyResponse>("PATCH", url, { json: payload });
  }

  public async updateCompany(company_id: number, body: CompanyUpdate): Promise<CompanyResponse> {
    return this.update_company(company_id, body);
  }

  /**
   * Get a company by external ID.
   */
  public async get_company_by_external_id(external_id: string): Promise<CompanyResponse> {
    const url = `${this.baseUrl}/api/v3/companies/by-external-id/${external_id}`;
    return this.request<CompanyResponse>("GET", url);
  }

  public async getCompanyByExternalId(external_id: string): Promise<CompanyResponse> {
    return this.get_company_by_external_id(external_id);
  }

  /**
   * Assign a company to a user. Pass None to unassign.
   */
  public async assign_company(company_id: number, assign_to_user_id?: number | null): Promise<CompanyResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/assign`;
    const payload: Record<string, any> = { assign_to_user_id: assign_to_user_id };
    return this.request<CompanyResponse>("PATCH", url, { json: payload });
  }

  public async assignCompany(company_id: number, assign_to_user_id?: number | null): Promise<CompanyResponse> {
    return this.assign_company(company_id, assign_to_user_id);
  }

  /**
   * List company custom field definitions.
   */
  public async get_company_custom_fields(active?: boolean | null): Promise<CustomFieldDefinitionListResponse> {
    const url = `${this.baseUrl}/api/v3/companies/custom-fields`;
    const params = HipcallBaseClient.buildParams({ "active": active });
    return this.request<CustomFieldDefinitionListResponse>("GET", url, { params });
  }

  public async getCompanyCustomFields(active?: boolean | null): Promise<CustomFieldDefinitionListResponse> {
    return this.get_company_custom_fields(active);
  }

  /**
   * List comments on a company.
   */
  public async get_company_comments(company_id: number, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/comments`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<CommentListResponse>("GET", url, { params });
  }

  public async getCompanyComments(company_id: number, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    return this.get_company_comments(company_id, limit, offset, q, sort);
  }

  /**
   * Add a comment to a company.
   */
  public async create_company_comment(company_id: number, body: CommentCreate): Promise<CommentResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/comments`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<CommentResponse>("POST", url, { json: payload });
  }

  public async createCompanyComment(company_id: number, body: CommentCreate): Promise<CommentResponse> {
    return this.create_company_comment(company_id, body);
  }

  /**
   * Add email addresses to a company.
   */
  public async add_company_emails(company_id: number, body: EmailRequest): Promise<EmailListResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/emails`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<EmailListResponse>("POST", url, { json: payload });
  }

  public async addCompanyEmails(company_id: number, body: EmailRequest): Promise<EmailListResponse> {
    return this.add_company_emails(company_id, body);
  }

  /**
   * Remove an email address from a company.
   */
  public async delete_company_email(company_id: number, email: string): Promise<null> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/emails/${email}`;
    return this.request<null>("DELETE", url);
  }

  public async deleteCompanyEmail(company_id: number, email: string): Promise<null> {
    return this.delete_company_email(company_id, email);
  }

  /**
   * Add phone numbers to a company.
   */
  public async add_company_phones(company_id: number, body: PhoneRequest): Promise<PhoneListResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/phones`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<PhoneListResponse>("POST", url, { json: payload });
  }

  public async addCompanyPhones(company_id: number, body: PhoneRequest): Promise<PhoneListResponse> {
    return this.add_company_phones(company_id, body);
  }

  /**
   * Remove a phone number from a company.
   */
  public async delete_company_phone(company_id: number, number: string): Promise<null> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/phones/${number}`;
    return this.request<null>("DELETE", url);
  }

  public async deleteCompanyPhone(company_id: number, number: string): Promise<null> {
    return this.delete_company_phone(company_id, number);
  }

  /**
   * List tags on a company.
   */
  public async get_company_tags(company_id: number, limit: number = 10, offset: number = 0): Promise<TagListResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/tags`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset });
    return this.request<TagListResponse>("GET", url, { params });
  }

  public async getCompanyTags(company_id: number, limit: number = 10, offset: number = 0): Promise<TagListResponse> {
    return this.get_company_tags(company_id, limit, offset);
  }

  /**
   * Add a tag to a company.
   */
  public async add_company_tag(company_id: number, body: TagCreate): Promise<TagResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/tags`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<TagResponse>("POST", url, { json: payload });
  }

  public async addCompanyTag(company_id: number, body: TagCreate): Promise<TagResponse> {
    return this.add_company_tag(company_id, body);
  }

  /**
   * Remove a tag from a company.
   */
  public async delete_company_tag(company_id: number, tag_id: number): Promise<null> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/tags/${tag_id}`;
    return this.request<null>("DELETE", url);
  }

  public async deleteCompanyTag(company_id: number, tag_id: number): Promise<null> {
    return this.delete_company_tag(company_id, tag_id);
  }

  /**
   * List employee-size bands.
   */
  public async get_employee_sizes(): Promise<EmployeeSizeListResponse> {
    const url = `${this.baseUrl}/api/v3/employee-sizes`;
    return this.request<EmployeeSizeListResponse>("GET", url);
  }

  public async getEmployeeSizes(): Promise<EmployeeSizeListResponse> {
    return this.get_employee_sizes();
  }

  /**
   * List life cycle values.
   */
  public async get_life_cycles(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<LifeCycleListResponse> {
    const url = `${this.baseUrl}/api/v3/life-cycles`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<LifeCycleListResponse>("GET", url, { params });
  }

  public async getLifeCycles(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<LifeCycleListResponse> {
    return this.get_life_cycles(limit, offset, q, sort);
  }

  /**
   * List sector values.
   */
  public async get_sectors(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<SectorListResponse> {
    const url = `${this.baseUrl}/api/v3/sectors`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<SectorListResponse>("GET", url, { params });
  }

  public async getSectors(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<SectorListResponse> {
    return this.get_sectors(limit, offset, q, sort);
  }

  /**
   * List traction channel (source) values.
   */
  public async get_sources(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<SourceListResponse> {
    const url = `${this.baseUrl}/api/v3/sources`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<SourceListResponse>("GET", url, { params });
  }

  public async getSources(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<SourceListResponse> {
    return this.get_sources(limit, offset, q, sort);
  }

  /**
   * List all contact-centre attributes in one call.
   */
  public async get_contact_center_attributes(): Promise<ContactCenterAttributesResponse> {
    const url = `${this.baseUrl}/api/v3/contact-center/attributes`;
    return this.request<ContactCenterAttributesResponse>("GET", url);
  }

  public async getContactCenterAttributes(): Promise<ContactCenterAttributesResponse> {
    return this.get_contact_center_attributes();
  }

  /**
   * Look up contacts and companies by email address.
   */
  public async lookup_by_email(email: string): Promise<LookupByEmailResponse> {
    const url = `${this.baseUrl}/api/v3/lookup/by_email`;
    const params = HipcallBaseClient.buildParams({ "email": email });
    return this.request<LookupByEmailResponse>("GET", url, { params });
  }

  public async lookupByEmail(email: string): Promise<LookupByEmailResponse> {
    return this.lookup_by_email(email);
  }

  /**
   * Look up contacts and companies by phone number.
   */
  public async lookup_by_phone(number: string): Promise<LookupByPhoneResponse> {
    const url = `${this.baseUrl}/api/v3/lookup/by_phone`;
    const params = HipcallBaseClient.buildParams({ "number": number });
    return this.request<LookupByPhoneResponse>("GET", url, { params });
  }

  public async lookupByPhone(number: string): Promise<LookupByPhoneResponse> {
    return this.lookup_by_phone(number);
  }

  /**
   * List tags. `type` is one of contact_centre, communication, task, ticket, content, deal.
   */
  public async get_tags(type?: string | null, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<TagListResponse> {
    const url = `${this.baseUrl}/api/v3/tags`;
    const params = HipcallBaseClient.buildParams({ "type": type, "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<TagListResponse>("GET", url, { params });
  }

  public async getTags(type?: string | null, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<TagListResponse> {
    return this.get_tags(type, limit, offset, q, sort);
  }

  /**
   * List inboxes.
   */
  public async get_inboxes(limit: number = 10, offset: number = 0, q?: string | null): Promise<InboxListResponse> {
    const url = `${this.baseUrl}/api/v3/inbox`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q });
    return this.request<InboxListResponse>("GET", url, { params });
  }

  public async getInboxes(limit: number = 10, offset: number = 0, q?: string | null): Promise<InboxListResponse> {
    return this.get_inboxes(limit, offset, q);
  }

  /**
   * Get an inbox.
   */
  public async get_inbox(inbox_id: string): Promise<InboxResponse> {
    const url = `${this.baseUrl}/api/v3/inbox/${inbox_id}`;
    return this.request<InboxResponse>("GET", url);
  }

  public async getInbox(inbox_id: string): Promise<InboxResponse> {
    return this.get_inbox(inbox_id);
  }

  /**
   * Update an inbox.
   */
  public async update_inbox(inbox_id: string, body: InboxUpdate): Promise<InboxResponse> {
    const url = `${this.baseUrl}/api/v3/inbox/${inbox_id}`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<InboxResponse>("PATCH", url, { json: payload });
  }

  public async updateInbox(inbox_id: string, body: InboxUpdate): Promise<InboxResponse> {
    return this.update_inbox(inbox_id, body);
  }

  /**
   * List conversations. `status_in` is a comma-separated list of statuses.
   */
  public async get_conversations(status_in?: string | null, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<ConversationListResponse> {
    const url = `${this.baseUrl}/api/v3/conversations`;
    const params = HipcallBaseClient.buildParams({ "status[in]": status_in, "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<ConversationListResponse>("GET", url, { params });
  }

  public async getConversations(status_in?: string | null, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<ConversationListResponse> {
    return this.get_conversations(status_in, limit, offset, q, sort);
  }

  /**
   * Get a conversation by ID. `date` (UTC, %Y-%m-%d) is required by the API spec.
   */
  public async get_conversation(conversation_id: string, date: string): Promise<ConversationResponse> {
    const url = `${this.baseUrl}/api/v3/conversations/${conversation_id}`;
    const params = HipcallBaseClient.buildParams({ "date": date });
    return this.request<ConversationResponse>("GET", url, { params });
  }

  public async getConversation(conversation_id: string, date: string): Promise<ConversationResponse> {
    return this.get_conversation(conversation_id, date);
  }

  /**
   * Update a conversation.
   */
  public async update_conversation(conversation_id: string, body: ConversationUpdate): Promise<ConversationResponse> {
    const url = `${this.baseUrl}/api/v3/conversations/${conversation_id}`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<ConversationResponse>("PATCH", url, { json: payload });
  }

  public async updateConversation(conversation_id: string, body: ConversationUpdate): Promise<ConversationResponse> {
    return this.update_conversation(conversation_id, body);
  }

  /**
   * List messages in a conversation.
   */
  public async get_conversation_messages(conversation_id: string, limit: number = 10, offset: number = 0): Promise<MessageListResponse> {
    const url = `${this.baseUrl}/api/v3/conversations/${conversation_id}/messages`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset });
    return this.request<MessageListResponse>("GET", url, { params });
  }

  public async getConversationMessages(conversation_id: string, limit: number = 10, offset: number = 0): Promise<MessageListResponse> {
    return this.get_conversation_messages(conversation_id, limit, offset);
  }

  /**
   * Send a text message to a conversation.
   */
  public async send_text_message(conversation_id: string, body: TextMessageCreate): Promise<MessageResponse> {
    const url = `${this.baseUrl}/api/v3/conversations/${conversation_id}/messages/text`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<MessageResponse>("POST", url, { json: payload });
  }

  public async sendTextMessage(conversation_id: string, body: TextMessageCreate): Promise<MessageResponse> {
    return this.send_text_message(conversation_id, body);
  }

  /**
   * Send a WhatsApp template message.
   */
  public async send_template_message(inbox_id: string, body: TemplateMessageCreate): Promise<TemplateMessageResponse> {
    const url = `${this.baseUrl}/api/v3/inbox/${inbox_id}/messages/template`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<TemplateMessageResponse>("POST", url, { json: payload });
  }

  public async sendTemplateMessage(inbox_id: string, body: TemplateMessageCreate): Promise<TemplateMessageResponse> {
    return this.send_template_message(inbox_id, body);
  }

  /**
   * Get a template send record.
   */
  public async get_template_message(inbox_id: string, template_message_id: string): Promise<TemplateMessageResponse> {
    const url = `${this.baseUrl}/api/v3/inbox/${inbox_id}/messages/template/${template_message_id}`;
    return this.request<TemplateMessageResponse>("GET", url);
  }

  public async getTemplateMessage(inbox_id: string, template_message_id: string): Promise<TemplateMessageResponse> {
    return this.get_template_message(inbox_id, template_message_id);
  }

  /**
   * List deals.
   */
  public async get_deals(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<DealListResponse> {
    const url = `${this.baseUrl}/api/v3/deals`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<DealListResponse>("GET", url, { params });
  }

  public async getDeals(limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<DealListResponse> {
    return this.get_deals(limit, offset, q, sort);
  }

  /**
   * Get a deal by ID.
   */
  public async get_deal(deal_id: number): Promise<DealResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}`;
    return this.request<DealResponse>("GET", url);
  }

  public async getDeal(deal_id: number): Promise<DealResponse> {
    return this.get_deal(deal_id);
  }

  /**
   * List comments on a deal.
   */
  public async get_deal_comments(deal_id: number, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/comments`;
    const params = HipcallBaseClient.buildParams({ "limit": limit, "offset": offset, "q": q, "sort": sort });
    return this.request<CommentListResponse>("GET", url, { params });
  }

  public async getDealComments(deal_id: number, limit: number = 10, offset: number = 0, q?: string | null, sort?: string | null): Promise<CommentListResponse> {
    return this.get_deal_comments(deal_id, limit, offset, q, sort);
  }

  /**
   * Add a comment to a deal.
   */
  public async create_deal_comment(deal_id: number, body: CommentCreate): Promise<CommentResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/comments`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<CommentResponse>("POST", url, { json: payload });
  }

  public async createDealComment(deal_id: number, body: CommentCreate): Promise<CommentResponse> {
    return this.create_deal_comment(deal_id, body);
  }

  /**
   * List published procedures.
   */
  public async get_procedures(): Promise<ProcedureListResponse> {
    const url = `${this.baseUrl}/api/v3/procedures`;
    return this.request<ProcedureListResponse>("GET", url);
  }

  public async getProcedures(): Promise<ProcedureListResponse> {
    return this.get_procedures();
  }

  /**
   * Get a published procedure by UUID.
   */
  public async get_procedure(procedure_uuid: string): Promise<ProcedureResponse> {
    const url = `${this.baseUrl}/api/v3/procedures/${procedure_uuid}`;
    return this.request<ProcedureResponse>("GET", url);
  }

  public async getProcedure(procedure_uuid: string): Promise<ProcedureResponse> {
    return this.get_procedure(procedure_uuid);
  }

  /**
   * Register a mobile device.
   */
  public async register_mobile_device(body: MobileDeviceCreate): Promise<MobileDevice> {
    const url = `${this.baseUrl}/api/v3/mobile/devices`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<MobileDevice>("POST", url, { json: payload });
  }

  public async registerMobileDevice(body: MobileDeviceCreate): Promise<MobileDevice> {
    return this.register_mobile_device(body);
  }

  /**
   * Update mobile device settings.
   */
  public async update_mobile_device(device_id: string, body: MobileDeviceUpdate): Promise<MobileDeviceUpdateResponse> {
    const url = `${this.baseUrl}/api/v3/mobile/devices/${device_id}`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<MobileDeviceUpdateResponse>("PATCH", url, { json: payload });
  }

  public async updateMobileDevice(device_id: string, body: MobileDeviceUpdate): Promise<MobileDeviceUpdateResponse> {
    return this.update_mobile_device(device_id, body);
  }

  /**
   * Unregister a mobile device.
   */
  public async delete_mobile_device(device_id: string): Promise<MobileDeviceDeleteResponse> {
    const url = `${this.baseUrl}/api/v3/mobile/devices/${device_id}`;
    return this.request<MobileDeviceDeleteResponse>("DELETE", url);
  }

  public async deleteMobileDevice(device_id: string): Promise<MobileDeviceDeleteResponse> {
    return this.delete_mobile_device(device_id);
  }

  /**
   * Register a push notification token.
   */
  public async register_push_token(body: PushTokenCreate): Promise<PushTokenResponse> {
    const url = `${this.baseUrl}/api/v3/push/token`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<PushTokenResponse>("POST", url, { json: payload });
  }

  public async registerPushToken(body: PushTokenCreate): Promise<PushTokenResponse> {
    return this.register_push_token(body);
  }

  /**
   * Delete a push notification token.
   */
  public async delete_push_token(): Promise<null> {
    const url = `${this.baseUrl}/api/v3/push/token`;
    return this.request<null>("DELETE", url);
  }

  public async deletePushToken(): Promise<null> {
    return this.delete_push_token();
  }

  /**
   * Generate a SIP JWT token.
   */
  public async create_sip_token(request?: SipTokenCreate | null): Promise<SipTokenResponse> {
    const url = `${this.baseUrl}/api/v3/sip/token`;
    const payload = request ? HipcallBaseClient.cleanBody(request) : {};
    return this.request<SipTokenResponse>("POST", url, { json: payload });
  }

  public async createSipToken(request?: SipTokenCreate | null): Promise<SipTokenResponse> {
    return this.create_sip_token(request);
  }

  /**
   * Record an attribution event.
   */
  public async create_attribution(body: AttributionCreate): Promise<AttributionResponse> {
    const url = `${this.baseUrl}/api/v3/attribution`;
    const payload = HipcallBaseClient.cleanBody(body);
    return this.request<AttributionResponse>("POST", url, { json: payload });
  }

  public async createAttribution(body: AttributionCreate): Promise<AttributionResponse> {
    return this.create_attribution(body);
  }


  // =========================================================================
  // Extended Hipcall API v3 Endpoints (OpenAPI parity: +94 endpoints)
  // =========================================================================

  /**
   * List brands
   */
  public async get_brands(): Promise<GetBrandsResponse> {
    const url = `${this.baseUrl}/api/v3/brands`;
    return this.request<GetBrandsResponse>("GET", url);
  }

  public async getBrands(): Promise<GetBrandsResponse> {
    return this.get_brands();
  }

  /**
   * Get a brand
   */
  public async get_brand(id: number | string): Promise<GetBrandResponse> {
    const url = `${this.baseUrl}/api/v3/brands/${id}`;
    return this.request<GetBrandResponse>("GET", url);
  }

  public async getBrand(id: number | string): Promise<GetBrandResponse> {
    return this.get_brand(id);
  }

  /**
   * Update a user (PUT alias)
   */
  public async replace_user(id: number | string, body?: ReplaceUserRequest | null): Promise<ReplaceUserResponse> {
    const url = `${this.baseUrl}/api/v3/users/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ReplaceUserResponse>("PUT", url, { json: payload });
  }

  public async replaceUser(id: number | string, body?: ReplaceUserRequest | null): Promise<ReplaceUserResponse> {
    return this.replace_user(id, body);
  }

  /**
   * Record an activity
   */
  public async create_activity(body?: CreateActivityRequest | null): Promise<CreateActivityResponse> {
    const url = `${this.baseUrl}/api/v3/activities`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateActivityResponse>("POST", url, { json: payload });
  }

  public async createActivity(body?: CreateActivityRequest | null): Promise<CreateActivityResponse> {
    return this.create_activity(body);
  }

  /**
   * List activity types
   */
  public async get_activity_types(): Promise<GetActivityTypesResponse> {
    const url = `${this.baseUrl}/api/v3/activity-types`;
    return this.request<GetActivityTypesResponse>("GET", url);
  }

  public async getActivityTypes(): Promise<GetActivityTypesResponse> {
    return this.get_activity_types();
  }

  /**
   * List a company's activities
   */
  public async get_company_activities(company_id: number | string, params?: GetCompanyActivitiesParams | null): Promise<GetCompanyActivitiesResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${company_id}/activities`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetCompanyActivitiesResponse>("GET", url, { params: queryParams });
  }

  public async getCompanyActivities(company_id: number | string, params?: GetCompanyActivitiesParams | null): Promise<GetCompanyActivitiesResponse> {
    return this.get_company_activities(company_id, params);
  }

  /**
   * List a contact's activities
   */
  public async get_contact_activities(contact_id: number | string, params?: GetContactActivitiesParams | null): Promise<GetContactActivitiesResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${contact_id}/activities`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetContactActivitiesResponse>("GET", url, { params: queryParams });
  }

  public async getContactActivities(contact_id: number | string, params?: GetContactActivitiesParams | null): Promise<GetContactActivitiesResponse> {
    return this.get_contact_activities(contact_id, params);
  }

  /**
   * List a deal's activities
   */
  public async get_deal_activities(deal_id: number | string, params?: GetDealActivitiesParams | null): Promise<GetDealActivitiesResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/activities`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetDealActivitiesResponse>("GET", url, { params: queryParams });
  }

  public async getDealActivities(deal_id: number | string, params?: GetDealActivitiesParams | null): Promise<GetDealActivitiesResponse> {
    return this.get_deal_activities(deal_id, params);
  }

  /**
   * List activities on records assigned to you
   */
  public async get_my_activities(params?: GetMyActivitiesParams | null): Promise<GetMyActivitiesResponse> {
    const url = `${this.baseUrl}/api/v3/me/activities`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetMyActivitiesResponse>("GET", url, { params: queryParams });
  }

  public async getMyActivities(params?: GetMyActivitiesParams | null): Promise<GetMyActivitiesResponse> {
    return this.get_my_activities(params);
  }

  /**
   * Get your activity feed read position
   */
  public async get_my_activities_last_seen(): Promise<GetMyActivitiesLastSeenResponse> {
    const url = `${this.baseUrl}/api/v3/me/activities/last_seen`;
    return this.request<GetMyActivitiesLastSeenResponse>("GET", url);
  }

  public async getMyActivitiesLastSeen(): Promise<GetMyActivitiesLastSeenResponse> {
    return this.get_my_activities_last_seen();
  }

  /**
   * Set your activity feed read position
   */
  public async set_my_activities_last_seen(body?: SetMyActivitiesLastSeenRequest | null): Promise<SetMyActivitiesLastSeenResponse> {
    const url = `${this.baseUrl}/api/v3/me/activities/last_seen`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<SetMyActivitiesLastSeenResponse>("PUT", url, { json: payload });
  }

  public async setMyActivitiesLastSeen(body?: SetMyActivitiesLastSeenRequest | null): Promise<SetMyActivitiesLastSeenResponse> {
    return this.set_my_activities_last_seen(body);
  }

  /**
   * Record an app installation's settings
   */
  public async update_app_installation_settings(installation_uuid: string, body: UpdateAppInstallationSettingsRequest): Promise<UpdateAppInstallationSettingsResponse> {
    const url = `${this.baseUrl}/api/v3/app-installations/${installation_uuid}/settings`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateAppInstallationSettingsResponse>("PUT", url, { json: payload });
  }

  public async updateAppInstallationSettings(installation_uuid: string, body: UpdateAppInstallationSettingsRequest): Promise<UpdateAppInstallationSettingsResponse> {
    return this.update_app_installation_settings(installation_uuid, body);
  }

  /**
   * Update a company (PUT alias)
   */
  public async replace_company(id: number | string, body?: ReplaceCompanyRequest | null): Promise<ReplaceCompanyResponse> {
    const url = `${this.baseUrl}/api/v3/companies/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ReplaceCompanyResponse>("PUT", url, { json: payload });
  }

  public async replaceCompany(id: number | string, body?: ReplaceCompanyRequest | null): Promise<ReplaceCompanyResponse> {
    return this.replace_company(id, body);
  }

  /**
   * Update a contact (PUT alias)
   */
  public async replace_contact(id: number | string, body?: ReplaceContactRequest | null): Promise<ReplaceContactResponse> {
    const url = `${this.baseUrl}/api/v3/contacts/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ReplaceContactResponse>("PUT", url, { json: payload });
  }

  public async replaceContact(id: number | string, body?: ReplaceContactRequest | null): Promise<ReplaceContactResponse> {
    return this.replace_contact(id, body);
  }

  /**
   * Look up a record by LinkedIn address
   */
  public async lookup_by_linkedin(params?: LookupByLinkedinParams | null): Promise<LookupByLinkedinResponse> {
    const url = `${this.baseUrl}/api/v3/lookup/by_linkedin`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<LookupByLinkedinResponse>("GET", url, { params: queryParams });
  }

  public async lookupByLinkedin(params?: LookupByLinkedinParams | null): Promise<LookupByLinkedinResponse> {
    return this.lookup_by_linkedin(params);
  }

  /**
   * Look up a company by website address
   */
  public async lookup_by_website(params?: LookupByWebsiteParams | null): Promise<LookupByWebsiteResponse> {
    const url = `${this.baseUrl}/api/v3/lookup/by_website`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<LookupByWebsiteResponse>("GET", url, { params: queryParams });
  }

  public async lookupByWebsite(params?: LookupByWebsiteParams | null): Promise<LookupByWebsiteResponse> {
    return this.lookup_by_website(params);
  }

  /**
   * Update a conversation (PUT alias)
   */
  public async replace_conversation(id: string, body?: ReplaceConversationRequest | null): Promise<ReplaceConversationResponse> {
    const url = `${this.baseUrl}/api/v3/conversations/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ReplaceConversationResponse>("PUT", url, { json: payload });
  }

  public async replaceConversation(id: string, body?: ReplaceConversationRequest | null): Promise<ReplaceConversationResponse> {
    return this.replace_conversation(id, body);
  }

  /**
   * Update an inbox (PUT alias)
   */
  public async replace_inbox(id: string, body?: ReplaceInboxRequest | null): Promise<ReplaceInboxResponse> {
    const url = `${this.baseUrl}/api/v3/inbox/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ReplaceInboxResponse>("PUT", url, { json: payload });
  }

  public async replaceInbox(id: string, body?: ReplaceInboxRequest | null): Promise<ReplaceInboxResponse> {
    return this.replace_inbox(id, body);
  }

  /**
   * Get a knowledge base article
   */
  public async get_article(id: number | string): Promise<GetArticleResponse> {
    const url = `${this.baseUrl}/api/v3/articles/${id}`;
    return this.request<GetArticleResponse>("GET", url);
  }

  public async getArticle(id: number | string): Promise<GetArticleResponse> {
    return this.get_article(id);
  }

  /**
   * Update a knowledge base article
   */
  public async update_article(id: number | string, body?: UpdateArticleRequest | null): Promise<UpdateArticleResponse> {
    const url = `${this.baseUrl}/api/v3/articles/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateArticleResponse>("PATCH", url, { json: payload });
  }

  public async updateArticle(id: number | string, body?: UpdateArticleRequest | null): Promise<UpdateArticleResponse> {
    return this.update_article(id, body);
  }

  /**
   * Publish a knowledge base article
   */
  public async publish_article(id: number | string, body?: PublishArticleRequest | null): Promise<PublishArticleResponse> {
    const url = `${this.baseUrl}/api/v3/articles/${id}/publish`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<PublishArticleResponse>("POST", url, { json: payload });
  }

  public async publishArticle(id: number | string, body?: PublishArticleRequest | null): Promise<PublishArticleResponse> {
    return this.publish_article(id, body);
  }

  /**
   * Withdraw an article's review request
   */
  public async withdraw_article_submission(id: number | string): Promise<void> {
    const url = `${this.baseUrl}/api/v3/articles/${id}/submit`;
    return this.request<void>("DELETE", url);
  }

  public async withdrawArticleSubmission(id: number | string): Promise<void> {
    return this.withdraw_article_submission(id);
  }

  /**
   * Submit an article for review
   */
  public async submit_article(id: number | string, body?: SubmitArticleRequest | null): Promise<SubmitArticleResponse> {
    const url = `${this.baseUrl}/api/v3/articles/${id}/submit`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<SubmitArticleResponse>("POST", url, { json: payload });
  }

  public async submitArticle(id: number | string, body?: SubmitArticleRequest | null): Promise<SubmitArticleResponse> {
    return this.submit_article(id, body);
  }

  /**
   * Discard an article's working copy
   */
  public async delete_article_working_copy(id: number | string): Promise<void> {
    const url = `${this.baseUrl}/api/v3/articles/${id}/working-copy`;
    return this.request<void>("DELETE", url);
  }

  public async deleteArticleWorkingCopy(id: number | string): Promise<void> {
    return this.delete_article_working_copy(id);
  }

  /**
   * Get an article's working copy
   */
  public async get_article_working_copy(id: number | string): Promise<GetArticleWorkingCopyResponse> {
    const url = `${this.baseUrl}/api/v3/articles/${id}/working-copy`;
    return this.request<GetArticleWorkingCopyResponse>("GET", url);
  }

  public async getArticleWorkingCopy(id: number | string): Promise<GetArticleWorkingCopyResponse> {
    return this.get_article_working_copy(id);
  }

  /**
   * Update an article's working copy
   */
  public async update_article_working_copy(id: number | string, body?: UpdateArticleWorkingCopyRequest | null): Promise<UpdateArticleWorkingCopyResponse> {
    const url = `${this.baseUrl}/api/v3/articles/${id}/working-copy`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateArticleWorkingCopyResponse>("PUT", url, { json: payload });
  }

  public async updateArticleWorkingCopy(id: number | string, body?: UpdateArticleWorkingCopyRequest | null): Promise<UpdateArticleWorkingCopyResponse> {
    return this.update_article_working_copy(id, body);
  }

  /**
   * Update a knowledge base category
   */
  public async update_category(id: number | string, body?: UpdateCategoryRequest | null): Promise<UpdateCategoryResponse> {
    const url = `${this.baseUrl}/api/v3/categories/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateCategoryResponse>("PATCH", url, { json: payload });
  }

  public async updateCategory(id: number | string, body?: UpdateCategoryRequest | null): Promise<UpdateCategoryResponse> {
    return this.update_category(id, body);
  }

  /**
   * Reorder a category's articles
   */
  public async reorder_category_articles(id: number | string, body?: ReorderCategoryArticlesRequest | null): Promise<ReorderCategoryArticlesResponse> {
    const url = `${this.baseUrl}/api/v3/categories/${id}/articles/order`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ReorderCategoryArticlesResponse>("PUT", url, { json: payload });
  }

  public async reorderCategoryArticles(id: number | string, body?: ReorderCategoryArticlesRequest | null): Promise<ReorderCategoryArticlesResponse> {
    return this.reorder_category_articles(id, body);
  }

  /**
   * List knowledge bases
   */
  public async get_contents(): Promise<GetContentsResponse> {
    const url = `${this.baseUrl}/api/v3/contents`;
    return this.request<GetContentsResponse>("GET", url);
  }

  public async getContents(): Promise<GetContentsResponse> {
    return this.get_contents();
  }

  /**
   * List knowledge base articles
   */
  public async get_content_articles(content_id: number | string, params?: GetContentArticlesParams | null): Promise<GetContentArticlesResponse> {
    const url = `${this.baseUrl}/api/v3/contents/${content_id}/articles`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetContentArticlesResponse>("GET", url, { params: queryParams });
  }

  public async getContentArticles(content_id: number | string, params?: GetContentArticlesParams | null): Promise<GetContentArticlesResponse> {
    return this.get_content_articles(content_id, params);
  }

  /**
   * Create a knowledge base article
   */
  public async create_content_article(content_id: number | string, body?: CreateContentArticleRequest | null): Promise<CreateContentArticleResponse> {
    const url = `${this.baseUrl}/api/v3/contents/${content_id}/articles`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateContentArticleResponse>("POST", url, { json: payload });
  }

  public async createContentArticle(content_id: number | string, body?: CreateContentArticleRequest | null): Promise<CreateContentArticleResponse> {
    return this.create_content_article(content_id, body);
  }

  /**
   * Create or update a knowledge base article by key
   */
  public async upsert_content_article_by_key(content_id: number | string, external_key: string, body?: UpsertContentArticleByKeyRequest | null): Promise<UpsertContentArticleByKeyResponse> {
    const url = `${this.baseUrl}/api/v3/contents/${content_id}/articles/by-key/${external_key}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpsertContentArticleByKeyResponse>("PUT", url, { json: payload });
  }

  public async upsertContentArticleByKey(content_id: number | string, external_key: string, body?: UpsertContentArticleByKeyRequest | null): Promise<UpsertContentArticleByKeyResponse> {
    return this.upsert_content_article_by_key(content_id, external_key, body);
  }

  /**
   * List articles that contain interface texts
   */
  public async find_content_article_text_matches(content_id: number | string, body?: FindContentArticleTextMatchesRequest | null): Promise<FindContentArticleTextMatchesResponse> {
    const url = `${this.baseUrl}/api/v3/contents/${content_id}/articles/text-matches`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<FindContentArticleTextMatchesResponse>("POST", url, { json: payload });
  }

  public async findContentArticleTextMatches(content_id: number | string, body?: FindContentArticleTextMatchesRequest | null): Promise<FindContentArticleTextMatchesResponse> {
    return this.find_content_article_text_matches(content_id, body);
  }

  /**
   * List knowledge base categories
   */
  public async get_content_categories(content_id: number | string): Promise<GetContentCategoriesResponse> {
    const url = `${this.baseUrl}/api/v3/contents/${content_id}/categories`;
    return this.request<GetContentCategoriesResponse>("GET", url);
  }

  public async getContentCategories(content_id: number | string): Promise<GetContentCategoriesResponse> {
    return this.get_content_categories(content_id);
  }

  /**
   * Create a knowledge base category
   */
  public async create_content_category(content_id: number | string, body?: CreateContentCategoryRequest | null): Promise<CreateContentCategoryResponse> {
    const url = `${this.baseUrl}/api/v3/contents/${content_id}/categories`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateContentCategoryResponse>("POST", url, { json: payload });
  }

  public async createContentCategory(content_id: number | string, body?: CreateContentCategoryRequest | null): Promise<CreateContentCategoryResponse> {
    return this.create_content_category(content_id, body);
  }

  /**
   * Reorder knowledge base categories
   */
  public async reorder_content_categories(content_id: number | string, body?: ReorderContentCategoriesRequest | null): Promise<ReorderContentCategoriesResponse> {
    const url = `${this.baseUrl}/api/v3/contents/${content_id}/categories/order`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ReorderContentCategoriesResponse>("PUT", url, { json: payload });
  }

  public async reorderContentCategories(content_id: number | string, body?: ReorderContentCategoriesRequest | null): Promise<ReorderContentCategoriesResponse> {
    return this.reorder_content_categories(content_id, body);
  }

  /**
   * Get a knowledge base
   */
  public async get_content(id: number | string): Promise<GetContentResponse> {
    const url = `${this.baseUrl}/api/v3/contents/${id}`;
    return this.request<GetContentResponse>("GET", url);
  }

  public async getContent(id: number | string): Promise<GetContentResponse> {
    return this.get_content(id);
  }

  /**
   * List media
   */
  public async get_media_list(params?: GetMediaListParams | null): Promise<GetMediaListResponse> {
    const url = `${this.baseUrl}/api/v3/media`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetMediaListResponse>("GET", url, { params: queryParams });
  }

  public async getMediaList(params?: GetMediaListParams | null): Promise<GetMediaListResponse> {
    return this.get_media_list(params);
  }

  /**
   * Upload an image
   */
  public async upload_media(body?: UploadMediaRequest | null): Promise<UploadMediaResponse> {
    const url = `${this.baseUrl}/api/v3/media`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UploadMediaResponse>("POST", url, { json: payload });
  }

  public async uploadMedia(body?: UploadMediaRequest | null): Promise<UploadMediaResponse> {
    return this.upload_media(body);
  }

  /**
   * Get a media file
   */
  public async get_media(uuid: string): Promise<GetMediaResponse> {
    const url = `${this.baseUrl}/api/v3/media/${uuid}`;
    return this.request<GetMediaResponse>("GET", url);
  }

  public async getMedia(uuid: string): Promise<GetMediaResponse> {
    return this.get_media(uuid);
  }

  /**
   * List media usages
   */
  public async get_media_usages(uuid: string): Promise<GetMediaUsagesResponse> {
    const url = `${this.baseUrl}/api/v3/media/${uuid}/usages`;
    return this.request<GetMediaUsagesResponse>("GET", url);
  }

  public async getMediaUsages(uuid: string): Promise<GetMediaUsagesResponse> {
    return this.get_media_usages(uuid);
  }

  /**
   * Get the deal of a call
   */
  public async get_call_deal(call_id: string): Promise<GetCallDealResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/deal`;
    return this.request<GetCallDealResponse>("GET", url);
  }

  public async getCallDeal(call_id: string): Promise<GetCallDealResponse> {
    return this.get_call_deal(call_id);
  }

  /**
   * Set the deal of a call
   */
  public async set_call_deal(call_id: string, body?: SetCallDealRequest | null): Promise<SetCallDealResponse> {
    const url = `${this.baseUrl}/api/v3/calls/${call_id}/deal`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<SetCallDealResponse>("PUT", url, { json: payload });
  }

  public async setCallDeal(call_id: string, body?: SetCallDealRequest | null): Promise<SetCallDealResponse> {
    return this.set_call_deal(call_id, body);
  }

  /**
   * Place an announcement call
   */
  public async create_announcement_call(body?: CreateAnnouncementCallRequest | null): Promise<CreateAnnouncementCallResponse> {
    const url = `${this.baseUrl}/api/v3/calls/announcement`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateAnnouncementCallResponse>("POST", url, { json: payload });
  }

  public async createAnnouncementCall(body?: CreateAnnouncementCallRequest | null): Promise<CreateAnnouncementCallResponse> {
    return this.create_announcement_call(body);
  }

  /**
   * List numbers for sale
   */
  public async get_number_offerings(params?: GetNumberOfferingsParams | null): Promise<GetNumberOfferingsResponse> {
    const url = `${this.baseUrl}/api/v3/numbers/offerings`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetNumberOfferingsResponse>("GET", url, { params: queryParams });
  }

  public async getNumberOfferings(params?: GetNumberOfferingsParams | null): Promise<GetNumberOfferingsResponse> {
    return this.get_number_offerings(params);
  }

  /**
   * List SIP connections
   */
  public async get_sip_connections(params?: GetSipConnectionsParams | null): Promise<GetSipConnectionsResponse> {
    const url = `${this.baseUrl}/api/v3/sip-connections`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetSipConnectionsResponse>("GET", url, { params: queryParams });
  }

  public async getSipConnections(params?: GetSipConnectionsParams | null): Promise<GetSipConnectionsResponse> {
    return this.get_sip_connections(params);
  }

  /**
   * Create a SIP connection
   */
  public async create_sip_connection(body?: CreateSipConnectionRequest | null): Promise<CreateSipConnectionResponse> {
    const url = `${this.baseUrl}/api/v3/sip-connections`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateSipConnectionResponse>("POST", url, { json: payload });
  }

  public async createSipConnection(body?: CreateSipConnectionRequest | null): Promise<CreateSipConnectionResponse> {
    return this.create_sip_connection(body);
  }

  /**
   * Get a SIP connection
   */
  public async get_sip_connection(id: number | string): Promise<GetSipConnectionResponse> {
    const url = `${this.baseUrl}/api/v3/sip-connections/${id}`;
    return this.request<GetSipConnectionResponse>("GET", url);
  }

  public async getSipConnection(id: number | string): Promise<GetSipConnectionResponse> {
    return this.get_sip_connection(id);
  }

  /**
   * Update a SIP connection
   */
  public async update_sip_connection(id: number | string, body?: UpdateSipConnectionRequest | null): Promise<UpdateSipConnectionResponse> {
    const url = `${this.baseUrl}/api/v3/sip-connections/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateSipConnectionResponse>("PATCH", url, { json: payload });
  }

  public async updateSipConnection(id: number | string, body?: UpdateSipConnectionRequest | null): Promise<UpdateSipConnectionResponse> {
    return this.update_sip_connection(id, body);
  }

  /**
   * Generate a new password for a SIP connection
   */
  public async reset_sip_connection_password(id: number | string): Promise<ResetSipConnectionPasswordResponse> {
    const url = `${this.baseUrl}/api/v3/sip-connections/${id}/reset-password`;
    return this.request<ResetSipConnectionPasswordResponse>("POST", url);
  }

  public async resetSipConnectionPassword(id: number | string): Promise<ResetSipConnectionPasswordResponse> {
    return this.reset_sip_connection_password(id);
  }

  /**
   * List speed dials
   */
  public async get_speed_dials(params?: GetSpeedDialsParams | null): Promise<GetSpeedDialsResponse> {
    const url = `${this.baseUrl}/api/v3/speed-dials`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetSpeedDialsResponse>("GET", url, { params: queryParams });
  }

  public async getSpeedDials(params?: GetSpeedDialsParams | null): Promise<GetSpeedDialsResponse> {
    return this.get_speed_dials(params);
  }

  /**
   * Create a speed dial
   */
  public async create_speed_dial(body?: CreateSpeedDialRequest | null): Promise<CreateSpeedDialResponse> {
    const url = `${this.baseUrl}/api/v3/speed-dials`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateSpeedDialResponse>("POST", url, { json: payload });
  }

  public async createSpeedDial(body?: CreateSpeedDialRequest | null): Promise<CreateSpeedDialResponse> {
    return this.create_speed_dial(body);
  }

  /**
   * Get a speed dial
   */
  public async get_speed_dial(id: string): Promise<GetSpeedDialResponse> {
    const url = `${this.baseUrl}/api/v3/speed-dials/${id}`;
    return this.request<GetSpeedDialResponse>("GET", url);
  }

  public async getSpeedDial(id: string): Promise<GetSpeedDialResponse> {
    return this.get_speed_dial(id);
  }

  /**
   * Update a speed dial
   */
  public async update_speed_dial(id: string, body?: UpdateSpeedDialRequest | null): Promise<UpdateSpeedDialResponse> {
    const url = `${this.baseUrl}/api/v3/speed-dials/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateSpeedDialResponse>("PATCH", url, { json: payload });
  }

  public async updateSpeedDial(id: string, body?: UpdateSpeedDialRequest | null): Promise<UpdateSpeedDialResponse> {
    return this.update_speed_dial(id, body);
  }

  /**
   * Create a customer payment page link
   */
  public async create_customer_portal_session(body?: CreateCustomerPortalSessionRequest | null): Promise<CreateCustomerPortalSessionResponse> {
    const url = `${this.baseUrl}/api/v3/customer_portal_sessions`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateCustomerPortalSessionResponse>("POST", url, { json: payload });
  }

  public async createCustomerPortalSession(body?: CreateCustomerPortalSessionRequest | null): Promise<CreateCustomerPortalSessionResponse> {
    return this.create_customer_portal_session(body);
  }

  /**
   * Create a deal
   */
  public async create_deal(body?: CreateDealRequest | null): Promise<CreateDealResponse> {
    const url = `${this.baseUrl}/api/v3/deals`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateDealResponse>("POST", url, { json: payload });
  }

  public async createDeal(body?: CreateDealRequest | null): Promise<CreateDealResponse> {
    return this.create_deal(body);
  }

  /**
   * List a deal's payment schedule
   */
  public async get_deal_payment_schedule(deal_id: number | string, params?: GetDealPaymentScheduleParams | null): Promise<GetDealPaymentScheduleResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payment-schedule`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetDealPaymentScheduleResponse>("GET", url, { params: queryParams });
  }

  public async getDealPaymentSchedule(deal_id: number | string, params?: GetDealPaymentScheduleParams | null): Promise<GetDealPaymentScheduleResponse> {
    return this.get_deal_payment_schedule(deal_id, params);
  }

  /**
   * Update a payment due
   */
  public async update_deal_payment_schedule_item(deal_id: number | string, id: number | string, body?: UpdateDealPaymentScheduleItemRequest | null): Promise<UpdateDealPaymentScheduleItemResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payment-schedule/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateDealPaymentScheduleItemResponse>("PATCH", url, { json: payload });
  }

  public async updateDealPaymentScheduleItem(deal_id: number | string, id: number | string, body?: UpdateDealPaymentScheduleItemRequest | null): Promise<UpdateDealPaymentScheduleItemResponse> {
    return this.update_deal_payment_schedule_item(deal_id, id, body);
  }

  /**
   * Record a payment due as processed
   */
  public async fulfill_deal_payment_schedule_item(deal_id: number | string, id: number | string, body?: FulfillDealPaymentScheduleItemRequest | null): Promise<FulfillDealPaymentScheduleItemResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payment-schedule/${id}/fulfillments`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<FulfillDealPaymentScheduleItemResponse>("POST", url, { json: payload });
  }

  public async fulfillDealPaymentScheduleItem(deal_id: number | string, id: number | string, body?: FulfillDealPaymentScheduleItemRequest | null): Promise<FulfillDealPaymentScheduleItemResponse> {
    return this.fulfill_deal_payment_schedule_item(deal_id, id, body);
  }

  /**
   * Set the answer for periods before the payment schedule
   */
  public async set_deal_payment_schedule_prior_answer(deal_id: number | string, body?: SetDealPaymentSchedulePriorAnswerRequest | null): Promise<SetDealPaymentSchedulePriorAnswerResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payment-schedule/prior-answer`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<SetDealPaymentSchedulePriorAnswerResponse>("PUT", url, { json: payload });
  }

  public async setDealPaymentSchedulePriorAnswer(deal_id: number | string, body?: SetDealPaymentSchedulePriorAnswerRequest | null): Promise<SetDealPaymentSchedulePriorAnswerResponse> {
    return this.set_deal_payment_schedule_prior_answer(deal_id, body);
  }

  /**
   * List a deal's payments
   */
  public async get_deal_payments(deal_id: number | string, params?: GetDealPaymentsParams | null): Promise<GetDealPaymentsResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payments`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetDealPaymentsResponse>("GET", url, { params: queryParams });
  }

  public async getDealPayments(deal_id: number | string, params?: GetDealPaymentsParams | null): Promise<GetDealPaymentsResponse> {
    return this.get_deal_payments(deal_id, params);
  }

  /**
   * Record a payment
   */
  public async create_deal_payment(deal_id: number | string, body?: CreateDealPaymentRequest | null): Promise<CreateDealPaymentResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payments`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateDealPaymentResponse>("POST", url, { json: payload });
  }

  public async createDealPayment(deal_id: number | string, body?: CreateDealPaymentRequest | null): Promise<CreateDealPaymentResponse> {
    return this.create_deal_payment(deal_id, body);
  }

  /**
   * Record a refund
   */
  public async refund_deal_payment(deal_id: number | string, id: number | string, body?: RefundDealPaymentRequest | null): Promise<RefundDealPaymentResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payments/${id}/refunds`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<RefundDealPaymentResponse>("POST", url, { json: payload });
  }

  public async refundDealPayment(deal_id: number | string, id: number | string, body?: RefundDealPaymentRequest | null): Promise<RefundDealPaymentResponse> {
    return this.refund_deal_payment(deal_id, id, body);
  }

  /**
   * Record a payment as void
   */
  public async void_deal_payment(deal_id: number | string, id: number | string, body?: VoidDealPaymentRequest | null): Promise<VoidDealPaymentResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payments/${id}/void`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<VoidDealPaymentResponse>("POST", url, { json: payload });
  }

  public async voidDealPayment(deal_id: number | string, id: number | string, body?: VoidDealPaymentRequest | null): Promise<VoidDealPaymentResponse> {
    return this.void_deal_payment(deal_id, id, body);
  }

  /**
   * Record what happens to the service after a refund
   */
  public async decide_deal_payment_refund_service(deal_id: number | string, payment_id: number | string, id: number | string, body?: DecideDealPaymentRefundServiceRequest | null): Promise<DecideDealPaymentRefundServiceResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payments/${payment_id}/refunds/${id}/service`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<DecideDealPaymentRefundServiceResponse>("POST", url, { json: payload });
  }

  public async decideDealPaymentRefundService(deal_id: number | string, payment_id: number | string, id: number | string, body?: DecideDealPaymentRefundServiceRequest | null): Promise<DecideDealPaymentRefundServiceResponse> {
    return this.decide_deal_payment_refund_service(deal_id, payment_id, id, body);
  }

  /**
   * Update a deal
   */
  public async update_deal(id: number | string, body?: UpdateDealRequest | null): Promise<UpdateDealResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateDealResponse>("PATCH", url, { json: payload });
  }

  public async updateDeal(id: number | string, body?: UpdateDealRequest | null): Promise<UpdateDealResponse> {
    return this.update_deal(id, body);
  }

  /**
   * Update a deal's end
   */
  public async update_deal_end(id: number | string, body?: UpdateDealEndRequest | null): Promise<UpdateDealEndResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/end`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateDealEndResponse>("PATCH", url, { json: payload });
  }

  public async updateDealEnd(id: number | string, body?: UpdateDealEndRequest | null): Promise<UpdateDealEndResponse> {
    return this.update_deal_end(id, body);
  }

  /**
   * End a deal's subscription
   */
  public async end_deal(id: number | string, body?: EndDealRequest | null): Promise<EndDealResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/end`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<EndDealResponse>("POST", url, { json: payload });
  }

  public async endDeal(id: number | string, body?: EndDealRequest | null): Promise<EndDealResponse> {
    return this.end_deal(id, body);
  }

  /**
   * Remove a deal's end
   */
  public async remove_deal_end(id: number | string, body?: RemoveDealEndRequest | null): Promise<RemoveDealEndResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/end/remove`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<RemoveDealEndResponse>("POST", url, { json: payload });
  }

  public async removeDealEnd(id: number | string, body?: RemoveDealEndRequest | null): Promise<RemoveDealEndResponse> {
    return this.remove_deal_end(id, body);
  }

  /**
   * Set a deal's line items
   */
  public async set_deal_line_items(id: number | string, body?: SetDealLineItemsRequest | null): Promise<SetDealLineItemsResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/line-items`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<SetDealLineItemsResponse>("PUT", url, { json: payload });
  }

  public async setDealLineItems(id: number | string, body?: SetDealLineItemsRequest | null): Promise<SetDealLineItemsResponse> {
    return this.set_deal_line_items(id, body);
  }

  /**
   * Mark a deal as lost
   */
  public async mark_deal_lost(id: number | string, body?: MarkDealLostRequest | null): Promise<MarkDealLostResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/lost`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<MarkDealLostResponse>("POST", url, { json: payload });
  }

  public async markDealLost(id: number | string, body?: MarkDealLostRequest | null): Promise<MarkDealLostResponse> {
    return this.mark_deal_lost(id, body);
  }

  /**
   * Reopen a deal
   */
  public async reopen_deal(id: number | string, body?: ReopenDealRequest | null): Promise<ReopenDealResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/reopen`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ReopenDealResponse>("POST", url, { json: payload });
  }

  public async reopenDeal(id: number | string, body?: ReopenDealRequest | null): Promise<ReopenDealResponse> {
    return this.reopen_deal(id, body);
  }

  /**
   * Set a deal's stage
   */
  public async set_deal_stage(id: number | string, body?: SetDealStageRequest | null): Promise<SetDealStageResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/stage`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<SetDealStageResponse>("POST", url, { json: payload });
  }

  public async setDealStage(id: number | string, body?: SetDealStageRequest | null): Promise<SetDealStageResponse> {
    return this.set_deal_stage(id, body);
  }

  /**
   * Mark a deal as won
   */
  public async mark_deal_won(id: number | string, body?: MarkDealWonRequest | null): Promise<MarkDealWonResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/won`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<MarkDealWonResponse>("POST", url, { json: payload });
  }

  public async markDealWon(id: number | string, body?: MarkDealWonRequest | null): Promise<MarkDealWonResponse> {
    return this.mark_deal_won(id, body);
  }

  /**
   * List deal custom field definitions
   */
  public async get_deal_custom_fields(params?: GetDealCustomFieldsParams | null): Promise<GetDealCustomFieldsResponse> {
    const url = `${this.baseUrl}/api/v3/deals/custom-fields`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetDealCustomFieldsResponse>("GET", url, { params: queryParams });
  }

  public async getDealCustomFields(params?: GetDealCustomFieldsParams | null): Promise<GetDealCustomFieldsResponse> {
    return this.get_deal_custom_fields(params);
  }

  /**
   * List payments
   */
  public async get_payments(params?: GetPaymentsParams | null): Promise<GetPaymentsResponse> {
    const url = `${this.baseUrl}/api/v3/payments`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetPaymentsResponse>("GET", url, { params: queryParams });
  }

  public async getPayments(params?: GetPaymentsParams | null): Promise<GetPaymentsResponse> {
    return this.get_payments(params);
  }

  /**
   * Record a payment as processed
   */
  public async fulfill_payment(id: number | string, body?: FulfillPaymentRequest | null): Promise<FulfillPaymentResponse> {
    const url = `${this.baseUrl}/api/v3/payments/${id}/fulfillments`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<FulfillPaymentResponse>("POST", url, { json: payload });
  }

  public async fulfillPayment(id: number | string, body?: FulfillPaymentRequest | null): Promise<FulfillPaymentResponse> {
    return this.fulfill_payment(id, body);
  }

  /**
   * List pipelines
   */
  public async get_pipelines(): Promise<GetPipelinesResponse> {
    const url = `${this.baseUrl}/api/v3/pipelines`;
    return this.request<GetPipelinesResponse>("GET", url);
  }

  public async getPipelines(): Promise<GetPipelinesResponse> {
    return this.get_pipelines();
  }

  /**
   * List product categories
   */
  public async get_product_categories(params?: GetProductCategoriesParams | null): Promise<GetProductCategoriesResponse> {
    const url = `${this.baseUrl}/api/v3/product-categories`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetProductCategoriesResponse>("GET", url, { params: queryParams });
  }

  public async getProductCategories(params?: GetProductCategoriesParams | null): Promise<GetProductCategoriesResponse> {
    return this.get_product_categories(params);
  }

  /**
   * List products
   */
  public async get_products(params?: GetProductsParams | null): Promise<GetProductsResponse> {
    const url = `${this.baseUrl}/api/v3/products`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetProductsResponse>("GET", url, { params: queryParams });
  }

  public async getProducts(params?: GetProductsParams | null): Promise<GetProductsResponse> {
    return this.get_products(params);
  }

  /**
   * Get a product
   */
  public async get_product(id: number | string): Promise<GetProductResponse> {
    const url = `${this.baseUrl}/api/v3/products/${id}`;
    return this.request<GetProductResponse>("GET", url);
  }

  public async getProduct(id: number | string): Promise<GetProductResponse> {
    return this.get_product(id);
  }

  /**
   * Update a task (PUT alias)
   */
  public async replace_task(id: number | string, body?: ReplaceTaskRequest | null): Promise<ReplaceTaskResponse> {
    const url = `${this.baseUrl}/api/v3/tasks/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ReplaceTaskResponse>("PUT", url, { json: payload });
  }

  public async replaceTask(id: number | string, body?: ReplaceTaskRequest | null): Promise<ReplaceTaskResponse> {
    return this.replace_task(id, body);
  }

  /**
   * List webhook event types
   */
  public async get_webhook_event_types(): Promise<GetWebhookEventTypesResponse> {
    const url = `${this.baseUrl}/api/v3/webhook-event-types`;
    return this.request<GetWebhookEventTypesResponse>("GET", url);
  }

  public async getWebhookEventTypes(): Promise<GetWebhookEventTypesResponse> {
    return this.get_webhook_event_types();
  }

  /**
   * List webhooks
   */
  public async get_webhooks(): Promise<GetWebhooksResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks`;
    return this.request<GetWebhooksResponse>("GET", url);
  }

  public async getWebhooks(): Promise<GetWebhooksResponse> {
    return this.get_webhooks();
  }

  /**
   * Create a webhook
   */
  public async create_webhook(body?: CreateWebhookRequest | null): Promise<CreateWebhookResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateWebhookResponse>("POST", url, { json: payload });
  }

  public async createWebhook(body?: CreateWebhookRequest | null): Promise<CreateWebhookResponse> {
    return this.create_webhook(body);
  }

  /**
   * Delete a webhook
   */
  public async delete_webhook(id: string): Promise<void> {
    const url = `${this.baseUrl}/api/v3/webhooks/${id}`;
    return this.request<void>("DELETE", url);
  }

  public async deleteWebhook(id: string): Promise<void> {
    return this.delete_webhook(id);
  }

  /**
   * Get a webhook
   */
  public async get_webhook(id: string): Promise<GetWebhookResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks/${id}`;
    return this.request<GetWebhookResponse>("GET", url);
  }

  public async getWebhook(id: string): Promise<GetWebhookResponse> {
    return this.get_webhook(id);
  }

  /**
   * Update a webhook
   */
  public async update_webhook(id: string, body?: UpdateWebhookRequest | null): Promise<UpdateWebhookResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateWebhookResponse>("PATCH", url, { json: payload });
  }

  public async updateWebhook(id: string, body?: UpdateWebhookRequest | null): Promise<UpdateWebhookResponse> {
    return this.update_webhook(id, body);
  }

  /**
   * List webhook deliveries
   */
  public async get_webhook_deliveries(webhook_id: string, params?: GetWebhookDeliveriesParams | null): Promise<GetWebhookDeliveriesResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks/${webhook_id}/deliveries`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetWebhookDeliveriesResponse>("GET", url, { params: queryParams });
  }

  public async getWebhookDeliveries(webhook_id: string, params?: GetWebhookDeliveriesParams | null): Promise<GetWebhookDeliveriesResponse> {
    return this.get_webhook_deliveries(webhook_id, params);
  }

  /**
   * Get a webhook delivery
   */
  public async get_webhook_delivery(webhook_id: string, delivery_id: number | string): Promise<GetWebhookDeliveryResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks/${webhook_id}/deliveries/${delivery_id}`;
    return this.request<GetWebhookDeliveryResponse>("GET", url);
  }

  public async getWebhookDelivery(webhook_id: string, delivery_id: number | string): Promise<GetWebhookDeliveryResponse> {
    return this.get_webhook_delivery(webhook_id, delivery_id);
  }

  /**
   * Send a webhook delivery again
   */
  public async resend_webhook_delivery(webhook_id: string, delivery_id: number | string): Promise<ResendWebhookDeliveryResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks/${webhook_id}/deliveries/${delivery_id}/resend`;
    return this.request<ResendWebhookDeliveryResponse>("POST", url);
  }

  public async resendWebhookDelivery(webhook_id: string, delivery_id: number | string): Promise<ResendWebhookDeliveryResponse> {
    return this.resend_webhook_delivery(webhook_id, delivery_id);
  }

  /**
   * Send a webhook's failed deliveries again
   */
  public async resend_failed_webhook_deliveries(webhook_id: string, body?: ResendFailedWebhookDeliveriesRequest | null): Promise<ResendFailedWebhookDeliveriesResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks/${webhook_id}/resend-failed`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<ResendFailedWebhookDeliveriesResponse>("POST", url, { json: payload });
  }

  public async resendFailedWebhookDeliveries(webhook_id: string, body?: ResendFailedWebhookDeliveriesRequest | null): Promise<ResendFailedWebhookDeliveriesResponse> {
    return this.resend_failed_webhook_deliveries(webhook_id, body);
  }

  /**
   * Generate a new webhook signing secret
   */
  public async rotate_webhook_secret(webhook_id: string): Promise<RotateWebhookSecretResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks/${webhook_id}/rotate-secret`;
    return this.request<RotateWebhookSecretResponse>("POST", url);
  }

  public async rotateWebhookSecret(webhook_id: string): Promise<RotateWebhookSecretResponse> {
    return this.rotate_webhook_secret(webhook_id);
  }

  /**
   * Send a test event to a webhook
   */
  public async test_webhook(webhook_id: string): Promise<TestWebhookResponse> {
    const url = `${this.baseUrl}/api/v3/webhooks/${webhook_id}/test`;
    return this.request<TestWebhookResponse>("POST", url);
  }

  public async testWebhook(webhook_id: string): Promise<TestWebhookResponse> {
    return this.test_webhook(webhook_id);
  }


  // =========================================================================
  // Feedback & Extended Sales Endpoints (+17 endpoints -> 215 total)
  // =========================================================================

  /**
   * List announcements
   */
  public async get_idea_announcements(params?: GetIdeaAnnouncementsParams | null): Promise<GetIdeaAnnouncementsResponse> {
    const url = `${this.baseUrl}/api/v3/idea-announcements`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetIdeaAnnouncementsResponse>("GET", url, { params: queryParams });
  }

  public async getIdeaAnnouncements(params?: GetIdeaAnnouncementsParams | null): Promise<GetIdeaAnnouncementsResponse> {
    return this.get_idea_announcements(params);
  }

  /**
   * Create an announcement
   */
  public async create_idea_announcement(body?: CreateIdeaAnnouncementRequest | null): Promise<CreateIdeaAnnouncementResponse> {
    const url = `${this.baseUrl}/api/v3/idea-announcements`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateIdeaAnnouncementResponse>("POST", url, { json: payload });
  }

  public async createIdeaAnnouncement(body?: CreateIdeaAnnouncementRequest | null): Promise<CreateIdeaAnnouncementResponse> {
    return this.create_idea_announcement(body);
  }

  /**
   * Publish an announcement
   */
  public async publish_idea_announcement(id: number | string, body?: PublishIdeaAnnouncementRequest | null): Promise<PublishIdeaAnnouncementResponse> {
    const url = `${this.baseUrl}/api/v3/idea-announcements/${id}/publish`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<PublishIdeaAnnouncementResponse>("POST", url, { json: payload });
  }

  public async publishIdeaAnnouncement(id: number | string, body?: PublishIdeaAnnouncementRequest | null): Promise<PublishIdeaAnnouncementResponse> {
    return this.publish_idea_announcement(id, body);
  }

  /**
   * List ideas
   */
  public async get_ideas(params?: GetIdeasParams | null): Promise<GetIdeasResponse> {
    const url = `${this.baseUrl}/api/v3/ideas`;
    const queryParams = params ? HipcallBaseClient.buildParams(params) : undefined;
    return this.request<GetIdeasResponse>("GET", url, { params: queryParams });
  }

  public async getIdeas(params?: GetIdeasParams | null): Promise<GetIdeasResponse> {
    return this.get_ideas(params);
  }

  /**
   * Create an idea
   */
  public async create_idea(body?: CreateIdeaRequest | null): Promise<CreateIdeaResponse> {
    const url = `${this.baseUrl}/api/v3/ideas`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateIdeaResponse>("POST", url, { json: payload });
  }

  public async createIdea(body?: CreateIdeaRequest | null): Promise<CreateIdeaResponse> {
    return this.create_idea(body);
  }

  /**
   * Get an idea
   */
  public async get_idea(id: number | string): Promise<GetIdeaResponse> {
    const url = `${this.baseUrl}/api/v3/ideas/${id}`;
    return this.request<GetIdeaResponse>("GET", url);
  }

  public async getIdea(id: number | string): Promise<GetIdeaResponse> {
    return this.get_idea(id);
  }

  /**
   * Update an idea
   */
  public async update_idea(id: number | string, body?: UpdateIdeaRequest | null): Promise<UpdateIdeaResponse> {
    const url = `${this.baseUrl}/api/v3/ideas/${id}`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<UpdateIdeaResponse>("PATCH", url, { json: payload });
  }

  public async updateIdea(id: number | string, body?: UpdateIdeaRequest | null): Promise<UpdateIdeaResponse> {
    return this.update_idea(id, body);
  }

  /**
   * Add a comment to an idea
   */
  public async create_idea_comment(id: number | string, body?: CreateIdeaCommentRequest | null): Promise<CreateIdeaCommentResponse> {
    const url = `${this.baseUrl}/api/v3/ideas/${id}/comments`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CreateIdeaCommentResponse>("POST", url, { json: payload });
  }

  public async createIdeaComment(id: number | string, body?: CreateIdeaCommentRequest | null): Promise<CreateIdeaCommentResponse> {
    return this.create_idea_comment(id, body);
  }

  /**
   * Mark an idea as a duplicate
   */
  public async merge_idea(id: number | string, body?: MergeIdeaRequest | null): Promise<MergeIdeaResponse> {
    const url = `${this.baseUrl}/api/v3/ideas/${id}/merge`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<MergeIdeaResponse>("POST", url, { json: payload });
  }

  public async mergeIdea(id: number | string, body?: MergeIdeaRequest | null): Promise<MergeIdeaResponse> {
    return this.merge_idea(id, body);
  }

  /**
   * Set an idea's status
   */
  public async set_idea_status(id: number | string, body?: SetIdeaStatusRequest | null): Promise<SetIdeaStatusResponse> {
    const url = `${this.baseUrl}/api/v3/ideas/${id}/status`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<SetIdeaStatusResponse>("POST", url, { json: payload });
  }

  public async setIdeaStatus(id: number | string, body?: SetIdeaStatusRequest | null): Promise<SetIdeaStatusResponse> {
    return this.set_idea_status(id, body);
  }

  /**
   * Add a ticket link to an idea
   */
  public async link_idea_ticket(id: number | string, body?: LinkIdeaTicketRequest | null): Promise<LinkIdeaTicketResponse> {
    const url = `${this.baseUrl}/api/v3/ideas/${id}/tickets`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<LinkIdeaTicketResponse>("POST", url, { json: payload });
  }

  public async linkIdeaTicket(id: number | string, body?: LinkIdeaTicketRequest | null): Promise<LinkIdeaTicketResponse> {
    return this.link_idea_ticket(id, body);
  }

  /**
   * Remove a ticket link from an idea
   */
  public async unlink_idea_ticket(id: number | string, ticket_id: number | string): Promise<UnlinkIdeaTicketResponse> {
    const url = `${this.baseUrl}/api/v3/ideas/${id}/tickets/${ticket_id}`;
    return this.request<UnlinkIdeaTicketResponse>("DELETE", url);
  }

  public async unlinkIdeaTicket(id: number | string, ticket_id: number | string): Promise<UnlinkIdeaTicketResponse> {
    return this.unlink_idea_ticket(id, ticket_id);
  }

  /**
   * Add a vote to an idea
   */
  public async vote_idea(id: number | string, body?: VoteIdeaRequest | null): Promise<VoteIdeaResponse> {
    const url = `${this.baseUrl}/api/v3/ideas/${id}/votes`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<VoteIdeaResponse>("POST", url, { json: payload });
  }

  public async voteIdea(id: number | string, body?: VoteIdeaRequest | null): Promise<VoteIdeaResponse> {
    return this.vote_idea(id, body);
  }

  /**
   * Set a deal's automatic actions
   */
  public async set_deal_automatic_actions(deal_id: number | string, body?: SetDealAutomaticActionsRequest | null): Promise<SetDealAutomaticActionsResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/automatic-actions`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<SetDealAutomaticActionsResponse>("PUT", url, { json: payload });
  }

  public async setDealAutomaticActions(deal_id: number | string, body?: SetDealAutomaticActionsRequest | null): Promise<SetDealAutomaticActionsResponse> {
    return this.set_deal_automatic_actions(deal_id, body);
  }

  /**
   * Set a deal's payment terms
   */
  public async set_deal_payment_terms(deal_id: number | string, body?: SetDealPaymentTermsRequest | null): Promise<SetDealPaymentTermsResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${deal_id}/payment-terms`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<SetDealPaymentTermsResponse>("PUT", url, { json: payload });
  }

  public async setDealPaymentTerms(deal_id: number | string, body?: SetDealPaymentTermsRequest | null): Promise<SetDealPaymentTermsResponse> {
    return this.set_deal_payment_terms(deal_id, body);
  }

  /**
   * End a deal line early
   */
  public async end_deal_line_item_early(id: number | string, line_id: number | string, body?: EndDealLineItemEarlyRequest | null): Promise<EndDealLineItemEarlyResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/line-items/${line_id}/end-early`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<EndDealLineItemEarlyResponse>("POST", url, { json: payload });
  }

  public async endDealLineItemEarly(id: number | string, line_id: number | string, body?: EndDealLineItemEarlyRequest | null): Promise<EndDealLineItemEarlyResponse> {
    return this.end_deal_line_item_early(id, line_id, body);
  }

  /**
   * Remove a deal line's early end
   */
  public async cancel_deal_line_item_early_end(id: number | string, line_id: number | string, body?: CancelDealLineItemEarlyEndRequest | null): Promise<CancelDealLineItemEarlyEndResponse> {
    const url = `${this.baseUrl}/api/v3/deals/${id}/line-items/${line_id}/end-early/cancel`;
    const payload = body ? HipcallBaseClient.cleanBody(body) : {};
    return this.request<CancelDealLineItemEarlyEndResponse>("POST", url, { json: payload });
  }

  public async cancelDealLineItemEarlyEnd(id: number | string, line_id: number | string, body?: CancelDealLineItemEarlyEndRequest | null): Promise<CancelDealLineItemEarlyEndResponse> {
    return this.cancel_deal_line_item_early_end(id, line_id, body);
  }

}

export { Client as HipcallClient, Client as AsyncClient };
