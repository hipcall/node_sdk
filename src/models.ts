/**
 * Data models for the Hipcall REST API v3.
 */

export interface Meta {
  count: number;
  limit: number;
  offset: number;
}

export interface Call {
  uuid: string;
  started_at: string;
  ended_at: string;
  direction: string;
  call_duration?: number | null;
  first_touch_duration?: number | null;
  missing_call?: boolean | null;
  answered_at?: string | null;
  bridged_at?: string | null;
}

export interface CallDetail {
  uuid: string;
  started_at: string;
  ended_at: string;
  direction: string;
  call_duration?: number | null;
  first_touch_duration?: number | null;
  missing_call?: boolean | null;
  answered_at?: string | null;
  bridged_at?: string | null;
  caller_id?: number | null;
  contact_id?: number | null;
  credited?: boolean | null;
  related_id?: number | null;
  related_type?: string | null;
  channel_type?: string | null;
  number_id?: number | null;
  caller_number?: string | null;
  voicemail_id?: number | null;
  voicemail_type?: string | null;
  hangup_by?: string | null;
  missing_call_reason?: string | null;
  caller_type?: string | null;
  callee_id?: number | null;
  voicemail_url?: string | null;
  channel_id?: number | null;
  user_id?: number | null;
  callee_number?: string | null;
  call_flow?: Record<string, any>[] | any[] | string | null;
  record_url?: string | null;
  callback_time?: string | null;
  callback_cdr_uuid?: string | null;
  callee_type?: string | null;
  callback_user_id?: number | null;
}

export interface CallListResponse {
  data: Call[];
  meta: Meta;
}

export interface CallDetailResponse {
  data: CallDetail;
}

export interface CallAndBridge {
  id: string;
}

export interface CallAndBridgeResponse {
  data: CallAndBridge;
}

export interface Task {
  id: number;
  name: string;
  description?: string | null;
  done: boolean;
  done_at?: string | null;
}

export interface TaskListResponse {
  data: Task[];
  meta: Meta;
}

export interface TaskCreate {
  name: string;
  description?: string | null;
  assign_to_user_id?: number | null;
  auto_assign_to_user?: boolean | null;
  company_ids?: number[] | null;
  contact_ids?: number[] | null;
  deal_ids?: number[] | null;
  due_date?: string | null;
  priority?: string | null;
  task_list_id?: number | null;
}

export interface TaskResponse {
  data: Task;
}

export interface TaskDetail {
  id: number;
  name: string;
  description?: string | null;
  done: boolean;
  done_at?: string | null;
  assign_to_user_id?: number | null;
  auto_assign_to_user?: boolean | null;
  company_ids?: number[] | null;
  contact_ids?: number[] | null;
  deal_ids?: number[] | null;
  due_date?: string | null;
  priority?: string | null;
  task_list_id?: number | null;
}

export interface TaskDetailResponse {
  data: TaskDetail;
}

export interface CountMeta {
  count: number;
}

export interface UserSummary {
  id: number;
  email?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  full_name?: string | null;
}

export interface NamedAttribute {
  id?: number | null;
  name?: string | null;
}

export interface Phone {
  number: string;
  id?: number | null;
  country?: string | null;
  order?: number | null;
}

export interface PhoneInput {
  number: string;
  country: string;
}

export interface PhoneRequest {
  phones: PhoneInput[];
}

export interface PhoneListResponse {
  data: Phone[];
  meta?: Record<string, any> | null;
}

export interface Email {
  email: string;
  order?: number | null;
}

export interface EmailInput {
  email: string;
}

export interface EmailRequest {
  emails: string[];
}

export interface EmailListResponse {
  data: Email[];
  meta?: Record<string, any> | null;
}

export interface Tag {
  id: number;
  name: string;
  color: string;
  color_name: string;
  description?: string | null;
}

export interface TagResponse {
  data: Tag;
}

export interface TagListResponse {
  data: Tag[];
  meta?: Meta | null;
}

export interface TagCreate {
  tag_id: number;
}

export interface Comment {
  id: number;
  content: string;
  user?: UserSummary | null;
}

export interface CommentResponse {
  data: Comment;
}

export interface CommentListResponse {
  data: Comment[];
  meta?: Meta | null;
}

export interface CommentCreate {
  content: string;
}

export interface AssignRequest {
  assign_to_user_id?: number | null;
}

export interface CustomFieldDefinition {
  name: string;
  slug: string;
  field_type: string;
  active: boolean;
  position: number;
  required: boolean;
  number_type?: string | null;
  options?: string[] | null;
}

export interface CustomFieldDefinitionListResponse {
  data: CustomFieldDefinition[];
  meta?: CountMeta | null;
}

export interface EmployeeSizeOption {
  value: string;
  label: string;
}

export interface EmployeeSizeListResponse {
  data: EmployeeSizeOption[];
  meta?: CountMeta | null;
}

export interface LifeCycle {
  id: number;
  name: string;
  order?: number | null;
}

export interface LifeCycleListResponse {
  data: LifeCycle[];
  meta?: Meta | null;
}

export interface SectorListResponse {
  data: NamedAttribute[];
  meta?: Meta | null;
}

export interface SourceListResponse {
  data: NamedAttribute[];
  meta?: Meta | null;
}

export interface AttributeGroup {
  data?: Record<string, any>[];
  count?: number | null;
  truncated?: boolean | null;
}

export interface ContactCenterAttributes {
  employee_sizes?: AttributeGroup | null;
  life_cycles?: AttributeGroup | null;
  sectors?: AttributeGroup | null;
  sources?: AttributeGroup | null;
}

export interface ContactCenterAttributesResponse {
  data: ContactCenterAttributes;
}

export interface ContactCompany {
  id?: number | null;
  name?: string | null;
  linkedin_url?: string | null;
  website_url?: string | null;
}

export interface Contact {
  id: number;
  first_name?: string | null;
  last_name?: string | null;
  full_name?: string | null;
  job_title?: string | null;
  external_id?: string | null;
  custom_url?: string | null;
  linkedin_url?: string | null;
  emails?: Email[] | null;
  phones?: Phone[] | null;
  company?: ContactCompany | null;
  user?: UserSummary | null;
  life_cycle?: NamedAttribute | null;
  sector?: NamedAttribute | null;
  source?: NamedAttribute | null;
  custom_fields?: Record<string, any> | null;
}

export interface ContactResponse {
  data: Contact;
}

export interface ContactListResponse {
  data: Contact[];
  meta: Meta;
}

export interface ContactCreate {
  first_name: string;
  last_name?: string | null;
  job_title?: string | null;
  company_id?: number | null;
  assign_to_user_id?: number | null;
  external_id?: string | null;
  custom_url?: string | null;
  linkedin_url?: string | null;
  life_cycle_id?: number | null;
  sector_id?: number | null;
  source_id?: number | null;
  custom_fields?: Record<string, any> | null;
  phones?: PhoneInput[] | null;
  emails?: EmailInput[] | null;
}

export interface ContactUpdate {
  first_name?: string | null;
  last_name?: string | null;
  job_title?: string | null;
  company_id?: number | null;
  assign_to_user_id?: number | null;
  external_id?: string | null;
  custom_url?: string | null;
  linkedin_url?: string | null;
  life_cycle_id?: number | null;
  sector_id?: number | null;
  source_id?: number | null;
  custom_fields?: Record<string, any> | null;
}

export interface ConsentEvidence {
  note: string;
}

export interface Consent {
  id: number;
  action: string;
  purpose: string;
  source?: string | null;
  performed_at?: string | null;
  expires_at?: string | null;
  evidence?: Record<string, any> | null;
  text_version?: string | null;
}

export interface ConsentResponse {
  data: Consent;
}

export interface ConsentListResponse {
  data: Consent[];
}

export interface ConsentCreate {
  action: string;
  evidence: ConsentEvidence;
  expires_at?: string | null;
}

export interface CompanyContact {
  id: number;
  first_name?: string | null;
  last_name?: string | null;
  full_name?: string | null;
  job_title?: string | null;
}

export interface Company {
  id: number;
  name: string;
  external_id?: string | null;
  custom_url?: string | null;
  linkedin_url?: string | null;
  website_url?: string | null;
  employee_size?: string | null;
  emails?: Email[] | null;
  phones?: Phone[] | null;
  contacts?: CompanyContact[] | null;
  user?: UserSummary | null;
  life_cycle?: NamedAttribute | null;
  sector?: NamedAttribute | null;
  source?: NamedAttribute | null;
  custom_fields?: Record<string, any> | null;
}

export interface CompanyResponse {
  data: Company;
}

export interface CompanyListResponse {
  data: Company[];
  meta: Meta;
}

export interface CompanyCreate {
  name: string;
  description?: string | null;
  assign_to_user_id?: number | null;
  external_id?: string | null;
  custom_url?: string | null;
  linkedin_url?: string | null;
  website_url?: string | null;
  employee_size?: string | null;
  life_cycle_id?: number | null;
  sector_id?: number | null;
  source_id?: number | null;
  custom_fields?: Record<string, any> | null;
  phones?: PhoneInput[] | null;
  emails?: EmailInput[] | null;
}

export interface CompanyUpdate {
  name?: string | null;
  external_id?: string | null;
  custom_url?: string | null;
  linkedin_url?: string | null;
  website_url?: string | null;
  employee_size?: string | null;
  life_cycle_id?: number | null;
  sector_id?: number | null;
  source_id?: number | null;
  custom_fields?: Record<string, any> | null;
}

export interface LookupData {
  contacts: Contact[];
  companies: Company[];
}

export interface LookupByEmailResponse {
  data: LookupData;
}

export interface LookupByPhoneResponse {
  data: LookupData;
}

export interface Inbox {
  id: string;
  name: string;
  description?: string | null;
  type?: string | null;
  user_case?: string | null;
  whatsapp_calls_enabled?: boolean | null;
}

export interface InboxResponse {
  data: Inbox;
}

export interface InboxListResponse {
  data: Inbox[];
  meta?: Meta | null;
}

export interface InboxUpdate {
  whatsapp_calls_enabled: boolean;
}

export interface ConversationContactInfo {
  email?: string | null;
  name?: string | null;
  phone?: string | null;
}

export interface Conversation {
  id: string;
  inbox_id: string;
  status: string;
  last_activity_at: string;
  contact_id?: number | null;
  company_id?: number | null;
  assignee_id?: number | null;
  unread_count?: number | null;
  last_message_preview?: string | null;
  contact_info?: ConversationContactInfo | null;
  answered_at?: string | null;
  bridged_at?: string | null;
  closed_at?: string | null;
}

export interface ConversationResponse {
  data: Conversation;
}

export interface ConversationListResponse {
  data: Conversation[];
  meta: Meta;
}

export interface ConversationUpdate {
  assignee_id?: number | null;
  contact_id?: number | null;
  company_id?: number | null;
  status?: string | null;
}

export interface Message {
  id?: string | null;
  conversation_id?: string | null;
  type?: string | null;
  direction?: string | null;
  author?: string | null;
  user_id?: number | null;
  state?: string | null;
  payload?: Record<string, any> | null;
  media_url?: string | null;
  error_code?: number | null;
  inserted_at?: string | null;
  updated_at?: string | null;
}

export interface MessageResponse {
  data: Message;
}

export interface MessageListResponse {
  data: Message[];
  meta: Meta;
}

export interface TextMessageCreate {
  text: string;
}

export interface TemplateHeaderMedia {
  url: string;
  filename?: string | null;
}

export interface TemplateMessageCreate {
  element_name: string;
  language_code: string;
  to: string;
  conversation_id?: string | null;
  header_media?: TemplateHeaderMedia | null;
  opens_conversation?: boolean | null;
  variables?: Record<string, string> | null;
}

export interface TemplateMessage {
  id: string;
  element_name: string;
  language_code: string;
  to: string;
  state: string;
  gsm_id?: string | null;
  category?: string | null;
  inserted_at?: string | null;
  contact_id?: number | null;
  company_id?: number | null;
  conversation_id?: string | null;
  message_id?: string | null;
}

export interface TemplateMessageResponse {
  data: TemplateMessage;
}

export interface CardRow {
  type?: string | null;
  text?: string | null;
  label?: string | null;
  link?: string | null;
  user_id?: number | null;
  android?: string | null;
  ios?: string | null;
}

export interface CardCreate {
  card: CardRow[];
}

export interface Card {
  call_id?: any | null;
  card?: CardRow[];
}

export interface CardResponse {
  data: Card;
}

export interface CardListResponse {
  data: CardRow[][];
}

export interface Disposition {
  id: number;
  name: string;
  code: string;
  outcome: string;
  direction: string;
  order: number;
  active: boolean;
  description?: string | null;
}

export interface DispositionListResponse {
  data: Disposition[];
  meta?: CountMeta | null;
}

export interface DispositionActor {
  user_id: number;
  at?: string | null;
  name?: string | null;
}

export interface DispositionOnCall {
  editable: boolean;
  edit_window_minutes: number;
  disposition_id?: number | null;
  code?: string | null;
  name?: string | null;
  direction?: string | null;
  outcome?: string | null;
  editable_until?: string | null;
  set_by?: DispositionActor | null;
  updated_by?: DispositionActor | null;
  ai_suggestion?: Record<string, any> | null;
}

export interface DispositionOnCallResponse {
  data: DispositionOnCall;
}

export interface DispositionUpdate {
  disposition_id?: number | null;
  disposition_code?: string | null;
}

export interface Extension {
  name: string;
  number: number | string;
  target_id: number;
  target_type: string;
}

export interface ExtensionResponse {
  data: Extension;
}

export interface ExtensionListResponse {
  data: Extension[];
  meta?: Meta | null;
}

export interface ExtensionCallCreate {
  number_id: number;
  callee_number: string;
  wait_for_answer?: boolean | null;
}

export interface ExtensionCall {
  id: string;
}

export interface Greeting {
  id: number;
  name: string;
  state: string;
  direct_dial_extension?: boolean | null;
  input_timeout?: number | null;
  max_input_try_count?: number | null;
}

export interface GreetingResponse {
  data: Greeting;
}

export interface GreetingListResponse {
  data: Greeting[];
  meta?: Meta | null;
}

export interface Number {
  id: number;
  name: string;
  number?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export interface NumberResponse {
  data: Number;
}

export interface NumberListResponse {
  data: Number[];
  meta?: Meta | null;
}

export interface Team {
  id: number;
  name: string;
  state: string;
  strategy: string;
  user_case: string | boolean;
  callback_action: string;
  callback?: boolean | null;
  callback_dtmf?: number | null;
  locale?: string | null;
  play_announcement?: boolean | null;
  say_line_number?: boolean | null;
  say_line_number_in_second?: number | null;
  wrap_up_time?: number | null;
}

export interface TeamResponse {
  data: Team;
}

export interface TeamListResponse {
  data: Team[];
  meta?: Meta | null;
}

export interface Voicemail {
  id: number;
  name: string;
}

export interface VoicemailResponse {
  data: Voicemail;
}

export interface VoicemailListResponse {
  data: Voicemail[];
  meta?: Meta | null;
}

export interface ProcedureCategory {
  id?: number | null;
  name?: string | null;
  slug?: string | null;
}

export interface ProcedureVersion {
  number?: number | null;
  published_at?: string | null;
}

export interface ProcedureStepOption {
  id?: number | null;
  uuid?: string | null;
  label?: string | null;
  order?: number | null;
  terminates?: boolean | null;
}

export interface ProcedureStepCondition {
  decision_step_id?: number | null;
  option_id?: number | null;
}

export interface ProcedureStep {
  uuid?: string | null;
  title?: string | null;
  body?: string | null;
  step_type?: string | null;
  decision_kind?: string | null;
  order?: number | null;
  options?: ProcedureStepOption[];
  conditions?: ProcedureStepCondition[];
  related_article?: Record<string, any> | null;
}

export interface ProcedureSummary {
  uuid: string;
  name: string;
  slug?: string | null;
  status?: string | null;
  description?: string | null;
  category?: ProcedureCategory | null;
}

export interface ProcedureDetail extends ProcedureSummary {
  body?: string | null;
  version?: ProcedureVersion | null;
  steps?: ProcedureStep[];
}

export interface ProcedureListResponse {
  data: ProcedureSummary[];
}

export interface ProcedureResponse {
  data: ProcedureDetail;
}

export interface DealLineItem {
  id: number;
  name: string;
  quantity: number;
  unit_price: number;
  total: number;
  billing_frequency: string;
  billing_cycles?: number | null;
  code?: string | null;
  commissionable?: boolean | null;
  communications_tax_rate?: number | null;
  discount_type?: string | null;
  discount_value?: number | null;
  excise_duty_type?: string | null;
  excise_duty_value?: number | null;
  position?: number | null;
  product_id?: number | null;
  starts_on?: string | null;
  unit?: string | null;
  unit_code?: string | null;
  vat_rate?: number | null;
  vat_withholding_rate?: number | null;
}

export interface Deal {
  id: number;
  name: string;
  amount?: number | null;
  arr?: number | null;
  mrr?: number | null;
  currency?: string | null;
  state?: string | null;
  won_at?: string | null;
  lost_at?: string | null;
}

export interface DealDetail extends Deal {
  amount_source?: string | null;
  line_items?: DealLineItem[] | null;
}

export interface DealResponse {
  data: DealDetail;
}

export interface DealListResponse {
  data: Deal[];
  meta: Meta;
}

export interface User {
  id: number;
  email: string;
  first_name?: string | null;
  last_name?: string | null;
  full_name?: string | null;
  title?: string | null;
  avatar_url?: string | null;
  locale?: string | null;
  timezone?: string | null;
  owner?: boolean | null;
  suspended?: boolean | null;
  state?: string | null;
  state_changed_at?: string | null;
  phone_prefix?: string | null;
  phone_countries?: any | null;
  default_number?: Record<string, any> | null;
  signature?: string | null;
  voicemail?: boolean | null;
  voicemail_action?: string | null;
  redirect?: string | null;
  redirect_to?: string | null;
  redirect_number?: string | null;
}

export interface UserResponse {
  data: User;
}

export interface UserListResponse {
  data: User[];
  meta: Meta;
}

export interface UserUpdate {
  default_number?: number | null;
  state?: string | null;
}

export interface DirectionStats {
  count: number;
  total_duration: number;
  avg_duration: number;
}

export interface CallStats {
  inbound: DirectionStats;
  outbound: DirectionStats;
}

export interface StateDurations {
  time_to_available: number;
  time_to_away: number;
  time_to_break: number;
  time_to_busy: number;
  time_to_remain: number;
  time_to_unknown: number;
}

export interface TodayStats {
  user_id: number;
  date: string;
  timezone: string;
  calls: CallStats;
  states: StateDurations;
}

export interface TodayStatsResponse {
  data: TodayStats;
}

export interface ProfileData {
  user: Record<string, any>;
  account: Record<string, any>;
  capabilities: Record<string, any>;
  permissions: string[];
  roles: Record<string, any>[];
  subscription?: Record<string, any> | null;
}

export interface ProfileResponse {
  data: ProfileData;
}

export interface MobileDeviceCreate {
  device_id: string;
  fcm_token: string;
  platform: string;
  app_version: string;
  os_version: string;
  apns_token?: string | null;
}

export interface MobileDevice {
  device_id: string;
  devices_count: number;
  do_not_disturb: boolean;
  registered_at: number;
  updated_at: number;
  user_id: number;
}

export interface MobileDeviceUpdate {
  do_not_disturb: boolean;
}

export interface MobileDeviceUpdateResponse {
  device_id: string;
  do_not_disturb: boolean;
  updated_at: number;
}

export interface MobileDeviceDeleteResponse {
  deleted: boolean;
  device_id: string;
  devices_count: number;
}

export interface PushTokenCreate {
  token: string;
  token_type: string;
}

export interface PushTokenResponse {
  user_id: number;
  token_type: string;
  last_seen: number;
}

export interface SipTokenCreate {
  user_id?: number | null;
}

export interface SipTokenResponse {
  user_id: number;
  sip_token: string;
  sip_username: string;
  sip_realm: string;
  wss_url: string;
  expires_at: number;
}

export interface AttributionSource {
  url: string;
  campaign?: string | null;
  campaignId?: string | null;
  dclid?: string | null;
  fbEventId?: string | null;
  fbc?: string | null;
  fbclid?: string | null;
  fbp?: string | null;
  gbraid?: string | null;
  gclid?: string | null;
  ip?: string | null;
  medium?: string | null;
  mediumId?: string | null;
  msclkid?: string | null;
  occurredAt?: string | null;
  referrer?: string | null;
  userAgent?: string | null;
  utmContent?: string | null;
  utmMedium?: string | null;
  utmSource?: string | null;
  wbraid?: string | null;
}

export interface AttributionCreate {
  source: AttributionSource;
  consent: boolean;
  companyId?: number | null;
  contactId?: number | null;
  device?: string | null;
  visitorId?: string | null;
}

export interface AttributionResponse {
  eventId: number;
  linkedEvents: number;
  companyId?: number | null;
  contactId?: number | null;
}

export interface TaskUpdate {
  name?: string | null;
  description?: string | null;
  done?: boolean | null;
  assign_to_user_id?: number | null;
  company_ids?: number[] | null;
  contact_ids?: number[] | null;
  deal_ids?: number[] | null;
  due_date?: string | null;
  priority?: string | null;
  task_list_id?: number | null;
}

// =========================================================================
// Extended Hipcall API v3 Models (OpenAPI parity)
// =========================================================================

export interface GetBrandsResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface GetBrandResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface ReplaceUserRequest {
  default_number?: number | null;
  state?: string | null;
  [key: string]: any;
}

export interface ReplaceUserResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface CreateActivityRequest {
  company?: { external_id?: string; id?: number } | null;
  contact?: { email?: string; external_id?: string; id?: number; phone?: string } | null;
  deal_id?: number | null;
  external_key?: string | null;
  occurred_at?: string | null;
  payload?: Record<string, any> | null;
  type?: string | null;
  version?: number | null;
  [key: string]: any;
}

export interface CreateActivityResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetActivityTypesResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface GetCompanyActivitiesParams {
  limit?: number | null;
  cursor?: string | null;
  types?: string | null;
  [key: string]: any;
}

export interface GetCompanyActivitiesResponse {
  data?: Record<string, any>[] | null;
  meta?: { limit?: number; next_cursor?: string | null } | null;
  [key: string]: any;
}

export interface GetContactActivitiesParams {
  limit?: number | null;
  cursor?: string | null;
  types?: string | null;
  [key: string]: any;
}

export interface GetContactActivitiesResponse {
  data?: Record<string, any>[] | null;
  meta?: { limit?: number; next_cursor?: string | null } | null;
  [key: string]: any;
}

export interface GetDealActivitiesParams {
  limit?: number | null;
  cursor?: string | null;
  types?: string | null;
  [key: string]: any;
}

export interface GetDealActivitiesResponse {
  data?: Record<string, any>[] | null;
  meta?: { limit?: number; next_cursor?: string | null } | null;
  [key: string]: any;
}

export interface GetMyActivitiesParams {
  limit?: number | null;
  cursor?: string | null;
  types?: string | null;
  [key: string]: any;
}

export interface GetMyActivitiesResponse {
  data?: Record<string, any>[] | null;
  meta?: { limit?: number; next_cursor?: string | null } | null;
  [key: string]: any;
}

export interface GetMyActivitiesLastSeenResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface SetMyActivitiesLastSeenRequest {
  last_seen_at?: string | null;
  [key: string]: any;
}

export interface SetMyActivitiesLastSeenResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateAppInstallationSettingsRequest {
  app?: string | null;
  app_version?: string | null;
  build_number?: string | null;
  captured_at?: string | null;
  device_model?: string | null;
  os_version?: string | null;
  platform?: string | null;
  settings?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateAppInstallationSettingsResponse {
  applied?: boolean | null;
  changed_keys?: string[] | null;
  ignored_keys?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface ReplaceCompanyRequest {
  billing?: any | null;
  custom_fields?: Record<string, any> | null;
  custom_url?: string | null;
  employee_size?: string | null;
  external_id?: string | number | null;
  life_cycle_id?: number | null;
  linkedin_url?: string | null;
  name?: string | null;
  sector_id?: number | null;
  source_id?: number | null;
  website_url?: string | null;
  [key: string]: any;
}

export interface ReplaceCompanyResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface ReplaceContactRequest {
  assign_to_user_id?: number | null;
  billing?: any | null;
  company_id?: number | null;
  custom_fields?: Record<string, any> | null;
  custom_url?: string | null;
  customer_portal_access?: boolean | null;
  external_id?: string | number | null;
  first_name?: string | null;
  job_title?: string | null;
  last_name?: string | null;
  life_cycle_id?: number | null;
  linkedin_url?: string | null;
  sector_id?: number | null;
  source_id?: number | null;
  [key: string]: any;
}

export interface ReplaceContactResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface LookupByLinkedinParams {
  url?: string | null;
  [key: string]: any;
}

export interface LookupByLinkedinResponse {
  data?: { companies: Record<string, any>[]; contacts: Record<string, any>[]; normalized: Record<string, any> } | null;
  [key: string]: any;
}

export interface LookupByWebsiteParams {
  url?: string | null;
  [key: string]: any;
}

export interface LookupByWebsiteResponse {
  data?: { companies: Record<string, any>[]; contacts: Record<string, any>[]; normalized: Record<string, any> } | null;
  [key: string]: any;
}

export interface ReplaceConversationRequest {
  assignee_id?: number | null;
  company_id?: number | null;
  contact_id?: number | null;
  status?: string | null;
  [key: string]: any;
}

export interface ReplaceConversationResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface ReplaceInboxRequest {
  whatsapp_calls_enabled?: boolean | null;
  [key: string]: any;
}

export interface ReplaceInboxResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetArticleResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateArticleRequest {
  body?: string | null;
  category_id?: number | null;
  description?: string | null;
  document_code?: string | null;
  document_type_id?: number | null;
  external_key?: string | null;
  meta_description?: string | null;
  meta_title?: string | null;
  name?: string | null;
  owner_user_id?: number | null;
  [key: string]: any;
}

export interface UpdateArticleResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface PublishArticleRequest {
  change_note?: string | null;
  [key: string]: any;
}

export interface PublishArticleResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface SubmitArticleRequest {
  change_note?: string | null;
  [key: string]: any;
}

export interface SubmitArticleResponse {
  data?: { article_id?: number; id?: number; proposed_number?: number; status?: string } | null;
  [key: string]: any;
}

export interface GetArticleWorkingCopyResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateArticleWorkingCopyRequest {
  body?: string | null;
  description?: string | null;
  name?: string | null;
  [key: string]: any;
}

export interface UpdateArticleWorkingCopyResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateCategoryRequest {
  description?: string | null;
  icon?: string | null;
  meta_description?: string | null;
  meta_title?: string | null;
  name?: string | null;
  [key: string]: any;
}

export interface UpdateCategoryResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface ReorderCategoryArticlesRequest {
  ids?: number[] | null;
  [key: string]: any;
}

export interface ReorderCategoryArticlesResponse {
  data?: number[] | null;
  [key: string]: any;
}

export interface GetContentsResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface GetContentArticlesParams {
  limit?: number | null;
  offset?: number | null;
  q?: string | null;
  category_id?: Record<string, any> | string | number | boolean | null;
  status?: Record<string, any> | string | number | boolean | null;
  external_key?: Record<string, any> | string | number | boolean | null;
  updated_at?: Record<string, any> | string | number | boolean | null;
  review_due_on?: Record<string, any> | string | number | boolean | null;
  [key: string]: any;
}

export interface GetContentArticlesResponse {
  data?: Record<string, any>[] | null;
  meta?: { limit?: number; offset?: number; total?: number } | null;
  [key: string]: any;
}

export interface CreateContentArticleRequest {
  body?: string | null;
  category_id?: number | null;
  description?: string | null;
  document_code?: string | null;
  document_type_id?: number | null;
  external_key?: string | null;
  meta_description?: string | null;
  meta_title?: string | null;
  name?: string | null;
  owner_user_id?: number | null;
  [key: string]: any;
}

export interface CreateContentArticleResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpsertContentArticleByKeyRequest {
  body?: string | null;
  category_id?: number | null;
  description?: string | null;
  document_code?: string | null;
  document_type_id?: number | null;
  meta_description?: string | null;
  meta_title?: string | null;
  name?: string | null;
  owner_user_id?: number | null;
  [key: string]: any;
}

export interface UpsertContentArticleByKeyResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface FindContentArticleTextMatchesRequest {
  limit?: number | null;
  texts?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface FindContentArticleTextMatchesResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface GetContentCategoriesResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface CreateContentCategoryRequest {
  description?: string | null;
  icon?: string | null;
  meta_description?: string | null;
  meta_title?: string | null;
  name?: string | null;
  [key: string]: any;
}

export interface CreateContentCategoryResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface ReorderContentCategoriesRequest {
  ids?: number[] | null;
  [key: string]: any;
}

export interface ReorderContentCategoriesResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface GetContentResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetMediaListParams {
  limit?: number | null;
  offset?: number | null;
  q?: string | null;
  [key: string]: any;
}

export interface GetMediaListResponse {
  data?: Record<string, any>[] | null;
  meta?: { limit?: number; offset?: number; total?: number } | null;
  [key: string]: any;
}

export interface UploadMediaRequest {
  content_base64?: string | null;
  content_id?: number | null;
  description?: string | null;
  filename?: string | null;
  name?: string | null;
  private?: boolean | null;
  [key: string]: any;
}

export interface UploadMediaResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetMediaResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetMediaUsagesResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface GetCallDealResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface SetCallDealRequest {
  deal_id?: number | null;
  none?: boolean | null;
  [key: string]: any;
}

export interface SetCallDealResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface CreateAnnouncementCallRequest {
  audio_url?: string | null;
  callee_number?: string | null;
  greeting_id?: number | null;
  number_id?: number | null;
  pause_ms?: number | null;
  repeat?: number | null;
  tts?: { language: string; text: string } | null;
  wait_for_answer?: boolean | null;
  [key: string]: any;
}

export interface CreateAnnouncementCallResponse {
  data?: { id: string } | null;
  [key: string]: any;
}

export interface GetNumberOfferingsParams {
  country?: string | null;
  number_type?: string | null;
  locale?: string | null;
  [key: string]: any;
}

export interface GetNumberOfferingsResponse {
  data?: Record<string, any>[] | null;
  meta?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetSipConnectionsParams {
  limit?: number | null;
  offset?: number | null;
  q?: string | null;
  sort?: string | null;
  [key: string]: any;
}

export interface GetSipConnectionsResponse {
  data?: Record<string, any>[] | null;
  meta?: { count?: number; limit?: number; offset?: number } | null;
  [key: string]: any;
}

export interface CreateSipConnectionRequest {
  extension_number?: string | null;
  name?: string | null;
  number_id?: number | null;
  password?: string | null;
  termination_auth_enabled?: boolean | null;
  termination_auth_password?: string | null;
  termination_auth_username?: string | null;
  termination_uri?: string | null;
  username?: string | null;
  [key: string]: any;
}

export interface CreateSipConnectionResponse {
  data?: any | null;
  [key: string]: any;
}

export interface GetSipConnectionResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateSipConnectionRequest {
  extension_number?: string | null;
  name?: string | null;
  number_id?: number | null;
  password?: string | null;
  termination_auth_enabled?: boolean | null;
  termination_auth_password?: string | null;
  termination_auth_username?: string | null;
  termination_uri?: string | null;
  username?: string | null;
  [key: string]: any;
}

export interface UpdateSipConnectionResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface ResetSipConnectionPasswordResponse {
  data?: any | null;
  [key: string]: any;
}

export interface GetSpeedDialsParams {
  limit?: number | null;
  offset?: number | null;
  q?: string | null;
  state?: string | null;
  sort?: string | null;
  [key: string]: any;
}

export interface GetSpeedDialsResponse {
  data?: Record<string, any>[] | null;
  meta?: { count?: number; limit?: number; offset?: number } | null;
  [key: string]: any;
}

export interface CreateSpeedDialRequest {
  extension_number?: string | null;
  name?: string | null;
  state?: string | null;
  web_service_auth?: boolean | null;
  web_service_password?: string | null;
  web_service_url?: string | null;
  web_service_username?: string | null;
  [key: string]: any;
}

export interface CreateSpeedDialResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetSpeedDialResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateSpeedDialRequest {
  extension_number?: string | null;
  name?: string | null;
  state?: string | null;
  web_service_auth?: boolean | null;
  web_service_password?: string | null;
  web_service_url?: string | null;
  web_service_username?: string | null;
  [key: string]: any;
}

export interface UpdateSpeedDialResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface CreateCustomerPortalSessionRequest {
  company_external_id?: string | null;
  company_id?: number | null;
  contact_id?: number | null;
  flow?: string | null;
  return_url?: string | null;
  [key: string]: any;
}

export interface CreateCustomerPortalSessionResponse {
  expires_at?: string | null;
  url?: string | null;
  [key: string]: any;
}

export interface CreateDealRequest {
  amount?: number | null;
  assigned_user_id?: number | null;
  company_id?: number | null;
  company_ids?: number[] | null;
  contact_id?: number | null;
  contact_ids?: number[] | null;
  currency?: string | null;
  custom_fields?: Record<string, any> | null;
  expected_close_on?: string | null;
  external_id?: string | number | null;
  line_items?: Record<string, any>[] | null;
  name?: string | null;
  sdr_user_id?: number | null;
  service_starts_on?: string | null;
  stage_id?: number | null;
  [key: string]: any;
}

export interface CreateDealResponse {
  data?: any | null;
  [key: string]: any;
}

export interface GetDealPaymentScheduleParams {
  status?: string | null;
  due_after?: string | null;
  due_before?: string | null;
  limit?: number | null;
  offset?: number | null;
  [key: string]: any;
}

export interface GetDealPaymentScheduleResponse {
  data?: Record<string, any>[] | null;
  meta?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateDealPaymentScheduleItemRequest {
  external_id?: string | number | null;
  [key: string]: any;
}

export interface UpdateDealPaymentScheduleItemResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface FulfillDealPaymentScheduleItemRequest {
  description?: string | null;
  [key: string]: any;
}

export interface FulfillDealPaymentScheduleItemResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface SetDealPaymentSchedulePriorAnswerRequest {
  answer?: string | null;
  [key: string]: any;
}

export interface SetDealPaymentSchedulePriorAnswerResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface GetDealPaymentsParams {
  paid_after?: string | null;
  paid_before?: string | null;
  status?: string | null;
  voided?: boolean | null;
  source?: string | null;
  external_id?: string | null;
  limit?: number | null;
  offset?: number | null;
  [key: string]: any;
}

export interface GetDealPaymentsResponse {
  data?: Record<string, any>[] | null;
  meta?: Record<string, any> | null;
  [key: string]: any;
}

export interface CreateDealPaymentRequest {
  amount?: number | null;
  currency?: string | null;
  external_id?: string | number | null;
  method?: string | null;
  method_detail?: string | null;
  note?: string | null;
  paid_on?: string | null;
  [key: string]: any;
}

export interface CreateDealPaymentResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface RefundDealPaymentRequest {
  amount?: number | null;
  external_id?: string | number | null;
  method?: string | null;
  method_detail?: string | null;
  note?: string | null;
  refunded_on?: string | null;
  service?: any | null;
  [key: string]: any;
}

export interface RefundDealPaymentResponse {
  data?: Record<string, any> | null;
  payment?: any | null;
  [key: string]: any;
}

export interface VoidDealPaymentRequest {
  reason?: string | null;
  [key: string]: any;
}

export interface VoidDealPaymentResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface DecideDealPaymentRefundServiceRequest {
  churn_reason_id?: number | null;
  decision?: string | null;
  ends_on?: string | null;
  lines?: Record<string, any>[] | null;
  note?: string | null;
  remove_lines?: boolean | null;
  [key: string]: any;
}

export interface DecideDealPaymentRefundServiceResponse {
  data?: Record<string, any> | null;
  payment?: any | null;
  [key: string]: any;
}

export interface UpdateDealRequest {
  amount?: number | null;
  assigned_user_id?: number | null;
  company_id?: number | null;
  company_ids?: number[] | null;
  contact_id?: number | null;
  contact_ids?: number[] | null;
  currency?: string | null;
  custom_fields?: Record<string, any> | null;
  expected_close_on?: string | null;
  external_id?: string | number | null;
  lock_reason?: string | null;
  lost_reason_id?: number | null;
  name?: string | null;
  quote_payment_enabled?: boolean | null;
  sdr_user_id?: number | null;
  service_starts_on?: string | null;
  [key: string]: any;
}

export interface UpdateDealResponse {
  data?: any | null;
  [key: string]: any;
}

export interface UpdateDealEndRequest {
  churn_reason_id?: number | null;
  ended_on?: string | null;
  lock_reason?: string | null;
  note?: string | null;
  [key: string]: any;
}

export interface UpdateDealEndResponse {
  data?: any | null;
  [key: string]: any;
}

export interface EndDealRequest {
  churn_reason_id?: number | null;
  close?: Record<string, any>[] | null;
  ended_on?: string | null;
  lock_reason?: string | null;
  note?: string | null;
  upsell_ids?: number[] | null;
  [key: string]: any;
}

export interface EndDealResponse {
  data?: any | null;
  [key: string]: any;
}

export interface RemoveDealEndRequest {
  lock_reason?: string | null;
  reason?: string | null;
  with_upsells?: boolean | null;
  [key: string]: any;
}

export interface RemoveDealEndResponse {
  data?: any | null;
  [key: string]: any;
}

export interface SetDealLineItemsRequest {
  base_version?: string | null;
  line_items?: Record<string, any>[] | null;
  lock_reason?: string | null;
  [key: string]: any;
}

export interface SetDealLineItemsResponse {
  data?: any | null;
  [key: string]: any;
}

export interface MarkDealLostRequest {
  lock_reason?: string | null;
  lost_reason_id?: number | null;
  [key: string]: any;
}

export interface MarkDealLostResponse {
  data?: any | null;
  [key: string]: any;
}

export interface ReopenDealRequest {
  lock_reason?: string | null;
  stage_id?: number | null;
  [key: string]: any;
}

export interface ReopenDealResponse {
  data?: any | null;
  [key: string]: any;
}

export interface SetDealStageRequest {
  stage_id?: number | null;
  [key: string]: any;
}

export interface SetDealStageResponse {
  data?: any | null;
  [key: string]: any;
}

export interface MarkDealWonRequest {
  lock_reason?: string | null;
  [key: string]: any;
}

export interface MarkDealWonResponse {
  data?: any | null;
  [key: string]: any;
}

export interface GetDealCustomFieldsParams {
  active?: boolean | null;
  [key: string]: any;
}

export interface GetDealCustomFieldsResponse {
  data?: Record<string, any>[] | null;
  meta?: { count?: number } | null;
  [key: string]: any;
}

export interface GetPaymentsParams {
  deal_id?: number | null;
  paid_after?: string | null;
  paid_before?: string | null;
  status?: string | null;
  voided?: boolean | null;
  source?: string | null;
  external_id?: string | null;
  limit?: number | null;
  offset?: number | null;
  [key: string]: any;
}

export interface GetPaymentsResponse {
  data?: Record<string, any>[] | null;
  meta?: Record<string, any> | null;
  [key: string]: any;
}

export interface FulfillPaymentRequest {
  description?: string | null;
  [key: string]: any;
}

export interface FulfillPaymentResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetPipelinesResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface GetProductCategoriesParams {
  limit?: number | null;
  offset?: number | null;
  [key: string]: any;
}

export interface GetProductCategoriesResponse {
  data?: Record<string, any>[] | null;
  meta?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetProductsParams {
  limit?: number | null;
  offset?: number | null;
  q?: string | null;
  sort?: string | null;
  active?: Record<string, any> | string | number | boolean | null;
  code?: Record<string, any> | string | number | boolean | null;
  external_id?: Record<string, any> | string | number | boolean | null;
  category_id?: Record<string, any> | string | number | boolean | null;
  [key: string]: any;
}

export interface GetProductsResponse {
  data?: Record<string, any>[] | null;
  meta?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetProductResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface ReplaceTaskRequest {
  assign_to_user_id?: number | null;
  company_id?: number | null;
  company_ids?: number[] | null;
  contact_id?: number | null;
  contact_ids?: number[] | null;
  deal_id?: number | null;
  deal_ids?: number[] | null;
  description?: string | null;
  done?: boolean | null;
  due_date?: string | null;
  name?: string | null;
  priority?: string | null;
  task_list_id?: number | null;
  [key: string]: any;
}

export interface ReplaceTaskResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetWebhookEventTypesResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface GetWebhooksResponse {
  data?: Record<string, any>[] | null;
  [key: string]: any;
}

export interface CreateWebhookRequest {
  description?: string | null;
  event_types?: string[] | null;
  include_recording_links?: boolean | null;
  name?: string | null;
  url?: string | null;
  [key: string]: any;
}

export interface CreateWebhookResponse {
  data?: any | null;
  [key: string]: any;
}

export interface GetWebhookResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateWebhookRequest {
  description?: string | null;
  event_types?: string[] | null;
  include_recording_links?: boolean | null;
  name?: string | null;
  state?: string | null;
  url?: string | null;
  [key: string]: any;
}

export interface UpdateWebhookResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetWebhookDeliveriesParams {
  limit?: number | null;
  offset?: number | null;
  status?: string | null;
  type?: string | null;
  from?: string | null;
  to?: string | null;
  [key: string]: any;
}

export interface GetWebhookDeliveriesResponse {
  data?: Record<string, any>[] | null;
  meta?: { count?: number; limit?: number; offset?: number } | null;
  [key: string]: any;
}

export interface GetWebhookDeliveryResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface ResendWebhookDeliveryResponse {
  data?: { delivery_id?: number; queued?: boolean } | null;
  [key: string]: any;
}

export interface ResendFailedWebhookDeliveriesRequest {
  from?: string | null;
  to?: string | null;
  type?: string | null;
  [key: string]: any;
}

export interface ResendFailedWebhookDeliveriesResponse {
  data?: { cap?: number; queued?: number } | null;
  [key: string]: any;
}

export interface RotateWebhookSecretResponse {
  data?: any | null;
  [key: string]: any;
}

export interface TestWebhookResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

// =========================================================================
// Feedback & Extended Sales Models (+17 endpoints)
// =========================================================================

export interface GetIdeaAnnouncementsParams {
  limit?: number | null;
  offset?: number | null;
  [key: string]: any;
}

export interface GetIdeaAnnouncementsResponse {
  data?: Record<string, any>[] | null;
  meta?: { count?: number; limit?: number; offset?: number } | null;
  [key: string]: any;
}

export interface CreateIdeaAnnouncementRequest {
  body?: string | null;
  idea_ids?: number[] | null;
  title?: string | null;
  [key: string]: any;
}

export interface CreateIdeaAnnouncementResponse {
  data?: Record<string, any> | null;
  meta?: { recipients?: number } | null;
  [key: string]: any;
}

export interface PublishIdeaAnnouncementRequest {
  send_emails?: boolean | null;
  [key: string]: any;
}

export interface PublishIdeaAnnouncementResponse {
  data?: Record<string, any> | null;
  meta?: { recipients?: number } | null;
  [key: string]: any;
}

export interface GetIdeasParams {
  limit?: number | null;
  offset?: number | null;
  q?: string | null;
  type?: string | null;
  status?: string | null;
  topic_id?: number | null;
  sort?: string | null;
  [key: string]: any;
}

export interface GetIdeasResponse {
  data?: Record<string, any>[] | null;
  meta?: { count?: number; limit?: number; offset?: number } | null;
  [key: string]: any;
}

export interface CreateIdeaRequest {
  body?: string | null;
  contact_id?: number | null;
  title?: string | null;
  topic_id?: number | null;
  type?: string | null;
  [key: string]: any;
}

export interface CreateIdeaResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface GetIdeaResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UpdateIdeaRequest {
  body?: string | null;
  issue_url?: string | null;
  owner_user_id?: number | null;
  title?: string | null;
  topic_id?: number | null;
  type?: string | null;
  visibility?: string | null;
  [key: string]: any;
}

export interface UpdateIdeaResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface CreateIdeaCommentRequest {
  body?: string | null;
  internal?: boolean | null;
  official?: boolean | null;
  [key: string]: any;
}

export interface CreateIdeaCommentResponse {
  data?: { body?: string; id?: number; idea_id?: number; inserted_at?: string; internal?: boolean; official?: boolean } | null;
  [key: string]: any;
}

export interface MergeIdeaRequest {
  target_id?: number | null;
  [key: string]: any;
}

export interface MergeIdeaResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface SetIdeaStatusRequest {
  message?: string | null;
  notify_followers?: boolean | null;
  status?: string | null;
  [key: string]: any;
}

export interface SetIdeaStatusResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface LinkIdeaTicketRequest {
  ticket_id?: number | null;
  [key: string]: any;
}

export interface LinkIdeaTicketResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface UnlinkIdeaTicketResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface VoteIdeaRequest {
  contact_id?: number | null;
  [key: string]: any;
}

export interface VoteIdeaResponse {
  data?: Record<string, any> | null;
  [key: string]: any;
}

export interface SetDealAutomaticActionsRequest {
  enabled?: boolean | null;
  lock_reason?: string | null;
  reason?: string | null;
  [key: string]: any;
}

export interface SetDealAutomaticActionsResponse {
  data?: { automatic_actions?: Record<string, any>; payment_terms?: Record<string, any> } | null;
  [key: string]: any;
}

export interface SetDealPaymentTermsRequest {
  last_day?: { day?: number; days?: number; mode: string } | null;
  lock_reason?: string | null;
  note?: string | null;
  request?: { days: number; mode: string } | null;
  [key: string]: any;
}

export interface SetDealPaymentTermsResponse {
  data?: { automatic_actions?: Record<string, any>; payment_terms?: Record<string, any> } | null;
  [key: string]: any;
}

export interface EndDealLineItemEarlyRequest {
  difference_behavior?: string | null;
  ended_on?: string | null;
  lock_reason?: string | null;
  reason?: string | null;
  [key: string]: any;
}

export interface EndDealLineItemEarlyResponse {
  data?: any | null;
  [key: string]: any;
}

export interface CancelDealLineItemEarlyEndRequest {
  lock_reason?: string | null;
  [key: string]: any;
}

export interface CancelDealLineItemEarlyEndResponse {
  data?: any | null;
  [key: string]: any;
}
