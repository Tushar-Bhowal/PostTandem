# PostTandem

**Product requirements document · Version 0.7 · 16 December 2026**

**Launch description:** Schedule YouTube and Instagram posts from one chat. After publication, come back to the same conversation to see how each version performed and decide what to change in the next one.

**Primary user:** A solo creator who already shoots or edits on their phone and personally handles publishing, performance tracking, and planning the next video.

**Status:** Product definition. The founder's workflow and channel priorities are recorded below. The delivery order, operating defaults, and measurement plan are proposals. Platform capabilities are based on documentation. Live publishing, playback quality, and account permissions still need validation on the creator's accounts.

## 1. The problem worth solving

A creator finishes one video and still has a second job ahead of them. They open each social app, upload the file, rewrite the copy, check processing, and remember where and when it went live. A few days later, they open the apps again, screenshot the numbers, find the original script, and upload the material to an AI chat to ask what went wrong. The screenshots occupy phone storage. By the next shoot, the connection between the script, its results, and the lesson is easy to lose.

PostTandem should carry that context from one video to the next. A creator supplies the original once, chooses how it should appear on each channel, and approves publication. Later, “How did this one do?” refers to the same creative, its actual published versions, and the figures each platform has made available. The payoff is time and attention the creator can spend developing the next idea.

## 2. Product scope and delivery sequence

| Order | Deliverable | What the creator can do when it is ready |
|---|---|---|
| 1. Personal publishing pilot | Connect the founder's YouTube channel and professional Instagram account. Start with one vertical video, one Short, and one Reel. | Upload once, customize both versions, approve a schedule, and see a live link or a specific problem for each. |
| 2. Complete the launch publishing formats | Add standard YouTube videos and Instagram feed posts. A single-image post is the proposed first feed format. | Plan a longer video or a feed post in the same conversation. Select only the destinations that fit the asset. |
| 3. Close the launch feedback loop | Automatically retrieve owned-post metrics, keep them with the script and published version, and support a follow-up creative review. | Return after publishing, understand the available results, pick one change, and revisit it after the next release. This is part of the intended launch product. |
| 4. Research topics and develop scripts | Explore a supplied topic or shortlist several ideas against the creator's brand. Check factual claims, inspect audience demand, and use the five-to-seven-post competitor workflow where relevant. | Choose an angle, develop it into a sourced script, and attach the filmed version to the same conversation. Proposed for the research phase after the owned-content workflow. |
| 5. Expand the studio | Add editing and additional publishing destinations. Facebook Reels was part of the original workflow. LinkedIn and X are requested future destinations. | Edit once and prepare channel-specific versions, including text-led posts for LinkedIn and X. Expansion order within this phase is open. |

“PostTandem” is the selected product name. It describes preparing posts for several destinations together and leaves room for editing. Name selection is recorded separately from domain ownership and trademark clearance, which are still open.

### Technology stack and deployment choices

The founder chose **Next.js, Node.js, Python, LangChain, and LangGraph**, with direct access to AI providers from Python. **PostgreSQL** is the recommended database. The proposed first hosted deployment is a personal, non-commercial Vercel pilot. The worker choice depends on where the application runs.

| Layer | Technology | Responsibility in PostTandem |
|---|---|---|
| Web application and product API | Next.js on Node.js, with TypeScript recommended for the web and publishing code | Serve the mobile-friendly chat, uploads, per-channel previews, approval controls, analytics, and future visual editor. Server-side handlers manage account authorization and save approved schedules. [Next.js backend guide](https://nextjs.org/docs/app/guides/backend-for-frontend) |
| Research and creative analysis | Python serverless functions, LangChain for model and tool calls, LangGraph for research steps and saved progress | Run research in resumable steps. Use retrieval-augmented generation (RAG) with PostgreSQL full-text search for the creator's saved work. Use a web search tool for new external evidence. The web search provider is still open. [How retrieval works in PostTandem](#retrieving-a-creators-prior-work) · [Vercel Python runtime](https://vercel.com/docs/functions/runtimes/python) · [LangGraph overview](https://docs.langchain.com/oss/python/langgraph/overview) |
| AI model access | Grok through xAI using `langchain-xai` and `ChatXAI`; models through OpenRouter using `langchain-openrouter` and `ChatOpenRouter` | The Python client calls the configured provider directly. The provider runs the model and applies its own pricing and quotas. Keep keys in server-side environment variables. Vercel's role is application hosting. The spending plan assumes direct-provider allowances and excludes Vercel AI Gateway credits. [xAI integration](https://docs.langchain.com/oss/python/integrations/chat/xai) · [OpenRouter integration](https://docs.langchain.com/oss/python/integrations/chat/openrouter) · [OpenRouter limits](https://openrouter.ai/docs/api/reference/limits) |
| Application data | PostgreSQL and SQL, with JSONB for versioned edit instructions | Node.js and Python share stable records for creators, assets, scripts, approved revisions, publications, and metrics. Local Postgres suits the local pilot. Supabase Postgres with pooled connections is a hosted candidate. Vercel Marketplace can connect an external Postgres provider with its own allowances. [Database design in section 5](#recommended-database-and-media-storage) · [Postgres on Vercel](https://vercel.com/docs/postgres) |
| Media and rendering | Private object storage for hosted originals and exports, with Vercel Blob as a pilot candidate | Upload from the browser directly to storage using scoped authorization. Pass asset IDs to jobs. The future editor saves a revision in Postgres and a render worker reads the original to produce the selected cut. Local rendering is the proposed low-cost starting point. Hosted rendering technology is open. [Vercel Blob pricing](https://vercel.com/docs/vercel-blob/usage-and-pricing) · [Future editor experience](#future-editor-experience) |
| Social platforms | YouTube Data API and YouTube Analytics API for videos and Shorts. Meta's Instagram API for professional accounts, publishing, and media insights. | Each destination has its own account, approved version, provider identifiers, and status. Facebook Reels, LinkedIn, and X are future direct integrations. Review permissions, supported formats, and cost for each when it enters scope. [YouTube Data API](https://developers.google.com/youtube/v3) · [YouTube Analytics](https://developers.google.com/youtube/analytics) · [Meta Instagram API](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api) |

#### Workers and scheduling

| Deployment | Queue and worker choice | Reason and operating limits |
|---|---|---|
| Vercel-hosted personal pilot | **Vercel Workflows** for scheduled preparation, publication, processing checks, and analytics refreshes. Vercel Queues is an option for independently consumed background events if that need arises. | A workflow can sleep until a preparation or release window without holding a request open. Recheck the approved revision when it wakes. Hobby cron's once-daily frequency and hourly precision make it unsuitable as the release timer. Workflow events, function executions, and storage have separate allowances. [Vercel Workflows pricing](https://vercel.com/docs/workflows/pricing) · [Vercel Queues](https://vercel.com/docs/queues) · [Cron limits](https://vercel.com/docs/schedules/cron-jobs/usage-and-pricing) |
| Local or always-on pilot | **BullMQ** with its PostgreSQL backend and a persistent Node.js worker. Redis is BullMQ's default backend and an alternative if operating Redis becomes worthwhile. | Reuse the pilot's database infrastructure. A delayed job becomes eligible at its due time and requires an available worker. The computer must stay awake and connected. Choose one scheduler per destination to avoid duplicate dispatch. [BullMQ PostgreSQL backend](https://docs.bullmq.io/guide/postgresql) · [Delayed jobs](https://docs.bullmq.io/guide/jobs/delayed) |
| Other production deployments considered | **RabbitMQ** for routing events to multiple independent services. **Amazon EventBridge Scheduler, SQS, and Lambda** if deploying serverless workers on AWS. Google Cloud was also discussed as an alternative host. | Revisit these choices if production hosting or event-routing needs change. The pilot can run on Vercel without operating these services. [RabbitMQ routing](https://www.rabbitmq.com/docs/exchanges) · [AWS scheduling](https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html) · [SQS and Lambda](https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html) |

**From approval to publication.** In one database transaction, save the approved revision and a pending publication for each account. If dispatch is interrupted after saving, use the pending records to recover. At execution time, check that the revision is still approved, prepare its media, and capture the platform identifier. If the provider accepts a post but the response is lost, reconcile its status before retrying. Keep render capacity separate from scheduled releases so an export cannot block another creator's post. LangGraph can recommend a cut or caption. The publishing worker executes the creator's recorded choice even when the AI provider is unavailable.

**Pilot budget.** Vercel Hobby is an option for personal, non-commercial use. Budget for a commercially eligible plan or host before selling PostTandem. The documented Hobby Blob allowance is 1 GB of storage, so estimate capacity using actual originals, previews, and exports. Start research with a free model where available and pause when the configured budget is exhausted. Track storage, transfer, rendering, model calls, and search per creative before choosing a production plan. [Vercel Hobby terms](https://vercel.com/legal/terms) · [Blob allowances](https://vercel.com/docs/vercel-blob/usage-and-pricing)

## 3. The creator journey, in order

### Before filming: research a topic and develop the script

A creator can open chat with a question, a rough script, or “What should I film next?” This entry point works before they upload media or connect a publishing account. A creator who already has a finished video can go straight to publishing.

**1. Establish the brief.** Use the creator's saved audience, voice, recurring themes, filming constraints, recent work, and any current experiment. Let the creator correct this context in chat. For ThinkTushar, the example brief puts brand identity ahead of viral potential, values humour and curiosity, and asks for a change from recent emotional monologues. Each creator can set their own priorities. For one supplied topic, investigate that question directly. For a rough script, identify the lines that need evidence and preserve the creator's wording while researching them.

**2. Produce a shortlist the creator can inspect.** For an open brief, research distinct niches and produce a card for each credible concept. Each card gives the premise in one sentence, the unexpected insight, the evidence behind it, why it fits this creator, who might send it to whom, the main weakness, and a practical way to film it. A concept can have strong public references and still need a better payoff or a simpler shoot.

| Evidence in the card | What the creator sees |
|---|---|
| Support for a factual claim | A direct source link alongside the claim, the relevant finding, and the scope or qualification that must survive into the spoken script. If a result comes from one experiment in a larger paper, attribute it to that experiment. Flag an unresolved claim and suggest wording supported by the evidence. |
| Signs of audience interest | Reference posts with creator, platform, topic, link, public count where available, and observation date. Mark a direct topic match or explain the connection to an adjacent example. Label platform-reported and third-party indexed counts. A missing count stays unknown. |
| Editorial judgment | Explain the likely appeal, sharing motivation, creative risk, and filming demands. Attribute these judgments to the reviewer. Use actual post-publication reports to assess retention or sharing outcomes. |

**3. Compare concepts and recommend a decision.** The ThinkTushar example compares eleven criteria: ability to stop scrolling, curiosity, recognition, social value, comment potential, reason to follow, progression from hook to payoff, freshness, creator ownership of the angle, risk and accuracy, and filmability. Show the candidates side by side with plain-language ratings and a short reason for the decisive trade-off. Use **Go to develop** for a concept ready to script and **Rework** with the specific weakness to address. Let the creator choose another candidate or ask for a second research pass.

The example used three independent niche investigations and two AI-simulated first-time viewers. Support that pattern as an optional research depth. Each viewer evaluates the same candidates before seeing the other's verdict and explains where interest rises or falls. Label their feedback as simulated, show disagreements where they matter, and report only passes actually completed. A creator researching one factual question can get a sourced answer in one pass.

**Example decision.** In the supplied ThinkTushar shortlist, the conversation-ending idea earned *Go to develop* because the mutual misunderstanding gives a familiar situation a surprising payoff. The filming challenge was showing both people's intentions without an elaborate skit. The nazar emoji idea needed a discovery beyond recognition. The scrolling-and-boredom idea needed a fresher angle in a crowded topic. Save all three decisions so “rework the nazar idea” reopens its evidence and unresolved question.

**4. Develop the chosen script on request.** If the creator asks only for research, finish with the recommendation and sources. When they say “Develop the conversation idea into a 45-second Reel I can film alone,” use the selected premise, duration, voice, and filming constraint to draft the opening, spoken beats, visual cues, and payoff. Keep source notes attached to the lines they support. A creator can ask for a new hook or a different ending while retaining approved passages. If a revision adds a factual claim, check that claim before presenting the revision as sourced.

**5. Follow the idea through publication.** Keep the research brief, source notes, chosen angle, script revision, and eventual video linked. A research verdict leaves the calendar untouched. For a creator-defined experiment such as “publish three non-relationship videos,” record what qualifies and count each qualifying creative once on confirmed publication, even if it goes to two channels. In the supplied example the counter stays at **0/3** after shortlisting. After release, the creator can revisit the original prediction and see which audience outcomes the available reports actually support.

**Done when** the creator can start with a topic, inspect the source behind a proposed line, choose or rework an angle, request a filmable script, and return with the recorded video without re-entering the brief. Completing topic research alone is also a valid outcome.

### 3.1 Connect accounts and understand access

The creator connects YouTube and Instagram individually. Show the channel or profile name and picture, the available publishing formats, and whether performance data is accessible. Connecting one channel should be enough to use it. If the creator selects an Instagram personal account, explain the professional-account requirement before asking them to compose an Instagram post. Ask for permissions in the context of the action they enable.

**Done when** a creator can tell exactly where a post will go, use an eligible channel while the other is disconnected, and reconnect an account without rebuilding a draft. Revoking access stops further work for that account. A publication already scheduled at the provider may still go live. Show its last known state and a link to manage it there.

### 3.2 Give the chat the original and the intent

One conversation holds the original video or image, an optional script, any existing title or caption, and the creator's instructions. For example, “Use this for a Short and a Reel. Keep my YouTube title. Write a shorter Instagram caption and ask people which version they prefer.” Carry those choices through later edits. The creator can supply a finished asset and their own copy without requesting AI rewriting.

Identify the selected file, duration and dimensions where applicable, and upload progress. On interrupted transfer, keep the draft and indicate how to resume. Confirm when PostTandem holds a usable copy so the creator knows when they can close the phone. Retain the relationship between the source, any alternate cuts, and the conversation. A script supplied by the creator and a transcript generated from the audio must be distinguishable and correctable.

**Done when** the same uploaded video can populate both destinations, a creator can reopen the draft, and a follow-up instruction such as “change only the Instagram caption” preserves their YouTube title.

### 3.3 Prepare an editable version for each destination

The assistant proposes the values it can infer from the asset, script, and instructions. Show a compact destination-by-destination preview inside the chat. Every proposed creative choice is editable. A direct edit and a chat edit must update the same draft. Preserve the creator's wording when they ask to keep it.

| Destination | Creator reviews before approval | Handling that matters |
|---|---|---|
| YouTube video | Channel, source or alternate cut, title, description, eligible thumbnail, audience declaration, visibility, and time | Surface required creator declarations. Ask when the creator's answer is missing. |
| YouTube Short | Channel, Short-compatible asset, title, description, eligible cover or thumbnail, audience, visibility, and time | Check format eligibility and disclose any provider-dependent thumbnail step. Show which asset will actually upload. |
| Instagram Reel | Profile, selected cut, caption including hashtags, eligible cover, feed-sharing preference where available, and time | Preserve line breaks and the selected cover. Identify unsupported options before approval. |
| Instagram feed post | Profile, selected image or supported media, caption, supported accessibility fields, and time | Show the intended framing. Single-image support is the first proposed increment. Carousel support needs a separate scope decision. |

Support a shared time or different times for each destination. A creator can choose an already-prepared alternate cut at launch. Producing a new cut inside PostTandem belongs to the editing phase. If the creator requests a native-only feature, explain the limitation and let them revise or remove that destination before scheduling. Never silently drop a requested cover, crop, or other material choice.

### 3.4 Ask for timing and obtain one clear approval

If the creator gives a complete time, reflect it back. If they say “tomorrow evening,” ask for the missing time and use the known timezone or ask for it. Resolve the request into an exact calendar date, local time, and timezone for each account. Call out a past time or ambiguous clock change before scheduling.

The approval preview includes the accounts, asset versions, final text, covers, visibility, processing or conversion caveats, and times. Offer **Confirm schedule**, **Edit**, and **Save draft**. An explicit chat confirmation can approve the visible version as well. Uploading a file, discussing a time, or asking for suggested copy must leave the post in draft.

Approval applies to that version of the plan. Persist it so that closing the chat or pressing confirm twice results in one schedule. The publishing service executes at the approved time without waking the creator for a second confirmation. Let the creator edit, reschedule, or cancel an upcoming destination. Replace an existing schedule only after the revised plan is confirmed and show whether the provider accepted the change. If a post is already live, disclose that before offering any further action.

### 3.5 Protect the original and prepare for platform processing

Use the original upload whenever it meets the destination's requirements. Keep a preview or analysis proxy separate from the file sent to the platform. If an alternate aspect ratio, codec, or crop requires a conversion, explain the change and preview the resulting version before approval. Generate each approved export from the original or creator-selected cut. Avoid repeated compression and preserve audio sync, framing, and intended resolution.

| Destination | Preparation and release behavior |
|---|---|
| YouTube | Upload privately with explicit visibility. Inspect the provider's processing state and use native scheduling on an eligible private, never-published video. Allow time for high-resolution renditions. General processing success does not establish that 1080p or 4K playback is available. If a requested quality condition cannot be verified automatically, tell the creator before approval and offer a private hold or ordinary scheduled release. [Video resource and scheduling](https://developers.google.com/youtube/data/reference/rest/v3/videos) · [Processing status](https://developers.google.com/youtube/data/guides/implementation/videos) · [Higher-quality playback after upload](https://support.google.com/youtube/answer/71674) |
| Instagram | Keep the long-range schedule in PostTandem. Create the provider's temporary media container close enough to release to fit its 24-hour unpublished lifetime. Wait for the ready state before issuing the publish request. If it expires, check for an existing publication before preparing a replacement. [Content publishing](https://developers.facebook.com/docs/instagram-platform/content-publishing/) · [Meta's Reel publishing sequence](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api?entity=request-23987686-dc3adfbc-7d2b-45b9-b764-a06d70f79b94) |

Both platforms process the file after transfer and control playback quality. The product commitment is to preserve the supplied source, disclose conversions, and report what the provider confirms. Playback parity with native uploads and reliable preparation lead times remain pilot questions. If a destination misses its window before release has been delegated to the provider, the proposed default is to hold that destination and ask whether to publish late or reschedule. Preserve the other destination's approved schedule.

### 3.6 Show what actually went live

Each destination has its own status, intended release time, last update, and live link when available. Useful states are draft, scheduled, transferring, processing, ready, published, needs attention, and canceled. Show a mixed outcome plainly, for example, “YouTube is live. Instagram needs reconnection.” A platform accepting an upload or returning a container ID is an intermediate step.

When a provider times out after a publish request, use the saved upload, container, or post ID to find out whether it succeeded before retrying. Keep an uncertain outcome visible. Retrying Instagram must leave the successful YouTube post alone. When action is needed, identify the affected account, the reason if known, and the smallest recovery action. Preserve copy and media through reconnects. Surface missed or failed releases even if the creator has closed the conversation. The external notification channel is an open choice.

**Done when** a creator can close their phone after approval, later see the result of each destination, open the published posts, and recover a failed destination without re-uploading the original or duplicating a live post.

### 3.7 Collect performance without screenshots

After publication, retrieve the authorized metrics for each native post ID in the background. Group results under the original creative and show the exact version, publication time, reporting window, metric source, and last successful refresh. Keep each platform's definitions visible. Where available, link back to the native post or analytics view. Offer a refresh action subject to provider limits. Give recent posts priority and slow down requests for older posts.

| Source | Candidate metrics, subject to format, permission, and availability |
|---|---|
| Owned YouTube video or Short | Views, engaged views where applicable, watch time, average view duration, likes, comments, shares, and supported audience-retention reports. Preserve distinctions between views and engaged views. [YouTube Analytics metric definitions](https://developers.google.com/youtube/analytics/metrics) |
| Owned Instagram Reel or post | Report the available media insights for that format, such as views, reach, saves, shares, interactions, and Reel watch time where returned. Show the reporting period and availability for the connected account. [Meta Insights overview](https://developers.facebook.com/docs/insights/overview/) · [Meta's Instagram API collection](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api) |

Distinguish a returned zero from data that is pending, unavailable for this format, inaccessible after revocation, or stale after a failed refresh. Make comparisons at similar ages where the underlying reports support it. If an Instagram Reel is two days old and its YouTube counterpart is six hours old, show those ages. Keep platform-reported figures separately labeled. Any proposed derived YouTube benchmark, cross-platform aggregate, or extended historical storage requires review against the applicable API terms before it becomes a product commitment. [YouTube developer policy guide](https://developers.google.com/youtube/terms/developer-policies-guide)

### 3.8 Review the script and carry one lesson forward

**Find the video again.** From chat, the creator can ask for a specific piece by title, platform, or approximate publication date, or ask “Which of my recent videos still need a review?” Show matching thumbnails, dates, destinations, and whether useful results have arrived. If two releases could match, let the creator pick. Opening one brings back the exact published cut, its script if available, and any previous review. This makes a week's worth of releases manageable without remembering which conversation or app contains each one.

**Include videos posted directly in the platform apps.** The proposed first increment covers posts published through PostTandem. For a later history import, let the creator select a connected account and see which recent posts and metrics the provider can return. Start a review with the available material. Only ask for an original file or script if the requested feedback needs it. Let the creator confirm that an older Reel and Short belong to the same creative when their relationship is uncertain. Import depth and platform availability remain open.

A creator can ask, “Where did I lose people?”, “What worked in this version?”, or “What should I change in my next script?” Use the approved version, the supplied script or corrected transcript, and the native reports available for that destination. Include a specific line, frame, or timestamp when the material supports one. Keep the creator's creative choices and the platform's measurements identifiable in the answer.

Structure a review around three questions:

1. **What happened?** Point to the relevant native figure or curve, its platform and reporting window. If only an average is available, explain that it cannot locate the moment someone left.
2. **What might explain it?** Inspect the corresponding passage in the creator's material. Label interpretations as hypotheses. Different hooks, edits, audiences, and release times can all affect a comparison.
3. **What should I try next?** Suggest one concrete change and make it easy to carry into the next draft. After that post has comparable data, reopen the suggestion and show what happened.

**Illustrative reply:** “Your YouTube retention curve drops during the introduction. In this cut, the finished result first appears at 0:09. Try opening the next Short with that shot and moving the setup after it. Instagram has supplied total watch time for this Reel, so I can’t pinpoint an Instagram drop-off.” The example assumes those observations are present. If the source file, transcript, or retention report is missing, narrow the answer to the evidence available.

**Done when** the creator can open the figures behind an observation, find the relevant passage, and save one change to the next draft from the same conversation. A fresh analytics screenshot or another upload of the same video should never be a prerequisite for this flow.

### 3.9 Research the last five to seven relevant competitor posts

Start with a creator-selected public account or a small saved list and a topic, for example, “Show me the last six posts about beginner camera setups from these creators.” Show the account, topic used, number of matching posts found, and coverage date. Use permitted search and public metadata. Sort qualifying posts by publication time and link to each source. If three qualify, show three and explain the smaller sample.

Handle two different research questions. For “How did her last seven Reels do?”, take that account's seven most recent accessible Reels, including weaker performers. For “What are creators posting about my topic?”, find five to seven relevant examples using supported discovery or the creator's saved accounts. Identify which accounts and dates the search covered. Where topic discovery is unavailable, ask for a handle or public post link and explain what can be read from it. The creator should understand why each result was included.

For each result, show the publication date, visible title or caption, and public engagement counts actually returned. Identify patterns a creator can inspect, such as repeated title wording or the questions used in captions. Where permitted media is available for analysis, identify the observed hook or format. If only metadata is accessible, limit the observation to that metadata. Suggest an original angle the creator can save as a draft.

Public counts establish visible response at the time of collection. Post age, audience size, and paid distribution may affect interpretation. Private retention, saves, reach, and complete competitor scripts cannot be assumed. YouTube caption downloads require sufficient permissions. Instagram Business Discovery depends on the account and login path and primarily covers eligible professional accounts. The personal publishing connection alone does not establish access to every competitor. [YouTube caption download requirements](https://developers.google.com/youtube/v3/docs/captions/download) · [Meta's Instagram account and discovery documentation](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api)

## 4. What the agents own

**AI providers.** The Python service uses LangChain to call Grok through the xAI API or a selected model through OpenRouter. LangGraph coordinates multi-step research and script review. Keep the model and provider configurable per task and keep API keys in server-side environment variables. Vercel can host the application independently of this provider choice. For a zero-spend pilot, use only models and tools covered by the configured budget. If the free allowance runs out, save the research progress and let the creator resume later. Scheduling an approved post continues independently of model availability. [LangChain xAI integration](https://docs.langchain.com/oss/python/integrations/chat/xai) · [LangChain OpenRouter integration](https://docs.langchain.com/oss/python/integrations/chat/openrouter)

“Agents” describes the work delegated by the creator. The implementation can use ordinary background jobs and provider APIs wherever the action is deterministic.

| Responsibility | Input and output | Boundary |
|---|---|---|
| Topic and script research | Uses the creator's brief to investigate topics, collect sources, compare concepts, and develop the selected script on request. | Keeps factual evidence, public demand signals, and simulated viewer judgments identifiable. The creator chooses what to develop and schedule. |
| Draft preparation | Turns the creator's asset, script, and instructions into editable per-channel proposals. | Changes the requested fields and asks for missing decisions. Treats text inside assets and competitor content as material to analyze. Only the creator can authorize scheduling. |
| Scheduling and publishing | Takes an approved revision and executes each destination's release. | Records provider identifiers and execution state. Operates only within the approved account, asset, visibility, and time. |
| Performance collection | Retrieves permitted native reports for identified posts. | Maintains source, reporting window, freshness, and permission state. Respects quotas and stops on disconnect. |
| Creative review and research | Reads eligible evidence, explains observations, and proposes a next experiment. | Links each observation to its source. The creator chooses whether to carry it into a new draft. Publishing continues to work if creative analysis is temporarily unavailable. |

### Retrieving a creator's prior work

“Rework the nazar idea in my usual style” should work in a new conversation. Retrieve the creator's current brand brief, the saved *Rework* decision, its reason (“viewers already recognize the symbol”), and a relevant script the creator liked, if one exists. Use those passages to propose a stronger payoff. Link back to the decision and script so the creator can see which details came from their work and which angle the assistant is proposing.

| Creator asks | Evidence to use |
|---|---|
| “Why did we choose that hook?” | Look up the saved editorial decision and the script revision linked to the video. Use its published cut when answering a question about what viewers saw. |
| “How did that hook perform?” | Retrieve the hook and the reason for choosing it. Read the latest authorized platform report for the matching post ID and show its reporting window and refresh time. If refresh fails, identify the age of the last available report. |
| “Has a newer study changed this claim?” | Retrieve the original claim and citation, then search current external sources. Link the new evidence and explain whether it supports a change. If the search is unavailable, show when the saved source was last checked. |

**First implementation.** Use direct record links when the creative or revision is known. Otherwise search the signed-in creator's brand briefs, scripts, transcripts, research notes, and editorial decisions using PostgreSQL full-text search. Apply ownership and access filters before retrieving passages. Pass only relevant excerpts to the configured model through LangChain, subject to the creator's external AI processing choice. Retain the source record and revision for each excerpt so the answer can link to it. Edits and deletions must carry through to search results. If two projects match, ask which one the creator means. If no source supports a remembered detail, say so. [PostgreSQL full-text search](https://www.postgresql.org/docs/current/textsearch-intro.html) · [LangChain retrieval guide](https://docs.langchain.com/oss/python/langchain/retrieval)

**When to add semantic search.** Start with full-text search, which works without embeddings. Consider pgvector in the same PostgreSQL database if real queries repeatedly miss relevant material because creators use different words, such as “awkward social moments” for the conversation-ending idea. Evaluate the improvement and embedding cost before enabling it. [pgvector](https://github.com/pgvector/pgvector)

**Done when** a creator can reopen a previously researched idea from a new chat, inspect the sources used to revise it, and connect the published script to its dated performance report without uploading the same material again.

## 5. What the product must remember

| Record | Why the creator needs it |
|---|---|
| Account connection | Correct destination identity, permissions, eligibility, and reconnect status. Keep authorization credentials protected and outside chat history and model prompts. |
| Creator brief and script research | Editable brand priorities, topic candidates, claim-level source notes, dated public references, editorial decisions, and script revisions. Link the selected revision to its filmed creative and any creator-defined publication experiment. |
| Creative and conversation | Original asset, supplied script, corrected transcript, creator intent, and related releases. Protect originals and unpublished drafts from other users. |
| Destination version | The exact cut, copy, cover, settings, and timezone chosen for that account. Preserve the published version when the creator later reuses a draft. |
| Approval and release | Approved revision, chosen date and time, native scheduling state, attempts, provider identifiers, actual publication time, and live link. This record makes retries and partial success understandable. |
| Performance report | Native post ID, metric definition, source, observation time, reporting window, and access status. Apply the provider's refresh and deletion requirements to retained data. |
| Learning and research | Creator-selected experiment, supporting sources, related next draft, follow-up outcome, and dated public references. Keep third-party research distinct from private account insights. |

Give the creator controls to disconnect an account and delete stored source media or a project. If a file is still needed for an upcoming post, explain the affected destinations before deleting it. Distinguish deleting PostTandem's copy from changing a live platform post. For a shared service, isolate each creator's assets, tokens, reports, and chat. Before any external AI processing, disclose what content would be sent and give the creator control over that choice.

### Recommended database and media storage

Use **PostgreSQL** as the shared application database for Next.js on Node.js and the Python research and background workers. The most important relationship is the path from the original asset to the exact version approved for each account, its native post ID, and its performance report. Give those records stable identifiers from the publishing pilot onward. Save the approved revision and its scheduled publication together in one transaction. When the editor ships, the same records can reference an edited export.

Store original files, lightweight previews, covers, and rendered exports in private media storage. Keep their storage keys, owner, dimensions, duration, and revision relationships in Postgres. In the future editor, use a versioned JSONB document for the ordered edits within each revision, including trim points, crop position, and timed captions. Keep ownership, approval, and publication status in relational columns. This allows editing tools to evolve while preserving the exact cut associated with a live post. [PostgreSQL JSON types](https://www.postgresql.org/docs/current/datatype-json.html)

For the zero-incremental-spend personal pilot, local Postgres and a private media directory on the founder's existing machine are sufficient for storing projects. Publishing still requires the transfer path described in section 6. For a hosted deployment, Supabase Postgres is a candidate with pooled connections for serverless functions. Choose hosted object storage against actual original sizes and transfer costs. Supabase's hosted Free Storage limit is 50 MB per file, so a larger original needs another storage arrangement. Preserve the original quality when selecting storage. [Supabase connection options](https://supabase.com/docs/guides/database/connecting-to-postgres) · [Storage upload limits](https://supabase.com/docs/guides/storage/uploads/file-limits)

## 6. Cost, verification, and a path to other creators

The founder wants to start with **zero incremental integration spend**. Both the Vercel-hosted and local pilot options use direct official APIs within available quotas. Existing hardware can handle heavy media processing where feasible. Drafting with creator-supplied text should still work without a paid AI call. Record any unavoidable cost before selecting a service. Media transfer must work through a provider-supported upload method or an address the provider can reach.

| Decision area | Personal pilot | Service offered to other creators |
|---|---|---|
| YouTube | Authorize the founder's channel. Google's personal-use OAuth mode covers a single account. Public uploads within default API quota currently do not require a YouTube quota audit. | OAuth verification depends on scopes and audience. Unverified external apps can face warnings and a user cap. Higher quotas have a separate review process. [Google OAuth verification](https://support.google.com/cloud/answer/7454865) · [YouTube quotas and audits](https://developers.google.com/youtube/data/guides/quota_and_compliance_audits) |
| Instagram | Use eligible assets and app roles under Standard Access where permitted. Instagram Login supports professional accounts without a linked Facebook Page. The Facebook Login route has different prerequisites. Developer signup and account authorization still apply. | Plan for Meta App Review and Business Verification where Advanced Access is needed to serve unrelated users. Verify each permission for publishing, insights, and discovery. [Instagram login options](https://developers.facebook.com/docs/instagram/platform/instagram-api/changelog/) · [Meta access levels and business verification](https://developers.facebook.com/docs/insights/overview/) |
| Operations and AI | Use existing hardware and measure storage, transfer, processing time, and API quota per published creative. | Budget for reliable scheduling, media storage and delivery, support, and model usage. Decide pricing after observing actual cost and creator demand. |

Starting the founder's own pilot and opening public signup are separate milestones. A permanently free, verification-free public service is not an established capability.

## 7. Competitive lessons shaping the requirements

| Evidence | Implication for PostTandem |
|---|---|
| Metricool reviewers value scheduling and analytics in one place. Some report account disconnects or missed publications and difficulty understanding recovery. Individual reports describe particular experiences. [G2 creator and team reviews](https://www.g2.com/products/metricool/reviews) · [Trustpilot reports and company replies](https://www.trustpilot.com/review/metricool.com) | Treat a confirmed live link, visible failure, and recoverable draft as first-release requirements. |
| Repurpose.io already offers multi-platform analytics and redistribution. Its release notes describe fixes for disconnects and duplicate posting. [Repurpose.io release notes](https://support.repurpose.io/en/article/release-notes-whats-new-at-repurpose-1y1nxx5/) | Keep the identity of each destination post from the first upload attempt through analytics collection. |
| Buffer already offers post analytics and AI takeaways. Pattern shows script reviews, competitor breakdowns, and next-video recommendations. Blotato demonstrates AI-assisted posting workflows with approvals. [Buffer Instagram guide](https://support.buffer.com/articles/using-instagram-with-buffer-YSjg2dXFV8) · [Pattern product](https://www.getpattern.io/) · [Blotato creator workflows](https://www.blotato.com/blog/ai-automation-creators-social-media) | Chat, scheduling, and AI advice already exist in this market. The product hypothesis is that keeping the exact script, approved variants, results, and next experiment together will save enough effort for a creator to return. |

## 8. How to judge the first release

Record a baseline from the founder's current workflow, then compare similar posts prepared with PostTandem. These are proposed measures. Numerical targets depend on the baseline.

| Question | Measure |
|---|---|
| Did we return time to the creator? | Active minutes from finished asset to approved schedules, plus active minutes spent collecting results and choosing the next change. Track elapsed platform processing separately. |
| Did we remove phone work? | Manual destination uploads, dashboard visits, screenshots, and repeated uploads to an AI tool per creative. The intended supported flow needs one original upload and zero analytics screenshots. |
| Can the creator trust the schedule? | Per-destination releases at the approved time, delays, failures, duplicate live posts, and failures shown to the creator. Identify whether delay occurred before transfer, during processing, or after provider acceptance. |
| Did we preserve creative control and quality? | Differences between the approved and live copy, cut, cover, and framing. Investigate unexpected conversions, audio-sync problems, or lower available playback quality after processing settles. |
| Did the review help the next video? | Whether the creator saved a specific recommendation, used it in a later draft, and returned to inspect that result. Track evidence availability alongside usage. |

**Publishing pilot completion:** A creator can take a finished vertical video through both live destinations and recover from a one-channel problem. **Launch workflow completion:** The agreed YouTube and Instagram formats work end to end, and the creator can revisit a published creative to see real figures and a grounded next step. **Public-launch readiness:** External account permissions, reliable unattended operation, user data controls, and an affordable cost per creator are established.

**Would another creator choose this?** The founder's own time savings establish whether the workflow solves their problem. For a public release, also measure how many new creators complete their first approved schedule without help, how many return to review a result, and how many bring a second original to PostTandem. Ask creators who stop where they went back to a native app and why. This distinguishes demand for one convenient upload from demand for ongoing script and performance review. Pricing and willingness to pay remain open.

## 9. Decisions to revisit

| When | Decision |
|---|---|
| Before the personal pilot | Confirm account eligibility and login route, select a zero-incremental-cost operating setup, and choose where the creator receives missed-release alerts. |
| Before advertising quality or timing commitments | Establish how much advance preparation representative files need, which readiness signals each provider exposes, and how the creator wants to handle a missed slot. |
| Before completing launch formats | Confirm whether Instagram feed posts need carousels at launch and which cover, framing, and accessibility controls the selected account supports. |
| Before making historical comparisons | Choose refresh cadence, reporting windows, asset retention, and supported history. Decide whether to import earlier native posts and how to associate them with an original script when none was uploaded. |
| Before launching niche research | Confirm supported public discovery fields on each platform and how to select relevant posts when a competitor's recent output mixes topics or formats. |
| Before opening signups | Complete the applicable provider reviews, decide on hosting and processing costs, and settle brand clearance, domain, and pricing. |
| After the core loop earns repeat use | Prioritize editing functions with creators. Candidate starting points are trim, crop, captions, and covers tied to a destination version. Choose the order of Facebook Reels, LinkedIn, and X based on creator demand and current API access and cost. |

## 10. How the future features fit the workflow

These are proposed creator experiences for the roadmap. Each destination needs a fresh capability and cost review before its scope is set.

| Future feature | Example request | Expected result |
|---|---|---|
| Built-in video editor | “Start the Reel at the reveal. Keep the full introduction on YouTube.” | Open the uploaded video inside PostTandem and make the cut directly on a visual timeline. Chat can propose the same edit. Preview both versions and save the chosen cut for each destination. |
| Facebook Reels | “Also publish this cut to my Facebook Page on Friday.” | Add a separately editable Facebook destination with the selected Page, cut, caption, cover where supported, and time. Show its own status, live link, and available Page insights. |
| LinkedIn | “Use the same idea on LinkedIn. Lead with the lesson for my team.” | Draft a standalone LinkedIn post from the idea or script. Let the creator edit the text, choose the supported destination and attachment, and approve the LinkedIn version and time. Account and organization publishing support require separate decisions. |
| X | “Make this a short post for my X account and include the video if it fits.” | Preview the exact text, handle, and supported attachment. Flag length, media, or access limits before confirmation. If direct posting carries a fee, surface that cost before committing to the integration. |

### Future editor experience

From a draft, **Edit video** opens the original with playback, a scrubber, and trim handles. A proposed first editing milestone lets the creator choose a destination, drag the opening or closing cut, preview the result, undo it, and reopen the saved draft. Crop and reframing, timed captions, and cover selection are candidate follow-ons. Direct controls and chat operate on the same revision. A pending chat suggestion identifies the affected destination and can be previewed before applying it.

For example, the creator drags the Reel's opening to 0:09 and keeps the full introduction on YouTube. A lightweight preview makes the cut visible immediately. A background worker renders the Instagram export from the original and reports progress or failure. Closing the editor preserves the draft. A failed render can be retried from its saved revision. Approval identifies the precise revision to publish, and subsequent edits create a new draft. The creator can schedule both versions and review their performance from the same project without exporting and uploading either file by hand.
