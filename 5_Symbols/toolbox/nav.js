// Shared site header/navigation, built once and injected into #site-header.
// Organizes links into logical groups (Hub / Stages / Strategy / Business Model / Growth / Components / Docs)
// and marks the current page's link as active based on the URL filename.
// Includes a global search index and a shared cookie note-taking mechanism.
(function () {
    var pathPrefix = '';
    if (location.pathname.includes('/5_Symbols/')) {
        pathPrefix = '../../';
    } else if (location.pathname.includes('/discovery/')) {
        pathPrefix = '../';
    }

    var currentFile = (location.pathname.split('/').pop() || 'index.html');
    if (currentFile === '') currentFile = 'index.html';

    // Apply saved theme as early as possible to minimize flash of the wrong theme.
    (function applyInitialTheme() {
        var match = document.cookie.match(/(?:^|; )site_theme=([^;]*)/);
        var theme = match ? decodeURIComponent(match[1]) : 'dark';
        if (theme === 'light' && document.body) {
            document.body.classList.add('light-theme');
        }
    })();

    // [href, label] pairs. Query-string hrefs are matched by their base filename + src param.
    var groups = [
        { type: 'link', href: 'index.html', label: 'Hub', emoji: '🏠', className: 'nav-hub' },
        {
            type: 'dropdown', label: 'Favorites', emoji: '⭐', className: 'nav-favorites', items: [
                ['5_Symbols/dashboard/favorites.html', '⭐ Favorites Hub &amp; Feedback'],
                ['5_Symbols/reports/november-2026-business-update.html', '📅 November 2026 Business Update', '2026-11-29'],
                ['5_Symbols/growth/hands-on-obs-course-section.html', '📹 Hands-on OBS Course Section', '2026-09-17'],
                ['5_Symbols/dashboard/hypotheses-print.html', '🖨️ Hypotheses Print Sheet', '2026-09-06'],
                ['5_Symbols/strategy/slogan.html', '📣 Slogan: Get Certified in AI. Shape the Future.', '2026-09-04'],
                ['5_Symbols/strategy/positive-ai-skills-message.html', '✨ Core Message: Positive AI Skills Elevation', '2026-08-30'],
                ['5_Symbols/strategy/intentionality-digital-minimalism.html', '🧘 Being Intentional: Digital Minimalism', '2026-08-30'],
                ['5_Symbols/cd/sude-1-1-session.html', '🎧 Sude First 1-1 (Critical Value)', '2026-09-04'],
                ['5_Symbols/cd/cohort-session-11-analysis.html', '🎙️ Cohort Session 11 Analysis', '2026-09-06'],
                ['5_Symbols/cd/cohort-session-10-analysis.html', '🎙️ Cohort Session 10 Analysis', '2026-08-30'],
                ['5_Symbols/cd/cohort-session-9-analysis.html', '🎙️ Cohort Session 9 Analysis', '2026-08-23'],
                ['5_Symbols/dashboard/content-kanban-release-schedule.html', '📋 Content Kanban &amp; Release Schedule', '2026-08-20'],
                ['5_Symbols/growth/course-curriculum-learning-objectives.html', '🎯 5-Min Video Curriculum &amp; LOs', '2026-08-22'],
                ['5_Symbols/growth/daily-community-promotion-templates.html', '📢 Daily Community Promotion Templates', '2026-08-23'],
                ['5_Symbols/dashboard/weekly-todos.html', '🗓️ Weekly Todos', '2026-08-20'],
                ['5_Symbols/strategy/when-to-pivot.html', '🔄 When to Pivot (Triggers & Thresholds)', '2026-08-21'],
                ['5_Symbols/growth/hundred-k-opportunity-cost-pivot.html', '⛔ £100k Pure-Time Pivot (H33)', '2026-08-27'],
                ['5_Symbols/cd/top-3-priority-hypotheses.html', '🎯 Top 3 Priority Hypotheses (Sep 2026)', '2026-09-10'],
                ['5_Symbols/cd/cd-interview-recording.html', '📝 Discovery Interview Recorder', '2026-08-18'],
                ['5_Symbols/comp/comp-mvp-separation.html', '⚖️ MVP Product vs. Marketing', '2026-08-18'],
                ['5_Symbols/growth/reverse-response-marketing.html', '🔄 Reverse Response Marketing', '2026-08-18'],
                ['5_Symbols/growth/roger-rabbit-animation.html', '🐇 Roger Rabbit Animation Style', '2026-08-18'],
                ['5_Symbols/growth/animation-shorts-pipeline.html', '🎬 Animation Shorts Pipeline &amp; Tools', '2026-08-19'],
                ['5_Symbols/bmc/business-model-canvas.html', '🖼️ Business Model Canvas', '2026-08-10'],
                ['5_Symbols/hypotheses/hypothesis.html', '💭 Hypothesis Tracker', '2026-08-10'],
                ['5_Symbols/dashboard/confidence-report.html', '🧪 Confidence Report', '2026-08-10'],
                ['5_Symbols/dashboard/how-to-move-the-score.html', '📈 How to Move the Score', '2026-08-12'],
                ['5_Symbols/dashboard/latest-pages.html', '✨ Latest Pages', '2026-08-10'],
                ['5_Symbols/dashboard/project-stats.html', '📊 Project Stats', '2026-08-15'],
                ['5_Symbols/cd/cd-interview-guide.html', '🎤 Interview Guide', '2026-08-10'],
                ['5_Symbols/dashboard/todo.html', '✅ Task List', '2026-08-10']
            ]
        },
        {
            type: 'dropdown', label: 'Discovery', emoji: '🔍', className: 'nav-discovery', items: [
                { header: '🗺️ Stages Overview' },
                ['5_Symbols/stages/stage-scoring-roadmap.html', '📊 Stage Scores &amp; Roadmap'],
                ['5_Symbols/stages/stage-customer-discovery.html', '🔍 1. Discovery'],
                ['5_Symbols/stages/stage-customer-validation.html', '📈 2. Validation'],
                ['5_Symbols/stages/stage-customer-creation.html', '⚡ 3. Creation'],
                ['5_Symbols/stages/stage-company-building.html', '🏢 4. Building'],
                { header: '📍 Discovery Process' },
                ['5_Symbols/cd/cd-process.html', '📍 Process Overview'],
                ['5_Symbols/cd/enterprise-openshift-onboarding.html', '🏢 Enterprise OpenShift Onboarding &amp; Engine'],
                ['5_Symbols/cd/b2b-insurance-training-needs.html', '🏢 B2B Insurance AI Training &amp; B-MAD'],
                ['5_Symbols/cd/cd-interview-guide.html', '🎤 Interview Guide'],
                ['5_Symbols/cd/cd-watering-holes.html', '🌐 Watering Holes &amp; Outreach'],
                ['5_Symbols/cd/cd-interview-recording.html', '📝 Interview Recording &amp; Tracker'],
                ['5_Symbols/cd/interview-hcl-devops-screen.html', '🎙️ HCL SRE/DevOps Screen (2026-08-24)'],
                ['5_Symbols/cd/cd-interview-pdf.html', '🖨️ 1-Page A4 Interview PDF'],
                ['5_Symbols/cd/chidi-strategy-session-feedback.html', '♟️ Chidi: Strategy, CFO &amp; Lean CTO Agents'],
                ['5_Symbols/cd/onur-developer-burnout-ai-slop.html', '⚡ Onur: Developer Burnout &amp; AI Slop'],
                ['5_Symbols/cd/mehmet-halil-course-video-feedback.html', '🎧 Mehmet &amp; Halil First Course Video'],
                ['5_Symbols/cd/sude-1-1-session.html', '🎧 Sude First 1-1 (Critical Value)'],
                ['5_Symbols/cd/cohort-session-11-analysis.html', '🎙️ Cohort Session 11 Analysis'],
                ['5_Symbols/cd/cohort-session-10-analysis.html', '🎙️ Cohort Session 10 Analysis'],
                ['5_Symbols/cd/cohort-session-9-analysis.html', '🎙️ Cohort Session 9 Analysis'],
                ['5_Symbols/cd/cohort-session-8-analysis.html', '🎙️ Cohort Session 8 Analysis'],
                ['5_Symbols/product/skool-membership-questions.html', '📝 Skool Membership Questions'],
                ['5_Symbols/product/cohort-session-permissions.html', '🔒 Cohort Session Permissions'],
                ['5_Symbols/cd/archived-interview-transcripts.html', '📂 Archived Transcripts'],
                ['5_Symbols/cd/cd-hypothesis-interview-questions.html', '🧪 Hypothesis Interview Questions'],
                ['5_Symbols/cd/top-3-priority-hypotheses.html', '🎯 Top 3 Priority Hypotheses (Sep 2026)'],
                { header: '🧪 Hypothesis Framework (1–4)' },
                ['5_Symbols/cd/cd-hypotheses.html', '💭 1. Hypothesis'],
                ['5_Symbols/cd/cd-hyp-product.html', '&nbsp;&nbsp;↳ 📦 Product Hypothesis'],
                ['5_Symbols/cd/cd-hyp-customer-problem.html', '&nbsp;&nbsp;↳ 👥 Customer &amp; Problem Hypothesis'],
                ['5_Symbols/cd/cd-hyp-distribution-pricing.html', '&nbsp;&nbsp;↳ 💰 Distribution &amp; Pricing Hypothesis'],
                ['5_Symbols/cd/cd-hyp-demand-creation.html', '&nbsp;&nbsp;↳ 📣 Demand Creation Hypothesis'],
                ['5_Symbols/cd/cd-hyp-market-type.html', '&nbsp;&nbsp;↳ 🏛️ Market Type Hypothesis'],
                ['5_Symbols/cd/cd-hyp-competitive.html', '&nbsp;&nbsp;↳ ⚔️ Competitive Hypothesis'],
                ['5_Symbols/cd/cd-test-problem.html', '🧪 2. Test Problem Hypothesis'],
                ['5_Symbols/cd/cd-tp-first-contacts.html', '&nbsp;&nbsp;↳ 🤝 First Contacts'],
                ['5_Symbols/cd/cd-tp-problem-presentation.html', '&nbsp;&nbsp;↳ 📊 Problem Presentation'],
                ['5_Symbols/cd/cd-tp-customer-understanding.html', '&nbsp;&nbsp;↳ 🧠 Customer Understanding'],
                ['5_Symbols/cd/cd-tp-market-knowledge.html', '&nbsp;&nbsp;↳ 🌐 Market Knowledge'],
                ['5_Symbols/cd/cd-test-product.html', '🛠️ 3. Test Product Hypothesis'],
                ['5_Symbols/cd/cd-tpr-first-reality-check.html', '&nbsp;&nbsp;↳ ⚠️ First Reality Check'],
                ['5_Symbols/cd/cd-tpr-product-presentation.html', '&nbsp;&nbsp;↳ 🖥️ Product Presentation'],
                ['5_Symbols/cd/cd-tpr-more-customer-visits.html', '&nbsp;&nbsp;↳ 👥 More Customer Visits'],
                ['5_Symbols/cd/cd-tpr-second-reality-check.html', '&nbsp;&nbsp;↳ ⚠️ Second Reality Check'],
                ['5_Symbols/cd/cd-verify.html', '🏁 4. Verify'],
                ['5_Symbols/cd/cd-verify-product.html', '&nbsp;&nbsp;↳ 🛠️ Verify The Product'],
                ['5_Symbols/cd/cd-verify-problem.html', '&nbsp;&nbsp;↳ 🛑 Verify The Problem'],
                ['5_Symbols/cd/cd-verify-business-model.html', '&nbsp;&nbsp;↳ 📊 Verify The Business Model'],
                ['5_Symbols/cd/cd-verify-iterate-exit.html', '&nbsp;&nbsp;↳ 🚪 Iterate Or Exit'],
                { header: '🧩 Components' },
                ['5_Symbols/comp/comp-problem-solution.html', '🛑 Problem-Solution Fit'],
                ['5_Symbols/comp/comp-mvp.html', '📦 MVP'],
                ['5_Symbols/comp/comp-mvp-separation.html', '⚖️ MVP Product vs. Marketing'],
                ['5_Symbols/comp/comp-market.html', '🌐 Market &amp; Audience'],
                ['5_Symbols/comp/comp-business-model.html', '📊 Business Model'],
                ['5_Symbols/comp/comp-funnel.html', '📣 Funnel &amp; Channels'],
                ['5_Symbols/comp/comp-pmf.html', '💎 Product-Market Fit'],
                ['5_Symbols/comp/comp-roadmap.html', '🗺️ Sales &amp; Marketing Roadmap'],
                ['5_Symbols/comp/comp-creation-validation.html', '⚡ Creation Validation &amp; Triggers'],
                ['5_Symbols/comp/comp-scale-organization.html', '🏢 Scale Organization']
            ]
        },
        {
            type: 'dropdown', label: 'Strategy', emoji: '🎯', className: 'nav-strategy', items: [
                { header: '🎯 Core Strategy & Positioning' },
                ['5_Symbols/strategy/b2c2b-business-model.html', '🏢 B2C2B Business Model &amp; Sourcing'],
                ['5_Symbols/strategy/b2c2b-sourcing-vs-bulk-sessions.html', '⚖️ B2C2B: Sourcing vs. Bulk 1-1s'],
                ['5_Symbols/strategy/slogan.html', '📣 Slogan &amp; Elevator Pitch'],
                ['5_Symbols/strategy/positive-ai-skills-message.html', '✨ Positive AI Skills Message'],
                ['5_Symbols/strategy/intentionality-digital-minimalism.html', '🧘 Intentionality &amp; Digital Minimalism'],
                ['5_Symbols/strategy/why-ai-cert-agentic-dev.html', '🤖 Why Agentic CustDev (Antigravity+Grok)'],
                ['5_Symbols/strategy/when-to-pivot.html', '🔄 When to Pivot (Thresholds)'],
                ['5_Symbols/strategy/raise.html', '🚀 R.A.I.S.E.'],
                ['5_Symbols/strategy/motivation.html', '🔥 Motivation'],
                ['5_Symbols/strategy/passion.html', '❤️ Passion &amp; Self-Learning'],
                ['5_Symbols/strategy/focus.html', '🎯 Focus'],
                { header: '👥 Audience & Customer' },
                ['5_Symbols/strategy/target-audience.html', '👥 Target Audience'],
                ['5_Symbols/strategy/audience-transformation.html', '🔄 Audience Transformation (Input/Output)'],
                ['5_Symbols/strategy/structure-transformation-leadership.html', '🏛️ Structure, Transformation &amp; Leadership'],
                ['5_Symbols/strategy/delivery-pilot-roadmap.html', '🧑‍✈️ Delivery Pilot Roadmap'],
                ['5_Symbols/strategy/what-does-delivery-pilot-mean.html', '🧑‍✈️ What Does "Delivery Pilot" Mean?'],
                ['5_Symbols/strategy/pain-points.html', '🎭 Customer Pain Points'],
                ['5_Symbols/strategy/single-founder-bandwidth.html', '🧑‍💻 Single-Founder Bandwidth'],
                ['5_Symbols/strategy/listen-more-than-you-speak.html', '👂 Listen More Than You Speak'],
                ['5_Symbols/strategy/make-it-about-them.html', '🎯 Make It About Them (Not You)'],
                ['5_Symbols/strategy/being-useful-for-the-other.html', '🤝 Being Useful for the Other'],
                ['5_Symbols/strategy/1-1-presets-pivot.html', '🎛️ 1-1 Presets: 500-Repo Pivot'],
                { header: '⚠️ Planning, Risk & Hypotheses' },
                ['5_Symbols/strategy/risk-analysis.html', '⚠️ Risk Analysis'],
                ['5_Symbols/strategy/practice-exams-gap.html', '⚠️ Practice Exam Gap'],
                ['5_Symbols/strategy/requirements.html', '📋 Requirements'],
                ['5_Symbols/product/exam-topics.html', '📚 Exam Topic Blueprint'],
                ['5_Symbols/strategy/business-plan-summary.html', '📄 Business Plan Summary'],
                ['5_Symbols/strategy/competitive-analysis.html', '⚔️ Competitive Analysis'],
                ['5_Symbols/strategy/evidence-map.html', '🔍 Evidence Map'],
                ['5_Symbols/strategy/signal-versus-noise.html', '📡 Signal versus Noise'],
                ['5_Symbols/product/exam-performance-evidence.html', '📊 Candidate Exam Performance Evidence'],
                ['5_Symbols/hypotheses/hypothesis.html', '💭 Hypothesis'],
                ['5_Symbols/hypotheses/hypothesis-connectivity.html', '🔀 Hypothesis Connectivity'],
                ['5_Symbols/hypotheses/h1-not-connected.html', '🟡 Why H1 Sits Alone'],
                { header: '📖 Founder Reading & Frameworks' },
                ['5_Symbols/strategy/reading-and-learning-guardrails.html', '📖 Reading & Learning Guardrails'],
                ['5_Symbols/strategy/the-castle-complexity-kills.html', '🏰 The Castle (Kafka: Complexity Kills)'],
                ['5_Symbols/strategy/the-bed-of-procrustes.html', '🛏️ The Bed of Procrustes (Petrescu: Perception)'],
                ['5_Symbols/strategy/the-brothers-karamazov.html', '⚖️ The Brothers Karamazov (Dostoevsky: Emotions)'],
                ['5_Symbols/strategy/alex-hormozi-agent.html', '🏋️ Alex Hormozi Agent'],
                ['5_Symbols/strategy/one-vs-many-live.html', '🏟️ 1-1 vs One Live Class'],
                ['5_Symbols/strategy/leverages.html', '🏋️ Leverages & Unfair Advantages'],
                { header: '🎤 Investor & Pitch' },
                ['5_Symbols/product/vc-deck.html', '🎤 VC Deck'],
                ['5_Symbols/product/vc-feedback.html', '🏦 VC Constructive Feedback'],
                ['5_Symbols/product/chatgpt-investor-feedback.html', '🤖 ChatGPT Investor Feedback'],
                ['5_Symbols/product/pitch-deck.html', '📋 5-Minute Pitch Deck'],
                ['5_Symbols/product/one-pager.html', '📋 Copy-Paste One-Pager'],
                ['5_Symbols/product/idea.html', '💡 Tell Us About Your Idea'],
                ['5_Symbols/strategy/market-reality-check.html', '⚖️ Market Reality Check'],
                { header: '🏅 Certification Value' },
                ['5_Symbols/strategy/second-brain.html', '🧠 AI at the Core: Second Brain'],
                ['5_Symbols/strategy/why-certification.html', '🏅 Why Certification Matters'],
                ['5_Symbols/strategy/enterprise-demanded-certifications.html', '🎯 Enterprise Demanded Certifications'],
                ['5_Symbols/strategy/cert-value-ai-era.html', '🎓 Cert Value in the AI Era'],
                ['5_Symbols/strategy/perception-of-ai.html', '🔍 Perception of AI: Skeptical View'],
                ['5_Symbols/strategy/ai-job-creation-vs-apocalypse.html', '⚡ AI Job Creation vs. Apocalypse'],
                ['5_Symbols/strategy/skills-gap.html', '💼 Enterprise AI Skills Gap'],
                ['5_Symbols/product/self-assessment.html', '🧭 Self-Assessment'],
                ['5_Symbols/product/discovery-journey.html', '🧭 The Discovery Journey'],
                { header: '🛡️ Moat & Partnerships' },
                ['5_Symbols/strategy/moat.html', '🛡️ Defensive Capabilities & Moat'],
                ['5_Symbols/strategy/maot.html', '✨ MAOT Framework'],
                ['5_Symbols/strategy/claude-partner-strategy.html', '🤝 Claude Partner Strategy'],
                ['5_Symbols/strategy/multi-platform-workflow.html', '🌐 Multi-Platform Workflow'],
                ['5_Symbols/strategy/student-success.html', '🎓 Student Success &amp; Outcomes'],
                ['5_Symbols/strategy/success-stories.html', '🌟 Success Stories &amp; Careers'],
                ['5_Symbols/strategy/enterprise-partnerships.html', '🏢 Enterprise Partnerships &amp; B2B'],
                ['5_Symbols/product/dictionary.html', '📖 Dictionary & Glossary'],
                { header: '🌪️ Execution (4DX / EOS)' },
                ['5_Symbols/execution/4dx-execution-crisis.html', '🌪️ The Execution Crisis'],
                ['5_Symbols/execution/4dx-discipline-1.html', '🎯 1. Focus on WIG'],
                ['5_Symbols/execution/4dx-discipline-2.html', '⚖️ 2. Act on Leads'],
                ['5_Symbols/execution/4dx-discipline-3.html', '📊 3. Keep Scoreboard'],
                ['5_Symbols/execution/4dx-discipline-4.html', '🔄 4. Create Cadence'],
                ['5_Symbols/execution/eos-traction-alignment.html', '📘 EOS Traction Alignment (Wickman)']
            ]
        },
        {
            type: 'dropdown', label: 'Business Model', emoji: '📊', className: 'nav-business', items: [
                { header: '🖼️ Business Model Canvas' },
                ['5_Symbols/bmc/business-model-canvas.html', '🖼️ Business Model Canvas'],
                ['5_Symbols/bmc/bmc-capital-relationships.html', '⚙️ Capital Relationships'],
                ['5_Symbols/bmc/surplus-value.html', '💰 Surplus Value Creation'],
                ['5_Symbols/bmc/value-proposition.html', '💎 Value Proposition'],
                ['5_Symbols/bmc/bmc-customer-segments.html', '👥 Customer Segments'],
                ['5_Symbols/bmc/bmc-channels.html', '📣 Channels'],
                ['5_Symbols/bmc/bmc-customer-relationships.html', '🤝 Customer Relationships'],
                ['5_Symbols/bmc/bmc-revenue-streams.html', '💰 Revenue Streams'],
                ['5_Symbols/bmc/bmc-key-resources.html', '🏗️ Key Resources'],
                ['5_Symbols/bmc/bmc-key-activities.html', '⚙️ Key Activities'],
                ['5_Symbols/bmc/bmc-key-partners.html', '🤝 Key Partners'],
                ['5_Symbols/bmc/bmc-cost-structure.html', '📉 Cost Structure'],
                { header: '🤝 Product & Partnerships' },
                ['5_Symbols/product/partners.html', '🤝 Partner With Us'],
                ['5_Symbols/product/exam-prep-product.html', '📦 Exam Prep Bundle ($29)'],
                ['5_Symbols/product/skool-lms-integration.html', '🏫 Skool LMS Integration'],
                ['5_Symbols/product/skool-roadmap.html', '🗺️ Skool Community &amp; Learning Roadmap'],
                ['5_Symbols/product/community-timeline-roadmap.html', '🧭 Community Timeline &amp; Roadmap'],
                { header: '🏫 Skool Community Setup' },
                ['5_Symbols/product/skool-founding-members.html', '🏫 Skool Steps & Founding Members'],
                ['5_Symbols/product/skool-community-golden-rules.html', '🌟 Golden Rules of Community Building'],
                ['5_Symbols/product/skool-4c.html', '🧭 4C — Cause, Culture, Container, Calls'],
                ['5_Symbols/product/skool-10-true-regulars.html', '🔟 10 True Regulars in Skool'],
                ['5_Symbols/product/free-vip.html', '👑 Free VIP Status &amp; Founder Pledge'],
                ['5_Symbols/product/skool-delivery-pilot-offer.html', '🚪 Delivery Pilot Offer'],
                ['5_Symbols/product/skool-about.html', '📝 Delivery Pilot About'],
                ['5_Symbols/product/skool-about-promo-video-script.html', '🎬 Skool About Promo Video Script & 8s Animations'],
                ['5_Symbols/product/skool-discoverability-keywords.html', '🔑 Discoverability Keywords'],
                ['5_Symbols/product/skool-visibility.html', '👁 Skool Visibility — Private vs Public'],
                ['5_Symbols/product/skool-availability.html', '📡 Skool Availability Check'],
                ['5_Symbols/product/skool-live-join.html', '🚪 How to Join the Sunday Call'],
                ['5_Symbols/product/skool-similar-communities.html', '🏛️ Similar Skool Communities'],
                { header: '💰 Skool Growth & Monetization' },
                ['5_Symbols/product/grow-skool-traffic.html', '🚀 Grow Your Skool Traffic'],
                ['5_Symbols/product/skool-monetization.html', '💰 How to Monetize Your Skool'],
                ['5_Symbols/product/skool-payout-dashboard.html', '💳 Skool Payout Dashboard & Settlement'],
                ['5_Symbols/product/deliverypilot-net.html', '🌐 deliverypilot.net Portal'],
                ['5_Symbols/product/what-community-gets.html', '🎁 What Does Community Get? (Dual-Engine)'],
                { header: '⚖️ Skool Moderation & Rules' },
                ['5_Symbols/product/skool-posting-sanity-check.html', '🛡️ Founder Posting Sanity Check'],
                ['5_Symbols/product/skool-static-posts.html', '📌 Static Posts & Anti-Spam (Living Hubs)'],
                ['5_Symbols/product/skool-workshop-upload.html', '🎬 2-Hour Workshop Upload Check'],
                ['5_Symbols/product/member-bandwidth-guardrails.html', '🛡️ Member Bandwidth Guardrails'],
                ['5_Symbols/product/skool-community-management.html', '🌱 Community Management (Garden)'],
                ['5_Symbols/product/skool-validation-speed-setup.html', '⚡ Skool Validation Speed Setup'],
                ['5_Symbols/product/community-rules-enforcement.html', '⚖️ Rules: Deletions, Bans &amp; Suspensions'],
                ['5_Symbols/product/skool-level-2-posting-restriction.html', '🔒 Level 2 Posting Restriction'],
                { header: '🪜 Skool Onboarding & Levels' },
                ['5_Symbols/product/skool-onboarding-checklist.html', '🚀 Onboarding Checklist Plugin'],
                ['5_Symbols/product/skool-orientation-video-script.html', '🎬 Orientation Video Script (8s Scenes)'],
                ['5_Symbols/product/member-onboarding.html', '🪜 Member Onboarding &amp; "What to Expect"'],
                ['5_Symbols/product/skool-manual-member-invites.html', '✉️ Manual Invites & Tier Switch'],
                ['5_Symbols/product/skool-new-joiner-welcome-and-faq.html', '👋 New Joiner Welcome &amp; FAQ'],
                ['5_Symbols/product/skool-audience-emails-and-event-triggers.html', '📬 Skool Audience Emails &amp; Event Triggers'],
                ['5_Symbols/product/skool-gamification-levels.html', '🏆 Skool Gamification &amp; Delivery Pilot L8/9'],
                ['5_Symbols/product/skool-levels-sop.html', '⚙️ Skool Levels Setup &amp; Managing SOP']
            ]
        },
        {
            type: 'dropdown', label: 'Growth', emoji: '📈', className: 'nav-growth', items: [
                { header: '📣 Funnel & Sales Strategy' },
                ['5_Symbols/growth/lead-qualification.html', '🎯 Lead Qualification Engine &amp; Scorecard'],
                ['5_Symbols/growth/lead-qualification-system.html', '🚫 Lead Qualification (Hormozi Funnel)'],
                ['5_Symbols/growth/truth-in-marketing-evidence.html', '⚖️ Truth in Marketing &amp; Evidence'],
                ['5_Symbols/growth/free-youtube-jab-jab-package.html', '🥊 Free YouTube Course (Jab Jab Left Hook)'],
                ['5_Symbols/growth/course-value-and-free-skool-package.html', '💎 $10k Course Market Value &amp; Free Skool Package'],
                ['5_Symbols/growth/monetization-to-value-creation.html', '🔁 Monetization to Value Creation ($10k Cycle)'],
                ['5_Symbols/growth/sales-pipeline.html', '📊 Sales Pipeline'],
                ['5_Symbols/growth/conversion-strategy.html', '🎯 Conversion Strategy &amp; Tactics'],
                ['5_Symbols/growth/sales-tactics.html', '🎯 Sales Tactics'],
                ['5_Symbols/growth/funnel-math.html', '🧮 Funnel Math'],
                ['5_Symbols/growth/unit-economics.html', '💵 Unit Economics'],
                ['5_Symbols/growth/pricing-change-strategy.html', '📈 Pricing Change Strategy'],
                ['5_Symbols/growth/cost-side-model.html', '📉 Cost-Side Model'],
                ['5_Symbols/growth/validation-repeat-gate.html', '🚪 Validation Repeat Gate'],
                ['5_Symbols/growth/hormozi-vip-leadgen.html', '🏋️ Hormozi VIP Lead Gen'],
                { header: '🗓️ Roadmaps & Planning' },
                ['5_Symbols/growth/event-management-leadgen-crm.html', '🎯 Event Planning, LinkedIn Virality &amp; CRM'],
                ['5_Symbols/growth/audience-roadmap.html', '🧭 Audience Transformation Roadmap'],
                ['5_Symbols/growth/mvp-roadmap.html', '🗺️ MVP Roadmap (How Jobs Get Created)'],
                ['5_Symbols/growth/sales-marketing-roadmap.html', '🗺️ Sales &amp; Marketing Roadmap'],
                ['5_Symbols/growth/flywheel.html', '🔄 Flywheel'],
                ['5_Symbols/growth/organic-growth.html', '🔄 Organic Growth Strategy'],
                ['5_Symbols/growth/quality-gates.html', '🚪 Quality Gates'],
                ['5_Symbols/growth/hundred-k-opportunity-cost-pivot.html', '⛔ £100k Pure-Time Pivot (H33)'],
                ['5_Symbols/growth/stage-timelines.html', '📅 Stage Timelines'],
                ['5_Symbols/growth/90-day-execution-plan.html', '🗓️ 90-Day Execution Plan'],
                ['5_Symbols/dashboard/calendar.html', '🗓️ Milestone Calendar'],
                ['5_Symbols/growth/test-metrics.html', '📈 Test &amp; Metrics'],
                ['5_Symbols/growth/test-plan.html', '🧪 Test Plan'],
                ['5_Symbols/dashboard/todo.html', '✅ Task List'],
                ['5_Symbols/dashboard/weekly-todos.html', '🗓️ Weekly Todos'],
                ['5_Symbols/growth/skool-break-even.html', '⚖️ Skool Break-Even &amp; $99 Milestone'],
                { header: '🎬 Content Production' },
                ['5_Symbols/growth/free-educational-content-strategy.html', '🎬 Free Educational Content Strategy'],
                ['5_Symbols/growth/course-curriculum-learning-objectives.html', '🎯 5-Min Video Curriculum &amp; LOs'],
                ['5_Symbols/growth/hands-on-obs-course-section.html', '📹 Hands-on OBS Course Section'],
                ['5_Symbols/growth/content-analysis.html', '🎬 Content Analysis'],
                ['5_Symbols/growth/content-format.html', '🎬 Short vs Long Form'],
                ['5_Symbols/growth/glossary-short-pipeline.html', '🚂 1-Hour Train Glossary Pipeline (Print)'],
                ['5_Symbols/growth/animation-shorts-pipeline.html', '🎬 Animation Shorts Pipeline &amp; Tools'],
                ['5_Symbols/growth/one-minute-shorts-tasks.html', '⚡ 1-Minute Shorts Tasks (Nana Style)'],
                ['5_Symbols/growth/courses-production-collaborative-video.html', '🎬 Courses Production (Collaborative Video)'],
                ['5_Symbols/growth/fast-conversion-shorts.html', '⚡ Fast-Conversion Shorts'],
                ['5_Symbols/growth/roger-rabbit-animation.html', '🐇 Roger Rabbit Animation Style'],
                ['5_Symbols/growth/reverse-response-marketing.html', '🔄 Reverse Response Marketing'],
                ['5_Symbols/growth/private-quiz-lead-magnet-tactic.html', '🕵️ Private Quiz Lead Magnet Tactic'],
                ['5_Symbols/growth/funfair-tokens.html', '🎡 Funfair Token System'],
                ['5_Symbols/growth/face-to-face-core-message.html', '☕ Face-to-Face Core Message'],
                { header: '📱 YouTube & Shorts' },
                ['5_Symbols/growth/youtube-shorts.html', '📱 YouTube Shorts (product for prospects)'],
                ['5_Symbols/growth/september-youtube-shorts-calendar.html', '📅 Sept YouTube Shorts Calendar'],
                ['5_Symbols/growth/youtube-channel-metrics.html', '📺 YouTube Channel Metrics'],
                ['5_Symbols/growth/youtube-banner.html', '🖼️ YouTube Channel Top Banner'],
                ['5_Symbols/growth/youtube-titles-skool-mapping.html', '🎯 YouTube Titles → Skool Mapping'],
                ['5_Symbols/growth/video-conversion-tactics.html', '🎬 Video End-Screen &amp; Conversion Tactics'],
                ['5_Symbols/growth/founder-voice-skool-cta.html', '🎙️ Founder Voice vs AI Voice'],
                ['5_Symbols/growth/inspirational-youtubers.html', '🌟 Inspirational YouTubers &amp; Benchmarks'],
                { header: '🧰 Advertising & Cohort Ops' },
                ['5_Symbols/growth/cohort-prep.html', '🧰 Cohort Prep'],
                ['5_Symbols/growth/advertisement.html', '📣 Paid Advertisement'],
                ['5_Symbols/growth/when-to-advertise.html', '🚦 When to Start Paid Ads'],
                ['5_Symbols/growth/marketing-tactics.html', '📰 Marketing Tactics'],
                { header: '📢 Community Promotion & Comms' },
                ['5_Symbols/growth/daily-community-promotion-templates.html', '📢 Daily Skool &amp; Sunday Promo Templates'],
                ['5_Symbols/growth/reminder-formats.html', '🔔 Meeting &amp; Cohort Reminder Formats'],
                ['5_Symbols/growth/conversation-starters.html', '🗣️ Conversation Starters'],
                ['5_Symbols/growth/metrics-dashboard.html', '📊 Metrics Dashboard'],
                ['5_Symbols/growth/market-fit-channels.html', '🔄 Market Fit & Channels'],
                { header: '💼 LinkedIn' },
                ['5_Symbols/growth/linkedin-premium-decision.html', '💼 LinkedIn Premium Decision'],
                ['5_Symbols/growth/linkedin-vip-cowork.html', '💼 LinkedIn 30k Cap &amp; VIP Cowork'],
                ['5_Symbols/growth/linkedin-stats.html', '📊 LinkedIn Page Analytics'],
                ['5_Symbols/growth/linkedin-newsletter.html', '📰 LinkedIn Newsletter: Skool &amp; Community'],
                ['5_Symbols/growth/linkedin-saturday-invites.html', '💼 Saturday LinkedIn Cohort Invites'],
                { header: '🌱 Retention & Community Growth' },
                ['5_Symbols/growth/skool-affiliate-roadmap.html', '🤝 Skool Affiliate Roadmap'],
                ['5_Symbols/growth/skool-churn-retention.html', '🛡️ Reducing Churn &amp; Retention'],
                ['5_Symbols/growth/skool-common-patterns.html', '🌟 Common Retention Patterns'],
                ['5_Symbols/growth/platform-relationships-and-payments.html', '🌐 Platform Ecosystem &amp; Payments'],
                ['5_Symbols/growth/future-sponsors.html', '🤝 Future Sponsors Roadmap'],
                ['5_Symbols/growth/instagram-marketing-pipeline.html', '📱 Instagram Marketing Pipeline'],
                ['5_Symbols/growth/community-building-score.html', '🌱 Community &amp; Model Score'],
                ['5_Symbols/growth/turn-community-to-movement.html', '🔥 Turn Community to Movement'],
                ['5_Symbols/growth/ai-demo.html', '🤖 AI Prep Demo']
            ]
        },
        {
            type: 'dropdown', label: 'Reports', emoji: '📚', className: 'nav-reports', items: [
                ['5_Symbols/reports/reports-hub.html', '📚 Reports Hub'],
                { header: '📅 Monthly Business Reports' },
                ['5_Symbols/reports/november-2026-business-update.html', '📅 November 2026 Business Update', '2026-11-29'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/november-2026-business-update-v1.1.0.md', '📝 November 2026 Report (Markdown v1.1)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/november-2026-business-update-v1.0.0.md', '📝 November 2026 Report v1.0 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/uk-tax-structure-sanity-check-v1.0.0.md', '⚖️ UK Tax Check: Sole Trader vs Ltd v1.0', '2026-11-29'],
                { header: '🧪 Scorecards' },
                ['5_Symbols/dashboard/confidence-report.html', '🧪 Business Model Confidence Report'],
                ['5_Symbols/dashboard/how-to-move-the-score.html', '📈 How to Move the Score'],
                ['5_Symbols/dashboard/hypotheses-print.html', '🖨️ Hypotheses Print Sheet'],
                ['5_Symbols/dashboard/project-stats.html', '📊 Project Stats']
            ]
        },
        {
            type: 'dropdown', label: 'Docs', emoji: '📄', className: 'nav-docs', items: [
                { header: '📄 Core Docs' },
                ['5_Symbols/toolbox/markdown_renderer.html?src=README.md', '📖 README'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=gemini.md', '🧠 Project Rationale'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=agents.md', '🤖 AI Agent Guidelines'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=4_Formula/HYPOTHESIS.md', '📊 Hypothesis Tracker Full Doc'],
                ['5_Symbols/dashboard/confidence-report.html', '🧪 Business Model Confidence Report'],
                ['5_Symbols/dashboard/hypotheses-print.html', '🖨️ Hypotheses Print Sheet'],
                ['5_Symbols/dashboard/how-to-move-the-score.html', '📈 How to Move the Score'],
                ['5_Symbols/dashboard/latest-pages.html', '📅 Latest Created/Updated Pages'],
                ['5_Symbols/dashboard/project-stats.html', '📊 Project Stats'],
                ['5_Symbols/dashboard/sitemap.html', '🗺️ Site Map'],
                ['5_Symbols/product/resources.html', '🌐 External Resources Directory'],
                ['5_Symbols/strategy/business-overview.html', '📝 Business Overview (One-Pager)'],
                { header: '📊 Market & Business Reports' },
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/eos-traction-alignment-v1.0.0.md', '📘 EOS Traction Alignment Report v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/acidity-check-report-v1.4.0.md', '🧪 Acidity Check Report v1.4'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/acidity-check-report-v1.3.0.md', '🧪 Acidity Check Report v1.3 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/acidity-check-report-v1.2.0.md', '🧪 Acidity Check Report v1.2 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/acidity-check-report-v1.1.0.md', '🧪 Acidity Check Report v1.1 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/acidity-check-report-v1.0.md', '🧪 Acidity Check Report v1.0 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/market-validation-argument-v1.0.md', '🏛️ Market Validation Argument'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/ai-adoption-and-skills-gap-v1.0.md', '📈 AI Adoption &amp; Skills Gap'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.7.0.md', '📊 Exam Prep Market v1.7'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.6.0.md', '📊 Exam Prep Market v1.6 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.5.0.md', '📊 Exam Prep Market v1.5 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.4.0.md', '📊 Exam Prep Market v1.4 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.3.0.md', '📊 Exam Prep Market v1.3 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.2.0.md', '📊 Exam Prep Market v1.2 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.1.0.md', '📊 Exam Prep Market v1.1 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.0.md', '📊 Exam Prep Market v1.0 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/skool-pricing-feedback-v1.2.0.md', '💎 Skool Pricing Feedback v1.2'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/skool-pricing-feedback-v1.1.0.md', '💎 Skool Pricing Feedback v1.1 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/skool-pricing-feedback-v1.0.0.md', '💎 Skool Pricing Feedback v1.0 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/skool-founder-posting-sanity-check-v1.0.md', '📝 Skool Posting Sanity Check'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/skool-workshop-upload-sanity-check-v1.0.md', '🎬 Workshop Upload Sanity Check'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/raise-validation-perplexity-v1.0.0.md', '🔍 Perplexity RAISE Validation'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/chatgpt-narrative-and-investor-feedback-v1.0.0.md', '🤖 ChatGPT Investor Feedback v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/skool-pricing-feedback-v1.0.0.md', '💬 Skool Pricing Feedback v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/skool-availability-v1.0.0.md', '📡 Skool Availability v1.0'],
                { header: '👤 Customer Discovery Interview Reports' },
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-energy-professional-bradfield-v1.0.0.md', '⚡ Energy Professional (Bradfield): Hands-On CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-chidi-strategy-session-v1.0.0.md', '♟️ Chidi: Strategy &amp; Governance CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-onur-developer-burnout-ai-slop-v1.0.0.md', '⚡ Onur: Developer Burnout &amp; AI Slop CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-mehmet-halil-course-video-v1.1.0.md', '🎧 Mehmet &amp; Halil First Course Video CD v1.1'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-mehmet-halil-course-video-v1.0.0.md', '🎧 Mehmet &amp; Halil First Course Video CD v1.0 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-charles-interview-v1.3.0.md', '🔁 Charles 4th Exam &amp; Udemy Benefit CD v1.3'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-marianna-event-planning-crm-v1.0.0.md', '🎯 Marianna Event Planning &amp; CRM CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-bora-interview-v1.0.0.md', '🎯 Bora Monthly Career Call CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-burak-interview-v1.0.0.md', '✋ Burak WhatsApp Farewell CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-b2b-insurance-training-v1.0.0.md', '🏢 B2B Insurance AI Training CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-community-recommendations-fun-v1.0.0.md', '💬 Community Recs &amp; Fun over Lecture CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-ilker-marianna-b2c2b-v1.0.0.md', '👤 Ilker &amp; Marianna B2C2B CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-ai-common-language-library-short-v1.0.0.md', '📚 AI Common Language Library Short v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-private-quiz-lead-magnet-v1.0.0.md', '🕵️ Private Quiz Tactic Report v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-enterprise-openshift-onboarding-v1.0.0.md', '🏢 Enterprise OpenShift Onboarding CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-sude-1-1-v1.0.0.md', '👤 Sude First 1-1 CD Report v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-sude-interview-v1.2.0.md', '👤 Sude CD Interview v1.2 (Multi-Skilled FDE)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-sude-unal-interview-v1.1.0.md', '👤 Sude CD Feedback v1.1 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-sude-unal-interview-v1.0.0.md', '👤 Sude CD Interview v1.0 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-marianna-pedagogy-first-principles-v1.0.0.md', '👤 Marianna Pedagogy &amp; First Principles CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-marianna-voice-roger-rabbit-v1.0.0.md', '👤 Marianna Voice + Roger Rabbit CD v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-cheuk-ho-interview-v1.0.0.md', '👤 Cheuk Ho CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-mehmet-interview-v1.0.0.md', '👤 Mehmet CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-jamal-interview-v1.0.0.md', '👤 Jamal CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-b-interview-v1.0.0.md', '👤 B. CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-hcl-devops-interview-v1.0.0.md', '🎙️ HCL DevOps Screen CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-faruk-interview-v1.0.0.md', '👤 Faruk CD Interview v1.0 (CEO Ops)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-charles-interview-v1.2.0.md', '👤 Charles CD Interview v1.2 (Cowork)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-charles-interview-v1.1.0.md', '👤 Charles CD Interview v1.1 (MCP)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-charles-interview-v1.0.0.md', '👤 Charles CD Interview v1.0 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-anna-interview-v1.0.0.md', '👤 Anna CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-marianna-interview-v1.0.0.md', '👤 Marianna CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-brian-interview-v1.2.0.md', '👤 Brian CD Interview v1.2'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-brian-interview-v1.1.0.md', '👤 Brian CD Interview v1.1 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-brian-interview-v1.0.0.md', '👤 Brian CD Interview v1.0 (Historical)'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-tomiwa-interview-v1.1.0.md', '👤 Tomiwa CD Interview v1.1'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-rakesh-interview-v1.0.0.md', '👤 Rakesh CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-apo-interview-v1.0.0.md', '👤 Apo CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-baran-g-interview-v1.0.0.md', '👤 Baran G CD Interview v1.0'],
                ['5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/cohort-session-8-analysis-v1.0.0.md', '🎙️ Cohort Session 8 Deep Dive v1.0']
            ]
        }
    ];

    // Search Index representing all pages for full-text and tag matching
    var searchIndex = [
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/uk-tax-structure-sanity-check-v1.0.0.md', title: 'UK Tax & Legal Sanity Check: Sole Trader vs Ltd v1.0', desc: 'Strict 2026/27 check of sole trader vs Ltd advice: sideways loss relief against inside-IR35 PAYE income (income tax only), Ltd losses vs overdrawn director loan account and s455, the 19% Corporation Tax vs dividend extraction comparison, and training liability (contract, IP, GDPR, safeguarding, negligence).', cat: 'Docs', tags: 'uk tax sole trader limited company ltd inside ir35 umbrella off-payroll sideways loss relief s64 early years s72 non-active 25000 cap director loan account dla s455 corporation tax 19% dividend tax 35.75% liability insurance professional indemnity public liability gdpr safeguarding mvl liquidation taar h33' },
        { url: '5_Symbols/hypotheses/hyp-h37.html', title: 'H37 · Local AI Video Studio Closes the Skool Video Gap', desc: 'One local GPU running Flux (images) and Kokoro (voice), timed with GSAP and rendered in Remotion/HyperFrames, produces every missing Skool course video; scale to a 12-GPU rig only after the 1-GPU demo.', cat: 'Hypothesis Detail', tags: 'h37 hypothesis local ai gpu flux kokoro remotion hyperframes gsap skool video gap 12 gpu rig 3995wx deepinfra' },
        { url: '5_Symbols/reports/november-2026-business-update.html', title: '📅 November 2026 Business Model Update', desc: 'Monthly report: £200 Eventbrite (10 × £20, 10% fee), 5 of 50 Skool members paying £1, £584/mo running cost, £44 per event (room, taxi, refreshments), break-even 3 tickets, YouTube trend, local Flux + Kokoro video studio, 12-GPU plan, Marianna in video production, multi-city, HMRC sole trader + Mettle, tax sanity check, founder Claude Certified Developer.', cat: 'Reports', tags: 'november 2026 monthly report business model update eventbrite cambridge onsite skool symbolic support law of large numbers students free sole trader mettle liquidation sixth form college shooting gsap remotion hyperframes certificates sude storage ai inference insurance taxi refreshments break even deepinfra 300 bot flux kokoro gpu 3995wx marianna multi city hmrc self assessment ir35 60% tax trap claude certified developer youtube trend h36 h37 h17 h18 h5 h9 h2 h8 h30 h33 h34' },
        { url: '5_Symbols/reports/reports-hub.html', title: '📚 Reports Hub', desc: 'Monthly business reports and standing scorecards (confidence report, hypotheses print sheet, project stats).', cat: 'Reports', tags: 'reports hub monthly report scorecards confidence' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/november-2026-business-update-v1.1.0.md', title: 'November 2026 Business Model Update v1.1 (Markdown)', desc: 'v1.1: venue insurance, 10% Eventbrite fee, taxi and refreshments per event, 10 videos/month, DeepInfra 300-bot enterprise framework, local Flux + Kokoro video studio, 12-GPU plan, HMRC sole trader + Mettle, tax sanity check.', cat: 'Docs', tags: 'november 2026 report v1.1 eventbrite fee insurance taxi refreshments break even deepinfra 300 bot enterprise flux kokoro local gpu 12 gpu 3995wx hmrc sole trader mettle self assessment ir35 tax sanity check h36 h37' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/november-2026-business-update-v1.0.0.md', title: 'November 2026 Business Model Update v1.0 (Markdown)', desc: 'Source markdown for the November 2026 monthly business report.', cat: 'Docs', tags: 'november 2026 report markdown v1.0 eventbrite skool sole trader mettle h36' },
        { url: '5_Symbols/hypotheses/hyp-h36.html', title: 'H36 · Free for Students, Symbolic Professional Support', desc: 'Students use the platform free; professionals pay a symbolic £1 on Skool; enough members cover fixed costs (~5,840 at 10% × £1 vs £584/mo).', cat: 'Hypothesis Detail', tags: 'h36 hypothesis students free professionals symbolic support £1 skool law of large numbers break even' },
        { url: '5_Symbols/cd/energy-professional-bradfield-feedback.html', title: '⚡ Energy Professional (Bradfield Centre) — "Hands-On by the End of the Day"', desc: 'In-person discovery at Cambridge Science Park: outcome-first training requirement ("hands-on at the end of the day"), continuous learning as gating condition for opportunity, positive urgency framing, and energy sector vertical.', cat: 'Discovery', tags: 'energy professional bradfield centre cambridge science park hands on at the end of the day outcome syllabus continuous learning opportunity positive urgency h1 h12 h17 h24' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-energy-professional-bradfield-v1.0.0.md', title: 'Customer Discovery Report: Energy Professional (Bradfield Centre) — "Hands-On by the End of the Day" v1.0', desc: 'Customer discovery report on Cambridge Science Park interview: outcome-first delivery requirement, kept capability over doom copy, energy sector vertical, and H1/H17/H24 mapping.', cat: 'Docs', tags: 'customer discovery report v1.0 energy professional bradfield centre cambridge science park hands on outcome kept capability h1 h12 h17 h24 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_energy_professional_bradfield_2026-09-22.md', title: 'Discovery Record: Energy Professional (Bradfield Centre, 2026-09-22)', desc: 'Raw discovery intake notes from in-person conversation at Bradfield Centre with female energy professional on same-day hands-on outcomes and continuous learning.', cat: 'Docs', tags: 'interview energy professional bradfield cambridge 2026-09-22 raw record transcript h1 h12 h17 h24' },
        { url: '5_Symbols/cd/chidi-strategy-session-feedback.html', title: '♟️ Chidi: Strategy, Multi-Agent Governance & Role Constraints', desc: '1-on-1 strategy sync: automate LinkedIn manual feed browsing via AI agents, enforce financial discipline (3,000 watch hours toward monetization), sandbox & validate "the receipts" internally, and institute synthetic Strict CFO & Lean CTO personas.', cat: 'Discovery', tags: 'chidi customer discovery interview strategy multi-agent governance strict cfo lean cto devils advocate role constraints linkedin research agent linkedin writer agent 3000 watch hours monetization sandbox receipts 24 associate shorts h2 h10 h24 h29 h30 h35' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-chidi-strategy-session-v1.0.0.md', title: 'Customer Discovery Report: Chidi — Multi-Agent Governance & Role Constraints v1.0', desc: 'Detailed report on Chidi strategic pushback: single-founder bandwidth overload, automating manual research, strict financial targets (3k watch hours), and pre-release internal sandbox validation.', cat: 'Docs', tags: 'chidi customer discovery report v1.0 strategy multi-agent governance cfo cto role constraints watch hours monetization sandbox h2 h10 h24 h29 h30 h35 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_chidi_2026-09-20_strategy_cfo_cto_agents.md', title: 'Discovery Record: Chidi — Strategy & Advisory Review (2026-09-20)', desc: 'Raw intake: 1-hour cohort architecture, LinkedIn 40k views reverse response marketing, AI feed automation, synthetic CFO and Lean CTO personas, and strict confidentiality mandate.', cat: 'Docs', tags: 'interview chidi raw record 2026-09-20 transcript strategy cfo cto multi-agent governance watch hours h2 h10 h24 h29 h30 h35' },
        { url: '5_Symbols/cd/onur-developer-burnout-ai-slop.html', title: '⚡ Onur: Developer Burnout, Idle AI Guilt & The "AI Slop" Filter Chain', desc: 'American Turkish tech YouTuber & 14-yr US consultant: AI acceleration paradox, 10x workload pressure, white hair/burnout, guilt over idle compute, context switching amnesia, and rejecting multi-stage AI slop.', cat: 'Discovery', tags: 'onur customer discovery interview tech youtube developer burnout ai slop acceleration paradox idle compute guilt god doesnt like idle hands context switching claude code recap enterprise architecture cursor spa forward deployed engineer h1 h2 h24 h25 h28 h30 h31 h35' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-onur-developer-burnout-ai-slop-v1.0.0.md', title: 'Customer Discovery Report: Onur — Developer Burnout & AI Slop v1.0', desc: 'Detailed report on Onur developer vent: acceleration paradox, multi-agent context switching, semantic distortion across AI communication chains, toy SPAs vs enterprise realities, and 95% throwaway demos vs H35 repo ladder.', cat: 'Docs', tags: 'onur customer discovery report v1.0 developer burnout ai slop context switching enterprise architecture forward deployed engineer h1 h2 h24 h25 h28 h30 h31 h35 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_onur_2026-09-17_developer_burnout_ai_slop.md', title: 'Discovery Record: Onur — Developer Burnout & AI Slop (2026-09-17)', desc: 'Raw intake: 14+ years US software consultant/engineer, full verbatim English translated transcript of YouTube video essay, and detailed thematic breakdown.', cat: 'Docs', tags: 'interview onur raw record 2026-09-17 transcript developer burnout ai slop claude code cursor h1 h2 h24 h25 h28 h30 h31 h35' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-sude-maggie-cohort-v1.0.0.md', title: 'Customer Discovery Report: Sude & Maggie Cohort — AI Hype vs Reality v1.0', desc: 'Sude dismisses AI-doom marketing, reaffirms cert-as-competence-proof, and validates prompt frameworks. New joiner Maggie is an FDE-persona lead corroborating repo-based IP protection.', cat: 'Docs', tags: 'sude maggie customer discovery cohort session interview ai hype doom larry ellison second brain prompt engineering role context task constraints forward deployed engineer ip ownership h1 h2 h24 h29 h30 h31 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_sude_maggie_2026-09-13.md', title: 'Discovery Record: Sude & Maggie Cohort Session (2026-09-13)', desc: 'Raw intake: AI doom vs reality, Second Brain personalization, prompt engineering framework validation, Maggie AI adoption consultancy FDE lead, and spec-driven IP protection.', cat: 'Docs', tags: 'interview sude maggie cohort session raw record 2026-09-13 h1 h2 h24 h29 h30 h31' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-firat-interview-v1.0.0.md', title: 'Customer Discovery Report: Firat Mobile Founder Pragmatism & Anti-Paranoia v1.0', desc: 'Android app founder discovery: prediction skepticism, pushback against "saving humanity" savior complex, early Android platform parallels, and Lisbon Web Summit Sam Altman challenge.', cat: 'Docs', tags: 'firat customer discovery interview android app founder startup web summit lisbon sam altman savior complex prediction skepticism ip privacy paranoia human ingenuity h1 h24 h28 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_firat_2026-09-12.md', title: 'Discovery Record: Firat Mobile Founder & Web Summit Sync (2026-09-12)', desc: 'Raw intake: Android business owner, prediction skepticism, teases afterlife savior complex, early mobile privacy comparison, displacement empathy, Web Summit pitch challenge.', cat: 'Docs', tags: 'interview firat android founder web summit lisbon startup sam altman prediction skepticism raw record 2026-09-12 h1 h24 h28 h29 h30' },
        { url: '5_Symbols/cd/mehmet-halil-course-video-feedback.html', title: 'Mehmet & Halil: First Associate Course Video Recut', desc: 'Module 1.1 mix/script review plus Mehmet purchase veto: would not buy, not take a course, not check YouTube while teaching videos are AI-generated. Organic founder-on-lens is the bar. Not a paid enrollment.', cat: 'Discovery', tags: 'mehmet halil first course video module 1.1 audio mix authenticity organic purchase veto ai generated h2 h3 h4 h5 h8 h10 h29 h34' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-mehmet-halil-course-video-v1.1.0.md', title: 'Customer Discovery Report: Mehmet & Halil First Course Video v1.1', desc: 'v1.1 adds Mehmet authenticity follow-up: selling AI training with AI-generated videos is a purchase veto; older organic Turkish job/US-company videos are the quality bar.', cat: 'Docs', tags: 'mehmet halil customer discovery report v1.1 purchase veto organic authenticity founder on lens h2 h3 h4 h5 h29 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-mehmet-halil-course-video-v1.0.0.md', title: 'Customer Discovery Report: Mehmet & Halil First Course Video v1.0 (Historical)', desc: 'Superseded mix/script/AI-feel analysis of Associate Module 1.1.', cat: 'Docs', tags: 'mehmet halil customer discovery report first course video audio mix beginner script historical v1.0' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_mehmet_halil_2026-09-09_course_video.md', title: 'Discovery Record: Mehmet & Halil First Course Video (2026-09-09)', desc: 'Raw intake: sound effects drown voice, abrupt audio cuts, too technical for beginners, robotic AI feel, Turkish-first recut recommendation.', cat: 'Docs', tags: 'interview mehmet halil course video module 1.1 audio sfx 2026-09-09 raw record h2 h4 h8 h10 h29 h34' },
        { url: '5_Symbols/growth/event-management-leadgen-crm.html', title: '🎯 Event Management, LinkedIn Syndication & Lead Gen CRM', desc: 'Bi-weekly event planning, 14-day runway, 8-part class blueprint, LinkedIn Event viral social proof, Meetup/Eventbrite syndication, and Lead Gen CRM pipeline from Marianna customer discovery.', cat: 'Growth', tags: 'event management lead generation crm linkedin events meetup eventbrite bi weekly cadence 14 day runway 8 part class blueprint monday workplace roi virality popularization marianna h4 h5 h12 h23 h28 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-marianna-event-planning-crm-v1.0.0.md', title: 'Customer Discovery Report: Marianna Event Planning & Lead Gen CRM v1.0', desc: 'Marianna customer discovery feedback: bi-weekly planning cadence, 8-part class curriculum blueprint, LinkedIn Events viral popularization, Meetup/Eventbrite syndication, and Event CRM pipeline.', cat: 'Docs', tags: 'marianna customer discovery report event planning linkedin events meetup eventbrite lead generation crm 8 part class blueprint 14 day runway h4 h5 h12 h23 h28 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_marianna_2026-09-07_event_planning_crm.md', title: 'Discovery Record: Marianna Event Planning & CRM (2026-09-07)', desc: 'Raw intake from Marianna post-career call feedback: real event planning, bi-weekly cadence, LinkedIn Event viral invitations, Meetup/Eventbrite publishing, event CRM function.', cat: 'Docs', tags: 'interview marianna event planning crm linkedin events meetup eventbrite 2026-09-07 raw record h4 h5 h12 h23 h28 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-charles-interview-v1.3.0.md', title: 'Customer Discovery Report: Charles Interview v1.3 — 4th Exam, Corporate Sponsorship & Udemy Practice-Paper Benefit', desc: 'Charles\'s sanitized customer story on his 4th Capgemini-sponsored certification exam (135-minute proctored professional-level architecture assessment) plus a WhatsApp follow-up naming a Capgemini-Udemy practice-paper benefit.', cat: 'Docs', tags: 'charles customer discovery interview 4th exam capgemini corporate sponsorship back to back certification udemy practice papers architect professional 135 minute proctored testing facility h1 h8 h12 h25 h27 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_charles_2026-09-09.md', title: 'Discovery Record: Charles 4th Exam & Udemy Benefit (2026-09-09)', desc: 'Raw intake: sanitized customer story on Capgemini-sponsored 4th certification exam, plus WhatsApp follow-up on the Capgemini-Udemy practice-paper partnership.', cat: 'Docs', tags: 'interview charles 4th exam capgemini sponsorship udemy practice papers raw record 2026-09-09 h1 h8 h12 h25 h27 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-bora-interview-v1.0.0.md', title: 'Customer Discovery Report: Bora Monthly Career Promotion Call v1.0', desc: 'Monthly VIP promotion call: Open Interpreter/Groq job application triage, escaping DevOps "Red Ocean", GCP Architect certs & 10-member enterprise partner tier requirements.', cat: 'Docs', tags: 'bora customer discovery interview career promotion monthly vip call open interpreter groq vps job application automation red ocean devops linux admin cloud solution architect gcp architect baris partner tier 10 certified staff ir35 tax trading bots debiasing h1 h5 h8 h24 h25 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_bora_2026-09-07.md', title: 'Discovery Record: Bora Monthly Career Call (2026-09-07)', desc: 'Raw intake from Bora monthly career promotion call: Open Interpreter automation, stealth LinkedIn profile, GCP Architect exam, partner program thresholds, 15 AI trading bot tests.', cat: 'Docs', tags: 'interview bora monthly career promotion call open interpreter groq devops red ocean gcp architect baris partner tier raw record 2026-09-07 h1 h5 h8 h24 h25 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-burak-interview-v1.0.0.md', title: 'Customer Discovery Report: Burak WhatsApp Farewell v1.0', desc: 'Unprompted WhatsApp cohort exit message: training value confirmed ("white coding since then"), but new role at work ends cohort participation. Career-success capacity constraint.', cat: 'Docs', tags: 'burak customer discovery interview whatsapp group farewell new role at work career success attrition white coding applied value h5 h8 h24 h29 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_burak_2026-09-07.md', title: 'Discovery Record: Burak WhatsApp Farewell (2026-09-07)', desc: 'Raw intake from Burak WhatsApp group exit message: white coding, new role at work, appreciative departure.', cat: 'Docs', tags: 'interview burak whatsapp farewell new role white coding raw record 2026-09-07 h5 h8 h24 h29' },
        { url: '5_Symbols/cd/sude-1-1-session.html', title: 'Sude First 1-1: Ph.D. Fork + Google Flow (Critical Value Analysis)', desc: 'First dedicated 1-1 with founding member Sude: funded UCD Ph.D. versus industry salary, RAG chunking LinkedIn miss, live Google Flow storyboard. Discovery keep, Validation do not count. Not a paid enrollment.', cat: 'Discovery', tags: 'sude 1-1 one on one phd ucd google flow rag chunking linkedin elevenlabs critical value analysis h1 h2 h5 h24 h29 h30 h33' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-sude-1-1-v1.0.0.md', title: 'Customer Discovery Report: Sude First 1-1 v1.0', desc: 'Versioned critical-value analysis of Sude first dedicated 1-1: Discovery 8/10, revenue 1/10, H33 unit economics 3/10. Not a paid enrollment.', cat: 'Docs', tags: 'sude customer discovery 1-1 report phd google flow rag chunking h2 h29 h30 h33 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_sude_2026-09-04.md', title: 'Discovery Record: Sude First 1-1 (2026-09-04)', desc: 'Raw intake from Sude first dedicated 1-1: UCD Ph.D. offer, industry salary goal, LLM chunking LinkedIn miss, Google Flow lab.', cat: 'Docs', tags: 'interview sude 1-1 phd ucd rag chunking google flow 2026-09-04 raw record h2 h24 h30' },
        { url: '5_Symbols/cd/enterprise-openshift-onboarding.html', title: '🏢 Enterprise OpenShift Onboarding & Findable Content Engine', desc: 'Workplace discovery from 2 enterprise recruits using Udemy (Imran & Coombes) to navigate OpenShift: building findable YouTube shorts, an organized Skool hub, and easy-to-follow core messaging.', cat: 'Discovery', tags: 'enterprise openshift onboarding content engine findable youtube skool imran coombes capgemini consulting udemy kubernetes containers fde core message easy to follow h1 h2 h4 h8 h10 h12 h14 h24 h25 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-enterprise-openshift-onboarding-v1.0.0.md', title: 'Customer Discovery Report: Enterprise OpenShift Onboarding & Learning Engine v1.0', desc: 'Customer discovery synthesis of enterprise onboarding void at Capgemini: new starters learning OpenShift on Udemy, search discoverability on YouTube, Skool classroom presets, and core message cadence.', cat: 'Docs', tags: 'enterprise openshift onboarding customer discovery report imran coombes udemy youtube search engine skool presets fde contractor delivery pilot core message h1 h2 h4 h8 h10 h12 h14 h24 h25 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_enterprise_onboarding_openshift_2026-09-01.md', title: 'Discovery Record: Enterprise OpenShift Onboarding (2026-09-01)', desc: 'Raw discovery intake notes from 2 new starters in enterprise delivery team learning OpenShift via Udemy courses (Imran and Coombes).', cat: 'Docs', tags: 'interview enterprise onboarding openshift udemy imran coombes capgemini starters recruits raw record 2026-09-01 h1 h4 h12 h24 h30' },
        { url: '5_Symbols/dashboard/favorites.html', title: '⭐ Favorites & Feedback Hub', desc: 'Sort A→Z or oldest→newest, search, and copy bookmarked strategy pages in the same order for AI agent feedback.', cat: 'Dashboard', tags: 'favorites feedback hub sort copy clipboard a-z oldest newest category selected rating letter rail core message being intentional export markdown agent h23' },
        { url: '5_Symbols/strategy/intentionality-digital-minimalism.html', title: 'Intentionality & Digital Minimalism: Removing Noise to Amplify Signal', desc: 'Applying Cal Newport\'s Digital Minimalism framework: scanning repository ideas, ruthlessly removing cognitive and digital noise, and focusing single-founder bandwidth on high-leverage signals.', cat: 'Strategy', tags: 'intentionality digital minimalism cal newport focus signal noise single founder bandwidth deep work gary stevenson living hubs preset menus pexabo fde h23 h29 h30 h33' },
        { url: '5_Symbols/strategy/b2c2b-business-model.html', title: 'B2C2B Business Model & Enterprise Sourcing Pipeline', desc: 'The B2C2B business model: empowering individual developers (B2C), transitioning through agile SME pilots (SME 2B), and scaling to large enterprise talent sourcing and Forward Deployed Engineers (Enterprise 2B).', cat: 'Strategy', tags: 'b2c2b business model b2c 2b enterprise sourcing talent sme small mid enterprise delivery pilot forward deployed engineer fde day rate ilker marianna h1 h12 h22 h30' },
        { url: '5_Symbols/strategy/b2c2b-sourcing-vs-bulk-sessions.html', title: 'B2C2B Models: Talent Sourcing vs. Bulk 1-1 Sessions', desc: 'Comprehensive comparison of the two enterprise B2C2B models: Talent Sourcing Marketplace (badges, skill gaps, FDE staffing) vs. Enterprise Bulk 1-1 Sessions (Business Owner strategic advisory vs. Team hands-on coaching), detailing trade-offs, pros, cons, and founder bandwidth.', cat: 'Strategy', tags: 'b2c2b talent sourcing bulk 1-1 sessions business owner team coaching delivery pilot badges skills gap pros cons comparison fde staffing advisory h1 h5 h8 h9 h12 h22 h24 h25 h29 h30' },
        { url: '5_Symbols/strategy/slogan.html', title: 'Slogan & Elevator Pitch: Get Certified in AI. Shape the Future.', desc: 'Canonical public slogan and 20-second elevator pitch for YouTube, LinkedIn, Skool About, and face-to-face opens — with an honest map to the Delivery Pilot offer and no pass guarantee.', cat: 'Strategy', tags: 'slogan elevator pitch get certified in ai shape the future brand copy youtube linkedin skool about face to face h1 h24 h30 h8 h5' },
        { url: '5_Symbols/strategy/positive-ai-skills-message.html', title: 'The Core Message: Rapid AI Advancement & Positive Skills Elevation', desc: 'Why rapid AI capability increases enterprise skill expectations, and why the narrative is relentlessly positive: elevating engineers into 10x capability powerhouses and high-rate Delivery Pilots.', cat: 'Strategy', tags: 'positive message rapid ai skills expectations capability multiplier human agency doom gloom fear positive narrative ilker marianna delivery pilot fde h1 h24 h30' },
        { url: '5_Symbols/product/what-community-gets.html', title: 'What Does the Community Get Out of This? (Dual-Engine Value)', desc: 'Dual-engine community value: proctored vendor certifications for external credibility (Pearson VUE / Credly) + real custom AI apps built for personal operational mastery (Second Brain, RAG, Agents).', cat: 'Product', tags: 'what does community get value proposition dual engine custom apps certifications pearson vue credly obsidian second brain hybrid rag sude brian b jamal tomiwa h1 h25 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-community-recommendations-fun-v1.0.0.md', title: 'Customer Discovery Report: Collaborative Growth & Fun over Monologue Lecture v1.0', desc: 'Customer discovery qualitative feedback on peer recommendation loops, collaborative growth, intrinsic motivation vs obligation, and fun party format over monologue lecturing.', cat: 'Docs', tags: 'community qualitative feedback peer recommendations collaborative growth intrinsic motivation obligation fun party format lecture h5 h8 h20 h29 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-ilker-marianna-b2c2b-v1.0.0.md', title: 'Customer Discovery Report: Ilker & Marianna B2C2B, Positive Skills & Custom Apps v1.0', desc: 'Customer discovery synthesis of Ilker & Marianna advisory session: B2C2B progressive 2B rollout via SMEs to enterprise sourcing, positive AI skills messaging, and dual-engine community value.', cat: 'Docs', tags: 'ilker marianna customer discovery interview b2c2b sme enterprise talent sourcing positive message rapid ai skills custom apps second brain dual engine report h1 h5 h8 h12 h22 h24 h25 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_ilker_marianna_b2c2b_2026-08-28.md', title: 'Discovery Record: Ilker & Marianna Strategy Session (2026-08-28)', desc: 'Raw interview intake notes from Ilker & Marianna meeting covering B2C2B business model, SME-to-enterprise talent sourcing, positive AI skills narrative, and community custom app value.', cat: 'Docs', tags: 'interview ilker marianna b2c2b positive message custom apps discovery raw record 2026-08-28 h1 h12 h22 h24 h25 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-sude-interview-v1.2.0.md', title: 'Customer Discovery Report: Sude Multi-Skilled FDE & Portfolio v1.2', desc: 'Sude customer discovery feedback: becoming a multi-skilled developer through AI video creation, building agentic AI infrastructure, and public product portfolios.', cat: 'Docs', tags: 'sude customer discovery interview multi skilled developer agentic ai infrastructure portfolio real products fde forward deployed engineer ai video creation milestone roadmap h1 h2 h8 h10 h25 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_sude_2026-09-01.md', title: 'Discovery Record: Sude Multi-Skilled Developer & Portfolio (2026-09-01)', desc: 'Raw discovery notes: becoming a multi-skilled developer, building agentic systems & AI infrastructure, and building a portfolio of real products.', cat: 'Docs', tags: 'interview sude multi skilled developer agentic ai infrastructure portfolio real products 2026-09-01 raw record h1 h2 h8 h10 h25 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-sude-unal-interview-v1.1.0.md', title: 'Customer Discovery Report: Sude Academic Lab Visit & Multi-User Ontology (Historical v1.1)', desc: 'Sude customer discovery feedback: instructing university faculty/PhDs on Obsidian Second Brains, diagnosing multi-user ontology collision / semantic drift risks, and organic founder advocacy.', cat: 'Docs', tags: 'sude customer discovery interview academic lab university professor phd students second brain obsidian multi-user shared second brain ontology collision semantic drift agent concepts founder attribution delight maot h5 h8 h12 h20 h22 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_sude_unal_2026-08-31.md', title: 'Discovery Record: Sude Academic Lab Visit (2026-08-31)', desc: 'Raw feedback and discovery notes from Sude explaining Second Brains & AI agents to university faculty and analyzing multi-user knowledge integration limits.', cat: 'Docs', tags: 'interview sude academic lab second brain obsidian multi user ontology collision raw feedback 2026-08-31 h5 h8 h20 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-sude-unal-interview-v1.0.0.md', title: 'Customer Discovery Report: Sude Interview (Historical v1.0)', desc: 'Qualitative analysis of Sude discovery feedback on weekday cohort demand, Obsidian Second Brain hybrid RAG, multi-stage parallelization workflows, and environment inspection.', cat: 'Docs', tags: 'sude customer discovery interview weekday cohort live calls second brain obsidian rag hybrid search dense sparse bm25 parallelization workflow environment inspection verification post action h4 h5 h8 h10 h24 h29 h30 report' },
        { url: '5_Symbols/growth/private-quiz-lead-magnet-tactic.html', title: 'Private Quiz Assessment Lead Magnet Tactic', desc: 'Persuasion engineering & video lead magnet tactic: 7 psychological levers from CIA-style assessment scripts, Brian & Marianna discovery synthesis, and interactive quiz routing.', cat: 'Growth', tags: 'private quiz assessment lead magnet video script cia persuasion engineering brian marianna self assessment superpower blind spot roger rabbit dalinea qr code h2 h4 h5 h10 h21 h24 h28 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_tuncer_300_videos_validation_2026-08-27.md', title: 'Field Note: Tuncer 300 Videos Will Not Convert in Validation', desc: 'Tuncer discovery fence: a 300-video backlog is Stage 3 catalog scale, not Stage 2 Skool conversion. Agrees with 224 views / 28 days.', cat: 'Docs', tags: 'tuncer 300 videos youtube shorts validation skool h32 h4 h5 h9 h13 field note' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-marianna-pedagogy-first-principles-v1.0.0.md', title: 'Customer Discovery Report: Marianna First Principles & Sub-60s Glossary Shorts', desc: 'Qualitative analysis of Marianna feedback on the Curse of Knowledge, Associate certification starting point, sub-60s first-principles glossary shorts, and empowering learners to feel smart.', cat: 'Docs', tags: 'marianna customer discovery interview first principles glossary shorts curse of knowledge associate certification feel smart not stupid audience empowerment pedagogical empathy roger rabbit fal.ai elevenlabs h2 h10 h24 h25 h29 h30 h1 h8 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-private-quiz-lead-magnet-v1.0.0.md', title: 'Customer Discovery Report: Private Quiz Lead Magnet Tactic v1.0', desc: 'Customer discovery synthesis and tactical report on assessment video lead magnets, psychological persuasion mechanics, and self-assessment routing.', cat: 'Docs', tags: 'private quiz lead magnet assessment video tactic report psychological persuasion engineering brian marianna cia tradecraft self assessment superpower blindspot h2 h4 h5 h10 h21 h24 h28 h29 h30 report' },
        { url: '5_Symbols/product/chatgpt-investor-feedback.html', title: 'ChatGPT Investor & Narrative Feedback', desc: 'Critical external assessment from ChatGPT Web Version: concept 8/10, market logic 8/10, investor readiness 6/10, 4 rewritten core cards, secret insight, and 6-step value stack.', cat: 'Product', tags: 'chatgpt investor feedback web version narrative 4 core cards secret insight visual ai education value stack tam sam som research and markets pearson vue gov uk vc pitch h1 h2 h3 h5 h6 h8 h12 h21' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/chatgpt-narrative-and-investor-feedback-v1.0.0.md', title: 'ChatGPT Narrative & Investor Readiness Feedback Report v1.0.0', desc: 'Detailed report evaluating business model narrative, 4 core cards, TAM/SAM/SOM market sizing rigor, defensible secret insight, and cohort value stack.', cat: 'Docs', tags: 'chatgpt narrative investor readiness feedback report 4 core cards secret insight visual ai education value stack research and markets pearson vue gov uk h1 h2 h3 h5 h6 h8 h12 h21 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-marianna-voice-roger-rabbit-v1.0.0.md', title: 'Customer Discovery Report: Marianna Voice Clone + Roger Rabbit / Dalinea Signature', desc: 'Qualitative analysis of Marianna feedback to pair founder AI voice clone with dalinea Roger Rabbit mixed-reality animation for audience memorability, shipping fal.ai ElevenLabs studio.', cat: 'Docs', tags: 'marianna customer discovery interview dalinea roger rabbit founder ai voice clone fal.ai elevenlabs eleven-v3 memorable audience h2 h10 h17 h28 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-cheuk-ho-interview-v1.0.0.md', title: 'Customer Discovery Report: Cheuk Ho Interview', desc: 'Qualitative analysis of Cheuk Ho interview on AI-generated post fatigue, audience engagement friction, and written founder voice mandate.', cat: 'Docs', tags: 'cheuk cheuk ho customer discovery interview ai generated posts fatigue engagement friction founder voice authentic voice linkedin national grid h2 h4 h5 h10 h24 h28 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-mehmet-interview-v1.0.0.md', title: 'Customer Discovery Report: Mehmet Interview', desc: 'Qualitative analysis of Mehmet interview on "1k Short vs. 3dk Course", creator watering holes (Erhan Meydan, Suna & Akın), reverse response marketing, and £1,000 corporate vs D2C membership pricing.', cat: 'Docs', tags: 'mehmet customer discovery interview shorts reels micro format 1k short 3dk course erhan meydan suna akin reverse response marketing corporate 1000 pound d2c membership founder schedule time discipline h2 h3 h5 h10 h12 h21 h24 h28 h29 h30 report' },
        { url: '5_Symbols/dashboard/content-kanban-release-schedule.html', title: 'Content Kanban & 5-Minute Video Release Master Schedule', desc: 'Visual Kanban board and chronological 12-week video release calendar pairing 5-minute modular lessons with explicit Learning Objectives and Key Results.', cat: 'Dashboard', tags: 'kanban release schedule content calendar 5-minute video modular learning objectives key results okrs video production aug-video-animation-2 youtube skool lo kr h2 h4 h5 h10 h29 h30' },
        { url: '5_Symbols/growth/course-curriculum-learning-objectives.html', title: 'AI Course Curriculum & 5-Minute Video Learning Objectives (LOs & KRs)', desc: 'Modular 5-minute video blueprints pairing Learning Objectives (LOs) with Key Results (KRs) across Certified Associate, Developer, and Certified Architect tracks, including Claude Cowork daily status (Charles) and ops must-haves for juniors (Faruk).', cat: 'Growth', tags: 'course curriculum 5-minute video learning objectives key results okrs certified associate foundations developer track certified architect foundations claude architect professional claude cowork daily status report charles faruk operations must-haves video 3.4 content locator flywheel h1 h2 h4 h5 h8 h10 h12 h29 h30' },
        { url: '5_Symbols/growth/hands-on-obs-course-section.html', title: 'Hands-on Session Course Section (Daily OBS Screen Recordings)', desc: 'Daily OBS Studio screen-recorded practitioner course section across Beginner, Intermediate, and Advanced skill tiers, providing 24/7 on-demand access to real-time coding, terminal execution, and enterprise architectures.', cat: 'Growth', tags: 'hands on obs course section daily recording beginner intermediate advanced screencasts terminal docker claude code cli mcp rag hitl multi agent enterprise architecture skool classroom h5 h8 h29 h34' },
        { url: '5_Symbols/strategy/enterprise-demanded-certifications.html', title: 'Enterprise Demanded Certifications & Job Spec Breakdown', desc: 'Breakdown of active 18-month M365 Copilot Solution Architect contract spec requiring MS-102, SC-401, AB-900, AB-100, AB-730, and the 2+ certification screening gate for enterprise AI.', cat: 'Strategy', tags: 'enterprise demanded certifications job spec microsoft 365 copilot solution architect 18-month contract paye uk ireland remote ms-102 sc-401 ab-900 ab-100 ab-730 copilot studio ai agents purview entra id security governance change management h1 h14 h25 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-jamal-interview-v1.0.0.md', title: 'Customer Discovery Report: Jamal Interview', desc: 'Qualitative analysis of Jamal interview on Claude Architect Foundations exam failure (644/1000), study material deficit, and consulting firm (Accenture, IBM, Capgemini) $100 pass bonus & voucher sponsorship.', cat: 'Docs', tags: 'jamal customer discovery interview claude architect foundations exam failure 644 score accenture ibm capgemini consulting firm bonus 100 dollar bonus fee voucher sponsorship study deficit practice exam gap h12 h27 h8 h21 h25 h1 h3 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-b-interview-v1.0.0.md', title: 'Customer Discovery Report: B. Interview', desc: 'Qualitative analysis of B. interview on burnout, work struggle, voluntary redundancy / exit, commitment to Anthropic qualification, and async video catch-up.', cat: 'Docs', tags: 'b b. customer discovery interview burnout voluntary redundancy exit anthropic qualification claude architect live cohort attendance friction async video replays cognitive overload stress work situation fde contractor h24 h29 h1 h5 h8 h25 h30 report' },
        { url: '5_Symbols/strategy/why-ai-cert-agentic-dev.html', title: 'Why Agentic Customer Development (Antigravity + Grok)', desc: 'Rationale, multi-agent triad architecture, and comprehensive pros & cons of running customer discovery via Antigravity, Grok, and the living git repository.', cat: 'Strategy', tags: 'why ai certification customer development agent antigravity grok deepmind xai rationale pros cons multi-agent architecture steve blank customer discovery second brain single founder leverage h23 h29 h30 h5 h8' },
        { url: '5_Symbols/growth/reminder-formats.html', title: 'Meeting & Cohort Reminder Formats (LinkedIn, X.com, WhatsApp)', desc: 'High-converting meeting reminder formats, countdown swipe files, and weekday/weekend cohort templates with one-click copy buttons and dynamic customizer.', cat: 'Growth', tags: 'meeting reminder reminder format linkedin x whatsapp countdown batch starting tomorrow weekday batch weekend batch copy buttons intune kashif claude architect skool cohort h5 h8 h29' },
        { url: '5_Symbols/strategy/make-it-about-them.html', title: 'Make It About Them, Not About You', desc: 'Post-mortem analysis of founder self-centricity (the Me-Trap), Hormozi value equation inversion, side-by-side comparison, and 5-point operational checklist.', cat: 'Strategy', tags: 'make it about them not about you founder ego me trap lecture fail post mortem hormozi value equation customer centricity dialogue h29 h24 h30 h5 h8' },
        { url: '5_Symbols/strategy/being-useful-for-the-other.html', title: 'How to Be Genuinely Useful for the Audience (6 Pillars & Pre-Creation Scorecard)', desc: 'Master blueprint on genuine audience utility: making learners feel smart, dual-engine value, Gary Stevenson raw passion, 60-min turnkey presets, high-touch empathy, and the 6-question litmus scorecard.', cat: 'Strategy', tags: 'how to be genuinely useful for the audience being useful for the other 6 pillars value creation litmus scorecard make them feel smart dual engine gary stevenson 1-1 presets delivery menu customer development h24 h25 h29 h30 h33 h5' },
        { url: '5_Symbols/strategy/1-1-presets-pivot.html', title: '1-1 Session Presets: Turning 500 Repos into Curriculum', desc: 'How to resolve the Elon Musk (inventory waste) and Alan Watts (ego hungry ghost) critiques by converting 500 personal repositories into tailored 1-on-1 workshop presets and live curriculum.', cat: 'Strategy', tags: '1-1 presets pivot 500 repos elon musk inventory vanity alan watts hungry ghost ego curriculum scaffolding 1-on-1 workshops vip calendar ai security custom environment hitl second brain delivery pilot fde h30 h29 h5 h8' },
        { url: '5_Symbols/strategy/second-brain.html', title: 'AI at the Core: Second Brain Implementation & Niche Research', desc: 'Architecture, niche research, and customer discovery insights for placing AI at the core of personal knowledge management via 4-tier hybrid retrieval and PARA Obsidian vaults.', cat: 'Strategy', tags: 'second brain ai at the core niche research pkm obsidian para hybrid retrieval grep qdrant neo4j vector graph sude bora marianna customer discovery context window h5 h8 h20 h30' },
        { url: '5_Symbols/strategy/when-to-pivot.html', title: 'When to Pivot: Hypothesis Failure Thresholds & Timing', desc: 'Detailed decision triggers, falsification thresholds, timeout windows, and pivot vectors for Stage 1 & 2 hypotheses (H1, H2, H24, H3, H5, H4, H27, H21, H7, H8, H6).', cat: 'Strategy', tags: 'when to pivot pivot triggers hypothesis failure thresholds timeout deadlines red-line metrics h1 h2 h24 h3 h5 h4 h27 h21 h7 h8 h6 customer discovery validation lean steve blank strategy decision' },
        { url: '5_Symbols/strategy/the-castle-complexity-kills.html', title: 'The Castle (Kafka): Complexity Kills', desc: 'Bureaucracy and systemic inertia in business: keep architectures, onboarding, and pipelines simple and autonomous rather than building Kafka\'s Castle.', cat: 'Strategy', tags: 'kafka the castle complexity kills bureaucracy systemic inertia simplicity autonomy skool lean solo founder fde contractor h23 h29 h30 literature' },
        { url: '5_Symbols/strategy/the-bed-of-procrustes.html', title: 'The Bed of Procrustes: Branding is Perception', desc: 'Subjective reality and perception (Petrescu & Taleb): brand exists in the customer\'s mind; do not stretch customers to fit arbitrary product visions.', cat: 'Strategy', tags: 'bed of procrustes camil petrescu taleb subjective reality branding perception mental models customer discovery listen speak reverse response h24 h29 h25 literature' },
        { url: '5_Symbols/strategy/the-brothers-karamazov.html', title: 'The Brothers Karamazov: Emotions Move Money', desc: 'Human nature and irrationality (Dostoevsky): emotions move money while logic justifies; fear of obsolescence, status, and brotherhood drive tech purchases.', cat: 'Strategy', tags: 'brothers karamazov dostoevsky emotions move money irrationality psychology fear status brotherhood grand inquisitor funfair tokens h24 h3 h30 literature' },
        { url: '5_Symbols/strategy/passion.html', title: 'Passion: Self-Learning & Community', desc: 'The founder engine — self-learning through shifting professions, the 2023 Universal Credit turning point on poverty, and volunteering by listening without giving advice.', cat: 'Strategy', tags: 'passion self learning skill gaps professions shifting poverty universal credit 2023 family health volunteering listening no advice ai certification content community founder' },
        { url: '5_Symbols/cd/interview-hcl-devops-screen.html', title: 'HCL SRE & DevOps Technical Screen (Customer Discovery)', desc: 'Real-world technical screening transcript on enterprise "Pre-AI Era" manual execution mandate, certification irrelevance vs. cluster mastery (H25), and dual-track contractor model (H30).', cat: 'Discovery', tags: 'hcl devops sre technical screen interview vidya pushpa ruhat enterprise pre-ai era manual execution gke backstage terraform vault jenkins hands-on cluster mastery certification bifurcation dual track contractor founder bandwidth h1 h24 h25 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-hcl-devops-interview-v1.0.0.md', title: 'Customer Discovery Report: HCL DevOps Screen Interview', desc: 'Qualitative analysis of HCL SRE/DevOps technical screen on "Pre-AI Era" enterprise constraints, hands-on cluster proof vs cert badges, and dual-track contractor model.', cat: 'Docs', tags: 'hcl devops screen customer discovery interview pre-ai era manual execution gke backstage terraform vault jenkins hands-on cluster mastery dual-track contractor founder bandwidth h1 h24 h25 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/founder-voice-skool-cta-v1.0.0.md', title: 'Founder Voice vs AI Voice v1.0.0', desc: 'Two independent viewers of AI Isn\'t a Bubble accepted the content and rejected an automated voice when selling Skool.', cat: 'Docs', tags: 'founder voice automated voice skool youtube 27jXA2V2Zio h2 h5 h29' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-faruk-interview-v1.0.0.md', title: 'Customer Discovery Report: Faruk Interview v1.0 (CEO Marketing AI vs Ops Juniors)', desc: '2026-08-30: CEO Faruk says AI is mostly used in marketing; operations is not; hired ops juniors miss must-haves; he does not see the AI-ops-junior connect; bored with non-value-driven AI.', cat: 'Docs', tags: 'faruk ceo customer discovery interview marketing ai operations juniors must-haves business demand non-value-driven video 3.4 h1 h8 h12 h24 h25 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_faruk_2026-08-30.md', title: 'Discovery Record: Faruk CEO Marketing vs Ops Juniors (2026-08-30)', desc: 'Raw record: AI mostly in marketing; ops juniors miss must-haves; no AI-ops-junior connect; bored with non-value-driven AI applications.', cat: 'Docs', tags: 'interview faruk ceo marketing operations juniors must-haves 2026-08-30 raw record' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-charles-interview-v1.2.0.md', title: 'Customer Discovery Report: Charles Interview v1.2 (Claude Cowork Daily Status)', desc: '2026-08-30: while learning cert course content, Charles said we need Claude Cowork for the daily status report. Anthropic product lab, not Monday VIP recruiter session.', cat: 'Docs', tags: 'charles andrews customer discovery interview claude cowork daily status report certification course content associate video 2.4 h1 h8 h25 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_charles_2026-08-30.md', title: 'Discovery Record: Charles Claude Cowork Daily Status (2026-08-30)', desc: 'Raw record: We need Claude CoWork for the daily status report, logged while Charles learned certification course content.', cat: 'Docs', tags: 'interview charles claude cowork daily status report 2026-08-30 raw record' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-charles-interview-v1.1.0.md', title: 'Customer Discovery Report: Charles Interview v1.1 (MCP Common Language)', desc: 'WhatsApp 2026-08-29: Charles finally knows what an MCP server is; lots of competitors; did not pay them; Associate exam omits MCP; common language matters.', cat: 'Docs', tags: 'charles andrews customer discovery interview mcp model context protocol common language competitors unpaid associate exam glossary h1 h3 h25 h29 h32 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=3_Simulation/Interviews/interview_charles_2026-08-29.md', title: 'Discovery Record: Charles WhatsApp MCP (2026-08-29)', desc: 'Raw WhatsApp thread: MCP server, lots of competitors, I did not pay them, associate exam has no MCP term.', cat: 'Docs', tags: 'interview charles whatsapp mcp competitors common language 2026-08-29 raw record' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-charles-interview-v1.0.0.md', title: 'Customer Discovery Report: Charles Interview v1.0 (Historical)', desc: 'Qualitative analysis of Charles interview on "Cooking Steak: Low and Slow" learning philosophy, non-urgent AI needs for personal projects, and market bifurcation.', cat: 'Docs', tags: 'charles customer discovery interview cooking steak low and slow personal projects time pressure capgemini consultant learner psychology artisanal craft fun h24 h29 h1 h3 h8 h25 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-anna-interview-v1.0.0.md', title: 'Customer Discovery Report: Anna Interview', desc: 'Qualitative analysis of Anna interview on 5-10-5 pacing methodology (5m demo, 10m execute, 5m Q&A), 3-task session duration caps (40–60 min), and cognitive overload guardrails.', cat: 'Docs', tags: 'anna customer discovery interview uwise cambridge professor ukrainian founder 5-10-5 methodology pacing duration cognitive overload fatigue sunday live cohort h29 h8 h2 h10 h5 h17 h24 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-marianna-interview-v1.0.0.md', title: 'Customer Discovery Report: Marianna Interview', desc: 'Qualitative analysis of Marianna customer interview on Sunday AI Brain collaborative labs, practical workshops programme co-creation, and flipped classroom pre-session short AI video primers.', cat: 'Docs', tags: 'marianna customer discovery interview maria testing lead compliance ai brain sunday practical workshops programme flipped classroom short ai videos tool primers installation dependencies h17 h2 h10 h30 h8 h29 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-brian-interview-v1.2.0.md', title: 'Customer Discovery Report: Brian Interview v1.2', desc: 'Qualitative analysis of Brian customer discovery interview on delegation-over-DIY buyer mode ("get a mortgage and delegate") and the core message needing to give hope and possibility.', cat: 'Docs', tags: 'brian customer discovery interview delegation diy mortgage delegate hope possibility messaging house build service learning h1 h24 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-brian-interview-v1.1.0.md', title: 'Customer Discovery Report: Brian Interview v1.1 (Historical)', desc: 'Qualitative analysis of Brian customer discovery interview on India and US timezone 1-1 coordination, study slot scarcity as forcing function, and failure-triggered course enrollment.', cat: 'Docs', tags: 'brian customer discovery interview timezone india usa timezone coordination 1-1 slots scarcity study timeline failure triggered post failure exam score rescue retake h5 h8 h24 h25 h29 h30 h1 h3 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-brian-interview-v1.0.0.md', title: 'Customer Discovery Report: Brian Interview (Historical)', desc: 'Qualitative analysis of Brian customer interview on skills paying bills, complex Kubernetes / CI-CD depth, reducing disposability, and client guide demand.', cat: 'Docs', tags: 'brian customer discovery interview skills pay bills kubernetes cicd disposability client guide rules fde contractor h30 h1 h25 h24 h12 h29 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-tomiwa-interview-v1.1.0.md', title: 'Customer Discovery Report: Tomiwa Interview v1.1', desc: 'Qualitative analysis of Tomiwa interview on clearing Claude Associate in 2 days, 1-month prep for Architect in September, skipping Developer, contractor upskilling ROI, 5-person AI team compression, and 2-year obsolescence window.', cat: 'Docs', tags: 'tomiwa customer discovery interview claude associate claude architect certification ladder bifurcation hands on contractor roi workforce shift fde 5 person team 2 year window h25 h1 h8 h21 h24 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-rakesh-interview-v1.0.0.md', title: 'Customer Discovery Report: Rakesh Interview', desc: 'Qualitative analysis of Rakesh interview on rising UK Employer National Insurance, permanent employment overhead inflation, and accelerating contractor / FDE demand.', cat: 'Docs', tags: 'rakesh customer discovery interview national insurance employment overhead taxes contractors fde ir35 h30 h12 h24 h1 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-apo-interview-v1.0.0.md', title: 'Customer Discovery Report: Apo Interview', desc: 'Qualitative analysis of Apo customer interview on business revenue uplift over paper credentials, Amazon FBA automation with Claude, and eliminating 100-tab noise.', cat: 'Docs', tags: 'apo customer discovery interview amazon fba e-commerce business revenue automation 100 tabs noise signal h1 h25 h29 h30 report' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-baran-g-interview-v1.0.0.md', title: 'Customer Discovery Report: Baran G Interview', desc: 'Qualitative analysis of Baran G customer interview on tabular AI agent automation, Excel data processing, time scarcity, and presentation outputs.', cat: 'Docs', tags: 'baran g customer discovery interview tabular excel agents time pressure emotional drivers h24 h17 h30 report' },
        { url: '5_Symbols/product/skool-new-joiner-welcome-and-faq.html', title: 'New Joiner Welcome Message & FAQ Guide', desc: 'Copy-paste founder welcome message template, 4-step new joiner roadmap, and comprehensive FAQ explaining $0 cost start, no coding background required, and self-learning to AI certification.', cat: 'Product', tags: 'skool new joiner welcome message template faq non technical zero cost start no coding required self learning ai tools get certified claude architect forward deployed engineer h5 h8 h29 h30' },
        { url: '5_Symbols/product/skool-audience-emails-and-event-triggers.html', title: 'Skool Audience Emails & Automated Event Triggers', desc: 'Real-world Skool transactional event reminder emails, 24h Sunday call alerts, member directory administration, and VIP tier settings.', cat: 'Product', tags: 'skool audience emails automated event reminder triggers sunday cohort session member settings vip tier notification timezone delivery pilot h5 h8 h29 h30' },
        { url: '5_Symbols/growth/community-building-score.html', title: 'Community Building & Business Model Confidence Score', desc: 'Detailed architectural connection between Skool community building, lecture-to-party pivot, 10 true regulars, and the numeric confidence score.', cat: 'Growth', tags: 'community building business model confidence score skool freemium peek sit in share screen lecture party listen speak 10 true regulars anti spam level 2 posting onboarding venture cafe cambridge triton square contractor fde h5 h8 h9 h20 h29 h30' },
        { url: '5_Symbols/growth/turn-community-to-movement.html', title: 'Turn Community to Movement: From Audience to Autonomous Alliance', desc: 'Strategic blueprint to evolve passive Skool members and YouTube lurkers into an active Forward Deployed Engineer contractor alliance co-bidding on enterprise contracts.', cat: 'Growth', tags: 'turn community to movement alliance fde forward deployed engineer contractor 10 true regulars autonomous leadership co bidding enterprise tender sunday live screen share derek sivers first follower h30 h29 h5 h8 h11' },
        { url: '5_Symbols/cd/cohort-session-11-analysis.html', title: 'AI Cohort Session 11 Analysis: Edge Erosion & the Token Trap', desc: 'Customer discovery with returning members Bora and Marianna: AI trading token-trap corroboration, collaborative course-review tool UX feedback, no new prospect or revenue signal.', cat: 'Discovery', tags: 'cohort session 11 simulation customer discovery bora marianna token trap ai trading polymarket edge fees course production canva skool feedback tool simplicity sude module transition h2 h24 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/cohort-session-11-analysis-v1.0.0.md', title: 'Cohort Session 11 Analysis Report v1.0.0', desc: 'Versioned markdown report of Session 11: Bora AI trading token-trap frustration, Marianna value-perception and course-tool simplicity feedback.', cat: 'Docs', tags: 'cohort session 11 report bora marianna token trap course tool simplicity h2 h24 h29 h30' },
        { url: '5_Symbols/cd/cohort-session-10-analysis.html', title: 'AI Cohort Session 10 Analysis: Follow the Money', desc: 'Customer discovery with Mariana and Chidi: faceless shorts lifting Skool joins, B2C to B2B placement still unoperationalized, partner payroll gate, simplicity, next Sunday topic is how we make money.', cat: 'Discovery', tags: 'cohort session 10 simulation customer discovery follow the money b2c2b chidi mariana faceless shorts skool partner payroll capgemini ibm c prime deloitte chamber triton square h4 h5 h12 h22 h24 h29 h30' },
        { url: '5_Symbols/cd/cohort-session-9-analysis.html', title: 'AI Cohort Session 9 Analysis: Schedule & Pedagogical Overhaul', desc: 'Customer discovery analysis with Mariana, Brian & Anna: 60-min cap, 10-10-15 structure, 3-tier preset projects, and VIP 1-on-1 calendar slots.', cat: 'Discovery', tags: 'cohort session 9 simulation customer discovery schedule overhaul 60 min cap 10 10 15 structure preset projects foundational intermediate architect vip 1-on-1 anna mariana brian uwise cambridge togaf h5 h8 h24 h29 h30' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/cohort-session-10-analysis-v1.0.0.md', title: 'Cohort Session 10 Analysis Report v1.0.0', desc: 'Versioned markdown report of Session 10: 5x shorts retention, ~30 Skool joins, Chidi Uber-license money path, Mariana simplicity and Chamber networking.', cat: 'Docs', tags: 'cohort session 10 report chidi mariana b2b payroll simplicity shorts h12 h22 h30' },
        { url: '5_Symbols/cd/cohort-session-8-analysis.html', title: 'AI Cohort Session 8 Deep-Dive Analysis', desc: 'Customer discovery, lecture-to-party pivot, 100k-file Second Brain hybrid retrieval, autonomous prediction trading, and contractor financials.', cat: 'Discovery', tags: 'cohort session 8 simulation customer discovery second brain para grep qdrant neo4j postgres polymarket kalshi hermes telegram cloudflare zero trust contractor h5 h8 h20 h26 h29 h30' },
        { url: '5_Symbols/growth/lead-qualification.html', title: 'Dedicated Lead Qualification Engine & Candidate Scorecard', desc: 'Interactive candidate qualification scorecard, multi-channel triage rubrics (Skool, LinkedIn, YouTube, Enterprise), disqualification playbooks, and automated pipeline routing.', cat: 'Growth', tags: 'lead qualification dedicated candidate scorecard interactive assessment scoring matrix bant champ hormozi anti admittance skool membership intake triage disqualification playbooks fde contractor screening vip fast track jamal brian tomiwa cheuk h5 h8 h24 h29 h30' },
        { url: '5_Symbols/growth/lead-qualification-system.html', title: 'Lead Qualification & Anti-Admittance System (Hormozi Funnel)', desc: 'Filtering out low-commitment spectators before they enter Skool, creating value through scarcity and strict admittance criteria.', cat: 'Growth', tags: 'lead qualification anti admittance hormozi funnel gatekeeping skool membership screening true regulars h5 h30' },
        { url: '5_Symbols/growth/truth-in-marketing-evidence.html', title: 'Truth in Marketing: What Data We Promote vs. Protect', desc: 'Radical transparency on what data members put in, what outputs they take out, and what verified empirical truth we promote publicly while protecting privacy.', cat: 'Growth', tags: 'truth in marketing empirical data input output promote protect privacy anonymization b b. credly passes h5 h8 h29 h30' },
        { url: '5_Symbols/growth/free-youtube-jab-jab-package.html', title: 'Free YouTube Course: Jab, Jab, Left Hook & Roadmap Package', desc: 'Releasing 100% of course content free on YouTube one-by-one, using the roadmap and Skool community as the Left Hook package to shatter perceived value limits.', cat: 'Growth', tags: 'free youtube course jab jab left hook roadmap packaging perceived value garyvee hormozi skool community h2 h5 h10 h30' },
        { url: '5_Symbols/product/skool-gamification-levels.html', title: 'Skool Gamification Levels & Level 8/9 Delivery Pilot Graduation', desc: 'Scarcity and gamification architecture: only select few who complete roadmap reach Level 8 Delivery Pilot, and Level 9 alumni bring new engineers into the ecosystem.', cat: 'Business Model', tags: 'skool gamification levels level 8 delivery pilot level 9 alumni mentor viral growth referrals maot h5 h8 h20 h30' },
        { url: '5_Symbols/product/skool-levels-sop.html', title: 'SOP: Setting Up & Managing Levels in Skool', desc: 'Standard Operating Procedure for group administrators: custom level names, course gating, plugin permissions, and quarterly maintenance review schedule.', cat: 'Product', tags: 'skool sop standard operating procedure levels setup managing course gating level unlock plugins chat posting quarterly review h5 h8 h30' },
        { url: '5_Symbols/growth/free-educational-content-strategy.html', title: 'Free Educational Content Strategy', desc: 'Promote open-source platform code on GitHub and animated tutorials on YouTube using Google Flow and custom AI voiceovers with zero financial cash burn.', cat: 'Growth', tags: 'free educational content github youtube open source google flow ai voiceover zero cash burn sweat equity h2 h10' },
        { url: '5_Symbols/growth/skool-break-even.html', title: 'Skool Break-Even & Pricing Evolution', desc: 'Financial cost recovery model for Skool $99/mo fixed fee across preview and cohort tiers, plus the milestone gate to transition pricing to $99/mo.', cat: 'Growth', tags: 'skool break even cost recovery unit economics milestone 99 month transition pricing freemium h5 h9' },
        { url: '5_Symbols/strategy/multi-platform-workflow.html', title: 'Multi-Platform Workflow & Customer Journey', desc: 'Connecting Google services, GitHub codebase, YouTube traffic engine, and Skool community into an end-to-end customer journey.', cat: 'Strategy', tags: 'multi platform workflow customer journey google flow github youtube skool orchestration pipeline h5 h30' },
        { url: '5_Symbols/strategy/student-success.html', title: 'Student Success & Tangible Outcomes', desc: 'Tracking core engineering outcomes: Claude Architect pass rates, £500–£1,000/day contractor placements, GitHub portfolios, and recruiter conversions.', cat: 'Strategy', tags: 'student success tangible outcomes cert pass rate contractor daily rate github proof of work recruiter placement retention h8 h30' },
        { url: '5_Symbols/strategy/success-stories.html', title: 'Success Stories & Career Transformations', desc: 'Real member proof (Sude, Marianna, Charles) getting certified and landing high-paying jobs as an organic marketing growth engine.', cat: 'Strategy', tags: 'success stories case studies sude marianna charles career transformation job offer marketing proof viral loop contractor certification h5 h8 h20 h30' },
        { url: '5_Symbols/strategy/enterprise-partnerships.html', title: 'Enterprise Partnerships & B2B Expansion', desc: 'Leveraging audience scale and student success stories to secure bulk corporate training contracts and high-value developer brand sponsorships.', cat: 'Strategy', tags: 'enterprise partnerships b2b expansion corporate training brand sponsorships partner network anthropic cambridge marianna h12 h17 h18' },
        { url: '5_Symbols/growth/platform-relationships-and-payments.html', title: 'Platform Ecosystem & Payment Settlement Architecture', desc: 'Detailed roles of YouTube, LinkedIn, and Skool in the acquisition-delivery funnel, and how Delivery Pilot settles all member and cohort payments via Stripe.', cat: 'Growth', tags: 'platform relationships payments organization delivery pilot youtube linkedin skool stripe settlement merchant banking h4 h5 h7 h12 h30' },
        { url: '5_Symbols/growth/future-sponsors.html', title: 'Future Sponsors & Strategic Sponsorship Roadmap', desc: 'Stage-gated sponsorship strategy for Stage 3/4 covering AI developer tooling, cloud providers, recruiter placements, and ethical guardrails.', cat: 'Growth', tags: 'future sponsors monetization sponsorships stage 3 4 brand partners cursor anthropic cloud recruiter placements advertising h13 h16' },
        { url: '5_Symbols/growth/glossary-short-pipeline.html', title: '1-Hour Train Glossary Pipeline', desc: 'Printable A4: Term → Gemini → Flow → Canva → Post. One commute hour per common-language library Short.', cat: 'Growth', tags: 'pipeline gemini flow canva train glossary short print memorize h2 h4 h28' },
        { url: '5_Symbols/growth/animation-shorts-pipeline.html', title: 'Animation Shorts Pipeline & Tools', desc: 'Measured 2.5h studio SOP: per-video GitHub repo, Jules + Pages, Gemini, Google Flow, Canva, ElevenLabs, YouTube Studio. Current workspace aug-video-animation-6-core-message.', cat: 'Growth', tags: 'animation shorts pipeline tools timelines jules github pages google flow canva elevenlabs youtube studio aug-video-animation-6 core message h2 h4 h10 h28 h29' },
        { url: '5_Symbols/growth/content-format.html', title: 'Content Format: Short vs Long Form', desc: 'Where animated videos, workshops, and course-based videos live on YouTube, LinkedIn, and Skool — with the rationale for each.', cat: 'Growth', tags: 'short form long form youtube shorts linkedin skool animated workshop course format placement' },
        { url: '5_Symbols/growth/sales-marketing-roadmap.html', title: 'Sales & Marketing Roadmap', desc: 'Maps the 7-cohort Skool curriculum sequence (Foundations through Second Brain) to funnel stages, offers, and multi-cert expansion.', cat: 'Growth', tags: 'sales marketing roadmap skool cohorts curriculum funnel sequence forward deployed engineering second brain' },
        { url: '5_Symbols/strategy/practice-exams-gap.html', title: 'Practice Exam & Question Bank Gap', desc: 'Analysis of the critical product gap (lack of blueprint-mapped practice exams) and mitigation roadmap.', cat: 'Strategy', tags: 'practice exams question banks mock test blueprint validation gap risk' },
        { url: '5_Symbols/execution/4dx-execution-crisis.html', title: 'The Execution Crisis Overview', desc: '4DX overview hub mapping whirlwind vs strategic goals.', cat: 'Execution', tags: '4dx execution crisis whirlwind strategy roadmap overview' },
        { url: '5_Symbols/product/skool-lms-integration.html', title: 'Skool LMS & Community Integration', desc: 'Rationale, stage-by-stage playbook, and risks of utilizing Skool as the off-the-shelf LMS/community platform.', cat: 'Business Model', tags: 'skool lms platform community tools validation member cohort' },
        { url: '5_Symbols/product/skool-vs-youtube.html', title: 'Skool vs. YouTube Course Delivery', desc: 'Comparison of Skool vs. YouTube for course delivery, highlighting structured community learning vs. open media platforms.', cat: 'Business Model', tags: 'skool youtube platform comparison classroom community monetization channels' },
        { url: '5_Symbols/product/youtube-skool-handoff.html', title: 'YouTube / LinkedIn → Skool Audience Handoff', desc: 'Fixed order: YouTube and LinkedIn acquire; CTAs hand off; Skool delivers Classroom, forum, calendar, and billing as Stage 2 only.', cat: 'Business Model', tags: 'youtube skool handoff acquisition delivery linkedin order funnel stage 2 lms' },
        { url: '5_Symbols/product/skool-posting-sanity-check.html', title: 'Skool Founder Posting Sanity Check', desc: 'Verdict on founder-only board posting and Classroom build: right for Stage 2 if paired with warm invites; board is not acquisition.', cat: 'Business Model', tags: 'skool posting sanity check founder community board invite warm cohort stage 2' },
        { url: '5_Symbols/product/skool-static-posts.html', title: 'Skool Static Posts & Anti-Spam (Living Hubs)', desc: 'Operational guidelines and copy-paste rewrites for Skool static anchor posts, append-only comment streams, and community resource curation.', cat: 'Business Model', tags: 'skool static posts living hubs anti-spam comments stream curation great resources self learning rakesh h5 h8 h29 h30' },
        { url: '5_Symbols/product/skool-workshop-upload.html', title: '2-Hour Workshop Upload Sanity Check', desc: 'Upload the Sunday 2-hour workshop to Skool Classroom as the replay archive, not the course, and never as a public YouTube video.', cat: 'Business Model', tags: 'skool workshop upload replay classroom 2 hour sunday recording timestamps h5 h10' },
        { url: '5_Symbols/product/skool-founding-members.html', title: 'Skool Steps & Founding Members', desc: 'Skool community-course checklist (9 steps) with Marianna, Sude, and B. named as the first 3 founding members.', cat: 'Business Model', tags: 'skool founding members marianna sude b b. first 3 community course steps 10 true regulars' },
        { url: '5_Symbols/product/skool-4c.html', title: '4C — Cause, Culture, Container, Calls', desc: 'Community architecture map: Cause (Delivery Pilot contractor path), Culture (golden rules / listen), Container (Skool LMS), Calls (Sunday + Monday VIP). Relates existing pages; not a new product.', cat: 'Business Model', tags: '4c cause culture container calls skool community sunday live golden rules lms delivery pilot h5 h8 h29 h30' },
        { url: '5_Symbols/product/skool-community-golden-rules.html', title: 'Golden Rules of Community Building', desc: 'Skool\'s 3 golden rules — don\'t lecture, build friendships, curate culture — mapped onto Delivery Pilot as the playbook from founding members to 10 true regulars.', cat: 'Business Model', tags: 'skool golden rules community building party lecture friendships culture vase founding members h8' },
        { url: '5_Symbols/product/skool-10-true-regulars.html', title: '10 True Regulars in Skool', desc: 'Stage 2 community milestone: ten people who post or attend Sunday without a founder poke. Rationale, counting rules, and why signups are not regulars.', cat: 'Business Model', tags: 'skool 10 true regulars milestone community engagement h8 founding members step 5' },
        { url: '5_Symbols/product/free-vip.html', title: 'Free VIP Status: Founder Pledge & Entitlement Logic', desc: 'Founder Rifat Erdem Sahin beard growth pledge until $10k real value delivered. First 3 members auto get VIP (Marianna, Sude, B.), first 10 true audience earn VIP.', cat: 'Business Model', tags: 'free vip founder promise pledge beard 10000 real value first 3 members marianna sude b 10 true audience regulars entitlement logic h5 h8 h9 h30' },
        { url: '5_Symbols/product/skool-delivery-pilot-offer.html', title: 'Delivery Pilot Offer — Peek · Sit In · Share Screen', desc: 'Live Freemium checkout (Standard $0 / Premium $1 / VIP $250/year) rewritten as Peek / Sit In / Share Screen. Preview the Sunday room before buying the live-share seat.', cat: 'Business Model', tags: 'skool delivery pilot offer peek sit in share screen hormozi tripwire cohort pricing freemium standard premium vip h5' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/skool-pricing-feedback-v1.0.0.md', title: 'Skool Pricing Feedback v1.0.0', desc: 'Founder-confirmed Freemium entitlements graded: keep $0 / $1 / $250, rename Standard / Premium / VIP, cap VIP 1:1.', cat: 'Docs', tags: 'skool pricing feedback freemium standard premium vip peek sit share h5' },
        { url: '5_Symbols/product/skool-about.html', title: 'Delivery Pilot About — Skool About copy', desc: 'Paste-ready About tab for skool.com/delivery-pilot-8938/about. Replaces the get-certified listing line. Maps each block to system pages.', cat: 'Business Model', tags: 'skool about delivery pilot listing description sunday practice room peek sit share h5' },
        { url: '5_Symbols/product/skool-about-promo-video-script.html', title: 'Skool About Promo Video Script & 8s Animations', desc: '64-second high-converting promotional video script and 8-second Roger Rabbit animation scenes designed to drive traffic and members to the Skool About page.', cat: 'Business Model', tags: 'skool about promo video script 8 seconds scene animations roger rabbit google flow teleprompter peek sit in share screen h5 h8 h29 h30' },
        { url: '5_Symbols/product/skool-discoverability-keywords.html', title: 'Discoverability Keywords — Skool Keywords config', desc: 'Recommended tags and keywords for Skool discoverability under group settings, categorized by intent and mapped to system pages.', cat: 'Business Model', tags: 'skool keywords discoverability tags search settings traffic acquisition organic h5 h7' },
        { url: '5_Symbols/product/skool-visibility.html', title: 'Skool Visibility — Private vs Public', desc: 'How to set Delivery Pilot visibility. Recommend Public: anyone can see inside, only members can post. Private hides the board and kills Discovery.', cat: 'Business Model', tags: 'skool visibility private public discoverability settings members post peek h5' },
        { url: '5_Symbols/product/skool-availability.html', title: 'Skool Availability Check', desc: 'Logged-out test of skool.com/delivery-pilot-8938. Confirms Public: HTTP 200, board readable, member count visible. Not a paid enrollment.', cat: 'Business Model', tags: 'skool availability public check test delivery-pilot-8938 h5' },
        { url: '5_Symbols/product/skool-live-join.html', title: 'How to Join the Sunday Skool Call', desc: 'Copy-paste invite: send the group URL first, not a /live/ link. Tuncer 2026-08-23 conversion friction (H5).', cat: 'Product', tags: 'skool live join sunday call whatsapp tuncer password signup h5 conversion' },
        { url: '5_Symbols/product/skool-similar-communities.html', title: 'Similar Skool Communities & Benchmarks', desc: 'Detailed analysis of Stephen G. Pope\'s AI Architects ($97/mo, 214 members) and competitor matrices for Stage 2 validation and pricing.', cat: 'Business Model', tags: 'skool similar communities benchmarks ai architects stephen pope 97 month pricing compare learn competitive h5 h8' },
        { url: '5_Symbols/product/grow-skool-traffic.html', title: 'Grow Your Skool Traffic', desc: 'Traffic generation framework covering social platforms, traditional channels, Skool discovery ranking, and 20% free vs 4% paid conversion benchmarks.', cat: 'Business Model', tags: 'skool traffic growth social youtube linkedin email conversion rates free 20 paid 4 discovery affiliate h5 h7' },
        { url: '5_Symbols/product/skool-monetization.html', title: 'How to Monetize Your Skool', desc: 'Synthesis of the 6 Skool business models (Free, Subscription, Freemium, Tiers, 1-Time, Custom) and 4 stages of community evolution ($1B/yr benchmark).', cat: 'Business Model', tags: 'skool monetization business models freemium subscription tiers pricing income evolution h5 h8 h9' },
        { url: '5_Symbols/product/skool-offer-ideas.html', title: 'What You Can Offer on Skool (Skool Games Inspiration)', desc: 'Catalog of 10 high-converting offer structures, modular blueprints, Sunday live hot-seats, and XP leaderboard unlockables inspired by Skool Games.', cat: 'Business Model', tags: 'skool offer ideas skool games inspiration gamification leaderboards levels modules bootcamp h1 h5 h8' },
        { url: '5_Symbols/product/member-bandwidth-guardrails.html', title: 'Member Bandwidth Guardrails — Anti-Overload Metric', desc: 'Curriculum guardrails capping member study load at 3 to 4 hours/week to prevent cognitive burnout and cancellation churn (Al Jack Law).', cat: 'Business Model', tags: 'member bandwidth guardrails student cognitive load time budget overload churn 3 hours week al jack h2 h8' },
        { url: '5_Symbols/product/skool-community-management.html', title: 'Skool Community Management — The Garden Playbook', desc: 'Operational garden framework: prune weeds (broken window theory), add water (new member care), daily 5-minute checklist, and zero-tolerance moderation.', cat: 'Business Model', tags: 'skool community management garden weeds water culture daily care moderation spam bullying broken windows h8 h29' },
        { url: '5_Symbols/product/skool-validation-speed-setup.html', title: 'Skool Validation Speed Setup — Exact Fix List', desc: 'Stage 2: messy Skool slows the two-launch $10k gate. Eight founder-owned setup fixes; refuse agency spend. H5, H8, H9.', cat: 'Business Model', tags: 'skool validation speed setup community messy incomplete 10k repeat gate about onboarding living hubs garden pass h5 h8 h9' },
        { url: '5_Symbols/product/community-rules-enforcement.html', title: 'Community Rules: Deletions, Bans & Suspensions Policy', desc: 'Comprehensive enforcement policy: when posts get deleted, when accounts are suspended (7-30 days), and zero-tolerance instant bans for harassment, scraping, and exam cheating.', cat: 'Business Model', tags: 'community rules deleted posts suspended banned moderation policy fast track bans appeals 3 strikes broken windows nda cheating h8 h29' },
        { url: '5_Symbols/product/skool-level-2-posting-restriction.html', title: 'Skool Level 2 Posting Restriction Milestone', desc: 'Admin setup, modal copy, and 5-point comment engagement gate to unlock standalone posting, filtering spam and nurturing 10 true regulars.', cat: 'Business Model', tags: 'skool level 2 posting restriction plugins settings 5 points comment likes anti-spam broken windows gamification leaderboards h5 h8 h29' },
        { url: '5_Symbols/product/skool-onboarding-checklist.html', title: 'Skool Onboarding Checklist & Welcome Milestone', desc: 'Admin setup and 3-step member activation widget (60s video, comment on post, download mobile app) driving Day-1 retention and Stage 3 customer creation.', cat: 'Business Model', tags: 'skool onboarding checklist welcome plugin 60s video comment mobile app download churn retention customer creation h5 h8 h13' },
        { url: '5_Symbols/product/skool-orientation-video-script.html', title: 'Skool Orientation Onboarding Video Script (8s Scenes)', desc: '64-second onboarding video script for Skool Welcome Plugin across 8 scenes (8s each) with Roger Rabbit animations, founder voiceover teleprompter, and interactive player.', cat: 'Business Model', tags: 'skool orientation video script onboarding roger rabbit animation 8 seconds scenes founder voice teleprompter welcome plugin h5 h8 h29 h30' },
        { url: '5_Symbols/product/member-onboarding.html', title: 'Member Onboarding & "What to Expect" Journey', desc: 'Master 5-step member onboarding journey, "What to Expect" orientation video blueprint, founder teleprompter script, and interactive progress checklist.', cat: 'Business Model', tags: 'member onboarding what to expect orientation video founder script 5 steps checklist delivery pilot skool second brain sunday live cohort claude cert contractor h5 h8 h29 h30' },
        { url: '5_Symbols/product/skool-manual-member-invites.html', title: 'Skool Manual Member Invites & Tier Assignment', desc: 'Admin playbook for sending direct email invitations and switching members to Premium or VIP tiers at $0 cost without Stripe friction.', cat: 'Business Model', tags: 'skool manual invites email settings invite members tier switch comp complimentary free upgrade founding members h5 h8 h30' },
        { url: '5_Symbols/product/skool-membership-questions.html', title: 'Skool Membership Questions & Customer Discovery Intake', desc: '4 AI knowledge pillars diagnostic plus open-ended customer discovery text box ("What do you hope to get out of the group?") on join intake.', cat: 'Discovery Process', tags: 'skool membership questions join intake customer discovery 4 ai pillars voc voice of customer hope to get out of group h3 h8 h24 h30' },
        { url: '5_Symbols/product/cohort-session-permissions.html', title: 'Cohort Session Permissions — Audience Collect Approval', desc: 'Recording consent collected on Skool join: Classroom replay yes, listen-only, or no record. Public YouTube never without a second named yes.', cat: 'Discovery Process', tags: 'cohort session permissions recording consent approval membership questions sunday replay skool classroom gdpr h5 h29' },
        { url: '5_Symbols/growth/linkedin-premium-decision.html', title: 'LinkedIn Premium Decision & Top Profile CTA', desc: 'Customer Creation task comparing Career (£14.99/mo), Business (£29.99/mo), and Sales Navigator Core (£79.99/mo) to market Skool link directly on LinkedIn profile header.', cat: 'Growth', tags: 'linkedin premium career business sales navigator cta profile marketing traffic stage 3 customer creation h5 h12 h13' },
        { url: '5_Symbols/growth/linkedin-vip-cowork.html', title: 'LinkedIn 30k Network Cap & Monday VIP Claude Cowork', desc: 'Strategy for managing LinkedIn 30,000 connection limit by only adding verified Skool members, plus Monday VIP Claude Cowork recruiter promotion over Delivery Pilot.', cat: 'Growth', tags: 'linkedin network 30000 30k connections cap mynetwork grow skool members buffer monday vip claude cowork recruiters delivery pilot h5 h12' },
        { url: '5_Symbols/growth/linkedin-stats.html', title: 'LinkedIn Page Analytics: Delivery Pilot Telemetry', desc: 'Weekly telemetry (8/9/2026 - 8/15/2026) for Delivery Pilot company page: 0 visitors, 0 impressions, 0 updates, -1 net follower, and 4-step organic activation playbook.', cat: 'Growth', tags: 'linkedin stats page analytics delivery pilot weekly impressions visitors updates followers telemetry company page erdem sahin h5 h7 h30' },
        { url: '5_Symbols/product/deliverypilot-net.html', title: 'deliverypilot.net — Forward Deployed Engineer Accelerator', desc: 'Official web portal blueprint, 4-stage FDE roadmap, 3-tier offer ladder (Peek $0 / Sit In $1 / VIP $250), and 15-min VIP phone call sales playbook.', cat: 'Business Model', tags: 'deliverypilot deliverypilot.net portal forward deployed engineer fde contractor roadmap 4 stages vip phone call sales playbook skool peek sit in share screen h5 h8 h30' },
        { url: '5_Symbols/product/community-timeline-roadmap.html', title: 'Community Timeline & Roadmap — From Cert Seeker to Vetted Delivery Pilot', desc: 'Detailed community timeline mapping both the rapid certification graduate exit and the elite Delivery Pilot secret society accession into deliverypilot.net backend.', cat: 'Business Model', tags: 'community timeline roadmap certification exit delivery pilot secret society backend memory cards mock exams tenders contract rate h5 h8 h20 h30' },
        { url: '5_Symbols/growth/linkedin-newsletter.html', title: 'LinkedIn Newsletter: Skool & Community Blueprint', desc: 'Comprehensive LinkedIn newsletter editorial blueprint and article template introducing Skool and the Delivery Pilot community.', cat: 'Growth', tags: 'linkedin newsletter editorial skool community delivery pilot article fde contractors cloud claude certification h5 h30' },
        { url: '5_Symbols/growth/linkedin-saturday-invites.html', title: 'Saturday LinkedIn Cohort Invitations (8 Weeks)', desc: 'Copy-ready Saturday LinkedIn invitations for the next 8 Sunday 13:30–14:30 UK labs (5 Sep–24 Oct 2026), each with unique copy and a unique visual. Dated headers, never Today.', cat: 'Growth', tags: 'linkedin saturday invitations cohort sunday 1330 uk swipe file copy paste visuals september october 2026 h5 h4 h29 skool live' },
        { url: '5_Symbols/growth/skool-affiliate-roadmap.html', title: 'Skool Affiliate Timeline & Milestone Roadmap', desc: '4-stage activation roadmap and unit economics for launching the Skool affiliate program, gated behind the G3 $10,000 revenue milestone.', cat: 'Growth', tags: 'skool affiliate referral timeline milestone roadmap commission unit economics stage gates h5 h8 h9' },
        { url: '5_Symbols/growth/skool-churn-retention.html', title: 'Reducing Churn & Maximizing Retention', desc: 'Tactical churn reduction framework covering leaky bucket dynamics, <5% retention benchmarks, 30-day cohort curves, and 5 tactical retention levers.', cat: 'Growth', tags: 'skool churn retention leaky bucket cohort curves onboarding ritual peer ties gamification h2 h8 h29' },
        { url: '5_Symbols/growth/skool-common-patterns.html', title: 'Common Retention Patterns (Nick Saraev, Evelyn, Al Jack)', desc: 'The 6 battle-tested creator retention archetypes: daily care, lower-tier downsells, content deletion, weekly calls, annual discounts, and 1-on-1 culture.', cat: 'Growth', tags: 'skool common patterns retention nick saraev evelyn skate iq al jack annual discount downsell 1on1 culture h2 h5 h8' },
        { url: '5_Symbols/growth/reverse-response-marketing.html', title: 'Reverse Response Marketing', desc: 'A three-step framework for viral marketing through reverse engineering and controversial second brain insights.', cat: 'Growth', tags: 'reverse response marketing strategy viral controversial second brain high-performing posts production skills' },
        { url: '5_Symbols/growth/instagram-marketing-pipeline.html', title: 'Similar Marketing Pipelines: Instagram AI Education Reel', desc: 'Deconstruction of Instagram technical micro-learning pipelines (ColPali Multimodal RAG reel shared by Mehmet) and full-funnel conversion mechanics.', cat: 'Growth', tags: 'instagram marketing pipeline similar educational reel colpali multimodal rag mehmet second brain aug-video-animation-2 short form h2 h3 h10 h28' },
        { url: '5_Symbols/growth/roger-rabbit-animation.html', title: 'Roger Rabbit Animation Style', desc: 'Using mixed-reality Roger Rabbit style animations as our signature format to test the market.', cat: 'Growth', tags: 'roger rabbit animation mixed reality style signature format reverse response marketing test market' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/skool-availability-v1.0.0.md', title: 'Skool Availability v1.0.0', desc: 'First logged-out run: PASS 11/11 gates, Public, 11 members, 14 posts, Sude non-founder thread visible.', cat: 'Docs', tags: 'skool availability report public members posts h5' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.8.0.md', title: 'Exam Prep & Student Behavior v1.8.0', desc: 'Cheuk (National Grid) cannot self-enroll in Claude certifications; only enterprise partners have access; two partner companies enroll people.', cat: 'Docs', tags: 'cheuk national grid enrollment block partner gated f12 h1 h12 exam access' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.7.0.md', title: 'Exam Prep & Student Behavior v1.7.0', desc: 'Adds Bora Session 8 follow-up discovery: session stacking cognitive fatigue, vacation/noise constraints, boat cruise, and mid-week async course binge study.', cat: 'Docs', tags: 'bora customer discovery session 8 fatigue stacked sessions vacation boat cruise async binge study exam prep h5 h8 h20 h26 h29' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/acidity-check-report-v1.4.0.md', title: 'Acidity Check Report v1.4.0', desc: 'F12 moves to partially addressed: Cheuk could not self-enroll; two partner companies mitigate by seating candidates.', cat: 'Docs', tags: 'acidity f12 cheuk partner enrollment partially addressed' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/exam-prep-market-and-student-behavior-v1.6.0.md', title: 'Exam Prep & Student Behavior v1.6.0', desc: 'Adds Mehmet: immigrant vetting is weak, old talent checks fail, proctored certs rise in institutional and government MSP hires.', cat: 'Docs', tags: 'mehmet immigrant vetting msp government proctored certification institutional h1 h12 h25' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/score-fluctuation-analysis-v1.0.0.md', title: 'Score Fluctuation Analysis v1.0.0', desc: 'Detailed explanation of why the confidence score fluctuates (up to 46, down to 43) due to Git commit status (uncommitted work deductions).', cat: 'Docs', tags: 'score fluctuation analysis confidence report git commit status uncommitted work' },
        { url: '5_Symbols/strategy/claude-partner-strategy.html', title: 'Claude Partner Strategy', desc: 'Strategic analysis of when and why to become a Claude Partner, mapping active partner benefits to customer development stages.', cat: 'Strategy', tags: 'claude partner cpn network services select benefits licensing credentials' },
        { url: '5_Symbols/execution/4dx-discipline-1.html', title: 'Discipline 1: Focus on WIG', desc: 'Narrowing focus to 1-2 Wildly Important Goals to protect bandwidth.', cat: 'Execution', tags: '4dx execution focus wildly important goal wig baseline formula' },
        { url: '5_Symbols/execution/4dx-discipline-2.html', title: 'Discipline 2: Act on Lead Measures', desc: 'Leveraging predictive, influenceable lead measures instead of lag measures.', cat: 'Execution', tags: '4dx execution leverage lead lag measure metrics predictive influenceable' },
        { url: '5_Symbols/execution/4dx-discipline-3.html', title: 'Discipline 3: Keep Scoreboard', desc: 'Visual scoreboard passing the 5-second rule of winning or losing.', cat: 'Execution', tags: '4dx execution visibility visual scoreboard winning losing 5 second rule' },
        { url: '5_Symbols/execution/4dx-discipline-4.html', title: 'Discipline 4: Create Cadence of Accountability', desc: 'Establishing weekly self-audit WIG meetings and commitment rhythm.', cat: 'Execution', tags: '4dx execution rhythm weekly meeting commitments cadence self audit roadmap' },
        { url: '5_Symbols/execution/eos-traction-alignment.html', title: 'EOS Traction Alignment (Gino Wickman)', desc: 'Organizational Checkup 49/100 against 272 pages; V/TO, Rocks, Scorecard, Level 10, Accountability Chart for a solo founder.', cat: 'Execution', tags: 'eos traction gino wickman vto rocks scorecard level 10 ids accountability chart checkup h23' },
        { url: '5_Symbols/toolbox/markdown_renderer.html?src=7_Testing_Known/reports/customer-discovery-ai-common-language-library-short-v1.0.0.md', title: 'AI Common Language Library Short (Marianna + Meg)', desc: 'Shipped tokenization glossary short KVKJRdkH-B8: 30 views, 4 likes, 46s, 1h train Gemini Flow Canva. H28 In Testing.', cat: 'Docs', tags: 'marianna meg glossary tokenization youtube short h28 h2 h29 common language library' },
        { url: '5_Symbols/hypotheses/hyp-h23.html', title: 'H23: 4DX Weekly Accountable Rhythm', desc: 'Hypothesis detailing premises and conclusion of execution cadence.', cat: 'Strategy', tags: 'hypothesis h23 4dx rhythm weekly commitment self audit' },
        { url: '5_Symbols/bmc/bmc-capital-relationships.html', title: 'Capital Relationships', desc: 'Analyzing Constant Capital (tools), Variable Capital (labor), and Marxian surplus in the ecosystem.', cat: 'Business Model', tags: 'capital infrastructure tools marx marxian constant variable relationships' },
        { url: '5_Symbols/bmc/surplus-value.html', title: 'Surplus Value Creation', desc: 'Explaining how surplus value is generated from intellectual labor and infinite digital reproducibility.', cat: 'Business Model', tags: 'surplus value marx labor reproduction cost profit value' },
        { url: '5_Symbols/growth/organic-growth.html', title: 'Organic Growth Strategy', desc: 'Acquisition flywheels, YouTube search loops, and LinkedIn certification viral sharing.', cat: 'Growth', tags: 'organic growth strategy marketing viral loops linkedin search acquisition' },
        { url: '5_Symbols/dashboard/latest-pages.html', title: 'Latest Created & Updated Pages', desc: 'Dashboard tracking recently created and updated pages, sortable by dates.', cat: 'Dashboard', tags: 'latest created updated pages dates calendar sorting index' },
        { url: '5_Symbols/dashboard/sitemap.html', title: 'Site Map', desc: 'Every page on the site, searchable, with Logical (by section) and A-Z sort modes, built live from this same search index.', cat: 'Dashboard', tags: 'sitemap site map search sort az alphabetical logical directory all pages index' },
        { url: '5_Symbols/product/resources.html', title: 'External Resources Directory', desc: 'Centralized directory of external Canva design boards, Skool community links, newsletters, and exam resources.', cat: 'Product', tags: 'external resources directory canva youtube banner skool newsletter tools links' },
        { url: 'index.html', title: 'Customer Development Hub', desc: 'Home hub mapping all stages, business validation frameworks, and milestones.', cat: 'Hub', tags: 'home dashboard main index' },
        { url: '5_Symbols/cd/cd-interview-guide.html', title: 'Customer Discovery Interview Guide', desc: 'Playbook of open-ended pains/gains questions, past behavior stories, and listening guidelines.', cat: 'Process', tags: 'interview questions open ended pains gains guide' },
        { url: '5_Symbols/cd/cd-watering-holes.html', title: 'Customer Watering Holes & Outreach', desc: 'Outreach blueprint mapping Triton Square, Venture Coffee meetups, and cohorts with ready-to-use scripts.', cat: 'Process', tags: 'watering holes triton square venture coffee cohorts scripts outreach slack dms' },
        { url: '5_Symbols/cd/cd-interview-recording.html', title: 'Interview Recording Workspace', desc: 'Qualitative interview recording tool with multi-select hypothesis mapping (H1–H30), markdown file download, and shared cookie notes sync.', cat: 'Process', tags: 'interview log recording tracker multi select hypotheses download notes cookie' },
        { url: '5_Symbols/cd/cd-interview-pdf.html', title: '1-Page A4 Interview PDF Generator', desc: 'Single-page A4 PDF print layout, candidate interview selector, and export tool for qualitative Customer Discovery records.', cat: 'Process', tags: 'interview pdf a4 single page print export baran apo cheuk youtube' },
        { url: '5_Symbols/cd/archived-interview-transcripts.html', title: 'Archived Interview Transcripts', desc: 'Detailed qualitative interview notes and transcript archives from customer discovery sessions.', cat: 'Process', tags: 'interview transcript archived notes sude charles marianna' },
        { url: '5_Symbols/stages/stage-scoring-roadmap.html', title: 'Customer Development Stage Scores & Roadmap', desc: 'Comprehensive stage-by-stage scoring (Discovery 85, Validation 45, Creation 15, Building 05), current position marker, and master execution roadmap.', cat: 'Stage', tags: 'stage score scoring roadmap stages discovery validation creation company building status compass' },
        { url: '5_Symbols/stages/stage-customer-discovery.html', title: '1. Customer Discovery Stage', desc: 'First phase of customer development focused on problem-solution fit and testing core customer pain points.', cat: 'Stage', tags: 'problem solution mvp validation first' },
        { url: '5_Symbols/stages/stage-customer-validation.html', title: '2. Customer Validation Stage', desc: 'Second phase to build a repeatable, scalable sales blueprint and verify product-market fit.', cat: 'Stage', tags: 'sales roadmap pricing validation product market' },
        { url: '5_Symbols/stages/stage-customer-creation.html', title: '3. Customer Creation Stage', desc: 'Third phase to drive demand, acquire users at scale, and verify retention triggers.', cat: 'Stage', tags: 'demand growth viral acquisition' },
        { url: '5_Symbols/stages/stage-company-building.html', title: '4. Company Building Stage', desc: 'Final phase to transition from startup to structured department execution and scaling.', cat: 'Stage', tags: 'scale operations structure department team' },
        { url: '5_Symbols/cd/cd-process.html', title: 'Discovery Process Overview', desc: 'Detailed overview of the 4 steps of Customer Discovery (State, Test, Validate, Exit).', cat: 'Process', tags: 'steps overview summary outline' },
        { url: '5_Symbols/cd/cd-hypotheses.html', title: 'Phase 1: State Hypotheses', desc: 'Defining the core business canvas assumptions and developer pain points.', cat: 'Process', tags: 'assumptions developers canvas' },
        { url: '5_Symbols/cd/cd-hyp-product.html', title: 'Product Hypothesis', desc: 'Hypothesis testing features, pricing, and visual delivery model for the training video assets.', cat: 'Process', tags: 'features pricing video assets' },
        { url: '5_Symbols/cd/cd-hyp-customer-problem.html', title: 'Customer & Problem Hypothesis', desc: 'Understanding certification stress, study timelines, and visual learning needs.', cat: 'Process', tags: 'stress study timeline needs' },
        { url: '5_Symbols/cd/cd-hyp-distribution-pricing.html', title: 'Distribution & Pricing Hypothesis', desc: 'Hypotheses on YouTube memberships, $10/mo mock prep access, and cohort revenue metrics.', cat: 'Process', tags: 'youtube membership subscription cost cohort' },
        { url: '5_Symbols/cd/cd-hyp-demand-creation.html', title: 'Demand Creation Hypothesis', desc: 'Assumptions about organic YouTube search, SEO search terms, and viral watch-loops.', cat: 'Process', tags: 'seo search loops youtube traffic' },
        { url: '5_Symbols/cd/cd-hyp-market-type.html', title: 'Market Type Hypothesis', desc: 'Positioning the helper in an existing exam prep market with a resegmented focus on rich animations.', cat: 'Process', tags: 'positioning market segmentation animation' },
        { url: '5_Symbols/cd/cd-hyp-competitive.html', title: 'Competitive Hypothesis', desc: 'Analyzing Udemy courses, cloud providers\' official prep, and our unique visual edge.', cat: 'Process', tags: 'udemy competitors cloud official visual edge' },
        { url: '5_Symbols/cd/cd-test-problem.html', title: 'Phase 2: Test Problem Hypothesis', desc: 'Engaging early adopters, launching surveys, and running problem interviews.', cat: 'Process', tags: 'surveys interviews feedback adopters' },
        { url: '5_Symbols/cd/cd-tp-first-contacts.html', title: 'First Contacts & Outreach', desc: 'Strategy for reaching out to developers, students, and certification candidates.', cat: 'Process', tags: 'outreach developer groups email' },
        { url: '5_Symbols/cd/cd-tp-problem-presentation.html', title: 'Problem Presentation Guide', desc: 'Framework for pitching the identified developer pain points during discovery calls.', cat: 'Process', tags: 'pitch presentation discovery calls' },
        { url: '5_Symbols/cd/cd-tp-customer-understanding.html', title: 'Customer Understanding Deep Dive', desc: 'Analyzing target user behaviors, motivations, and pain points in software certifications.', cat: 'Process', tags: 'behaviors motivations certification' },
        { url: '5_Symbols/cd/cd-tp-market-knowledge.html', title: 'Market Knowledge Synthesis', desc: 'Understanding market segments, size, and readiness to pay for visual guides.', cat: 'Process', tags: 'market segments size willing to pay' },
        { url: '5_Symbols/cd/cd-test-product.html', title: 'Phase 3: Test Product Hypothesis', desc: 'Pitching the MVP, testing animated content, and measuring feedback loops.', cat: 'Process', tags: 'mvp animation feedback loops demo' },
        { url: '5_Symbols/cd/cd-tpr-first-reality-check.html', title: 'First Reality Check', desc: 'Initial validation checkpoint for early signups and content engagement.', cat: 'Process', tags: 'validation checkpoint engagement signups' },
        { url: '5_Symbols/cd/cd-tpr-product-presentation.html', title: 'Product Presentation & Demo', desc: 'Presenting the MVP animated guides to prospective users to gauge reactions.', cat: 'Process', tags: 'demo pitch product slides' },
        { url: '5_Symbols/cd/cd-tpr-more-customer-visits.html', title: 'Expanding Customer Visits', desc: 'Iterative testing phase with broader user groups to refine validation statistics.', cat: 'Process', tags: 'testing groups scale validation' },
        { url: '5_Symbols/cd/cd-tpr-second-reality-check.html', title: 'Second Reality Check', desc: 'Final validation of problem-solution alignment before business model verification.', cat: 'Process', tags: 'final check validation alignment' },
        { url: '5_Symbols/cd/cd-verify.html', title: 'Phase 4: Verify, Iterate, or Exit', desc: 'Consolidating all validation feedback and determining if we exit to Validation stage or pivot.', cat: 'Process', tags: 'exit verify pivot iterate' },
        { url: '5_Symbols/cd/cd-verify-product.html', title: 'Verify the Product MVP', desc: 'Ensuring the MVP solves the core retention issues and provides high-value exam prep.', cat: 'Process', tags: 'verify mvp retention value' },
        { url: '5_Symbols/cd/cd-verify-problem.html', title: 'Verify the Problem Fit', desc: 'Confirming that target students face real, severe pain points with existing training.', cat: 'Process', tags: 'verify problem pain points study' },
        { url: '5_Symbols/cd/cd-verify-business-model.html', title: 'Verify the Business Model Fit', desc: 'Analyzing pricing model, customer acquisition cost, and revenue sustainability.', cat: 'Process', tags: 'verify business model pricing cost sustainability' },
        { url: '5_Symbols/cd/cd-verify-iterate-exit.html', title: 'Iterate or Exit Gate', desc: 'The ultimate decision gate for Rifat: do we proceed, pivot, or stop?', cat: 'Process', tags: 'decision gate trigger pivot exit' },
        { url: '5_Symbols/strategy/raise.html', title: 'R.A.I.S.E. — The Starting Point', desc: 'Rapid Artificial Intelligence Increases Skills Expectations: the founder origin, IT background, learning-systems pain, and why proctored exams are the path.', cat: 'Strategy', tags: 'raise starting point founder origin it learning systems proctored exam self-learning h1' },
        { url: '5_Symbols/strategy/motivation.html', title: 'Motivation: Why & How This Makes Money', desc: 'Full-site synthesis of why the business exists, the three revenue streams, and the ICP personas tied to each one.', cat: 'Strategy', tags: 'motivation money revenue icp personas why founder' },
        { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Core Business Hypotheses', desc: 'Comprehensive dashboard tracking all customer, value prop, and distribution hypotheses.', cat: 'Strategy', tags: 'dashboard hypotheses tracking assumptions' },
        { url: '5_Symbols/hypotheses/hyp-h1.html', title: 'H1 · Rising AI skills expectations', desc: 'Detail page with premise-conclusion-status SVG diagram for H1.', cat: 'Hypothesis Detail', tags: 'h1 hypothesis detail skills expectations svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h2.html', title: 'H2 · Animated content format', desc: 'Detail page with premise-conclusion-status SVG diagram for H2.', cat: 'Hypothesis Detail', tags: 'h2 hypothesis detail animated retention svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h3.html', title: 'H3 · Audience will pay for cert prep', desc: 'Detail page with premise-conclusion-status SVG diagram for H3.', cat: 'Hypothesis Detail', tags: 'h3 hypothesis detail newsletter pay svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h4.html', title: 'H4 · ~1% free-to-paid conversion', desc: 'Detail page with premise-conclusion-status SVG diagram for H4.', cat: 'Hypothesis Detail', tags: 'h4 hypothesis detail funnel conversion svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h5.html', title: 'H5 · Cohorts sell out organically', desc: 'Detail page with premise-conclusion-status SVG diagram for H5.', cat: 'Hypothesis Detail', tags: 'h5 hypothesis detail cohort sellout svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h6.html', title: 'H6 · TAM/SAM/SOM market size', desc: 'Detail page with premise-conclusion-status SVG diagram for H6.', cat: 'Hypothesis Detail', tags: 'h6 hypothesis detail market size tam sam som svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h7.html', title: 'H7 · Funnel conversion rates', desc: 'Detail page with premise-conclusion-status SVG diagram for H7.', cat: 'Hypothesis Detail', tags: 'h7 hypothesis detail funnel ctr svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h8.html', title: 'H8 · Exam-ready PMF', desc: 'Detail page with premise-conclusion-status SVG diagram for H8.', cat: 'Hypothesis Detail', tags: 'h8 hypothesis detail pmf exam svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h9.html', title: 'H9 · $10k exit gate & job status', desc: 'Detail page with premise-conclusion-status SVG diagram for H9.', cat: 'Hypothesis Detail', tags: 'h9 hypothesis detail exit gate revenue svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h10.html', title: 'H10 · >40% video retention', desc: 'Detail page with premise-conclusion-status SVG diagram for H10.', cat: 'Hypothesis Detail', tags: 'h10 hypothesis detail retention mvp svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h11.html', title: 'H11 · $100k ARR triggers hiring', desc: 'Detail page with premise-conclusion-status SVG diagram for H11.', cat: 'Hypothesis Detail', tags: 'h11 hypothesis detail arr hiring svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h12.html', title: 'H12 · B2B / consulting channel', desc: 'Detail page with premise-conclusion-status SVG diagram for H12.', cat: 'Hypothesis Detail', tags: 'h12 hypothesis detail b2b consulting svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h13.html', title: 'H13 · 1,000x subscriber growth', desc: 'Detail page with premise-conclusion-status SVG diagram for H13.', cat: 'Hypothesis Detail', tags: 'h13 hypothesis detail subscriber growth svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h14.html', title: 'H14 · Multi-certification market expansion', desc: 'Detail page with premise-conclusion-status SVG diagram for H14.', cat: 'Hypothesis Detail', tags: 'h14 hypothesis detail multi certification expansion svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h15.html', title: 'H15 · Founder transitions to full-time', desc: 'Detail page with premise-conclusion-status SVG diagram for H15.', cat: 'Hypothesis Detail', tags: 'h15 hypothesis detail full-time founder svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h16.html', title: 'H16 · Paid ads, post-validation only', desc: 'Detail page with premise-conclusion-status SVG diagram for H16.', cat: 'Hypothesis Detail', tags: 'h16 hypothesis detail paid ads cac ltv svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h17.html', title: 'H17 · Onsite Cambridge + corporate pilot', desc: 'Detail page with premise-conclusion-status SVG diagram for H17.', cat: 'Hypothesis Detail', tags: 'h17 hypothesis detail onsite cambridge marianna svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h18.html', title: 'H18 · International onsite channels', desc: 'Detail page with premise-conclusion-status SVG diagram for H18.', cat: 'Hypothesis Detail', tags: 'h18 hypothesis detail international onsite uk europe usa svg diagram' },
        { url: '5_Symbols/dashboard/confidence-report.html', title: 'Business Model Confidence Report', desc: 'Versioned, whole-site sanity check scoring hypothesis validation and site integrity into one confidence number. v1.9.118 holds 49 after Bradfield energy professional CD ingestion and Skool 1-1 invite triage integration.', cat: 'Docs', tags: 'confidence score sanity check audit integrity version bradfield energy professional skool 1-1 invite triage v1.9.118' },
        { url: '5_Symbols/dashboard/hypotheses-print.html', title: 'Hypotheses Print Sheet', desc: 'Print-to-PDF meeting sheet listing all 33 tracked hypotheses (H1–H34; H26 unused). Must be updated in the same commit as any new hypothesis ID or status change.', cat: 'Docs', tags: 'print pdf hypotheses meeting notes live sunday h1 h34 worksheet' },
        { url: '5_Symbols/dashboard/how-to-move-the-score.html', title: 'How to Move the Confidence Score', desc: 'Master playbook: formula, every historical score-up event, what does not move the number, housekeeping rules, and ranked evidence levers (H9, H21, F12).', cat: 'Docs', tags: 'how to move confidence score playbook integrity validation git broken links acidity h5 h8 h9 h21 h27 f12' },
        { url: '5_Symbols/dashboard/project-stats.html', title: 'Project Stats', desc: 'Counted snapshot of HTML pages, hypotheses, git history, reports, and discovery evidence for this Customer Development repo.', cat: 'Docs', tags: 'project stats dashboard pages commits loc hypotheses confidence h9 snapshot' },
        { url: '5_Symbols/hypotheses/hyp-h27.html', title: 'H27 · Practice Exam & Question Bank Gap', desc: 'Detail page with premise-conclusion-status SVG diagram for H27: blueprint-mapped practice exams are the value blocker for H8 and H21.', cat: 'Hypothesis Detail', tags: 'h27 hypothesis detail practice exam question bank mock test blueprint gap charles postponement svg diagram' },
        { url: '5_Symbols/strategy/focus.html', title: 'Strategic Focus', desc: 'Where we focus our immediate energy: animations, YouTube playlists, mock exams.', cat: 'Strategy', tags: 'focus energy priority list roadmap' },
        { url: '5_Symbols/strategy/target-audience.html', title: 'Target Audience Analysis', desc: 'Persona details of early-adopter developers, study timelines, and motivations.', cat: 'Strategy', tags: 'personas developers study timeline profiles' },
        { url: '5_Symbols/strategy/risk-analysis.html', title: 'Key Risks & Mitigations', desc: 'Analysis of production fatigue, pricing models, content copycats, and platforms.', cat: 'Strategy', tags: 'risks mitigation fatigue pricing copycats cambridge onsite marianna corporate' },
        { url: '5_Symbols/strategy/requirements.html', title: 'Product & Technical Requirements', desc: 'Specs for hosting, animation software, mock testing platform, and automation rules.', cat: 'Strategy', tags: 'technical requirements hosting software specs' },
        { url: '5_Symbols/strategy/business-plan-summary.html', title: 'Business Plan Summary', desc: 'Master executive plan: 4-stage CustDev engine (Discovery, Validation, Creation, and Company Building via deliverypilot.net) and audience transformation matrix.', cat: 'Strategy', tags: 'summary business plan 4 stages customer discovery validation creation deliverypilot audience transformation fde' },
        { url: '5_Symbols/strategy/competitive-analysis.html', title: 'Competitive Analysis', desc: 'Udemy/Coursera, official vendor training, and YouTube educators compared against this program, and why this is different.', cat: 'Strategy', tags: 'competitive analysis udemy coursera official vendor youtube educators alternatives' },
        { url: '5_Symbols/strategy/evidence-map.html', title: 'Evidence Map', desc: 'Every hypothesis matched to its evidence source, including the Sunday free-cohort discovery-interview method.', cat: 'Strategy', tags: 'evidence map hypothesis sources sunday cohort discovery interviews' },
        { url: '5_Symbols/strategy/signal-versus-noise.html', title: 'Signal versus Noise', desc: 'Every page and current report scored and sorted by decision-changing signal vs attention-burning noise, filtered by the H9 $10k gate.', cat: 'Strategy', tags: 'signal noise ranking attention filter evidence theater h9 sort catalog' },
        { url: '5_Symbols/product/exam-performance-evidence.html', title: 'Candidate Exam Performance Evidence', desc: 'A real, anonymized candidate exam pass driven by meetup motivation, not product use -- what it does and does not prove.', cat: 'Strategy', tags: 'candidate exam performance evidence meetup motivation skilljar anonymized pass score' },
        { url: '5_Symbols/product/exam-topics.html', title: 'Exam Topic Blueprint', desc: 'Full official topic list for the Associate (19 topics, real mastery data) and Architect (30 topics) exams, grouped for curriculum sequencing.', cat: 'Strategy', tags: 'exam topics blueprint curriculum associate architect foundations professional domains' },
        { url: '5_Symbols/hypotheses/hypothesis-connectivity.html', title: 'What Does "Not Connected" Mean?', desc: 'Explains the three patterns behind a disconnected hypothesis in the Dependency Map: fully isolated, foundational-uncited gap, and terminal leaf.', cat: 'Strategy', tags: 'connectivity dependency map isolated orphan gap terminal leaf depends on feeds' },
        { url: '5_Symbols/hypotheses/h1-not-connected.html', title: 'Why H1 Sits Alone', desc: 'Why H1 has no arrows on the tracker, whether that isolation is a risk, what it says about the business, and whether to leave it alone.', cat: 'Strategy', tags: 'h1 isolation not connected foundational uncited gap leave alone f12 partner network' },
        { url: '5_Symbols/strategy/single-founder-bandwidth.html', title: 'Single-Founder Bandwidth', desc: 'The founder weekly time ledger: contract day job, content production, and the Sunday live cohort slot.', cat: 'Strategy', tags: 'single founder bandwidth time ledger ir35 contractor sunday schedule' },
        { url: '5_Symbols/strategy/listen-more-than-you-speak.html', title: 'Listen More Than You Speak', desc: 'Rifat Erdem Sahin\'s Stage 1-2 role: collect feedback, listen more than he speaks, and let the audience cocreate the next shipped change.', cat: 'Strategy', tags: 'listen more than you speak founder role feedback cocreate customer development h29 sunday skool' },
        { url: '5_Symbols/strategy/reading-and-learning-guardrails.html', title: 'Reading & Learning Guardrails', desc: 'Customer discovery starts with listening and deep reading, not posting. Enforces 4:1 reading-to-posting ratio and strict anti-broadcasting guardrails.', cat: 'Strategy', tags: 'reading learning guardrails listening customer discovery steve blank anti posting trap broadcast throttle 4:1 ratio h29' },
        { url: '5_Symbols/strategy/delivery-pilot-roadmap.html', title: 'Delivery Pilot Roadmap & Ultimate IT Contractor Guide', desc: '4-stage career transformation pipeline: hands-on training, Pearson VUE certification, VIP CV/recruiter cowork, and IT contracting mastery.', cat: 'Strategy', tags: 'delivery pilot roadmap ultimate it contractor course forward deployed engineer fde cv linkedin recruiter cowork ltd co ir35 day rate tenders rfp h30' },
        { url: '5_Symbols/strategy/what-does-delivery-pilot-mean.html', title: 'What Does "Delivery Pilot" Mean?', desc: 'Core philosophy and meaning of Delivery Pilot: delivering solutions from A to B, piloting AI swarms as Forward Deployed Engineers, and transformation over chatter.', cat: 'Strategy', tags: 'what does delivery pilot mean fde forward deployed engineer piloting ai solutions a to b transformation not chatter turn key pilots h30' },
        { url: '5_Symbols/hypotheses/hyp-h29.html', title: 'H29 · Listen More Than You Speak', desc: 'Detail page with premise-conclusion-status SVG diagram for H29: founder-as-listener and audience cocreation.', cat: 'Hypothesis Detail', tags: 'h29 hypothesis detail listen speak feedback cocreate founder role svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h30.html', title: 'H30 · Delivery Pilot Career Transformation Roadmap', desc: 'Detail page with premise-conclusion-status SVG diagram for H30: Training → Certification → CV Promotion → IT Contractor Mastery.', cat: 'Hypothesis Detail', tags: 'h30 hypothesis detail delivery pilot roadmap ultimate it contractor forward deployed engineer cv recruiter cowork svg diagram' },
        { url: '5_Symbols/product/vc-deck.html', title: 'VC Deck', desc: 'Interactive slide-by-slide investor deck covering problem, solution, market, business model, traction, GTM, moat, and the ask.', cat: 'Strategy', tags: 'vc deck investor slides pitch interactive presentation' },
        { url: '5_Symbols/product/vc-feedback.html', title: 'VC Constructive Feedback', desc: 'The memo a constructive venture partner would write after the deck: eight cited notes, rationale, and what evidence would close each one.', cat: 'Strategy', tags: 'vc feedback constructive investor memo default alive graham andreessen gurley thiel raise' },
        { url: '5_Symbols/strategy/alex-hormozi-agent.html', title: 'Alex Hormozi Agent', desc: 'Blunt offer-and-leads audit in Hormozi voice from $100M Offers and $100M Leads: value equation, Grand Slam stack, Core Four, and a local ask-the-agent desk.', cat: 'Strategy', tags: 'alex hormozi agent 100m offers 100m leads grand slam value equation core four lead magnet rule of 100' },
        { url: '5_Symbols/strategy/one-vs-many-live.html', title: '1-1 vs One Live Class', desc: 'Hormozi delivery: fill one Sunday class; keep capped 1-1 as the learning and cash lab (uWdIgftpvBI); do not open extra live nights until sell-out.', cat: 'Strategy', tags: 'one vs many live 1-1 coaching sunday cohort leverage hormozi 2026 start over uWdIgftpvBI bandwidth h5 h9 h29' },
        { url: '5_Symbols/strategy/leverages.html', title: 'Leverages & Unfair Advantages', desc: 'An audit of founder Rifat Erdem Sahin\'s leverages (IT experience, YouTube reach, Venture Coffee meetups) mapped to Ali Abdaal\'s MILES framework and Alex Hormozi\'s leverage ideas.', cat: 'Strategy', tags: 'leverages unfair advantages miles framework ali abdaal alex hormozi domain authority youtube reach venture coffee london' },
        { url: '5_Symbols/product/pitch-deck.html', title: '5-Minute Pitch Deck', desc: 'Single-scroll executive-review summary of the business with links to full detail on every claim.', cat: 'Strategy', tags: 'pitch deck 5 minute executive summary tldr' },
        { url: '5_Symbols/product/one-pager.html', title: 'Copy-Paste One-Pager', desc: 'Plain-text business analysis summary sized to paste into external idea-validation sites and forums.', cat: 'Strategy', tags: 'one pager copy paste validation summary plain text external' },
        { url: '5_Symbols/product/idea.html', title: 'Tell Us About Your Idea', desc: 'A detailed one-page overview of the business idea: what is built, problem solved, differences, target customer, and opportunity size.', cat: 'Strategy', tags: 'idea elevator pitch problem solution customer opportunity business summary YC YCombinator' },
        { url: '5_Symbols/strategy/market-reality-check.html', title: 'Your Market Reality Check', desc: 'Evaluation of the customer job-to-be-done, value chain dynamics, category table stakes, and Vonos.ai visual integration.', cat: 'Strategy', tags: 'market reality check stress test job to be done value chain vonos table stakes' },
        { url: '5_Symbols/strategy/why-certification.html', title: 'Why Certification Matters', desc: 'Prospect-facing case for AI certification: pay premiums, employer partner-tier gating, and FDE hiring growth.', cat: 'Strategy', tags: 'why certification matters career prospects employer value' },
        { url: '5_Symbols/strategy/cert-value-ai-era.html', title: 'Cert Value in the AI Era', desc: 'Why certification value is bifurcating: memorization/trivia certs decline while judgement-verifying, scenario-based certs rise, tracked as H25.', cat: 'Strategy', tags: 'cert value ai era judgement recall bifurcation regulated procurement dod 8140 h25' },
        { url: '5_Symbols/strategy/perception-of-ai.html', title: 'Perception of AI: Skeptical View', desc: 'Why elite engineers and Linus Torvalds maintain a skeptical stance on AI: role shift to reviewer, bug verification tax, and human-vetted patches. Discovery source cited as Charles (first name only).', cat: 'Strategy', tags: 'perception of ai skeptical linus torvalds open source summit charles junk verification lead role shift h25' },
        { url: '5_Symbols/strategy/skills-gap.html', title: 'Enterprise AI Skills Gap', desc: 'Why AI and agentic systems open a skills gap, how Digital Immigrants act as Delivery Pilots, and the stage focuses.', cat: 'Strategy', tags: 'skills gap enterprise delivery pilots digital immigrants skool badges live samples assessment' },
        { url: '5_Symbols/product/self-assessment.html', title: 'Self-Assessment', desc: 'Interactive 3-question quiz routing prospects to the free cohort, the $29 bundle, membership, or live cohort.', cat: 'Strategy', tags: 'self assessment quiz recommendation which offer fits me' },
        { url: '5_Symbols/product/discovery-journey.html', title: 'The Discovery Journey', desc: 'Prospect-facing plain-language guide to what happens in a customer discovery call and how to join.', cat: 'Strategy', tags: 'discovery journey prospect interview join customer development' },
        { url: '5_Symbols/strategy/moat.html', title: 'Defensive Capabilities & Moat', desc: 'Honest investor-facing look at what is and isn\'t defensible: founder-market fit, content catalog, network effects, and the thin spots.', cat: 'Strategy', tags: 'moat defensive competitive advantage investors thin spots' },
        { url: '5_Symbols/strategy/maot.html', title: 'MAOT — Minimum Awesome Outcome Threshold', desc: 'A customer-development framework concept: the delight threshold beyond MVP where organic referral starts, tracked as H20.', cat: 'Strategy', tags: 'maot minimum awesome outcome threshold delight referral framework h20' },
        { url: '5_Symbols/strategy/pain-points.html', title: 'Customer Pain Points: The Emotional Drivers', desc: 'Why technical professionals pursue AI certification: an emotional mix of fear of obsolescence, greed for pay premiums, and career insecurity.', cat: 'Strategy', tags: 'pain points emotional drivers greed fear insecurity psychology seeker' },
        { url: '5_Symbols/product/dictionary.html', title: 'Dictionary & Glossary', desc: 'Every acronym and piece of jargon used across the site, defined in one place, with reference links back to where each one is used.', cat: 'Strategy', tags: 'dictionary glossary acronyms jargon definitions terms moat maot arr cac ltv' },
        { url: '5_Symbols/product/partners.html', title: 'Partner With Us', desc: 'Outward-facing invitation for corporate training, content/co-instructor, and referral partnerships.', cat: 'Business Model', tags: 'partners partnership corporate b2b co-instructor referral' },
        { url: '5_Symbols/product/exam-prep-product.html', title: 'Exam Prep Bundle ($29)', desc: 'One-time $29 SKU — memory cards, prep exam, and mock exam — positioned alongside the membership and live cohort tiers, tracked as H21.', cat: 'Business Model', tags: 'exam prep bundle 29 dollars memory cards mock exam product h21' },
        { url: '5_Symbols/growth/conversation-starters.html', title: 'Conversation Starters for Events', desc: 'Networking swipe file of one-line openers and role-play scripts for events and meetups.', cat: 'Growth', tags: 'conversation starters events networking role play openers pitch' },
        { url: '5_Symbols/growth/metrics-dashboard.html', title: 'Metrics Dashboard', desc: 'Unified decision-maker view of confidence score, stage-gate progress, and live traction signals in one screen.', cat: 'Growth', tags: 'metrics dashboard decision makers unified kpi rollup' },
        { url: '5_Symbols/growth/market-fit-channels.html', title: 'Market Fit & Channels', desc: 'Customer-facing demonstration of real traction signals and the channels people actually use to find the program.', cat: 'Growth', tags: 'market fit channels demonstration customers signals traction' },
        { url: '5_Symbols/growth/ai-demo.html', title: 'Adaptive AI Prep — Concept Demo', desc: 'Interactive concept demo of adaptive, explanation-driven practice questions that adjust difficulty.', cat: 'Growth', tags: 'ai demo adaptive interactive practice concept prototype' },
        { url: '5_Symbols/hypotheses/hyp-h20.html', title: 'H20 · MAOT predicts organic referral', desc: 'Detail page with premise-conclusion-status SVG diagram for H20.', cat: 'Hypothesis Detail', tags: 'h20 hypothesis detail maot referral delight svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h21.html', title: 'H21 · $29 Exam Prep Bundle entry SKU', desc: 'Detail page with premise-conclusion-status SVG diagram for H21.', cat: 'Hypothesis Detail', tags: 'h21 hypothesis detail exam prep bundle 29 sku svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h22.html', title: 'H22 · Certified-talent delivery placement (FDE model)', desc: 'Detail page with premise-conclusion-status SVG diagram for H22.', cat: 'Hypothesis Detail', tags: 'h22 hypothesis detail forward deployed engineer talent placement recruiting svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h24.html', title: 'H24 · Emotional Pain Drivers', desc: 'Detail page with premise-conclusion-status SVG diagram for H24.', cat: 'Hypothesis Detail', tags: 'h24 hypothesis detail emotional pain drivers greed fear insecurity svg diagram' },
        { url: '5_Symbols/hypotheses/hyp-h25.html', title: 'H25 · Cert Value Bifurcation', desc: 'Detail page with premise-conclusion-status SVG diagram for H25.', cat: 'Hypothesis Detail', tags: 'h25 hypothesis detail cert value bifurcation judgement recall ai era svg diagram' },
        { url: '5_Symbols/bmc/business-model-canvas.html', title: 'Business Model Canvas (BMC)', desc: 'The master 9-box canvas showing partners, key actions, value prop, channels, and revenue.', cat: 'Business Model', tags: 'canvas bmc partners actions value revenue' },
        { url: '5_Symbols/bmc/value-proposition.html', title: 'Value Proposition Canvas', desc: 'Mapping user pains/gains directly to our features and product services.', cat: 'Business Model', tags: 'value proposition pains gains features benefits' },
        { url: '5_Symbols/bmc/bmc-customer-segments.html', title: 'BMC: Customer Segments', desc: 'Target cohorts, early adopters, and certification candidate segment definition.', cat: 'Business Model', tags: 'segments cohorts early adopters candidate' },
        { url: '5_Symbols/bmc/bmc-channels.html', title: 'BMC: Channels', desc: 'Distribution channels including YouTube, LinkedIn, organic search, and newsletters.', cat: 'Business Model', tags: 'channels distribution youtube linkedin newsletter' },
        { url: '5_Symbols/bmc/bmc-customer-relationships.html', title: 'BMC: Customer Relationships', desc: 'Self-service video access, discord community membership, and live Q&As.', cat: 'Business Model', tags: 'relationships self service discord community q&a' },
        { url: '5_Symbols/bmc/bmc-revenue-streams.html', title: 'BMC: Revenue Streams', desc: 'YouTube Memberships, mockup exam prep, high-ticket cohort bootcamps, and run-rates.', cat: 'Business Model', tags: 'revenue income youtube membership cohort pricing' },
        { url: '5_Symbols/bmc/bmc-key-resources.html', title: 'BMC: Key Resources', desc: 'Animation assets, study material, tech architecture blueprints, and cloud infrastructure.', cat: 'Business Model', tags: 'resources assets study blueprint infrastructure' },
        { url: '5_Symbols/bmc/bmc-key-activities.html', title: 'BMC: Key Activities', desc: 'Video script writing, timeline editing, mockup exam creation, and developer outreach.', cat: 'Business Model', tags: 'activities scripts editing mockup outreach' },
        { url: '5_Symbols/bmc/bmc-key-partners.html', title: 'BMC: Key Partners', desc: 'Cloud platforms, exam beta-testers, online developer groups, and video editors.', cat: 'Business Model', tags: 'partners beta-testers editors cloud groups' },
        { url: '5_Symbols/bmc/bmc-cost-structure.html', title: 'BMC: Cost Structure', desc: 'Fixed/variable costs, animation software licenses, hosting, and freelance editor fees.', cat: 'Business Model', tags: 'costs fixed variable software licensing hosting fees' },
        { url: '5_Symbols/growth/sales-pipeline.html', title: 'Sales Pipeline & Funnel', desc: 'Visualization of stages from YouTube view to subscription and cohort signup.', cat: 'Growth', tags: 'pipeline funnel conversion stages youtube subscription' },
        { url: '5_Symbols/growth/conversion-strategy.html', title: 'Conversion Strategy & Tactics', desc: 'Systematic funnel scan, drop-off diagnostics, Hormozi/Leeds conversion tactics, founder advice, and interactive revenue simulator.', cat: 'Growth', tags: 'conversion strategy tactics funnel leaks hormozi value equation leeds urgency calculator revenue' },
        { url: '5_Symbols/growth/flywheel.html', title: 'Customer Growth Flywheel', desc: 'Frictionless acquisition loops, retention programs, and graduate referral engines.', cat: 'Growth', tags: 'flywheel loops acquisition retention referral' },
        { url: '5_Symbols/growth/quality-gates.html', title: 'Quality Gates & Triggers', desc: 'Defined milestones to move from discovery to validation, creation, and building, plus Kill Gate K1 (£100k GBP pure-time pivot).', cat: 'Growth', tags: 'gates triggers milestones thresholds h33 pivot' },
        { url: '5_Symbols/growth/hundred-k-opportunity-cost-pivot.html', title: '£100k Pure-Time Pivot Milestone', desc: 'Four courses at £40k institutional value plus £60k founder time. If Discovery cannot become Validation and Skool cannot charge back at £100k GBP, pivot. Distinct from $100k ARR hire (H33).', cat: 'Growth', tags: 'pivot hundred k 100000 opportunity cost founder time four courses skool charge back discovery validation h33 kill gate' },
        { url: '5_Symbols/hypotheses/hyp-h33.html', title: 'H33 · £100k Pure-Time Pivot', desc: 'Kill gate: 4 courses £40k + founder time £60k. Pivot if still stuck in Discovery with no Skool charge-back. Not H11 $100k ARR.', cat: 'Hypothesis Detail', tags: 'h33 hypothesis pivot opportunity cost 100k gbp courses founder time skool' },
        { url: '5_Symbols/hypotheses/hyp-h34.html', title: 'H34 · Collaborative Video Production', desc: 'Members co-produce the next course cut via a three-door Skool Courses living hub: official Claude 101, unofficial Exam Prep Classroom, and Canva dual-lens comments. Not a paid enrollment.', cat: 'Hypothesis Detail', tags: 'h34 hypothesis collaborative video production courses hub canva comments claude 101 exam prep co-production' },
        { url: '5_Symbols/hypotheses/hyp-h35.html', title: 'H35 · Repo-Count Badge Ladder', desc: '9-rank badge ladder (Cadet/Explorer 1 repo → Delivery Rainmaker 1000 repos) earned purely by shipping repos, inside the Delivery Pilot Program. Count first, then correctness, then quality.', cat: 'Hypothesis Detail', tags: 'h35 hypothesis badges badge ladder repo count cadet explorer active contributor flight engineer senior practitioner mission specialist squadron leader pilot graduate delivery rainmaker delivery pilot program cohort prep' },
        { url: '5_Symbols/growth/stage-timelines.html', title: 'Stage Timeline Estimates', desc: 'Estimated start/exit date ranges for each of the four Customer Development stages, with a horizontal timeline diagram and a founder-bandwidth caveat.', cat: 'Growth', tags: 'timeline estimate schedule dates gantt stage duration' },
        { url: '5_Symbols/growth/90-day-execution-plan.html', title: '90-Day Execution Plan', desc: 'Dated 2026-08-09 to 2026-11-06 execution plan in 3 phases with a full day-by-day calendar, operationalizing H19 stage estimates into a weekly cadence and milestone checklist.', cat: 'Growth', tags: '90 day execution plan phases weeks sprint schedule milestones checklist launch readiness day by day calendar' },
        { url: '5_Symbols/dashboard/calendar.html', title: 'Milestone Calendar', desc: 'Chronological list of named, dated milestones past and projected, expanding the H19 stage-timeline estimates into individual events, including 10 true regulars in Skool.', cat: 'Growth', tags: 'calendar milestones dates schedule roadmap timeline events 10 true regulars skool' },
        { url: '5_Symbols/growth/test-metrics.html', title: 'Test Metrics & Verification', desc: 'Key performance indicators, watch-time thresholds, sign-up targets, and margins.', cat: 'Growth', tags: 'metrics verification kpi thresholds target' },
        { url: '5_Symbols/growth/test-plan.html', title: 'Test Plan', desc: 'Execution calendar built around the weekly Sunday free cohort: discovery interviews, funnel instrumentation, cohort launches, onsite pilots.', cat: 'Growth', tags: 'test plan execution calendar sunday cohort discovery interviews cadence' },
        { url: '5_Symbols/growth/advertisement.html', title: 'Paid Advertisement', desc: 'Conditional, post-validation paid ad channels (YouTube, LinkedIn, Google Search, Reddit, newsletters) gated by a CAC/LTV sustainability check.', cat: 'Growth', tags: 'paid ads advertising cac ltv youtube linkedin google reddit sponsorship' },
        { url: '5_Symbols/growth/when-to-advertise.html', title: 'When to Start Paid Advertisements', desc: 'Timing gate for paid ads: what to do instead of advertising, when spend is forbidden, and when a capped CAC/LTV test becomes an option.', cat: 'Growth', tags: 'when to advertise paid ads timing gate organic first do not advertise cac ltv h16' },
        { url: '5_Symbols/growth/hormozi-vip-leadgen.html', title: 'Hormozi Rainmaker VIP Lead Generation', desc: 'Alex Hormozi 5-step rainmaker lead generation engine converting paid Meta/LinkedIn leads into $250/yr VIP Tier and £500-£1000/day FDE contractors.', cat: 'Growth', tags: 'hormozi rainmaker lead generation paid ads speed to lead sms zapier crm vip tier fde contractor roas h16 h30' },
        { url: '5_Symbols/growth/funnel-math.html', title: 'Funnel Math', desc: 'Backward-calculated views-needed-for-$10k arithmetic reconciling the H4 and H7 funnel models, with a sensitivity table.', cat: 'Growth', tags: 'funnel math views needed calculation ctr conversion sensitivity' },
        { url: '5_Symbols/growth/unit-economics.html', title: 'Unit Economics', desc: 'Per-seat and per-member economics for the $250 cohort and $10/mo membership, priced against the founder day-rate benchmark.', cat: 'Growth', tags: 'unit economics per seat per member margin day rate ir35' },
        { url: '5_Symbols/growth/pricing-change-strategy.html', title: 'Pricing Change Strategy & Milestone Roadmap', desc: 'Transition roadmap for Tier 2 ($1→$10/mo) and Tier 3 ($250→$1,000/yr), triggered by 4 stage milestones with grandfathering rules.', cat: 'Growth', tags: 'pricing change strategy tier progression sit in share screen milestones grandfathering urgency' },
        { url: '5_Symbols/growth/cost-side-model.html', title: 'Cost-Side Model', desc: 'Business-level cost stack, founder time-opportunity cost, and break-even math against the $100/mo infra cost.', cat: 'Growth', tags: 'cost side model break even infra opportunity cost' },
        { url: '5_Symbols/growth/validation-repeat-gate.html', title: 'Validation Repeat Gate', desc: 'Revises the $10k Stage 2 exit gate to require 2 consecutive cohort launches instead of one.', cat: 'Growth', tags: 'validation repeat gate two launches revenue false positive' },
        { url: '5_Symbols/growth/sales-tactics.html', title: '🎯 Sales Tactics', desc: 'Catalog of conversion tactics including Fast-Conversion Shorts, Face-to-Face Core Message, Reverse Response, Private Quiz, Funfair Tokens, Skool Outro Cards, and Courses Production collaborative video building.', cat: 'Growth', tags: 'sales tactics fast conversion shorts tzjdpmfsb3o face to face reverse response funfair tokens private quiz skool card cta conversion courses production canva' },
        { url: '5_Symbols/growth/courses-production-collaborative-video.html', title: '🎬 Courses Production: Collaborative Video Building', desc: 'Skool Courses living hub with three doors: official Anthropic Claude 101, unofficial Exam Prep Classroom, and Canva dual-lens comment review so members co-produce the next cut. Canonical SOP for H34.', cat: 'Growth', tags: 'courses production collaborative video canva comments claude 101 exam prep living hub h2 h10 h29 h34 co-production' },
        { url: '5_Symbols/growth/fast-conversion-shorts.html', title: '⚡ Fast-Conversion Shorts (TzjDPMfsb3o Pattern)', desc: 'The 60-Second Video Sales Tactic: 4-beat conversion architecture (hook, high-density proof, bridge CTA, infinite loop) converting short viewers into Skool members.', cat: 'Growth', tags: 'fast conversion shorts video sales tactic 60 second conversion tzjdpmfsb3o beat sheet pattern interrupt skool cta infinite loop h2 h5 h10 h30' },
        { url: '5_Symbols/growth/marketing-tactics.html', title: 'Marketing Tactics: The Headline Swipe File', desc: 'Draft headlines plus Reverse Response, Funfair Tokens, Private Quiz, Fast-Conversion Shorts, Face-to-Face Core Message, and Courses Production collaborative video building.', cat: 'Growth', tags: 'marketing tactics headlines copywriting titles urgency swipe file samuel leeds networkchuck face to face core message fast conversion shorts courses production' },
        { url: '5_Symbols/growth/funfair-tokens.html', title: '🎡 Funfair Token System: Time-Based Tokens', desc: 'Audience earns time-based tokens that expire weekly and spends them at stalls inside the fair on Memory Cards, Mock Exams, and the Ultimate IT Contractor Course.', cat: 'Growth', tags: 'funfair tokens time based expiry gamification engagement memory cards mock exams contractor course stalls urgency h21 h30' },
        { url: '5_Symbols/growth/face-to-face-core-message.html', title: '☕ Face-to-Face Core Message (NetworkChuck Pattern)', desc: 'Share the Video 6 core message looking at the audience — LinkedIn talking-head, Triton Square, Sunday live, founder-on-lens closer. Chuck Keith pattern: one hard line, then listen.', cat: 'Growth', tags: 'face to face core message networkchuck chuck keith linkedin talking head triton square sunday founder voice h2 h5 h29' },
        { url: '5_Symbols/growth/youtube-titles-skool-mapping.html', title: 'YouTube Titles → Skool Content Mapping', desc: 'Eight YouTube title ideas mapped to their intended Skool landing destination (free feed, $10/mo membership, $29 bundle, or live cohort), each with a stated rationale.', cat: 'Growth', tags: 'youtube titles skool mapping funnel destination classroom membership bundle cohort headlines' },
        { url: '5_Symbols/growth/video-conversion-tactics.html', title: 'Video End-Screen & Conversion Tactics', desc: 'Actionable video-level conversion mechanics: Skool walkthrough end cards, blurred cheat sheet reveals, comment scenario hooks, and channel trailer routing. Founder voice required on the Skool ask.', cat: 'Growth', tags: 'video conversion tactics end screen video cards skool walkthrough blurred cheat sheet comments hooks founder voice' },
        { url: '5_Symbols/growth/founder-voice-skool-cta.html', title: 'Founder Voice vs AI Voice', desc: 'Two independent viewers of AI Isn\'t a Bubble accepted the content and rejected an automated voice when selling Skool. Teach with animation; sell in founder voice.', cat: 'Growth', tags: 'founder voice automated voice ai tts skool cta youtube 27jXA2V2Zio h2 h5 h29' },
        { url: '5_Symbols/growth/daily-community-promotion-templates.html', title: 'Daily Skool & Sunday Promo Templates', desc: '7-day daily swipe file and copy-paste post templates for Skool community growth and Sunday 13:30–14:30 UK live cohort invitations, highlighting customization and self-learning.', cat: 'Growth', tags: 'daily promotion templates skool sunday cohort swipe file copy paste customization self learning agentic coding mcp second brain fde contractor invite' },
        { url: '5_Symbols/dashboard/todo.html', title: 'Task List', desc: 'Recurring weekly loop (3 videos, Sunday cohort, Skool answers, YouTube comment batch) plus one-off production/build tasks: newsletter signup, video performance testing.', cat: 'Growth', tags: 'todo task list recurring weekly videos cohort skool youtube comments daily hello connect notifications newsletter animations baseline production' },
        { url: '5_Symbols/dashboard/weekly-todos.html', title: 'Weekly Todos & Execution Cadence', desc: 'Structured 7-day recurring loop, operating lanes, day-by-day execution checklist, and visual slide architecture linked to todo.html.', cat: 'Growth', tags: 'weekly todos cadence sprint schedule monday sunday live cohort skool pass reverse response marketing' },
        { url: '5_Symbols/growth/content-analysis.html', title: 'Content Analysis', desc: 'Per-video retention log tracking animated content performance against the 40% MVP target, seeded with a 68% first data point.', cat: 'Growth', tags: 'content analysis retention video performance analytics' },
        { url: '5_Symbols/growth/youtube-shorts.html', title: 'YouTube Shorts Flywheel', desc: 'First Shorts window (224 views / 28d; tokenization 34 views, 85.9% AVD), Priestley short→course→long flywheel, common-language keyword queue, Tuncer 300-video Validation fence (H32).', cat: 'Growth', tags: 'youtube shorts flywheel priestley tokenization llm glossary h32 h28 tuncer 300 videos validation skool' },
        { url: '5_Symbols/growth/september-youtube-shorts-calendar.html', title: 'September YouTube Shorts Release Calendar', desc: 'Daily release schedule and content inventory for September 2026 YouTube Shorts mapping AI glossary clips to Claude Associate, Developer, and Architect course learning objectives.', cat: 'Growth', tags: 'september youtube shorts calendar publishing release schedule content strategy glossary ai certification claude associate developer architect priestley flywheel h32 h2 h10' },
        { url: '5_Symbols/growth/one-minute-shorts-tasks.html', title: '1-Minute Shorts Tasks (Nana Style)', desc: '11 atomic plain-English AI concept Shorts inspired by Tech with Nana: zero jargon, real-world analogies, 60s beat sheets, and a post-batch performance reassessment gate.', cat: 'Growth', tags: 'one minute shorts tasks nana tech with nana beat sheet analogies ml neural nets llm token context window vector rag fine tuning hallucination agents reassessment gate h32 h28' },
        { url: '5_Symbols/growth/youtube-channel-metrics.html', title: 'YouTube Channel Metrics', desc: 'Unified watch-time, views, and engagement view with expected-rate targets, including new H28 engagement-rate benchmarks.', cat: 'Growth', tags: 'youtube channel metrics watch time views engagement rate ctr likes comments subscribers' },
        { url: '5_Symbols/hypotheses/hyp-h32.html', title: 'H32 · Priestley Five-Step Path (CHAOS)', desc: 'Daniel Priestley standing-start path: apprenticeship, 90-day hustle, CHAOS, four-person ramp, seven-figure KPI. This business is in CHAOS.', cat: 'Hypothesis Detail', tags: 'h32 hypothesis priestley chaos apprenticeship side hustle product for prospects core offer seven figure kpi tuncer' },
        { url: '5_Symbols/growth/youtube-banner.html', title: 'YouTube Channel Top Banner', desc: 'Transformational 3-part banner mockup (No Experience → Split Brain → Get Certified in 90 Days) with enhanced Midjourney prompts.', cat: 'Growth', tags: 'youtube banner top header mockup graphic design prompt midjourney conversion' },
        { url: '5_Symbols/hypotheses/hyp-h28.html', title: 'H28 · YouTube Engagement Rate Benchmark', desc: 'Detail page with premise-conclusion-status SVG diagram for H28.', cat: 'Hypothesis Detail', tags: 'h28 hypothesis detail youtube engagement rate likes comments ctr svg diagram' },
        { url: '5_Symbols/growth/cohort-prep.html', title: 'Cohort Prep', desc: 'Weekly WhatsApp/Discord install list and content preview that runs between live Sunday cohort sessions inside the Delivery Pilot Program, plus the repo-count 🏅 Badges ladder (Cadet → Delivery Rainmaker, H35).', cat: 'Growth', tags: 'cohort prep whatsapp discord install setup weekly hands-on delivery pilot program badges repo ladder cadet explorer rainmaker h35' },
        { url: '5_Symbols/comp/comp-problem-solution.html', title: 'Component: Problem-Solution Fit', desc: 'Validating that study guides solve the core certification retention issues.', cat: 'Component', tags: 'problem solution fit validation' },
        { url: '5_Symbols/comp/comp-mvp.html', title: 'Component: Minimum Viable Product (MVP)', desc: 'Blueprint for the first 3 animated videos and a simple practice test page.', cat: 'Component', tags: 'mvp blueprint videos practice test' },
        { url: '5_Symbols/comp/comp-mvp-separation.html', title: 'Component: MVP Product vs. Marketing Separation & Remediation', desc: 'Critical decoupling audit separating acquisition marketing materials (YouTube animations) from core product materials (Skool cohort, Sunday screen-share, practice exams).', cat: 'Component', tags: 'mvp product marketing separation decoupling fixes remediation youtube skool cohort' },
        { url: '5_Symbols/comp/comp-market.html', title: 'Component: Market & Target Audience', desc: 'Detailed target market size, growth rates, and candidate segmentations.', cat: 'Component', tags: 'market size growth segmentation audience' },
        { url: '5_Symbols/comp/comp-business-model.html', title: 'Component: Business Model', desc: 'Pricing tiers, target margins, and path to initial cohort goal.', cat: 'Component', tags: 'business model pricing margins path goal' },
        { url: '5_Symbols/comp/comp-funnel.html', title: 'Component: Funnel & Channels', desc: 'Acquisition pathways, youtube click-throughs, and discord sign-ups.', cat: 'Component', tags: 'funnel pathways youtube click discord sign-up' },
        { url: '5_Symbols/comp/comp-pmf.html', title: 'Component: Product-Market Fit', desc: 'Analyzing survey results, renewal rates, and student reference score.', cat: 'Component', tags: 'pmf survey renewal reference score' },
        { url: '5_Symbols/comp/comp-roadmap.html', title: 'Component: Sales & Marketing Roadmap', desc: 'Timeline of marketing releases, launches, and promotional cohort sequences.', cat: 'Component', tags: 'roadmap timeline marketing launch cohort' },
        { url: '5_Symbols/comp/comp-creation-validation.html', title: 'Component: Creation Validation & Triggers', desc: 'The thresholds for transition (40% watch rate, $10,000 gross).', cat: 'Component', tags: 'creation validation thresholds trigger gate' },
        { url: '5_Symbols/comp/comp-scale-organization.html', title: 'Component: Scale Organization', desc: 'Structure of hiring freelance editors, assistants, and community leads.', cat: 'Component', tags: 'scale organization hiring structure team roles' },
        { url: '5_Symbols/discovery/state-hypotheses.html', title: 'Discovery: State Hypotheses Detail', desc: 'State the core hypotheses and target audience segment criteria.', cat: 'Discovery Detail', tags: 'hypotheses audience segments criteria state' },
        { url: '5_Symbols/discovery/test-problem.html', title: 'Discovery: Test Problem Detail', desc: 'Test problem pain points and early adopter responses.', cat: 'Discovery Detail', tags: 'test problem pain points adopters responses' },
        { url: '5_Symbols/discovery/test-solution.html', title: 'Discovery: Test Solution Detail', desc: 'Test the MVP solution and check watch time / signup numbers.', cat: 'Discovery Detail', tags: 'test solution mvp watch time signup' },
        { url: '5_Symbols/discovery/verify-pivot.html', title: 'Discovery: Verify or Pivot Detail', desc: 'The final discovery verify-pivot checklist and scaling gate.', cat: 'Discovery Detail', tags: 'verify pivot checklist scaling gate threshold' },
        { url: '5_Symbols/strategy/business-overview.html', title: 'Business Overview (One-Pager)', desc: 'Plain-language one-page reference for what the business does, who it is for, how it makes money, and current stage.', cat: 'References', tags: 'business overview one pager elevator pitch summary reference what does this do' },
        { url: '5_Symbols/cd/cd-hypothesis-interview-questions.html', title: 'Hypothesis Interview Questions', desc: 'Specific customer-interview questions mapped to every hypothesis (H1-H19), each with a listen-for cue for what would validate or kill it.', cat: 'Process', tags: 'interview questions hypothesis test validate kill customer discovery ask what to ask' },
        { url: '5_Symbols/cd/top-3-priority-hypotheses.html', title: 'Top 3 Priority Hypotheses (Sep 2026)', desc: 'The 3 foundational hypotheses (H3, H5, H27) to deliberately test face-to-face throughout September 2026, with why-ranked rationale, live status, and a September conversation log.', cat: 'Process', tags: 'top 3 priority hypotheses september 2026 face to face interview h3 h5 h27' },
        { url: '5_Symbols/product/skool-roadmap.html', title: 'Skool Community & Learning Roadmap', desc: '4-phase Skool operational milestones: Foundation → MVP Classroom & Daily Visuals → 10 True Regulars → VIP Placement Alliance.', cat: 'Product', tags: 'skool roadmap community classroom mvp daily visuals 10 regulars vip alliance delivery pilot' },
        { url: '5_Symbols/strategy/audience-transformation.html', title: 'Audience Transformation (Input/Output)', desc: 'Matrix defining candidate starting input (prompt tinkerer / unverified CV) to Delivery Pilot certified output (£500-£1,000/day Forward Deployed AI Engineer).', cat: 'Strategy', tags: 'audience transformation input output delivery pilot forward deployed engineer fde contractor matrix h30' },
        { url: '5_Symbols/strategy/structure-transformation-leadership.html', title: 'Structure, Transformation & Leadership', desc: 'Strategic triad explaining how lean operational structure and authentic practitioner leadership forge irreversible career transformations.', cat: 'Strategy', tags: 'structure transformation leadership delivery pilot pexabo fde contractor 5-10-5 sprint kafka lean h30 h23 h29' },
        { url: '5_Symbols/growth/audience-roadmap.html', title: 'Audience Transformation Roadmap', desc: '5-step practitioner journey: YouTube/LinkedIn content → Skool community cohorts → Claude Architect course MVP & daily visuals → VIP screen sharing → Delivery Pilot partnership.', cat: 'Growth', tags: 'audience roadmap customer journey youtube linkedin skool mvp course claude certified architect vip deliverypilot partnership' },
        { url: '5_Symbols/growth/mvp-roadmap.html', title: 'MVP Roadmap — How New Jobs Get Created', desc: 'August 2026 operating plan from the community-driven growth diagram: Studio → Cohorts → Claude course → deliverypilot.net contractor persona → new jobs as the outcome.', cat: 'Growth', tags: 'mvp roadmap how new jobs get created studio cohorts claude course deliverypilot contractor persona august 2026 h30 h5 h8 h22' },
        { url: '5_Symbols/growth/inspirational-youtubers.html', title: 'Inspirational YouTubers & Creator Benchmarks', desc: 'Detailed strategic deconstruction of Gary Stevenson (raw passion & relentless message focus), Simplilearn (YouTube Courses tab & introductory paths), Ali Abdaal, NetworkChuck, and TechWorld with Nana.', cat: 'Growth', tags: 'inspirational youtubers creator benchmarks gary stevenson garyseconomics passion raw conviction relentless message simplilearn youtube courses ali abdaal networkchuck tech with nana shorts animation video workflow devops h2 h10 h13 h24 h28 h30' },
        { url: '5_Symbols/strategy/ai-job-creation-vs-apocalypse.html', title: 'AI Job Creation vs. Apocalypse (Tech CEOs vs Rifat Erdem Sahin)', desc: 'Macro labor economic thesis showing AI creates exponentially more jobs through human learning, Jevons paradox, and historical revolution precedent.', cat: 'Strategy', tags: 'ai job creation apocalypse tech ceo rifat erdem sahin farming industrial revolution jevons paradox fde multiplier h31' },
        { url: '5_Symbols/hypotheses/hyp-h31.html', title: 'H31 · AI Job Creation vs. Apocalypse', desc: 'Detail page with premise-conclusion-status SVG diagram for H31.', cat: 'Hypothesis Detail', tags: 'h31 hypothesis detail ai job creation apocalypse tech ceo rifat erdem sahin jevons paradox fde svg diagram' },
        { url: '5_Symbols/product/skool-payout-dashboard.html', title: 'Skool Payout Dashboard & Settlement', desc: 'Real-time tracking of Skool and Stripe Connect balance, first paid $0.60 settlement, 7-14 day clearing cycle, and Wednesday payouts.', cat: 'Product', tags: 'skool payout dashboard settlement stripe delivery pilot balance pending wednesday clearance' },
        { url: '5_Symbols/growth/course-value-and-free-skool-package.html', title: '💎 $10,000 Course Market Value & Free Skool Package', desc: 'Coursera $2k instructor + $2k Starweaver production with 3x multiplier creates $10k market value; given free on YouTube with Skool live support to drive £500–£1k/day contractor transformation.', cat: 'Growth', tags: 'course value 10k coursera starweaver 2000 production free youtube skool support package mehmet true believer 1-1 feedback contractor transformation h1 h3 h5 h8 h29 h30' },
        { url: '5_Symbols/growth/monetization-to-value-creation.html', title: '🔁 Monetization to Value Creation: The $10k Community Engine', desc: 'Why spending $10k on institutional course value completes the autonomous small business cycle: Coursera take-rate arbitrage, reversed beard promise validation, and self-sustaining community economics.', cat: 'Growth', tags: 'monetization value creation 10k exit gate coursera 2000 instructor manager 6000 platform take rate reversed beard promise community loop small business validation sanity check h9 h1 h3 h5 h8 h30' }
    ];

    // Exposed read-only so other pages (e.g. the Site Map) can build their own views
    // from this same data instead of hand-maintaining a second copy that can drift.
    window.__siteMapData = { groups: groups, searchIndex: searchIndex };

    // Build current page URL (relative to root)
    var currentPageUrl = currentFile;
    var pathSegments = location.pathname.split('/');
    if (pathPrefix === '../../') {
        currentPageUrl = pathSegments.slice(-3).join('/');
    } else if (pathPrefix === '../') {
        currentPageUrl = pathSegments.slice(-2).join('/');
    }
    if (location.search) {
        currentPageUrl += location.search;
    }

    function getPageTitleByUrl(url) {
        for (var i = 0; i < searchIndex.length; i++) {
            if (searchIndex[i].url === url || (url.indexOf(searchIndex[i].url) !== -1 && searchIndex[i].url !== 'index.html')) {
                return searchIndex[i].title;
            }
        }
        var cleanTitle = document.title.replace(' | AI Certification Helper', '');
        return cleanTitle || 'Current Page';
    }

    var currentPageTitle = getPageTitleByUrl(currentPageUrl);

    function isActive(href) {
        var hrefFile = href.split('?')[0];
        var hrefQuery = href.split('?')[1] || '';
        
        var hrefFileName = hrefFile.split('/').pop();
        if (hrefFileName !== currentFile) return false;
        
        if (!hrefQuery) return true;
        var currentQuery = location.search.replace(/^\?/, '');
        return hrefQuery === currentQuery;
    }

    function getLatestReviewDate(href) {
        var notes = getNotes();
        var pageNotes = notes.filter(function(note) {
            return note.pageUrl === href || (note.pageUrl.indexOf(href) !== -1 && href !== 'index.html');
        });
        
        if (pageNotes.length === 0) return null;
        
        var latest = pageNotes[0];
        for (var i = 1; i < pageNotes.length; i++) {
            if (pageNotes[i].id > latest.id) {
                latest = pageNotes[i];
            }
        }
        return latest.date;
    }

    function getShortDate(fullDate) {
        if (!fullDate) return "";
        var parts = fullDate.split(',');
        if (parts.length > 0) {
            return parts[0].trim();
        }
        return fullDate;
    }

    function linkHtml(href, label, className, sectionAttr, hiddenAttr) {
        var active = isActive(href) ? ' active' : '';
        var finalHref = href.indexOf('http') === 0 ? href : (pathPrefix + href);
        var cls = className ? (' ' + className) : '';

        var reviewDate = getLatestReviewDate(href);
        var reviewHtml = '';
        if (reviewDate) {
            var shortDate = getShortDate(reviewDate);
            reviewHtml = ' <span class="menu-review-indicator" title="Reviewed on ' + reviewDate + '">👁️ ' + shortDate + '</span>';
        }

        return '<li' + (sectionAttr || '') + (hiddenAttr || '') + '><a href="' + finalHref + '" class="nav-link' + cls + active + '">' + label + reviewHtml + '</a></li>';
    }

    function buildHeaderHtml() {
        var currentReviewDate = getLatestReviewDate(currentPageUrl);
        var currentReviewHtml = '';
        if (currentReviewDate) {
            var currentShortDate = getShortDate(currentReviewDate);
            currentReviewHtml = '<div class="page-review-badge" title="Reviewed on ' + currentReviewDate + '">👁️ Reviewed: ' + currentShortDate + '</div>';
        }

        var headerHtml = '<nav class="nav-container">' +
            '<a href="' + pathPrefix + 'index.html" class="logo">' +
            '<div class="logo-icon">AI</div>' +
            '<span class="logo-text">AI Cert Helper</span>' +
            '</a>' +
            currentReviewHtml +
            '<ul class="nav-menu">';

        groups.forEach(function (group) {
            var labelWithEmoji = group.emoji + ' ' + group.label;
            if (group.type === 'link') {
                headerHtml += linkHtml(group.href, labelWithEmoji, group.className);
            } else {
                var hasActiveChild = false;
                var dropdownItems = group.items;
                if (group.className === 'nav-favorites' && group.items.length > 1) {
                    var hubItem = group.items[0];
                    var printItem = null;
                    var restItems = [];
                    group.items.slice(1).forEach(function (item) {
                        if (String(item[0]).indexOf('hypotheses-print.html') !== -1) {
                            printItem = item;
                        } else {
                            restItems.push(item);
                        }
                    });
                    function favKey(label) {
                        var m = String(label).match(/[A-Za-z0-9£]/);
                        if (!m) return String(label).toLowerCase();
                        return String(label).slice(String(label).indexOf(m[0])).toLowerCase();
                    }
                    restItems.sort(function (a, b) {
                        var ka = favKey(a[1]);
                        var kb = favKey(b[1]);
                        var cmp = ka.localeCompare(kb, 'en', { sensitivity: 'base' });
                        if (cmp !== 0) return cmp;
                        var da = a[2] || '';
                        var db = b[2] || '';
                        return String(da).localeCompare(String(db));
                    });
                    dropdownItems = [hubItem];
                    if (printItem) dropdownItems.push(printItem);
                    dropdownItems = dropdownItems.concat(restItems);
                }
                dropdownItems.forEach(function (item) {
                    if (!item.header && isActive(item[0])) {
                        hasActiveChild = true;
                    }
                });

                // Precompute per-section collapse state, forcing open any section
                // that contains the current page (without altering saved preference).
                var sectionMeta = {};
                var sweepId = null;
                dropdownItems.forEach(function (item) {
                    if (item.header) {
                        sweepId = group.className + '__' + slugify(item.header);
                        sectionMeta[sweepId] = { collapsed: isSectionCollapsed(sweepId), hasActive: false };
                    } else if (sweepId && isActive(item[0])) {
                        sectionMeta[sweepId].hasActive = true;
                    }
                });

                var activeClass = hasActiveChild ? ' active' : '';
                headerHtml += '<li class="nav-dropdown">' +
                    '<span class="nav-dropdown-toggle ' + group.className + activeClass + '" tabindex="0">' + labelWithEmoji + ' &#9662;</span>' +
                    '<ul class="nav-dropdown-menu">';
                var currentSectionId = null;
                var currentSectionCollapsed = false;
                dropdownItems.forEach(function (item) {
                    if (item.header) {
                        currentSectionId = group.className + '__' + slugify(item.header);
                        var meta = sectionMeta[currentSectionId];
                        currentSectionCollapsed = meta.collapsed && !meta.hasActive;
                        var caret = currentSectionCollapsed ? '&#9656;' : '&#9662;';
                        headerHtml += '<li class="nav-dropdown-header' + (currentSectionCollapsed ? ' collapsed' : '') +
                            '" data-section="' + currentSectionId + '" tabindex="0" role="button" aria-expanded="' + (!currentSectionCollapsed) + '">' +
                            '<span class="nav-dropdown-header-caret">' + caret + '</span> ' + item.header + '</li>';
                    } else {
                        var hiddenAttr = currentSectionCollapsed ? ' hidden' : '';
                        var sectionAttr = currentSectionId ? (' data-section="' + currentSectionId + '"') : '';
                        headerHtml += linkHtml(item[0], item[1], group.className, sectionAttr, hiddenAttr);
                    }
                });
                headerHtml += '</ul></li>';
            }
        });

        // Append Search and Notes action items
        headerHtml += '<li class="nav-menu-action">' +
            '<button id="nav-search-btn" class="nav-action-btn" title="Search pages (Ctrl+K or 🔍)">' +
            '<span>🔍</span> Search' +
            '</button>' +
            '</li>';
            
        var notes = getNotes();
        var countBadge = '';
        if (notes.length > 0) {
            countBadge = '<span id="nav-notes-badge" class="badge-count">' + notes.length + '</span>';
        } else {
            countBadge = '<span id="nav-notes-badge" class="badge-count" style="display:none;"></span>';
        }
        
        headerHtml += '<li class="nav-menu-action">' +
            '<button id="nav-notes-btn" class="nav-action-btn" title="My Notes">' +
            '<span>📝</span> Notes' + countBadge +
            '</button>' +
            '</li>';

        var themeIcon = getTheme() === 'light' ? '🌙' : '☀️';
        headerHtml += '<li class="nav-menu-action">' +
            '<button id="nav-theme-btn" class="nav-action-btn" title="Toggle Theme (Light/Dark)">' +
            '<span id="theme-btn-icon">' + themeIcon + '</span> Theme' +
            '</button>' +
            '</li>';

        headerHtml += '</ul></nav>';
        return headerHtml;
    }

    // Modal and Drawer HTML to inject
    var searchModalHtml = 
        '<div id="search-modal" class="modal-overlay">' +
        '  <div class="modal-content">' +
        '    <div class="modal-header">' +
        '      <h3>🔍 Search Project Pages</h3>' +
        '      <button class="modal-close-btn" id="close-search-btn">&times;</button>' +
        '    </div>' +
        '    <div class="modal-body">' +
        '      <div class="search-input-wrapper">' +
        '        <span class="search-input-icon">🔍</span>' +
        '        <input type="text" id="search-input" placeholder="Type page title, category, or keyword..." autocomplete="off">' +
        '      </div>' +
        '      <div id="search-results" class="search-results-list"></div>' +
        '    </div>' +
        '    <div class="modal-footer">' +
        '      <span class="keyboard-tip">Navigate with <kbd>↑</kbd> <kbd>↓</kbd>, <kbd>Enter</kbd> to open</span>' +
        '      <span class="keyboard-tip">Press <kbd>Esc</kbd> to close</span>' +
        '    </div>' +
        '  </div>' +
        '</div>';

    var notesDrawerHtml =
        '<div id="notes-drawer" class="drawer-overlay">' +
        '  <div class="drawer-content">' +
        '    <div class="drawer-header">' +
        '      <h3>📝 Workspace Notes</h3>' +
        '      <div class="drawer-header-actions">' +
        '        <button class="drawer-minimize-btn" id="minimize-notes-btn" title="Minimize">&#8211;</button>' +
        '        <button class="drawer-close-btn" id="close-notes-btn">&times;</button>' +
        '      </div>' +
        '    </div>' +
        '    <div class="drawer-body">' +
        '      <div class="current-page-indicator">' +
        '        <span class="indicator-label">Adding note to:</span>' +
        '        <span class="indicator-value" id="notes-current-page-title"></span>' +
        '      </div>' +
        '      <div class="add-note-form">' +
        '        <textarea id="note-textarea" placeholder="Write a note. It saves in the site_notes cookie with this page and a timestamp." rows="3"></textarea>' +
        '        <button id="add-note-btn" class="btn btn-primary">Add Note to Page</button>' +
        '      </div>' +
        '      <div class="notes-divider"></div>' +
        '      <div class="notes-list-header">' +
        '        <h4>All Saved Notes (<span id="notes-count">0</span>)</h4>' +
        '      </div>' +
        '      <div id="notes-list" class="notes-list-container"></div>' +
        '    </div>' +
        '    <div class="drawer-footer">' +
        '      <button id="export-notes-md-btn" class="btn btn-primary">⬇️ Export .md</button>' +
        '      <button id="copy-notes-btn" class="btn btn-secondary">📋 Copy All (Markdown)</button>' +
        '      <button id="clear-notes-btn" class="btn btn-danger">🗑️ Clear All</button>' +
        '    </div>' +
        '  </div>' +
        '</div>';

    // Cookie Utilities
    function setCookie(name, value, days) {
        var expires = "";
        if (days) {
            var date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (encodeURIComponent(value) || "")  + expires + "; path=/; SameSite=Lax";
    }

    function getCookie(name) {
        var nameEQ = name + "=";
        var ca = document.cookie.split(';');
        for(var i=0;i < ca.length;i++) {
            var c = ca[i];
            while (c.charAt(0)==' ') c = c.substring(1,c.length);
            if (c.indexOf(nameEQ) == 0) return decodeURIComponent(c.substring(nameEQ.length,c.length));
        }
        return null;
    }

    // Nav dropdown section collapse state (default collapsed)
    function getCollapsedSectionsMap() {
        var raw = getCookie('site_nav_collapsed');
        if (!raw) return {};
        try {
            return JSON.parse(raw);
        } catch (e) {
            return {};
        }
    }

    function isSectionCollapsed(sectionId) {
        var map = getCollapsedSectionsMap();
        if (Object.prototype.hasOwnProperty.call(map, sectionId)) {
            return !!map[sectionId];
        }
        return true; // default collapsed
    }

    function setSectionCollapsed(sectionId, collapsed) {
        var map = getCollapsedSectionsMap();
        map[sectionId] = !!collapsed;
        setCookie('site_nav_collapsed', JSON.stringify(map), 365);
    }

    function slugify(text) {
        return String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }

    function getNotes() {
        var raw = getCookie('site_notes');
        if (!raw) return [];
        try {
            return JSON.parse(raw);
        } catch (e) {
            return [];
        }
    }

    function saveNotes(notes) {
        setCookie('site_notes', JSON.stringify(notes), 365);
        var saved = getNotes();
        if (saved.length !== notes.length) {
            alert('The site_notes cookie could not hold every note (browser cookie limit). Export to a .md file now, then delete older notes.');
            return false;
        }
        return true;
    }

    function stampNow() {
        var now = new Date();
        var date = now.toLocaleString('en-GB', {
            timeZone: 'Europe/London',
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        }) + ' UK';
        return { savedAt: now.toISOString(), date: date };
    }

    function noteTimeLabel(note) {
        if (note && note.date) return note.date;
        if (note && note.savedAt) {
            try {
                return new Date(note.savedAt).toLocaleString('en-GB', {
                    timeZone: 'Europe/London',
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false
                }) + ' UK';
            } catch (e) {
                return String(note.savedAt);
            }
        }
        return 'time not recorded';
    }

    function absoluteNoteUrl(pageUrl) {
        var url = pageUrl || '';
        if (url.indexOf('http') === 0) return url;
        var absoluteUrl = location.protocol + '//' + location.host + (location.pathname.substring(0, location.pathname.lastIndexOf('/')) + '/' + pathPrefix + url).replace(/\/\.\.\//g, '/').replace(/\/+/g, '/');
        if (location.protocol === 'file:') {
            var currentPath = location.pathname.substring(0, location.pathname.lastIndexOf('/'));
            var resolvedPath = (currentPath + '/' + pathPrefix + url);
            var stack = [];
            var parts = resolvedPath.split('/');
            for (var p = 0; p < parts.length; p++) {
                if (parts[p] === '..') stack.pop();
                else if (parts[p] !== '.' && parts[p] !== '') stack.push(parts[p]);
            }
            absoluteUrl = 'file:///' + stack.join('/');
        }
        return absoluteUrl;
    }

    function buildNotesMarkdown(notes) {
        var exported = stampNow();
        var md = '# Site Tour Notes\n\n';
        md += '- Exported: ' + exported.date + ' (`' + exported.savedAt + '`)\n';
        md += '- Storage: browser cookie `site_notes` (path=/, 365 days)\n';
        md += '- Notes: ' + notes.length + '\n\n';
        md += 'these are tasks to be asked to be implemented and would be fed back to the ai agent\n\n';
        notes.forEach(function(note, index) {
            var title = note.pageTitle || 'Untitled page';
            var path = note.pageUrl || '';
            md += '## ' + (index + 1) + '. ' + title + '\n\n';
            md += '- Page: [' + title + '](' + absoluteNoteUrl(path) + ')\n';
            md += '- Path: `' + path + '`\n';
            md += '- Time: ' + noteTimeLabel(note) + '\n';
            if (note.savedAt) md += '- ISO: `' + note.savedAt + '`\n';
            md += '\n' + (note.text || '') + '\n\n---\n\n';
        });
        return md;
    }

    function downloadTextFile(filename, text) {
        var blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
        var objectUrl = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = objectUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function() { URL.revokeObjectURL(objectUrl); }, 1500);
    }

    function flashExportButtons() {
        ['export-notes-md-btn', 'tour-export-md-btn'].forEach(function(id) {
            var btn = document.getElementById(id);
            if (!btn) return;
            var original = btn.innerHTML;
            btn.innerHTML = '✅ Saved .md';
            setTimeout(function() { btn.innerHTML = original; }, 1800);
        });
    }

    function exportNotesMarkdown() {
        var notes = getNotes();
        if (notes.length === 0) {
            alert('No notes in the site_notes cookie yet.');
            return;
        }
        var stamp = stampNow();
        var filename = 'site-tour-notes-' + stamp.savedAt.slice(0, 10) + '.md';
        downloadTextFile(filename, buildNotesMarkdown(notes));
        setCookie('site_notes_last_export', JSON.stringify({
            file: filename,
            at: stamp.savedAt,
            date: stamp.date,
            count: notes.length
        }), 365);
        flashExportButtons();
    }

    // Theme Utilities
    function getTheme() {
        return getCookie('site_theme') || 'dark';
    }

    function applyTheme(theme) {
        document.body.classList.toggle('light-theme', theme === 'light');
        var icon = document.getElementById('theme-btn-icon');
        if (icon) icon.textContent = theme === 'light' ? '🌙' : '☀️';
    }

    function toggleTheme() {
        var next = getTheme() === 'light' ? 'dark' : 'light';
        setCookie('site_theme', next, 365);
        applyTheme(next);
    }

    function escapeHtml(text) {
        var map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, function(m) { return map[m]; });
    }

    function renderNotes() {
        var notes = getNotes();
        var listContainer = document.getElementById('notes-list');
        var notesCountEl = document.getElementById('notes-count');
        var badgeEl = document.getElementById('nav-notes-badge');
        
        if (notesCountEl) notesCountEl.textContent = notes.length;
        
        // Update nav badge
        if (badgeEl) {
            if (notes.length > 0) {
                badgeEl.textContent = notes.length;
                badgeEl.style.display = 'inline-flex';
            } else {
                badgeEl.style.display = 'none';
            }
        }
        
        if (!listContainer) return;
        
        if (notes.length === 0) {
            listContainer.innerHTML = 
                '<div class="note-empty-state">' +
                '  <span style="font-size: 2rem;">📝</span>' +
                '  <p>No notes taken yet.</p>' +
                '  <p style="font-size: 0.8rem; color: var(--text-muted);">Use the box above to write notes for this page. They will save in a cookie and be accessible from any page!</p>' +
                '</div>';
            return;
        }
        
        var notesHtml = '';
        for (var i = notes.length - 1; i >= 0; i--) {
            var note = notes[i];
            var finalNoteUrl = note.pageUrl.indexOf('http') === 0 ? note.pageUrl : (pathPrefix + note.pageUrl);
            
            notesHtml += 
                '<div class="note-item" id="note-item-' + note.id + '">' +
                '  <div class="note-item-header">' +
                '    <a href="' + finalNoteUrl + '" class="note-item-page">Page: ' + escapeHtml(note.pageTitle || 'Untitled page') + '</a>' +
                '    <div style="display: flex; gap: 0.4rem;">' +
                '      <button class="note-edit-btn" data-id="' + note.id + '" title="Edit Note" style="background:transparent; border:none; color:var(--text-muted); cursor:pointer; font-size:0.85rem; transition:var(--transition-fast);">✏️</button>' +
                '      <button class="note-delete-btn" data-id="' + note.id + '" title="Delete Note" style="background:transparent; border:none; color:var(--text-muted); cursor:pointer; font-size:0.85rem; transition:var(--transition-fast);">🗑️</button>' +
                '    </div>' +
                '  </div>' +
                '  <div class="note-item-path" style="font-size:0.75rem; color:var(--text-muted); margin:0.15rem 0 0.35rem;">Path: ' + escapeHtml(note.pageUrl || '') + '</div>' +
                '  <div class="note-item-body">' +
                '    <div class="note-item-text">' + escapeHtml(note.text) + '</div>' +
                '  </div>' +
                '  <div class="note-item-date">Time: ' + escapeHtml(noteTimeLabel(note)) + '</div>' +
                '</div>';
        }
        listContainer.innerHTML = notesHtml;
        
        // Attach delete events
        var deleteBtns = listContainer.querySelectorAll('.note-delete-btn');
        deleteBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = parseInt(this.getAttribute('data-id'), 10);
                deleteNote(id);
            });
        });

        // Attach edit events
        var editBtns = listContainer.querySelectorAll('.note-edit-btn');
        editBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var id = parseInt(this.getAttribute('data-id'), 10);
                startEditNote(id);
            });
        });
    }

    function startEditNote(id) {
        var notes = getNotes();
        var note = notes.find(function(n) { return n.id === id; });
        if (!note) return;
        
        var itemEl = document.getElementById('note-item-' + id);
        if (!itemEl) return;
        
        var bodyEl = itemEl.querySelector('.note-item-body');
        if (!bodyEl) return;
        
        var headerActionEl = itemEl.querySelector('.note-item-header div');
        if (headerActionEl) headerActionEl.style.display = 'none';
        
        bodyEl.innerHTML = 
            '<div class="note-edit-container" style="display:flex; flex-direction:column; gap:0.5rem; width:100%; margin-top:0.25rem;">' +
            '  <textarea class="note-edit-textarea" rows="3" style="width:100%; background:rgba(0,0,0,0.25); border:1px solid var(--color-primary); border-radius:6px; color:var(--text-primary); padding:0.5rem; font-family:var(--font-sans); outline:none; resize:vertical; font-size:0.9rem;">' + escapeHtml(note.text) + '</textarea>' +
            '  <div style="display:flex; gap:0.4rem;">' +
            '    <button class="btn btn-primary note-save-btn" data-id="' + id + '" style="padding:0.3rem 0.6rem; font-size:0.75rem; border-radius:4px;">Save</button>' +
            '    <button class="btn btn-secondary note-cancel-btn" style="padding:0.3rem 0.6rem; font-size:0.75rem; border-radius:4px;">Cancel</button>' +
            '  </div>' +
            '</div>';
            
        var textarea = bodyEl.querySelector('.note-edit-textarea');
        if (textarea) {
            textarea.focus();
            textarea.setSelectionRange(textarea.value.length, textarea.value.length);
            
            textarea.addEventListener('keydown', function(e) {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                    e.preventDefault();
                    bodyEl.querySelector('.note-save-btn').click();
                }
            });
        }
        
        bodyEl.querySelector('.note-save-btn').addEventListener('click', function() {
            var updatedText = textarea.value;
            saveEditedNote(id, updatedText);
        });
        
        bodyEl.querySelector('.note-cancel-btn').addEventListener('click', function() {
            renderNotes();
        });
    }

    function saveEditedNote(id, text) {
        if (!text.trim()) {
            if (confirm('Saving an empty note will delete it. Proceed?')) {
                deleteNote(id);
            }
            return;
        }
        var notes = getNotes();
        var stamp = stampNow();
        
        notes.forEach(function(note) {
            if (note.id === id) {
                note.text = text;
                note.date = stamp.date + ' (edited)';
                note.savedAt = stamp.savedAt;
                note.pageUrl = note.pageUrl || currentPageUrl;
                note.pageTitle = note.pageTitle || currentPageTitle;
            }
        });
        saveNotes(notes);
        renderNotes();
        renderTourNotes();
        mountHeader();
    }

    function addNote(text) {
        if (!text.trim()) return;
        var notes = getNotes();
        var stamp = stampNow();
        
        var newNote = {
            id: Date.now(),
            pageUrl: currentPageUrl,
            pageTitle: currentPageTitle,
            text: text,
            date: stamp.date,
            savedAt: stamp.savedAt
        };
        
        notes.push(newNote);
        saveNotes(notes);
        renderNotes();
        renderTourNotes();
        mountHeader();
    }

    function deleteNote(id) {
        var notes = getNotes();
        var filtered = notes.filter(function(note) {
            return note.id !== id;
        });
        saveNotes(filtered);
        renderNotes();
        renderTourNotes();
        mountHeader();
    }

    function clearNotes() {
        if (confirm('Are you sure you want to clear all your saved notes? This will delete the cookie.')) {
            saveNotes([]);
            renderNotes();
            renderTourNotes();
            mountHeader();
        }
    }

    function copyNotes() {
        var notes = getNotes();
        if (notes.length === 0) {
            alert('No notes to copy!');
            return;
        }
        
        var md = buildNotesMarkdown(notes);
        
        var copyBtn = document.getElementById('copy-notes-btn');
        var originalText = copyBtn.innerHTML;
        
        navigator.clipboard.writeText(md).then(function() {
            copyBtn.innerHTML = '✅ Copied to Clipboard!';
            copyBtn.style.background = 'var(--gradient-success)';
            setTimeout(function() {
                copyBtn.innerHTML = originalText;
                copyBtn.style.background = '';
            }, 2000);
        }).catch(function(err) {
            console.error('Failed to copy: ', err);
            var textarea = document.createElement('textarea');
            textarea.value = md;
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                copyBtn.innerHTML = '✅ Copied to Clipboard!';
                copyBtn.style.background = 'var(--gradient-success)';
                setTimeout(function() {
                    copyBtn.innerHTML = originalText;
                    copyBtn.style.background = '';
                }, 2000);
            } catch (err2) {
                alert('Could not copy automatically. Please copy the text from the console or retry.');
                console.log(md);
            }
            document.body.removeChild(textarea);
        });
    }

    // Search Logic
    var selectedSearchResultIndex = -1;

    function renderSearchResults(query) {
        var resultsContainer = document.getElementById('search-results');
        if (!resultsContainer) return;
        
        if (!query.trim()) {
            var categories = {};
            searchIndex.forEach(function(item) {
                if (!categories[item.cat]) categories[item.cat] = [];
                categories[item.cat].push(item);
            });
            
            var suggestionsHtml = '<div style="margin-bottom: 1rem;"><h4 style="font-size:0.9rem; color:var(--text-muted); margin-bottom: 0.5rem;">Browse Categories</h4><div style="display:flex; flex-wrap:wrap; gap:0.5rem;">';
            Object.keys(categories).forEach(function(cat) {
                suggestionsHtml += '<span class="search-result-category search-cat-suggest" style="cursor:pointer;" data-category="' + cat + '">' + cat + '</span>';
            });
            suggestionsHtml += '</div></div>';
            
            suggestionsHtml += '<div><h4 style="font-size:0.9rem; color:var(--text-muted); margin-bottom: 0.5rem;">Quick Links</h4><div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem;">';
            var quickLinks = [
                { url: 'index.html', title: 'Customer Development Hub' },
                { url: '5_Symbols/stages/stage-customer-discovery.html', title: '1. Customer Discovery' },
                { url: '5_Symbols/stages/stage-customer-validation.html', title: '2. Customer Validation' },
                { url: '5_Symbols/bmc/business-model-canvas.html', title: 'Business Model Canvas' }
            ];
            quickLinks.forEach(function(link) {
                var finalLink = pathPrefix + link.url;
                suggestionsHtml += '<a href="' + finalLink + '" class="search-result-item" style="padding:0.6rem 0.8rem;"><div class="search-result-title" style="font-size:0.9rem; margin:0;">' + link.title + '</div></a>';
            });
            suggestionsHtml += '</div></div>';
            
            resultsContainer.innerHTML = suggestionsHtml;
            selectedSearchResultIndex = -1;

            // Bind click events on suggestions
            resultsContainer.querySelectorAll('.search-cat-suggest').forEach(function(el) {
                el.addEventListener('click', function() {
                    var cat = this.getAttribute('data-category');
                    var input = document.getElementById('search-input');
                    if (input) {
                        input.value = cat;
                        renderSearchResults(cat);
                    }
                });
            });
            return;
        }
        
        var terms = query.toLowerCase().split(/\s+/).filter(Boolean);
        var scoredResults = [];
        
        searchIndex.forEach(function(item) {
            var score = 0;
            var titleLower = item.title.toLowerCase();
            var descLower = item.desc.toLowerCase();
            var catLower = item.cat.toLowerCase();
            var tagsLower = item.tags.toLowerCase();
            
            terms.forEach(function(term) {
                if (catLower === term) score += 20;
                else if (catLower.indexOf(term) !== -1) score += 5;
                
                if (titleLower === term) score += 50;
                else if (titleLower.indexOf(' ' + term) !== -1 || titleLower.indexOf(term + ' ') !== -1) score += 20;
                else if (titleLower.indexOf(term) !== -1) score += 10;
                
                if (descLower.indexOf(term) !== -1) score += 5;
                if (tagsLower.indexOf(term) !== -1) score += 8;
            });
            
            if (score > 0) {
                scoredResults.push({
                    item: item,
                    score: score
                });
            }
        });
        
        scoredResults.sort(function(a, b) {
            return b.score - a.score;
        });
        
        if (scoredResults.length === 0) {
            resultsContainer.innerHTML = '<div class="search-no-results">No pages found matching "' + escapeHtml(query) + '"</div>';
            selectedSearchResultIndex = -1;
            return;
        }
        
        var topResults = scoredResults.slice(0, 8);
        var resultsHtml = '';
        topResults.forEach(function(res, index) {
            var item = res.item;
            var finalUrl = item.url.indexOf('http') === 0 ? item.url : (pathPrefix + item.url);
            
            var titleDisplay = escapeHtml(item.title);
            var descDisplay = escapeHtml(item.desc);
            
            terms.forEach(function(term) {
                var regex = new RegExp('(' + escapeRegExp(term) + ')', 'gi');
                titleDisplay = titleDisplay.replace(regex, '<mark style="background: rgba(245, 158, 11, 0.3); color: #fff; border-radius: 2px; padding: 0 2px;">$1</mark>');
                descDisplay = descDisplay.replace(regex, '<mark style="background: rgba(245, 158, 11, 0.2); color: #fff; border-radius: 2px; padding: 0 2px;">$1</mark>');
            });
            
            resultsHtml += 
                '<a href="' + finalUrl + '" class="search-result-item" data-index="' + index + '">' +
                '  <div class="search-result-info">' +
                '    <div class="search-result-title">' + titleDisplay + '</div>' +
                '    <div class="search-result-desc">' + descDisplay + '</div>' +
                '  </div>' +
                '  <span class="search-result-category">' + item.cat + '</span>' +
                '</a>';
        });
        
        resultsContainer.innerHTML = resultsHtml;
        selectedSearchResultIndex = -1;
        
        var resultItems = resultsContainer.querySelectorAll('.search-result-item');
        resultItems.forEach(function(item, idx) {
            item.addEventListener('mouseenter', function() {
                setSelectedResult(idx);
            });
        });
    }

    function escapeRegExp(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function setSelectedResult(index) {
        var resultsContainer = document.getElementById('search-results');
        if (!resultsContainer) return;
        var items = resultsContainer.querySelectorAll('.search-result-item');
        
        if (selectedSearchResultIndex >= 0 && selectedSearchResultIndex < items.length) {
            items[selectedSearchResultIndex].classList.remove('selected');
        }
        
        selectedSearchResultIndex = index;
        
        if (selectedSearchResultIndex >= 0 && selectedSearchResultIndex < items.length) {
            items[selectedSearchResultIndex].classList.add('selected');
            items[selectedSearchResultIndex].scrollIntoView({ block: 'nearest' });
        }
    }

    // Toggle Overlays
    function openSearch() {
        var modal = document.getElementById('search-modal');
        if (!modal) return;
        closeNotesQuietly();
        modal.classList.add('open');
        document.body.classList.add('overlay-open');
        
        var searchBtn = document.getElementById('nav-search-btn');
        if (searchBtn) searchBtn.classList.add('active');
        
        var input = document.getElementById('search-input');
        if (input) {
            input.value = '';
            input.focus();
            renderSearchResults('');
        }
    }

    function closeSearch() {
        var modal = document.getElementById('search-modal');
        if (!modal) return;
        modal.classList.remove('open');
        
        var searchBtn = document.getElementById('nav-search-btn');
        if (searchBtn) searchBtn.classList.remove('active');
        
        document.body.classList.remove('overlay-open');
    }

    function openNotes() {
        var drawer = document.getElementById('notes-drawer');
        if (!drawer) return;
        closeSearchQuietly();
        drawer.classList.add('open');
        
        var notesBtn = document.getElementById('nav-notes-btn');
        if (notesBtn) notesBtn.classList.add('active');
        
        var textarea = document.getElementById('note-textarea');
        if (textarea) {
            textarea.value = '';
            textarea.focus();
        }
        var pageTitleEl = document.getElementById('notes-current-page-title');
        if (pageTitleEl) {
            pageTitleEl.textContent = currentPageTitle + ' · ' + currentPageUrl;
        }
        renderNotes();
    }

    function closeNotes() {
        var drawer = document.getElementById('notes-drawer');
        if (!drawer) return;
        drawer.classList.remove('open');

        var notesBtn = document.getElementById('nav-notes-btn');
        if (notesBtn) notesBtn.classList.remove('active');
    }

    function toggleMinimizeNotes() {
        var drawer = document.getElementById('notes-drawer');
        if (!drawer) return;
        var minimized = drawer.classList.toggle('minimized');
        var btn = document.getElementById('minimize-notes-btn');
        if (btn) {
            btn.innerHTML = minimized ? '&#9633;' : '&#8211;';
            btn.title = minimized ? 'Restore' : 'Minimize';
        }
    }
    
    function closeSearchQuietly() {
        var modal = document.getElementById('search-modal');
        if (modal) modal.classList.remove('open');
        var searchBtn = document.getElementById('nav-search-btn');
        if (searchBtn) searchBtn.classList.remove('active');
    }
    
    function closeNotesQuietly() {
        var drawer = document.getElementById('notes-drawer');
        if (drawer) drawer.classList.remove('open');
        var notesBtn = document.getElementById('nav-notes-btn');
        if (notesBtn) notesBtn.classList.remove('active');
    }

    // ==========================================
    // Guided Tour Data and Logic
    // ==========================================
    var tourNarration = {
        'index.html': { title: 'Customer Development Hub', desc: 'The starting point. It maps all stages, business validation frameworks, and milestones in Steve Blank\'s framework.', emoji: '🏠' },
        '5_Symbols/strategy/motivation.html': { title: 'Founder Motivation & ICP', desc: 'The strategic \'why\' of the project. Understand Rifat\'s personal rules, target personas, revenue streams, and exit gates.', emoji: '🔥' },
        '5_Symbols/cd/cd-process.html': { title: 'Discovery Process Overview', desc: 'The roadmap for Customer Discovery: State, Test, Validate, and Exit.', emoji: '📍' },
        '5_Symbols/cd/cd-watering-holes.html': { title: 'Watering Holes & Outreach', desc: 'Where early adopters gather (Triton Square, meetups, cohorts) and outreach templates.', emoji: '🌐' },
        '5_Symbols/cd/cd-interview-guide.html': { title: 'Qualitative Interview Guide', desc: 'The core customer development interview script, focusing on customer story gathering and pain/gain signals.', emoji: '🎤' },
        '5_Symbols/cd/cd-interview-recording.html': { title: 'Interview Recording & Tracker', desc: 'The live CRM of customer discovery conversations and follow-up copy templates.', emoji: '📝' },
        '5_Symbols/cd/archived-interview-transcripts.html': { title: 'Archived Interview Transcripts', desc: 'Detailed qualitative interview notes and transcript archives from customer discovery sessions.', emoji: '📂' },
        '5_Symbols/bmc/business-model-canvas.html': { title: 'Business Model Canvas', desc: 'The full 9-box view of the business model. See how value, segments, and costs connect.', emoji: '🖼️' },
        '5_Symbols/bmc/value-proposition.html': { title: 'Value Proposition Canvas', desc: 'Connecting customer pains and gains directly to the training video MVP features.', emoji: '💎' },
        '5_Symbols/bmc/bmc-revenue-streams.html': { title: 'Revenue Streams & Pricing', desc: 'Monetization details: low-ticket mock exams ($10/mo) and high-ticket cohorts ($250-$500).', emoji: '💰' },
        '5_Symbols/hypotheses/hypothesis.html': { title: 'Hypothesis Dashboard', desc: 'The single source of truth tracking all hypotheses (H1–H34) and their validation status.', emoji: '💭' },
        '5_Symbols/hypotheses/hypothesis-connectivity.html': { title: 'Hypothesis Dependency Map', desc: 'The dependency maps explaining foundational gaps, isolated assumptions, and leaf nodes.', emoji: '🔀' },
        '5_Symbols/growth/unit-economics.html': { title: 'Unit Economics & Funnel Math', desc: 'Financial metrics and ROI calculations showing profitability and sustainability gates.', emoji: '💵' },
        '5_Symbols/comp/comp-roadmap.html': { title: 'Sales & Marketing Roadmap', desc: 'Copywriting swipe files, positioning strategies, and scaling triggers.', emoji: '🗺️' },
        '5_Symbols/dashboard/calendar.html': { title: 'Milestone Calendar', desc: 'The chronological timeline tracking actual done/TBD dates for the project.', emoji: '📅' },
        '5_Symbols/dashboard/confidence-report.html': { title: 'Business Model Confidence Report', desc: 'The final numeric verification sanity check scoring all hypotheses and site links.', emoji: '🧪' }
    };

    function decodeNavLabel(label) {
        var d = document.createElement('div');
        d.innerHTML = String(label || '');
        return (d.textContent || d.innerText || '').replace(/\s+/g, ' ').trim();
    }

    function buildTourStops() {
        var seen = {};
        var stops = [];
        var searchByUrl = {};
        searchIndex.forEach(function(item) {
            searchByUrl[item.url] = item;
        });

        function addStop(url, title, desc, emoji, cat) {
            if (!url || seen[url]) return;
            seen[url] = true;
            var indexed = searchByUrl[url] || {};
            var narration = tourNarration[url] || {};
            stops.push({
                url: url,
                title: narration.title || title || indexed.title || url,
                desc: narration.desc || desc || indexed.desc || 'Workspace page in the customer development catalog.',
                emoji: narration.emoji || emoji || getEmojiForCategory(indexed.cat || cat || ''),
                cat: indexed.cat || cat || 'Page'
            });
        }

        groups.forEach(function(group) {
            if (group.label === 'Favorites') return;
            if (group.type === 'link' && group.href) {
                addStop(group.href, decodeNavLabel(group.label), '', group.emoji, group.label);
            }
            if (group.items) {
                group.items.forEach(function(item) {
                    if (Array.isArray(item) && item[0]) {
                        addStop(item[0], decodeNavLabel(item[1]), '', group.emoji, group.label);
                    }
                });
            }
        });

        searchIndex.forEach(function(item) {
            if (item.url.indexOf('5_Symbols/toolbox/markdown_renderer.html') === 0) return;
            addStop(item.url, item.title, item.desc, getEmojiForCategory(item.cat), item.cat);
        });

        searchIndex.forEach(function(item) {
            if (item.url.indexOf('5_Symbols/toolbox/markdown_renderer.html') !== 0) return;
            addStop(item.url, item.title, item.desc, '📄', item.cat || 'Docs');
        });

        return stops;
    }

    var tourStops = buildTourStops();
    if (window.__siteMapData) window.__siteMapData.tourStops = tourStops;

    var relatedConceptsOverride = {
        '5_Symbols/strategy/slogan.html': [
            { url: '5_Symbols/strategy/positive-ai-skills-message.html', title: 'Positive AI Skills Message', emoji: '✨' },
            { url: '5_Symbols/growth/face-to-face-core-message.html', title: 'Face-to-Face Core Message', emoji: '☕' },
            { url: '5_Symbols/product/skool-about.html', title: 'Delivery Pilot About', emoji: '📝' },
            { url: '5_Symbols/bmc/value-proposition.html', title: 'Value Proposition', emoji: '💎' }
        ],
        '5_Symbols/growth/founder-voice-skool-cta.html': [
            { url: '5_Symbols/growth/video-conversion-tactics.html', title: 'Video Conversion Tactics', emoji: '🎬' },
            { url: '5_Symbols/growth/free-educational-content-strategy.html', title: 'Free Content Strategy', emoji: '📺' },
            { url: '5_Symbols/hypotheses/hyp-h5.html', title: 'H5 Organic Skool Sales', emoji: '🟡' },
            { url: '5_Symbols/cd/archived-interview-transcripts.html', title: 'Interview Transcripts', emoji: '📂' }
        ],
        '5_Symbols/execution/4dx-execution-crisis.html': [
            { url: '5_Symbols/execution/4dx-discipline-1.html', title: 'Discipline 1: Focus', emoji: '🎯' },
            { url: '5_Symbols/execution/4dx-discipline-2.html', title: 'Discipline 2: Lead Measures', emoji: '⚖️' },
            { url: '5_Symbols/execution/4dx-discipline-3.html', title: 'Discipline 3: Scoreboard', emoji: '📊' },
            { url: '5_Symbols/execution/4dx-discipline-4.html', title: 'Discipline 4: Cadence', emoji: '🔄' },
            { url: '5_Symbols/execution/eos-traction-alignment.html', title: 'EOS Traction Alignment', emoji: '📘' }
        ],
        '5_Symbols/execution/eos-traction-alignment.html': [
            { url: '5_Symbols/execution/4dx-execution-crisis.html', title: '4DX Hub', emoji: '🌪️' },
            { url: '5_Symbols/hypotheses/hyp-h23.html', title: 'H23 Execution Rhythm', emoji: '🟡' },
            { url: '5_Symbols/growth/90-day-execution-plan.html', title: '90-Day Plan', emoji: '🗓️' }
        ],
        '5_Symbols/execution/4dx-discipline-1.html': [
            { url: '5_Symbols/execution/4dx-execution-crisis.html', title: 'Execution Overview', emoji: '🌪️' },
            { url: '5_Symbols/execution/4dx-discipline-2.html', title: 'Discipline 2: Lead Measures', emoji: '⚖️' },
            { url: '5_Symbols/growth/quality-gates.html', title: 'Quality Gates', emoji: '🚦' }
        ],
        '5_Symbols/execution/4dx-discipline-2.html': [
            { url: '5_Symbols/execution/4dx-discipline-1.html', title: 'Discipline 1: Focus', emoji: '🎯' },
            { url: '5_Symbols/execution/4dx-discipline-3.html', title: 'Discipline 3: Scoreboard', emoji: '📊' },
            { url: '5_Symbols/growth/test-metrics.html', title: 'Test Metrics', emoji: '🧬' }
        ],
        '5_Symbols/execution/4dx-discipline-3.html': [
            { url: '5_Symbols/execution/4dx-discipline-2.html', title: 'Discipline 2: Lead Measures', emoji: '⚖️' },
            { url: '5_Symbols/execution/4dx-discipline-4.html', title: 'Discipline 4: Cadence', emoji: '🔄' },
            { url: '5_Symbols/dashboard/todo.html', title: 'Task List', emoji: '✅' }
        ],
        '5_Symbols/execution/4dx-discipline-4.html': [
            { url: '5_Symbols/execution/4dx-discipline-3.html', title: 'Discipline 3: Scoreboard', emoji: '📊' },
            { url: '5_Symbols/execution/4dx-execution-crisis.html', title: 'Execution Overview', emoji: '🌪️' },
            { url: '5_Symbols/strategy/single-founder-bandwidth.html', title: 'Founder Bandwidth', emoji: '🧑‍💻' }
        ],
        '5_Symbols/hypotheses/hyp-h23.html': [
            { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Hypothesis Tracker', emoji: '💭' },
            { url: '5_Symbols/execution/4dx-execution-crisis.html', title: 'Execution Overview', emoji: '🌪️' },
            { url: '5_Symbols/execution/eos-traction-alignment.html', title: 'EOS Traction Alignment', emoji: '📘' }
        ],
        'index.html': [
            { url: '5_Symbols/strategy/motivation.html', title: 'Motivation & ICP', emoji: '🔥' },
            { url: '5_Symbols/bmc/business-model-canvas.html', title: 'Business Model Canvas', emoji: '🖼️' },
            { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Hypothesis Tracker', emoji: '💭' }
        ],
        '5_Symbols/strategy/raise.html': [
            { url: '5_Symbols/strategy/motivation.html', title: 'Motivation & ICP', emoji: '🔥' },
            { url: '5_Symbols/strategy/why-certification.html', title: 'Why Certification', emoji: '🏅' },
            { url: '5_Symbols/hypotheses/hyp-h1.html', title: 'H1 Skills Expectations', emoji: '🔍' },
            { url: '5_Symbols/hypotheses/h1-not-connected.html', title: 'Why H1 Sits Alone', emoji: '🟡' }
        ],
        '5_Symbols/strategy/motivation.html': [
            { url: '5_Symbols/strategy/raise.html', title: 'R.A.I.S.E. Starting Point', emoji: '🚀' },
            { url: '5_Symbols/strategy/target-audience.html', title: 'ICP Personas', emoji: '👥' },
            { url: '5_Symbols/bmc/bmc-revenue-streams.html', title: 'Revenue Streams', emoji: '💰' },
            { url: '5_Symbols/growth/funnel-math.html', title: 'Funnel Math', emoji: '🧮' },
            { url: '5_Symbols/growth/marketing-tactics.html', title: 'Marketing Swipe File', emoji: '📰' }
        ],
        '5_Symbols/cd/cd-process.html': [
            { url: '5_Symbols/stages/stage-customer-discovery.html', title: 'Discovery Stage', emoji: '🔍' },
            { url: '5_Symbols/cd/cd-interview-guide.html', title: 'Interview Guide', emoji: '🎤' },
            { url: '5_Symbols/cd/cd-watering-holes.html', title: 'Watering Holes', emoji: '🌐' }
        ],
        '5_Symbols/cd/cd-watering-holes.html': [
            { url: '5_Symbols/cd/cd-interview-guide.html', title: 'Interview Guide', emoji: '🎤' },
            { url: '5_Symbols/cd/cd-interview-recording.html', title: 'Interview Tracker', emoji: '📝' },
            { url: '5_Symbols/cd/cd-process.html', title: 'Process Overview', emoji: '📍' }
        ],
        '5_Symbols/cd/cd-interview-guide.html': [
            { url: '5_Symbols/cd/cd-interview-recording.html', title: 'Interview Tracker', emoji: '📝' },
            { url: '5_Symbols/cd/cd-watering-holes.html', title: 'Watering Holes', emoji: '🌐' },
            { url: '5_Symbols/cd/cd-process.html', title: 'Process Overview', emoji: '📍' }
        ],
        '5_Symbols/cd/cd-interview-recording.html': [
            { url: '5_Symbols/cd/cd-interview-guide.html', title: 'Interview Guide', emoji: '🎤' },
            { url: '5_Symbols/cd/cd-watering-holes.html', title: 'Watering Holes', emoji: '🌐' },
            { url: '5_Symbols/strategy/evidence-map.html', title: 'Evidence Map', emoji: '🔍' }
        ],
        '5_Symbols/cd/archived-interview-transcripts.html': [
            { url: '5_Symbols/cd/cd-interview-recording.html', title: 'Interview Tracker', emoji: '📝' },
            { url: '5_Symbols/cd/cd-interview-guide.html', title: 'Interview Guide', emoji: '🎤' },
            { url: '5_Symbols/cd/cd-watering-holes.html', title: 'Watering Holes', emoji: '🌐' }
        ],
        '5_Symbols/bmc/business-model-canvas.html': [
            { url: '5_Symbols/bmc/value-proposition.html', title: 'Value Prop Canvas', emoji: '💎' },
            { url: '5_Symbols/bmc/bmc-revenue-streams.html', title: 'Revenue Streams', emoji: '💰' },
            { url: '5_Symbols/bmc/bmc-channels.html', title: 'Channels', emoji: '📣' },
            { url: '5_Symbols/bmc/bmc-cost-structure.html', title: 'Cost Structure', emoji: '📉' }
        ],
        '5_Symbols/bmc/value-proposition.html': [
            { url: '5_Symbols/bmc/business-model-canvas.html', title: 'Business Model Canvas', emoji: '🖼️' },
            { url: '5_Symbols/bmc/bmc-customer-segments.html', title: 'Customer Segments', emoji: '👥' },
            { url: '5_Symbols/comp/comp-mvp.html', title: 'MVP Product Details', emoji: '📦' }
        ],
        '5_Symbols/bmc/bmc-revenue-streams.html': [
            { url: '5_Symbols/bmc/business-model-canvas.html', title: 'Business Model Canvas', emoji: '🖼️' },
            { url: '5_Symbols/growth/unit-economics.html', title: 'Unit Economics', emoji: '💵' },
            { url: '5_Symbols/growth/funnel-math.html', title: 'Funnel Math', emoji: '🧮' },
            { url: '5_Symbols/strategy/motivation.html', title: 'Motivation & ICP', emoji: '🔥' }
        ],
        '5_Symbols/hypotheses/hypothesis.html': [
            { url: '5_Symbols/dashboard/hypotheses-print.html', title: 'Print Hypotheses', emoji: '🖨️' },
            { url: '5_Symbols/hypotheses/hypothesis-connectivity.html', title: 'Dependency Map', emoji: '🔀' },
            { url: '5_Symbols/hypotheses/h1-not-connected.html', title: 'Why H1 Sits Alone', emoji: '🟡' },
            { url: '5_Symbols/dashboard/confidence-report.html', title: 'Confidence Report', emoji: '🧪' },
            { url: '5_Symbols/strategy/signal-versus-noise.html', title: 'Signal versus Noise', emoji: '📡' },
            { url: '5_Symbols/dashboard/calendar.html', title: 'Milestone Calendar', emoji: '📅' }
        ],
        '5_Symbols/strategy/signal-versus-noise.html': [
            { url: '5_Symbols/strategy/evidence-map.html', title: 'Evidence Map', emoji: '🔍' },
            { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Hypothesis Dashboard', emoji: '💭' },
            { url: '5_Symbols/strategy/focus.html', title: 'Focus', emoji: '🎯' },
            { url: '5_Symbols/strategy/single-founder-bandwidth.html', title: 'Founder Bandwidth', emoji: '🧑‍💻' }
        ],
        '5_Symbols/hypotheses/hypothesis-connectivity.html': [
            { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Hypothesis Dashboard', emoji: '💭' },
            { url: '5_Symbols/hypotheses/h1-not-connected.html', title: 'Why H1 Sits Alone', emoji: '🟡' },
            { url: '5_Symbols/dashboard/confidence-report.html', title: 'Confidence Report', emoji: '🧪' },
            { url: '5_Symbols/growth/stage-timelines.html', title: 'Stage Timelines', emoji: '📅' }
        ],
        '5_Symbols/hypotheses/h1-not-connected.html': [
            { url: '5_Symbols/hypotheses/hyp-h1.html', title: 'H1 Detail', emoji: '🔍' },
            { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Hypothesis Dashboard', emoji: '💭' },
            { url: '5_Symbols/hypotheses/hypothesis-connectivity.html', title: 'Dependency Map', emoji: '🔀' },
            { url: '5_Symbols/strategy/risk-analysis.html', title: 'Risk Analysis', emoji: '⚠️' }
        ],
        '5_Symbols/growth/unit-economics.html': [
            { url: '5_Symbols/growth/funnel-math.html', title: 'Funnel Math', emoji: '🧮' },
            { url: '5_Symbols/growth/cost-side-model.html', title: 'Cost-Side Model', emoji: '📉' },
            { url: '5_Symbols/bmc/bmc-cost-structure.html', title: 'BMC Cost Structure', emoji: '📉' }
        ],
        '5_Symbols/comp/comp-roadmap.html': [
            { url: '5_Symbols/growth/marketing-tactics.html', title: 'Marketing Swipe File', emoji: '📰' },
            { url: '5_Symbols/dashboard/calendar.html', title: 'Milestone Calendar', emoji: '📅' },
            { url: '5_Symbols/growth/sales-pipeline.html', title: 'Sales Pipeline', emoji: '📊' }
        ],
        '5_Symbols/dashboard/calendar.html': [
            { url: '5_Symbols/growth/stage-timelines.html', title: 'Stage Timelines', emoji: '📅' },
            { url: '5_Symbols/growth/90-day-execution-plan.html', title: '90-Day Execution Plan', emoji: '🗓️' },
            { url: '5_Symbols/growth/quality-gates.html', title: 'Quality Gates', emoji: '🚪' },
            { url: '5_Symbols/dashboard/todo.html', title: 'Task List', emoji: '✅' }
        ],
        '5_Symbols/growth/90-day-execution-plan.html': [
            { url: '5_Symbols/growth/stage-timelines.html', title: 'Stage Timelines', emoji: '📅' },
            { url: '5_Symbols/growth/test-plan.html', title: 'Test Plan', emoji: '🧪' },
            { url: '5_Symbols/dashboard/todo.html', title: 'Task List', emoji: '✅' },
            { url: '5_Symbols/growth/mvp-roadmap.html', title: 'MVP Roadmap', emoji: '🗺️' }
        ],
        '5_Symbols/product/skool-4c.html': [
            { url: '5_Symbols/product/skool-community-golden-rules.html', title: 'Golden Rules', emoji: '🌟' },
            { url: '5_Symbols/product/skool-live-join.html', title: 'Sunday Join', emoji: '🚪' },
            { url: '5_Symbols/product/skool-lms-integration.html', title: 'Skool LMS', emoji: '🏫' },
            { url: '5_Symbols/strategy/delivery-pilot-roadmap.html', title: 'Cause: Roadmap', emoji: '🧑‍✈️' }
        ],
        '5_Symbols/product/cohort-session-permissions.html': [
            { url: '5_Symbols/product/skool-membership-questions.html', title: 'Membership Questions', emoji: '📝' },
            { url: '5_Symbols/product/skool-workshop-upload.html', title: 'Workshop Upload', emoji: '🎥' },
            { url: '5_Symbols/product/skool-community-golden-rules.html', title: 'Golden Rules', emoji: '🌟' },
            { url: '5_Symbols/hypotheses/hyp-h29.html', title: 'H29 Listen', emoji: '👂' }
        ],
        '5_Symbols/growth/mvp-roadmap.html': [
            { url: '5_Symbols/growth/audience-roadmap.html', title: 'Audience Roadmap', emoji: '🧭' },
            { url: '5_Symbols/strategy/delivery-pilot-roadmap.html', title: 'Delivery Pilot Roadmap', emoji: '🧑‍✈️' },
            { url: '5_Symbols/growth/90-day-execution-plan.html', title: '90-Day Execution Plan', emoji: '🗓️' },
            { url: '5_Symbols/hypotheses/hyp-h30.html', title: 'H30 Career Roadmap', emoji: '🧑‍✈️' }
        ],
        '5_Symbols/growth/sales-tactics.html': [
            { url: '5_Symbols/growth/fast-conversion-shorts.html', title: 'Fast-Conversion Shorts', emoji: '⚡' },
            { url: '5_Symbols/growth/courses-production-collaborative-video.html', title: 'Courses Production', emoji: '🎬' },
            { url: '5_Symbols/growth/sales-pipeline.html', title: 'Sales Pipeline', emoji: '📊' },
            { url: '5_Symbols/growth/marketing-tactics.html', title: 'Marketing Tactics', emoji: '📰' },
            { url: '5_Symbols/growth/video-conversion-tactics.html', title: 'Video Conversion Tactics', emoji: '🎬' }
        ],
        '5_Symbols/growth/courses-production-collaborative-video.html': [
            { url: '5_Symbols/hypotheses/hyp-h34.html', title: 'H34 Co-Production', emoji: '🎬' },
            { url: '5_Symbols/growth/sales-tactics.html', title: 'Sales Tactics', emoji: '🎯' },
            { url: '5_Symbols/growth/marketing-tactics.html', title: 'Marketing Tactics', emoji: '📰' },
            { url: '5_Symbols/growth/animation-shorts-pipeline.html', title: 'Animation Pipeline', emoji: '🎬' },
            { url: '5_Symbols/growth/course-curriculum-learning-objectives.html', title: 'Learning Objectives', emoji: '🎯' },
            { url: '5_Symbols/product/skool-static-posts.html', title: 'Living Hubs', emoji: '📌' },
            { url: '5_Symbols/hypotheses/hyp-h29.html', title: 'H29 Listen', emoji: '👂' }
        ],
        '5_Symbols/hypotheses/hyp-h34.html': [
            { url: '5_Symbols/growth/courses-production-collaborative-video.html', title: 'Courses Production SOP', emoji: '🎬' },
            { url: '5_Symbols/hypotheses/hyp-h29.html', title: 'H29 Listen', emoji: '👂' },
            { url: '5_Symbols/hypotheses/hyp-h2.html', title: 'H2 Animation', emoji: '🔍' },
            { url: '5_Symbols/hypotheses/hyp-h10.html', title: 'H10 Retention', emoji: '📈' }
        ],
        '5_Symbols/hypotheses/hyp-h35.html': [
            { url: '5_Symbols/growth/cohort-prep.html', title: 'Cohort Prep · Badges', emoji: '🏅' },
            { url: '5_Symbols/hypotheses/hyp-h30.html', title: 'H30 Delivery Pilot Roadmap', emoji: '🚀' },
            { url: '5_Symbols/hypotheses/hyp-h34.html', title: 'H34 Co-Production', emoji: '🎬' }
        ],
        '5_Symbols/hypotheses/hyp-h37.html': [
            { url: '5_Symbols/reports/november-2026-business-update.html', title: 'November 2026 Report', emoji: '📅' },
            { url: '5_Symbols/bmc/bmc-key-resources.html', title: 'Key Resources', emoji: '🏗️' },
            { url: '5_Symbols/hypotheses/hyp-h2.html', title: 'H2 Animation', emoji: '🔍' },
            { url: '5_Symbols/hypotheses/hyp-h34.html', title: 'H34 Co-Production', emoji: '🎬' }
        ],
        '5_Symbols/hypotheses/hyp-h36.html': [
            { url: '5_Symbols/reports/november-2026-business-update.html', title: 'November 2026 Report', emoji: '📅' },
            { url: '5_Symbols/bmc/bmc-revenue-streams.html', title: 'Revenue Streams', emoji: '💵' },
            { url: '5_Symbols/hypotheses/hyp-h5.html', title: 'H5 Cohorts', emoji: '📅' },
            { url: '5_Symbols/hypotheses/hyp-h17.html', title: 'H17 Onsite Cambridge', emoji: '🏫' }
        ],
        '5_Symbols/reports/november-2026-business-update.html': [
            { url: '5_Symbols/bmc/business-model-canvas.html', title: 'Business Model Canvas', emoji: '🖼️' },
            { url: '5_Symbols/hypotheses/hyp-h36.html', title: 'H36 Students Free', emoji: '🎓' },
            { url: '5_Symbols/bmc/bmc-cost-structure.html', title: 'Cost Structure', emoji: '💰' },
            { url: '5_Symbols/reports/reports-hub.html', title: 'Reports Hub', emoji: '📚' }
        ],
        '5_Symbols/growth/cohort-prep.html': [
            { url: '5_Symbols/hypotheses/hyp-h35.html', title: 'H35 Badge Ladder', emoji: '🏅' },
            { url: '5_Symbols/strategy/delivery-pilot-roadmap.html', title: 'Delivery Pilot Roadmap', emoji: '🚀' },
            { url: '5_Symbols/hypotheses/hyp-h5.html', title: 'H5 Cohorts', emoji: '📅' },
            { url: '5_Symbols/hypotheses/hyp-h8.html', title: 'H8 Peer Accountability', emoji: '🤝' }
        ],
        '5_Symbols/growth/fast-conversion-shorts.html': [
            { url: '5_Symbols/growth/sales-tactics.html', title: 'Sales Tactics', emoji: '🎯' },
            { url: '5_Symbols/growth/marketing-tactics.html', title: 'Marketing Tactics', emoji: '📰' },
            { url: '5_Symbols/growth/video-conversion-tactics.html', title: 'Video Conversion Tactics', emoji: '🎬' },
            { url: '5_Symbols/growth/sales-pipeline.html', title: 'Sales Pipeline', emoji: '📊' },
            { url: '5_Symbols/growth/founder-voice-skool-cta.html', title: 'Founder Voice SOP', emoji: '🎙️' }
        ],
        '5_Symbols/growth/funfair-tokens.html': [
            { url: '5_Symbols/growth/marketing-tactics.html', title: 'Marketing Tactics', emoji: '📰' },
            { url: '5_Symbols/product/exam-prep-product.html', title: 'Exam Prep Bundle', emoji: '📦' },
            { url: '5_Symbols/strategy/delivery-pilot-roadmap.html', title: 'Delivery Pilot Roadmap', emoji: '🧑‍✈️' },
            { url: '5_Symbols/product/skool-offer-ideas.html', title: 'Skool Offer Ideas', emoji: '💡' }
        ],
        '5_Symbols/dashboard/sitemap.html': [
            { url: '5_Symbols/dashboard/latest-pages.html', title: 'Latest Pages', emoji: '📅' },
            { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Hypothesis Dashboard', emoji: '💭' },
            { url: 'index.html', title: 'Hub', emoji: '🏠' }
        ],
        '5_Symbols/dashboard/confidence-report.html': [
            { url: '5_Symbols/dashboard/hypotheses-print.html', title: 'Print Hypotheses', emoji: '🖨️' },
            { url: '5_Symbols/dashboard/how-to-move-the-score.html', title: 'How to Move the Score', emoji: '📈' },
            { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Hypothesis Dashboard', emoji: '💭' },
            { url: '5_Symbols/growth/quality-gates.html', title: 'Quality Gates', emoji: '🚪' },
            { url: '5_Symbols/strategy/evidence-map.html', title: 'Evidence Map', emoji: '🔍' }
        ],
        '5_Symbols/dashboard/hypotheses-print.html': [
            { url: '5_Symbols/dashboard/confidence-report.html', title: 'Confidence Report', emoji: '🧪' },
            { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Hypothesis Dashboard', emoji: '💭' },
            { url: '5_Symbols/cd/cd-interview-pdf.html', title: 'Interview PDF', emoji: '📄' },
            { url: '5_Symbols/strategy/evidence-map.html', title: 'Evidence Map', emoji: '🔍' }
        ],
        '5_Symbols/dashboard/how-to-move-the-score.html': [
            { url: '5_Symbols/dashboard/confidence-report.html', title: 'Confidence Report', emoji: '🧪' },
            { url: '5_Symbols/growth/community-building-score.html', title: 'Community & Model Score', emoji: '🌱' },
            { url: '5_Symbols/hypotheses/hyp-h9.html', title: 'H9 $10k Gate', emoji: '🚪' },
            { url: '5_Symbols/hypotheses/hyp-h21.html', title: 'H21 $29 Bundle', emoji: '📦' }
        ],
        '5_Symbols/hypotheses/hyp-h27.html': [
            { url: '5_Symbols/strategy/practice-exams-gap.html', title: 'Practice Exam Gap', emoji: '⚠️' },
            { url: '5_Symbols/hypotheses/hyp-h21.html', title: 'H21 $29 Bundle', emoji: '📦' },
            { url: '5_Symbols/hypotheses/hyp-h8.html', title: 'H8 Cohort PMF', emoji: '💎' },
            { url: '5_Symbols/product/exam-performance-evidence.html', title: 'Exam Performance Evidence', emoji: '📊' }
        ],
        '5_Symbols/growth/hundred-k-opportunity-cost-pivot.html': [
            { url: '5_Symbols/hypotheses/hyp-h33.html', title: 'H33 Kill Gate', emoji: '⛔' },
            { url: '5_Symbols/growth/quality-gates.html', title: 'Quality Gates', emoji: '🚪' },
            { url: '5_Symbols/strategy/when-to-pivot.html', title: 'When to Pivot', emoji: '🔄' },
            { url: '5_Symbols/dashboard/calendar.html', title: 'Milestone Calendar', emoji: '📅' }
        ],
        '5_Symbols/hypotheses/hyp-h33.html': [
            { url: '5_Symbols/growth/hundred-k-opportunity-cost-pivot.html', title: '£100k Milestone', emoji: '⛔' },
            { url: '5_Symbols/hypotheses/hyp-h9.html', title: 'H9 $10k Gate', emoji: '🚪' },
            { url: '5_Symbols/hypotheses/hyp-h11.html', title: 'H11 $100k ARR', emoji: '🏢' },
            { url: '5_Symbols/strategy/when-to-pivot.html', title: 'When to Pivot', emoji: '🔄' }
        ]
    };

    function getPageTitleFromSearchIndex(file) {
        for (var i = 0; i < searchIndex.length; i++) {
            if (searchIndex[i].url === file) {
                return searchIndex[i].title;
            }
        }
        var clean = file.replace('.html', '').replace(/-/g, ' ');
        return clean.charAt(0).toUpperCase() + clean.slice(1);
    }

    function tourUrlKey(url) {
        return decodeURIComponent(url || '').split('#')[0];
    }

    function findCurrentTourIndex() {
        var current = tourUrlKey(currentPageUrl);
        for (var i = 0; i < tourStops.length; i++) {
            if (tourUrlKey(tourStops[i].url) === current) {
                return i;
            }
        }
        return -1;
    }

    var TOUR_VISITED_KEY = 'site_tour_visited';
    var TOUR_DRAFT_KEY = 'site_tour_drafts';

    function getVisitedStops() {
        var raw = getCookie(TOUR_VISITED_KEY);
        if (!raw) {
            try {
                var fromLs = localStorage.getItem(TOUR_VISITED_KEY);
                if (fromLs) {
                    setCookie(TOUR_VISITED_KEY, fromLs, 365);
                    return JSON.parse(fromLs);
                }
            } catch (e) {}
            return [];
        }
        try {
            return JSON.parse(raw);
        } catch (e) {
            return [];
        }
    }

    function markStopVisited(url) {
        if (!url) return;
        var list = getVisitedStops();
        if (list.indexOf(url) === -1) {
            list.push(url);
            setCookie(TOUR_VISITED_KEY, JSON.stringify(list), 365);
        }
    }

    function getTourDrafts() {
        var raw = getCookie(TOUR_DRAFT_KEY);
        if (!raw) {
            try {
                var fromLs = localStorage.getItem(TOUR_DRAFT_KEY);
                if (fromLs) {
                    setCookie(TOUR_DRAFT_KEY, fromLs, 365);
                    return JSON.parse(fromLs);
                }
            } catch (e) {}
            return {};
        }
        try {
            return JSON.parse(raw);
        } catch (e) {
            return {};
        }
    }

    function setTourDraft(url, text) {
        var drafts = getTourDrafts();
        if (text && text.trim()) drafts[url] = text;
        else delete drafts[url];
        setCookie(TOUR_DRAFT_KEY, JSON.stringify(drafts), 365);
    }

    function tourNoteItemHtml(note) {
        return '<div class="tour-note-item" data-id="' + note.id + '">' +
            '  <div class="tour-note-page"><strong>Page:</strong> ' + escapeHtml(note.pageTitle || 'Untitled page') + '</div>' +
            '  <div class="tour-note-path"><strong>Path:</strong> ' + escapeHtml(note.pageUrl || '') + '</div>' +
            '  <div class="tour-note-text">' + escapeHtml(note.text) + '</div>' +
            '  <div class="tour-note-meta">' +
            '    <span><strong>Time:</strong> ' + escapeHtml(noteTimeLabel(note)) + '</span>' +
            '    <button type="button" class="tour-note-delete" data-id="' + note.id + '" title="Delete note">🗑️</button>' +
            '  </div>' +
            '</div>';
    }

    function notesForCurrentPage() {
        return getNotes().filter(function(note) {
            return tourUrlKey(note.pageUrl) === tourUrlKey(currentPageUrl);
        });
    }

    function findNextUnvisitedIndex(fromIdx) {
        var visited = getVisitedStops();
        var start = fromIdx < 0 ? 0 : fromIdx + 1;
        for (var i = start; i < tourStops.length; i++) {
            if (visited.indexOf(tourStops[i].url) === -1) return i;
        }
        for (var j = 0; j < start && j < tourStops.length; j++) {
            if (visited.indexOf(tourStops[j].url) === -1) return j;
        }
        return -1;
    }

    function getRelatedConceptsForPage(file) {
        var key = tourUrlKey(file || currentPageUrl);
        if (relatedConceptsOverride[key]) {
            return relatedConceptsOverride[key];
        }

        var currentCat = null;
        for (var i = 0; i < searchIndex.length; i++) {
            if (searchIndex[i].url === key) {
                currentCat = searchIndex[i].cat;
                break;
            }
        }

        var related = [];
        if (currentCat) {
            for (var j = 0; j < searchIndex.length; j++) {
                var item = searchIndex[j];
                if (item.url !== key && item.cat === currentCat) {
                    related.push({
                        url: item.url,
                        title: item.title,
                        emoji: getEmojiForCategory(item.cat)
                    });
                    if (related.length >= 3) break;
                }
            }
        }

        if (related.length < 3) {
            var fallbacks = [
                { url: 'index.html', title: 'Customer Development Hub', emoji: '🏠' },
                { url: '5_Symbols/strategy/motivation.html', title: 'Motivation & ICP', emoji: '🔥' },
                { url: '5_Symbols/hypotheses/hypothesis.html', title: 'Hypothesis Dashboard', emoji: '💭' }
            ];
            for (var k = 0; k < fallbacks.length; k++) {
                if (fallbacks[k].url !== key && !related.some(function(r) { return r.url === fallbacks[k].url; })) {
                    related.push(fallbacks[k]);
                    if (related.length >= 3) break;
                }
            }
        }

        return related;
    }

    function getEmojiForCategory(cat) {
        switch(cat) {
            case 'Hub': return '🏠';
            case 'Stage': return '🗺️';
            case 'Process': return '📍';
            case 'Discovery': return '🔍';
            case 'Strategy': return '🎯';
            case 'Business Model': return '📊';
            case 'Growth': return '📈';
            case 'Product': return '🏫';
            case 'Components': return '🧩';
            case 'Docs': return '📄';
            case 'Dashboard': return '📋';
            case 'Execution': return '🌪️';
            case 'Hypothesis Detail': return '💭';
            case 'Discovery Detail': return '🔬';
            case 'References': return '📚';
            default: return '🔗';
        }
    }

    function buildTourSelectOptions(filterText, currentStopIdx) {
        var q = (filterText || '').toLowerCase().trim();
        var html = '<option value="">🧭 Jump to any page (' + tourStops.length + ')</option>';
        var lastCat = null;
        var openGroup = false;
        tourStops.forEach(function(stop, idx) {
            var hay = ((idx + 1) + ' ' + stop.title + ' ' + stop.cat + ' ' + stop.url).toLowerCase();
            if (q && hay.indexOf(q) === -1) return;
            if (stop.cat !== lastCat) {
                if (openGroup) html += '</optgroup>';
                html += '<optgroup label="' + escapeHtml(stop.cat) + '">';
                openGroup = true;
                lastCat = stop.cat;
            }
            var selected = (idx === currentStopIdx) ? ' selected' : '';
            var visited = getVisitedStops().indexOf(stop.url) !== -1 ? ' ✓' : '';
            html += '<option value="' + stop.url + '"' + selected + '>' + (idx + 1) + '. ' + stop.emoji + ' ' + escapeHtml(stop.title) + visited + '</option>';
        });
        if (openGroup) html += '</optgroup>';
        return html;
    }

    function buildTourHtml() {
        var currentStopIdx = findCurrentTourIndex();
        var isCurrentStop = currentStopIdx !== -1;
        var stepNumText = "";
        var stepTitleText = "";
        var stepDescText = "";
        var progressPercent = 0;
        var visited = getVisitedStops();
        if (isCurrentStop) markStopVisited(tourStops[currentStopIdx].url);
        visited = getVisitedStops();
        var visitedCount = visited.length;

        if (isCurrentStop) {
            var stop = tourStops[currentStopIdx];
            stepNumText = "Stop " + (currentStopIdx + 1) + " of " + tourStops.length;
            stepTitleText = stop.emoji + " " + stop.title;
            stepDescText = stop.desc;
            progressPercent = Math.round((visitedCount / tourStops.length) * 100);
        } else {
            stepNumText = "Off-catalog page";
            stepTitleText = getPageTitleFromSearchIndex(currentFile);
            stepDescText = "This page is not in the search catalog yet. Notes still save against it; use Jump to continue the full-site tour.";
            progressPercent = Math.round((visitedCount / Math.max(tourStops.length, 1)) * 100);
        }

        var relatedLinksHtml = "";
        var related = getRelatedConceptsForPage(currentPageUrl);
        if (related && related.length > 0) {
            relatedLinksHtml += '<div class="tour-related-section">' +
                '<span class="tour-section-title">Related Concepts</span>' +
                '<div class="tour-related-grid">';
            related.forEach(function(item) {
                var finalHref = item.url.indexOf('http') === 0 ? item.url : (pathPrefix + item.url);
                var emoji = item.emoji || '🔗';
                relatedLinksHtml += '<a href="' + finalHref + '" class="tour-related-item">' +
                    '<span class="emoji">' + emoji + '</span> ' +
                    '<span>' + escapeHtml(item.title) + '</span>' +
                    '</a>';
            });
            relatedLinksHtml += '</div></div>';
        }

        var pageNotes = notesForCurrentPage();
        var drafts = getTourDrafts();
        var draftText = drafts[currentPageUrl] || '';
        var notesListHtml = '';
        if (pageNotes.length === 0) {
            notesListHtml = '<p class="tour-notes-empty">No notes on this stop yet. Highlight page text to drop it in, then save.</p>';
        } else {
            pageNotes.slice().reverse().forEach(function(note) {
                notesListHtml += tourNoteItemHtml(note);
            });
        }

        var prevDisabled = currentStopIdx <= 0 ? ' disabled' : '';
        var nextDisabled = (currentStopIdx === -1 || currentStopIdx >= tourStops.length - 1) ? ' disabled' : '';
        var prevHref = currentStopIdx > 0 ? (pathPrefix + tourStops[currentStopIdx - 1].url) : '#';
        var nextHref = (currentStopIdx !== -1 && currentStopIdx < tourStops.length - 1) ? (pathPrefix + tourStops[currentStopIdx + 1].url) : '#';
        var nextUnvisitedIdx = findNextUnvisitedIndex(currentStopIdx);
        var nextUnvisitedHref = nextUnvisitedIdx !== -1 ? (pathPrefix + tourStops[nextUnvisitedIdx].url) : '#';
        var nextUnvisitedDisabled = nextUnvisitedIdx === -1 ? ' disabled' : '';

        var openClass = (getCookie('site_tour_open') === 'true') ? ' open' : '';
        var badgeText = (currentStopIdx !== -1 ? (currentStopIdx + 1) + '/' + tourStops.length : tourStops.length);

        var tourHtml =
            '<div class="tour-container">' +
            '  <button id="tour-fab-btn" class="tour-fab" title="Site Tour Guide — every page, with notes">' +
            '    <span>🧭</span>' +
            '    <span>Guided Tour</span>' +
            '    <span class="badge">' + badgeText + '</span>' +
            '  </button>' +
            '  <div id="tour-card-panel" class="tour-card' + openClass + '">' +
            '    <div class="tour-header">' +
            '      <h4>🧭 Site Tour Guide</h4>' +
            '      <button id="tour-close-btn" class="tour-close-btn" title="Collapse Tour">&times;</button>' +
            '    </div>' +
            '    <div class="tour-body">' +
            '      <div class="tour-step-info">' +
            '        <span class="tour-step-indicator">' + stepNumText + ' · ' + visitedCount + ' visited</span>' +
            '        <span class="tour-step-title">' + escapeHtml(stepTitleText) + '</span>' +
            '        <p class="tour-step-desc">' + escapeHtml(stepDescText) + '</p>' +
            '      </div>' +
            '      <div class="tour-progress-container" title="' + visitedCount + ' of ' + tourStops.length + ' pages visited">' +
            '        <div class="tour-progress-bar" style="width: ' + progressPercent + '%;"></div>' +
            '      </div>' +
            relatedLinksHtml +
            '      <div class="tour-notes-section">' +
            '        <span class="tour-section-title">📝 Notes on this stop (<span id="tour-page-notes-count">' + pageNotes.length + '</span>)</span>' +
            '        <p class="tour-notes-context">Page: <strong>' + escapeHtml(currentPageTitle) + '</strong><br>Path: <code>' + escapeHtml(currentPageUrl) + '</code><br>Saved in cookie <code>site_notes</code> with page + time.</p>' +
            '        <textarea id="tour-note-textarea" class="tour-note-textarea" rows="3" placeholder="Write a note for this page. Save stores page + UK time in the site_notes cookie. Highlight page text to capture it.">' + escapeHtml(draftText) + '</textarea>' +
            '        <div class="tour-notes-actions">' +
            '          <button type="button" id="tour-save-note-btn" class="tour-btn btn-next">Save note</button>' +
            '          <button type="button" id="tour-export-md-btn" class="tour-btn">⬇️ Export .md</button>' +
            '          <button type="button" id="tour-copy-page-notes-btn" class="tour-btn">Copy page</button>' +
            '          <button type="button" id="tour-open-all-notes-btn" class="tour-btn">All notes</button>' +
            '        </div>' +
            '        <div id="tour-notes-list" class="tour-notes-list">' + notesListHtml + '</div>' +
            '      </div>' +
            '    </div>' +
            '    <div class="tour-footer">' +
            '      <div class="tour-actions">' +
            '        <a href="' + prevHref + '" id="tour-prev-btn" class="tour-btn' + (prevDisabled ? ' disabled' : '') + '"' + prevDisabled + '>◀ Prev</a>' +
            '        <a href="' + nextUnvisitedHref + '" id="tour-next-unvisited-btn" class="tour-btn' + (nextUnvisitedDisabled ? ' disabled' : '') + '"' + nextUnvisitedDisabled + '>Next unread</a>' +
            '        <a href="' + nextHref + '" id="tour-next-btn" class="tour-btn btn-next' + (nextDisabled ? ' disabled' : '') + '"' + nextDisabled + '>Next ▶</a>' +
            '      </div>' +
            '      <div class="tour-select-wrapper">' +
            '        <input type="search" id="tour-stop-filter" class="tour-stop-filter" placeholder="Filter ' + tourStops.length + ' pages…" autocomplete="off">' +
            '        <select id="tour-select-box" class="tour-select" size="8">' +
            buildTourSelectOptions('', currentStopIdx) +
            '        </select>' +
            '      </div>' +
            '    </div>' +
            '  </div>' +
            '</div>';

        return tourHtml;
    }

    function renderTourNotes() {
        var list = document.getElementById('tour-notes-list');
        var countEl = document.getElementById('tour-page-notes-count');
        if (!list) return;
        var pageNotes = notesForCurrentPage();
        if (countEl) countEl.textContent = pageNotes.length;
        if (pageNotes.length === 0) {
            list.innerHTML = '<p class="tour-notes-empty">No notes on this stop yet. Highlight page text to drop it in, then save.</p>';
            return;
        }
        var html = '';
        pageNotes.slice().reverse().forEach(function(note) {
            html += tourNoteItemHtml(note);
        });
        list.innerHTML = html;
        list.querySelectorAll('.tour-note-delete').forEach(function(btn) {
            btn.addEventListener('click', function() {
                deleteNote(parseInt(this.getAttribute('data-id'), 10));
            });
        });
    }

    function copyPageTourNotes() {
        var pageNotes = notesForCurrentPage();
        if (pageNotes.length === 0) {
            alert('No notes on this page yet.');
            return;
        }
        var md = '# Notes — ' + currentPageTitle + '\n\n';
        md += '- Page: [' + currentPageTitle + '](' + absoluteNoteUrl(currentPageUrl) + ')\n';
        md += '- Path: `' + currentPageUrl + '`\n';
        md += '- Storage: cookie `site_notes`\n\n';
        pageNotes.forEach(function(note) {
            md += '### Time: ' + noteTimeLabel(note) + '\n';
            if (note.savedAt) md += '- ISO: `' + note.savedAt + '`\n';
            md += '\n' + note.text + '\n\n---\n\n';
        });
        var btn = document.getElementById('tour-copy-page-notes-btn');
        var original = btn ? btn.innerHTML : '';
        var done = function() {
            if (!btn) return;
            btn.innerHTML = 'Copied';
            setTimeout(function() { btn.innerHTML = original; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(md).then(done).catch(function() {
                window.prompt('Copy these notes:', md);
            });
        } else {
            window.prompt('Copy these notes:', md);
        }
    }

    function initTourEvents() {
        var tourFabBtn = document.getElementById('tour-fab-btn');
        var tourCardPanel = document.getElementById('tour-card-panel');
        var tourCloseBtn = document.getElementById('tour-close-btn');
        var tourSelectBox = document.getElementById('tour-select-box');
        var tourFilter = document.getElementById('tour-stop-filter');
        var tourSaveBtn = document.getElementById('tour-save-note-btn');
        var tourTextarea = document.getElementById('tour-note-textarea');
        var tourCopyBtn = document.getElementById('tour-copy-page-notes-btn');
        var tourExportBtn = document.getElementById('tour-export-md-btn');
        var tourOpenAllBtn = document.getElementById('tour-open-all-notes-btn');

        if (tourFabBtn && tourCardPanel) {
            tourFabBtn.addEventListener('click', function(e) {
                e.preventDefault();
                var isOpen = tourCardPanel.classList.contains('open');
                if (isOpen) {
                    tourCardPanel.classList.remove('open');
                    setCookie('site_tour_open', 'false', 30);
                } else {
                    tourCardPanel.classList.add('open');
                    setCookie('site_tour_open', 'true', 30);
                    if (tourTextarea) tourTextarea.focus();
                }
            });
        }

        if (tourCloseBtn && tourCardPanel) {
            tourCloseBtn.addEventListener('click', function(e) {
                e.preventDefault();
                tourCardPanel.classList.remove('open');
                setCookie('site_tour_open', 'false', 30);
            });
        }

        if (tourSelectBox) {
            tourSelectBox.addEventListener('change', function() {
                var url = this.value;
                if (url) {
                    var finalHref = url.indexOf('http') === 0 ? url : (pathPrefix + url);
                    window.location.href = finalHref;
                }
            });
        }

        if (tourFilter && tourSelectBox) {
            tourFilter.addEventListener('input', function() {
                var currentStopIdx = findCurrentTourIndex();
                tourSelectBox.innerHTML = buildTourSelectOptions(this.value, currentStopIdx);
            });
        }

        if (tourSaveBtn && tourTextarea) {
            tourSaveBtn.addEventListener('click', function() {
                addNote(tourTextarea.value);
                tourTextarea.value = '';
                setTourDraft(currentPageUrl, '');
                renderTourNotes();
            });
            tourTextarea.addEventListener('input', function() {
                setTourDraft(currentPageUrl, this.value);
            });
            tourTextarea.addEventListener('keydown', function(e) {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                    e.preventDefault();
                    tourSaveBtn.click();
                }
            });
        }

        if (tourCopyBtn) {
            tourCopyBtn.addEventListener('click', copyPageTourNotes);
        }

        if (tourExportBtn) {
            tourExportBtn.addEventListener('click', exportNotesMarkdown);
        }

        if (tourOpenAllBtn) {
            tourOpenAllBtn.addEventListener('click', function() {
                openNotes();
            });
        }

        var notesList = document.getElementById('tour-notes-list');
        if (notesList) {
            notesList.querySelectorAll('.tour-note-delete').forEach(function(btn) {
                btn.addEventListener('click', function() {
                    deleteNote(parseInt(this.getAttribute('data-id'), 10));
                });
            });
        }

        document.addEventListener('mouseup', function(e) {
            var panel = document.getElementById('tour-card-panel');
            if (!panel || !panel.classList.contains('open')) return;
            if (panel.contains(e.target)) return;
            var drawer = document.getElementById('notes-drawer');
            if (drawer && drawer.classList.contains('open') && !drawer.classList.contains('minimized')) return;
            var selection = window.getSelection();
            var text = selection ? selection.toString().trim() : '';
            if (!text) return;
            var textarea = document.getElementById('tour-note-textarea');
            if (!textarea) return;
            textarea.value = textarea.value ? (textarea.value + '\n\n' + text) : text;
            setTourDraft(currentPageUrl, textarea.value);
            selection.removeAllRanges();
        });
    }

    // Initialize overlays and events
    function initOverlays() {
        if (document.getElementById('workspace-overlays-container')) return;

        var overlayDiv = document.createElement('div');
        overlayDiv.id = 'workspace-overlays-container';
        overlayDiv.innerHTML = searchModalHtml + notesDrawerHtml + buildTourHtml();
        document.body.appendChild(overlayDiv);
        
        var closeSearchBtn = document.getElementById('close-search-btn');
        if (closeSearchBtn) {
            closeSearchBtn.addEventListener('click', closeSearch);
        }
        
        var searchModal = document.getElementById('search-modal');
        if (searchModal) {
            searchModal.addEventListener('click', function(e) {
                if (e.target === searchModal) {
                    closeSearch();
                }
            });
        }
        
        var searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', function() {
                renderSearchResults(this.value);
            });
            
            searchInput.addEventListener('keydown', function(e) {
                var resultsContainer = document.getElementById('search-results');
                if (!resultsContainer) return;
                var items = resultsContainer.querySelectorAll('.search-result-item');
                
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    if (items.length > 0) {
                        var nextIdx = (selectedSearchResultIndex + 1) % items.length;
                        setSelectedResult(nextIdx);
                    }
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    if (items.length > 0) {
                        var prevIdx = selectedSearchResultIndex - 1;
                        if (prevIdx < 0) prevIdx = items.length - 1;
                        setSelectedResult(prevIdx);
                    }
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    if (selectedSearchResultIndex >= 0 && selectedSearchResultIndex < items.length) {
                        items[selectedSearchResultIndex].click();
                    } else if (items.length > 0) {
                        items[0].click();
                    }
                }
            });
        }
        
        var closeNotesBtn = document.getElementById('close-notes-btn');
        if (closeNotesBtn) {
            closeNotesBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                closeNotes();
            });
        }

        var minimizeNotesBtn = document.getElementById('minimize-notes-btn');
        if (minimizeNotesBtn) {
            minimizeNotesBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleMinimizeNotes();
            });
        }

        var notesDrawer = document.getElementById('notes-drawer');
        if (notesDrawer) {
            notesDrawer.addEventListener('click', function(e) {
                if (e.target === notesDrawer) {
                    closeNotes();
                }
            });

            var notesDrawerHeader = notesDrawer.querySelector('.drawer-header');
            if (notesDrawerHeader) {
                notesDrawerHeader.addEventListener('click', function(e) {
                    if (notesDrawer.classList.contains('minimized')) {
                        toggleMinimizeNotes();
                    }
                });
            }
        }
        
        var addNoteBtn = document.getElementById('add-note-btn');
        var noteTextarea = document.getElementById('note-textarea');
        if (addNoteBtn && noteTextarea) {
            addNoteBtn.addEventListener('click', function() {
                addNote(noteTextarea.value);
                noteTextarea.value = '';
            });
            
            noteTextarea.addEventListener('keydown', function(e) {
                if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                    e.preventDefault();
                    addNoteBtn.click();
                }
            });
        }
        
        var exportNotesMdBtn = document.getElementById('export-notes-md-btn');
        if (exportNotesMdBtn) {
            exportNotesMdBtn.addEventListener('click', exportNotesMarkdown);
        }

        var copyNotesBtn = document.getElementById('copy-notes-btn');
        if (copyNotesBtn) {
            copyNotesBtn.addEventListener('click', copyNotes);
        }
        
        var clearNotesBtn = document.getElementById('clear-notes-btn');
        if (clearNotesBtn) {
            clearNotesBtn.addEventListener('click', clearNotes);
        }
        
        // When the notes drawer is open, capture any text the user highlights
        // on the page and drop it straight into the note textarea.
        document.addEventListener('mouseup', function(e) {
            var drawer = document.getElementById('notes-drawer');
            if (!drawer || !drawer.classList.contains('open') || drawer.classList.contains('minimized')) return;
            if (drawer.contains(e.target)) return;

            var selection = window.getSelection();
            var text = selection ? selection.toString().trim() : '';
            if (!text) return;

            var textarea = document.getElementById('note-textarea');
            if (!textarea) return;

            textarea.value = textarea.value ? (textarea.value + '\n\n' + text) : text;
            selection.removeAllRanges();
        });

        document.addEventListener('keydown', function(e) {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                var searchModalOpen = document.getElementById('search-modal').classList.contains('open');
                if (searchModalOpen) {
                    closeSearch();
                } else {
                    openSearch();
                }
            } else if (e.key === 'Escape') {
                closeSearch();
                closeNotes();
            }
        });
        
        renderNotes();
        initTourEvents();
        renderTourNotes();
    }

    function toggleNavSection(header) {
        var sectionId = header.getAttribute('data-section');
        if (!sectionId) return;
        var collapsed = !header.classList.contains('collapsed');
        header.classList.toggle('collapsed', collapsed);
        header.setAttribute('aria-expanded', String(!collapsed));
        var caret = header.querySelector('.nav-dropdown-header-caret');
        if (caret) caret.innerHTML = collapsed ? '&#9656;' : '&#9662;';
        var next = header.nextElementSibling;
        while (next && !next.classList.contains('nav-dropdown-header')) {
            if (collapsed) next.setAttribute('hidden', ''); else next.removeAttribute('hidden');
            next = next.nextElementSibling;
        }
        setSectionCollapsed(sectionId, collapsed);
    }

    function bindNavSectionToggles() {
        document.addEventListener('click', function (e) {
            var header = e.target.closest && e.target.closest('.nav-dropdown-header');
            if (header) toggleNavSection(header);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            var header = e.target.closest && e.target.closest('.nav-dropdown-header');
            if (header) {
                e.preventDefault();
                toggleNavSection(header);
            }
        });
    }

    function bindHeaderButtons() {
        var searchBtn = document.getElementById('nav-search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', function(e) {
                e.preventDefault();
                var searchModalOpen = document.getElementById('search-modal').classList.contains('open');
                if (searchModalOpen) closeSearch();
                else openSearch();
            });
        }
        
        var notesBtn = document.getElementById('nav-notes-btn');
        if (notesBtn) {
            notesBtn.addEventListener('click', function(e) {
                e.preventDefault();
                var notesDrawerOpen = document.getElementById('notes-drawer').classList.contains('open');
                if (notesDrawerOpen) closeNotes();
                else openNotes();
            });
        }

        var themeBtn = document.getElementById('nav-theme-btn');
        if (themeBtn) {
            themeBtn.addEventListener('click', function(e) {
                e.preventDefault();
                toggleTheme();
            });
        }
    }

    // Mount header
    function mountHeader() {
        var mount = document.getElementById('site-header');
        if (mount) {
            mount.innerHTML = buildHeaderHtml();
            bindHeaderButtons();
            bindNavSectionToggles();
            // Initialize overlays after mounting header to ensure elements are ready
            initOverlays();
        }
    }

    document.addEventListener('DOMContentLoaded', mountHeader);

    if (document.readyState !== 'loading') {
        mountHeader();
    }
})();
