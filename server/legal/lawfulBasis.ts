// Single source of truth for our GDPR Article 6 lawful-basis disclosure.
// The privacy policy page renders this table verbatim. Adding or
// changing a row is a privacy-policy material change → bump
// `PRIVACY_VERSION` in shared/legal/versions.ts.

// Article 6(1) lawful bases. We use these five; (c) legal-obligation
// is bundled into (b) contract for billing because Stripe handles the
// tax-record retention. (d) vital-interests and (e) public-task do
// not apply to a SaaS.
export type LawfulBasis
  = | 'contract' // Art. 6(1)(b)
    | 'legal_obligation' // Art. 6(1)(c)
    | 'legitimate_interest' // Art. 6(1)(f)
    | 'consent' // Art. 6(1)(a)

export type ProcessingPurpose = {
  // Stable id, used as the i18n key suffix and in audit-log metadata
  // when we record `policy.accepted` or `consent.recorded`.
  id: string
  // Short English label shown in the privacy policy's register table.
  label: string
  // Lawful basis under GDPR Article 6.
  basis: LawfulBasis
  // Categories of personal data touched. Free-form short labels;
  // referenced by the privacy policy page.
  dataCategories: string[]
  // Retention in days from last activity, or 'until_deletion' for
  // account-bound data, 'legal_minimum' for billing/tax, or
  // 'until_withdrawn' for consent-backed data kept until the person
  // withdraws consent (with an outer bound documented on the entry).
  retention: number | 'until_deletion' | 'legal_minimum' | 'until_withdrawn'
  // Sub-processor ids (from server/legal/subProcessors.ts) that touch
  // this purpose's data. Empty array = handled in-house only.
  subProcessors: string[]
}

export const PROCESSING_PURPOSES: readonly ProcessingPurpose[] = [
  {
    // `workspace_sso_identity`: signing in through a workspace's
    // own identity provider: the identifier it sends (OIDC subject /
    // SAML NameID), the link to the account, the last sign-in, a 12-hour
    // sign-in record per workspace, and what that workspace's SCIM
    // provisioning sent (external id, active / deactivated). Kept until
    // the link is removed (SCIM delete, connection removed, account
    // deleted).
    // `last_active_day`: the last day (date only, overwritten daily, no
    // history) the account made a signed-in request (`users.last_active_on`).
    // Operators see only counts built from it (active users per day, week,
    // month), never the day of a person.
    id: 'account_authentication',
    label: 'Sign-in and account',
    basis: 'contract',
    dataCategories: ['email', 'oauth_identifier', 'display_name', 'workspace_sso_identity', 'last_active_day'],
    retention: 'until_deletion',
    subProcessors: ['github_oauth', 'google_oauth']
  },
  {
    // `edit_attribution`: who changed a document, the activity log and
    // which user each in-editor AI session wrote for
    // (`ai_session_provenance`, read by the AI's safety checks). Kept as
    // long as the document / account.
    id: 'document_storage',
    label: 'Document storage',
    basis: 'contract',
    // `guest_document_shares`: which workspace documents were
    // shared with which guest (view / edit) and by whom.
    // `workspace_brand_kit`: fonts + logos a workspace's admins
    // uploaded (and who), workspace templates.
    // `document_search_index`: a plain-text copy of each document's title
    // and body (`document_search`) that the document search reads. Deleted
    // with the document. `document_folders`: the folders documents are
    // filed in (name, place in the tree, who created it), deleted with the
    // workspace or the account they belong to. `import_records`: bulk
    // imports (server/utils/imports/) are document storage the user asked
    // for: the names and paths of the files, the repository URL of a GitHub
    // import, which document each file became and how it ended. No file
    // contents (uploads are staged in object storage only until the worker
    // read them); kept 30 days after the import, or until the account goes.
    // A GitHub import fetches the public repository from GitHub on the
    // user's instruction and sends nothing about the user, so GitHub is not
    // a sub-processor. Signing in with the browser that created anonymous
    // documents makes them the account's (`utils/documents/adoptAnonymous.ts`:
    // owner set, the anonymous terms acceptance and creator-key hash
    // cleared), the keeping of documents the user asked for ("Sign in to keep
    // your documents"), described in the policy's §2 and §9.
    // `workspace_graph_entities`: entities, aliases, mentions and relations
    // derived from workspace documents (`graph_entities`, `graph_mentions`,
    // `graph_relations`, `document_links`) for the workspace knowledge graph.
    // Deleted with the document or workspace.
    // All of this sits inside the existing purpose, so the
    // policy version (shared/legal/versions.ts) is unchanged (owner decision).
    dataCategories: ['document_content', 'document_metadata', 'images', 'edit_attribution', 'guest_document_shares', 'workspace_brand_kit', 'document_search_index', 'document_folders', 'import_records', 'workspace_graph_entities'],
    retention: 'until_deletion',
    subProcessors: ['ovh_postgres', 'ovh_object_storage']
  },
  {
    // Published pages: a document published as a web page, the copy as published
    // (text, design, images, fonts), its address, who published it; and
    // custom domains (name, verification token, DNS check results). The
    // certificate for a custom domain comes from Let's Encrypt (the
    // domain name only; public in Certificate Transparency logs), the
    // customer's own request for a public HTTPS site, not processing of
    // document content.
    id: 'published_pages',
    label: 'Published web pages and custom domains',
    basis: 'contract',
    dataCategories: ['document_content', 'images', 'published_page_address', 'custom_domain'],
    retention: 'until_deletion',
    subProcessors: ['ovh_postgres', 'ovh_object_storage']
  },
  {
    id: 'collaboration_sync',
    label: 'Real-time collaboration',
    basis: 'contract',
    dataCategories: ['document_content', 'cursor_positions', 'awareness_state'],
    retention: 'until_deletion',
    subProcessors: ['ovh_postgres']
  },
  {
    id: 'comments_and_mentions',
    label: 'Comments and mentions',
    basis: 'contract',
    dataCategories: ['comment_body', 'author_name', 'mention_targets'],
    retention: 'until_deletion',
    subProcessors: ['ovh_postgres']
  },
  {
    // Includes the hosted free AI allowance (models served by Mistral on its
    // EU endpoint, currently DeepSeek V4.1 Flash with GLM-5.3 Flash as
    // fallback; monthly per-account limit + shared pool). The limits are
    // enforced from LiteLLM's per-request usage records (cost, model, time,
    // internal user ID), kept 90 days by `spend-logs-sweep`, the same
    // retention as the prompt / tool-call records.
    //
    // `uploaded_files`: "Create a design from a document" (theme panel)
    // sends the uploaded PDF / Word file's measured styles, first page
    // pictures and a short text sample to the AI. The file itself is read
    // in the sandboxed markitdown container and deleted from storage as
    // soon as the server has read it (never kept); the run's state lives
    // 30 minutes in Valkey.
    id: 'ai_assistance',
    label: 'AI writing assistant (platform providers, incl. the free AI allowance)',
    basis: 'contract',
    dataCategories: ['user_prompt', 'document_context', 'uploaded_files', 'ai_generated_content', 'ai_usage_records'],
    retention: 90,
    subProcessors: ['mistral_ai', 'bfl', 'staan']
  },
  {
    // Bring-your-own-key AI. When a user configures their OWN AI
    // provider (Settings → AI provider), their prompts, document
    // context, audio and generated content for that capability are sent
    // to the provider THEY chose, under THEIR agreement with that
    // provider, routed through our self-hosted LiteLLM proxy. markoto
    // does not choose that recipient, so it is deliberately NOT listed
    // as a sub-processor here; the user is the one directing the
    // transfer. What markoto itself processes is the provider config
    // (base URL, model, API key encrypted at rest), stored in our
    // database until the user removes it or deletes the account, and
    // the in-flight request. Prompt/tool-call records follow
    // `ai_assistance` retention (90 days).
    //
    // Exception: web search + page fetch (`web_search` / `fetch_url`) are
    // platform-provided for every user, BYOK included: queries and fetched
    // URLs go to Staan on OUR account, so it is listed below. The summarising step afterwards runs on the user's provider.
    id: 'user_directed_ai_provider',
    label: 'AI with your own provider (bring your own key)',
    basis: 'contract',
    dataCategories: ['provider_config', 'encrypted_api_key', 'user_prompt', 'document_context', 'uploaded_files', 'audio_recording', 'ai_generated_content'],
    retention: 'until_deletion',
    subProcessors: ['ovh_postgres', 'staan']
  },
  {
    // Delegated AI edits ("jobs": translate, rewrite, terminology, summary
    // or review of many sections in the background). Per job we keep the
    // instruction, glossary and settings the AI assistant sent, the status,
    // counts and cost; per part of the document its position and the text
    // it had before the job changed it, so the whole job can be undone.
    // These before-texts are document content and are deleted 7 days after
    // the job started; the job record itself after 90 days (as AI records).
    // The worker calls go to the AI provider of `ai_assistance` (or the
    // user's own, `user_directed_ai_provider`).
    id: 'ai_job_undo_copies',
    label: 'Large AI edits running in the background (undo copies)',
    basis: 'contract',
    dataCategories: ['document_content', 'user_prompt', 'ai_usage_records'],
    retention: 7,
    subProcessors: ['ovh_postgres']
  },
  {
    id: 'workspace_knowledge_rag',
    label: 'Workspace knowledge base',
    basis: 'contract',
    dataCategories: ['uploaded_files', 'extracted_text', 'embeddings'],
    retention: 'until_deletion',
    subProcessors: ['mistral_ai', 'ovh_postgres', 'ovh_object_storage']
  },
  {
    // Project context ("bible"): a document a member marked as standing AI
    // context for its folder or workspace (or attached to one document) is
    // sent, as it stands, with every AI request another member makes in the
    // documents it applies to, without that member opening it. Only members
    // who may open the context document themselves get it. We store the mark
    // (`documents.context_scope`) and the attachments (which document, who
    // attached it, `document_context_links`), deleted with either document;
    // the attacher is cleared when their account is deleted. The AI calls
    // themselves are `ai_assistance` (or `user_directed_ai_provider`).
    id: 'ai_project_context',
    label: 'Project context for the AI writing assistant',
    basis: 'contract',
    dataCategories: ['document_content', 'project_context_settings'],
    retention: 'until_deletion',
    subProcessors: ['ovh_postgres', 'mistral_ai']
  },
  {
    // `subscription_history`: when a paid plan started, changed, was set to
    // end or ended (plan, period, currency, seats), for the revenue and churn
    // figures. On account deletion the rows lose the account and the Stripe
    // subscription id and stay as anonymous history.
    id: 'billing',
    label: 'Billing (only when paid plans are offered)',
    basis: 'contract',
    // Sold through Stripe Managed Payments: payment details, billing address
    // and VAT number go to Link / Stripe as independent controllers; we get
    // the order data (email, name, country, item, amounts, payment status).
    dataCategories: ['stripe_customer_id', 'subscription_state', 'subscription_history', 'invoice_history', 'purchase_order_data', 'workspace_subscription_billing_admin', 'workspace_member_ai_limits_and_spend', 'ai_credit_purchases'],
    retention: 'legal_minimum',
    subProcessors: ['stripe']
  },
  {
    id: 'fraud_and_abuse_prevention',
    label: 'Fraud and abuse prevention',
    basis: 'legitimate_interest',
    dataCategories: ['ip_truncated', 'user_agent_hash', 'rate_limit_counters'],
    retention: 90,
    subProcessors: []
  },
  {
    // `audit_log` is append-only; `audit-log-sweep` deletes rows older
    // than 2 years (`server/utils/privacy/legalRetentionSweep.ts`,
    // `NUXT_AUDIT_LOG_RETENTION_DAYS`). Account deletion nulls the actor
    // id earlier (FK `ON DELETE SET NULL`); the IP is stored truncated.
    // The entries about a workspace are also shown to (and
    // downloadable by) that workspace's admins when its plan includes
    // the audit log: names and the truncated IPs included.
    id: 'security_audit_log',
    label: 'Security audit log',
    basis: 'legal_obligation',
    dataCategories: ['actor_id', 'ip_truncated', 'action_metadata'],
    retention: 730,
    subProcessors: []
  },
  {
    id: 'transactional_email',
    label: 'Transactional email',
    basis: 'contract',
    dataCategories: ['email', 'display_name', 'locale'],
    // Provider retention: Resend retains delivery logs (recipient
    // address + send timestamp + status) for 30 days for
    // deliverability monitoring. The email body itself is sent
    // through-and-discarded: Resend doesn't archive content.
    retention: 30,
    subProcessors: ['resend']
  },
  // No `product_analytics` / `session_replay` purposes: no such script is
  // loaded, so listing them would be a false disclosure.
  {
    // Paid-plans waitlist: exists only while paid plans are announced as
    // coming soon and not yet sold (`isWaitlistOpen()`); `registryView.ts`
    // hides the row otherwise. Rows already collected are still deleted on
    // the schedule below. Opt-in via
    // an unticked checkbox + double opt-in email. Retention: until the
    // person unsubscribes (one-click link in the confirmation email;
    // deletes the row), or until their launch email for paid plans went
    // out (`waitlistLaunch.ts` deletes each row right after its send,
    // unconfirmed rows unsent), at the latest 3 months after the launch.
    // Unconfirmed sign-ups are deleted after 7 days. Linked to the account (if signed in) and deleted
    // with it. No IP address is stored. See `waitlist_signups` in
    // server/db/schema/billing.ts.
    id: 'paid_plans_waitlist',
    label: 'Paid-plans waitlist',
    basis: 'consent',
    dataCategories: ['email', 'locale', 'consent_record', 'account_id_if_signed_in'],
    retention: 'until_withdrawn',
    subProcessors: ['ovh_postgres', 'resend']
  },
  {
    // Workspace invitations. A workspace admin types a collaborator's
    // email address; we keep it on a pending invitation (with the role
    // and who invited) until the person accepts or declines, an admin
    // revokes it, or it expires after 14 days (deleted by the
    // `workspace-invite-sweep`). If email is configured, one invitation
    // email per invite goes out via Resend (max 3 per address per day).
    // Nobody becomes a member without accepting. See `workspace_invites`
    // in server/db/schema/workspaces.ts.
    id: 'workspace_invitations',
    label: 'Workspace invitations',
    basis: 'legitimate_interest',
    dataCategories: ['invitee_email', 'workspace_role', 'inviter_id'],
    retention: 14,
    subProcessors: ['ovh_postgres', 'resend']
  },
  {
    // Abuse / illegal-content reports (DSA Art. 16-18 notice and action):
    // `abuse_reports` (what was reported and why: content URL + parsed doc
    // id, explanation, category; the reporter's name + email, required
    // unless CSAM, Art.16(2)(c): locale, good-faith confirmation time and
    // account if signed in; truncated IP + UA hash against report
    // flooding; the moderator's decision as sent) and `moderation_notices`
    // (the exact text of every receipt, decision notice and Art.17
    // statement of reasons, incl. ones recorded as undeliverable; FK
    // `ON DELETE CASCADE` on report_id, so they go with the report).
    // `abuse-report-sweep` deletes a report 1 year after it was closed
    // (actioned / dismissed, `actioned_at`; `NUXT_ABUSE_REPORT_RETENTION_DAYS`);
    // open reports stay until handled. Notices are emailed via Resend.
    // Anonymous reports are also covered by `anonymous_use_safeguards`
    // (bot check + rate limits).
    id: 'abuse_report_handling',
    label: 'Abuse and illegal-content reports',
    basis: 'legal_obligation',
    dataCategories: [
      'reported_content_url', 'report_explanation', 'report_category',
      'reporter_name', 'reporter_email', 'reporter_locale', 'good_faith_confirmation_time',
      'reporter_account_if_signed_in', 'ip_truncated', 'user_agent_hash',
      'moderation_decision', 'moderation_notices'
    ],
    retention: 365,
    subProcessors: ['ovh_postgres', 'resend']
  },
  {
    // Anonymous-use safeguards (server/utils/anonGate/). Before a document
    // is created without an account we record which Terms version the
    // visitor accepted and when (on the document row, so it is deleted
    // with the document: 30 days without activity), remember that
    // acceptance in a first-party httpOnly cookie (version + time, no
    // identifier), and run a proof-of-work bot check computed in our own
    // server (no third party, no cookie; the used challenge's signature is
    // kept in Valkey for ~20 minutes to stop replays). Per-network rate
    // limits (truncated to /64 for IPv6) count requests for at most a day.
    // The same bot check guards anonymous abuse reports.
    id: 'anonymous_use_safeguards',
    label: 'Terms acceptance and bot check for documents created without an account',
    basis: 'legitimate_interest',
    dataCategories: ['terms_version_accepted', 'acceptance_timestamp', 'bot_check_solution', 'rate_limit_counters'],
    retention: 30,
    subProcessors: ['ovh_postgres']
  },
  {
    // Cookieless page analytics: a self-hosted Umami on our own servers
    // (no third party). Counted: page views of the public pages (never
    // documents), the conversion events of shared/analytics/events.ts and
    // the UTM parameters of the landing URL. Published pages carry no
    // script: the server adds one to an aggregate `published_page_view`
    // count per view (server/utils/analytics/serverEvent.ts), with no
    // visitor address, user agent, referrer or page, and regardless of
    // Global Privacy Control / Do Not Track since nothing about the visitor
    // is sent.
    // Umami derives country / region / city, browser, OS and device type
    // from the request and forms a visitor hash of IP + user agent with a
    // salt that changes daily; the IP address itself is never stored.
    // Nothing is stored in the browser. Global Privacy Control / Do Not
    // Track switch off the browser-side counting. Deleted after 13 months by the app's
    // `analytics-retention-sweep`. Shown only where analytics is on.
    id: 'web_analytics',
    label: 'Visitor statistics of the public pages (cookieless)',
    basis: 'legitimate_interest',
    dataCategories: ['page_path', 'campaign_parameters', 'referrer_site', 'coarse_location', 'browser_os_device', 'daily_visitor_hash', 'conversion_events'],
    retention: 395,
    subProcessors: ['ovh_postgres']
  },
  {
    // Which site brought a person (shared/analytics/acquisition.ts): one
    // category of a fixed list (producthunt, hackernews, google, github,
    // other), never a URL, referrer or campaign label. Kept in the browser's
    // memory only, sent with the creation of a document or the sign-in link
    // and stored on the anonymous document or the new account
    // (`acquisition_source`), plus when the account first opened a paid
    // checkout (`users.checkout_started_at`). Read only as counts per
    // source (admin "Funnel by source"). Not recorded with Global Privacy
    // Control / Do Not Track. Kept with the document / account. Shown
    // only where analytics is on.
    id: 'acquisition_measurement',
    label: 'Measuring which sites bring new users',
    basis: 'legitimate_interest',
    dataCategories: ['acquisition_source_category', 'first_checkout_time'],
    retention: 'until_deletion',
    subProcessors: ['ovh_postgres']
  },
  {
    // Google Ads conversion measurement without a Google script: when a
    // visitor who came from a Google ad (click id `gclid` / `gbraid` /
    // `wbraid` in the landing URL) signs up, joins the waitlist (and
    // confirms) or creates a first document, we keep that click id with
    // the kind and time of the conversion (`ad_click_conversions`) and
    // report it to Google Ads as an offline conversion. No email, name, IP
    // or user agent is sent. Not recorded with Global Privacy Control / Do
    // Not Track. Deleted 90 days after the conversion; with the account.
    // Shown only where ad conversions are on.
    id: 'ad_conversion_measurement',
    label: 'Measuring which ads lead to sign-ups',
    basis: 'legitimate_interest',
    dataCategories: ['ad_click_id', 'conversion_kind', 'conversion_time', 'account_id_if_signed_in'],
    retention: 90,
    subProcessors: ['ovh_postgres', 'google_ads']
  },
  {
    // Personal access tokens for the MCP interface (`mcp_personal_tokens`):
    // the name the user gave a token, its scopes, when it was created, last
    // used, expires or was revoked, and a SHA-256 hash of the token (the
    // token itself is shown once and never stored). Revoking keeps the row
    // (so its sessions stay attributable); everything goes with the account.
    id: 'mcp_personal_tokens',
    label: 'Personal access tokens for AI clients (MCP)',
    basis: 'contract',
    dataCategories: ['token_name', 'token_scopes', 'token_hash', 'token_dates'],
    retention: 'until_deletion',
    subProcessors: ['ovh_postgres']
  },
  {
    // One row per MCP client connection (`mcp_sessions`): which token,
    // the client's name ("Claude Desktop"), the user agent of its first
    // request, start and last activity. Lets the activity log name the
    // person and client behind an MCP edit. `mcp-sessions-sweep` deletes a
    // session 90 days after its last activity; with the account at once.
    id: 'mcp_sessions',
    label: 'Connections of AI clients over MCP',
    basis: 'contract',
    dataCategories: ['mcp_client_name', 'user_agent', 'session_times', 'token_reference'],
    retention: 90,
    subProcessors: ['ovh_postgres']
  },
  {
    // In-app product feedback (`feedback`, server/db/schema/feedback.ts):
    // what a signed-in user chooses to send through the feedback form (the
    // message, an optional thumbs up / down, the category), the app page the
    // form was opened on (path only, no query string), the error code when
    // it was opened from an error, the UI language, and whether the person
    // allows us to contact them about it. Stored with the account; the
    // admins see the author's name, and the email address only when
    // contact was allowed. Basis: our legitimate interest in fixing bugs and
    // improving the product from what users volunteer, with no effect on
    // the person beyond a possible reply they asked for. Kept until the
    // account is deleted (FK cascade, no sweeper).
    // The operators get a Telegram message per feedback that says only the
    // category and thumbs and links to /admin/feedback: no message, page,
    // error code, name, email or id. Telegram therefore receives no
    // personal data and is not a sub-processor of this purpose.
    id: 'product_feedback',
    label: 'Feedback you send us from the app',
    basis: 'legitimate_interest',
    dataCategories: ['feedback_message', 'feedback_rating_and_category', 'page_path', 'error_code', 'locale', 'contact_permission', 'account_id'],
    retention: 'until_deletion',
    subProcessors: ['ovh_postgres']
  },
  {
    id: 'error_monitoring',
    label: 'Error monitoring',
    basis: 'legitimate_interest',
    dataCategories: ['error_stack', 'request_url', 'user_id'],
    retention: 90,
    subProcessors: ['sentry']
  }
]
