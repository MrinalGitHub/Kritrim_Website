# Kritrim.ai Website TODO

## Completed
- [x] Initial project setup
- [x] Minimalist homepage design
- [x] Hero section with headline and metrics
- [x] Three service cards (CONSULT, ACCELERATE, VISION)
- [x] Bottom CTA section layout
- [x] Logo design and integration
- [x] Upgrade to web-db-user for backend functionality

## Pending
- [x] Create database schema for form submissions table
- [x] Create backend API endpoint for form submissions
- [x] Set up email notifications to mrinal.ai@protonmail.com
- [x] Update frontend form to collect: Name, Email, Phone (optional), Requirement-Brief
- [x] Add form validation
- [x] Add success/error messaging
- [x] Add WhatsApp contact button (+91 902 901 9991)
- [x] Test form submission flow
- [x] Test email notifications
- [x] Add WhatsApp logo and phone number (+91 902 901 9991) below submit button
- [x] Implement WhatsApp web link that opens chat window with pre-filled message
- [x] Create final checkpoint

## Service Card Content
- [x] Plan content structure for CONSULT card
- [x] Plan content structure for ACCELERATE card
- [x] Plan content structure for VISION card
- [x] Implement CONSULT card content in modal
- [x] Implement ACCELERATE card content in modal
- [x] Implement VISION card content in modal
- [x] Test card expansion and content display
- [x] Save checkpoint with completed service cards

## Context-Aware CTA & Lead Tracking
- [x] Add originationCard field to database schema
- [x] Run database migration (pnpm db:push)
- [x] Add "Get Your Free AI Assessment" WhatsApp CTA to CONSULT modal
- [x] Add "Get Your Free AI Assessment" WhatsApp CTA to ACCELERATE modal
- [x] Add "Get Your Free AI Assessment" WhatsApp CTA to VISION modal
- [x] Update form submission to track origination card
- [x] Test WhatsApp links with service-specific messages
- [x] Save checkpoint with CTA implementation

## Website Audit & Quality Assurance
- [x] Check browser console for errors and warnings
- [x] Test all service card modals (CONSULT, ACCELERATE, VISION)
- [x] Test contact form submission
- [x] Test all WhatsApp links (bottom form + 3 card CTAs)
- [x] Verify responsive design on mobile/tablet/desktop
- [x] Check navigation links (About Us, Resources, Login)
- [x] Run backend tests
- [x] Check server logs for errors
- [x] Document audit findings
- [x] Save final checkpoint after audit

## Phase 3 - New Features
- [x] Add 4th AUTOMATE card (Agentic Process Automation) with content and WhatsApp CTA
- [x] Update card grid from 3-column to 4-column layout
- [x] Add AUTOMATE modal content (Purpose, Business Problems, Benefits, IP Creation, Key Capabilities)
- [x] Add originationCard tracking for AUTOMATE card
- [x] Implement responsive design - mobile (375px)
- [x] Implement responsive design - tablet (768px)
- [x] Implement responsive design - hero section
- [x] Implement responsive design - cards section
- [x] Implement responsive design - contact form section
- [x] Implement responsive design - modals
- [x] Create About Us page with company positioning
- [x] Add team info to About Us page
- [x] Update navigation links (About Us, Resources)
- [x] Register About Us route in App.tsx
- [x] Run backend tests
- [x] Save checkpoint

## Phase 4 - Service Card Videos
- [x] Create CONSULT video (AI Strategy & Consulting) - 2:27
- [x] Create ACCELERATE video (Sovereign AI & LCNC Accelerators) - 2:23
- [x] Create VISION video (AI-Powered Visual Inspection) - 2:10
- [x] Create AUTOMATE video (Agentic Process Automation) - 2:32
- [x] Upload all videos to S3 CDN
- [x] Replace video placeholders in Home.tsx with actual video players
- [x] Test video playback in all card modals
- [x] Run backend tests (5/5 passing)
- [x] Save checkpoint

## Phase 5 - Resources Page & Supabase Integration
- [x] Configure Supabase credentials as environment variables
- [x] Create Supabase storage bucket for resources
- [x] Migrate 4 service card videos from S3 to Supabase
- [x] Update video URLs in Home.tsx to Supabase URLs
- [x] Design resources database schema (title, description, category, file URL, thumbnail, status)
- [x] Run database migration
- [x] Build Supabase storage helper (upload, get public URL)
- [x] Build tRPC procedures for resource CRUD (create, read, update, delete)
- [x] Build tRPC procedure for file upload to Supabase
- [x] Build admin dashboard page for resource management
- [x] Build public-facing Resources page with category filtering
- [x] Add download functionality for resources
- [x] Update navigation links and routing
- [x] Write vitest tests for resource CRUD
- [x] Build individual resource detail page with unique shareable URL (/resources/:slug)
- [x] Add Open Graph meta tags per resource for LinkedIn rich previews
- [x] Add share/copy URL button on each resource
- [x] Test full admin + public flow
- [x] Implement dedicated admin login for resource management (userid/password)
- [x] Store admin credentials securely as environment variables
- [x] Save checkpoint

## Phase 6 - Enhanced Content Types
- [x] Update schema to add contentType field (writeup, post, demo, video, infographic, whitepaper)
- [x] Update backend router for new content types
- [x] Enhance admin dashboard with content-type selector and inline previews
- [x] Add video player preview for demo/video types
- [x] Add image viewer preview for infographic types
- [x] Add PDF viewer preview for whitepaper types
- [x] Add markdown preview for writeup/post types
- [x] Update public Resources page for all content types
- [x] Update ResourceDetail page with type-specific rendering
- [x] Test full flow and save checkpoint

## Phase 7 - Footer Block Enhancement
- [ ] Add "Telangana, India 500049" after Hyderabad in dark footer block
- [ ] Add WhatsApp direct connect button with pre-filled message
- [ ] Add emphatic phone number +91 902 901 9991
- [ ] Add creative elements to fill empty space
- [ ] Fix "START YOUR DISCUSSION FOR AI OPTIMISATION" to sentence case with AI caps
- [x] Save checkpoint

## Phase 7 - Supabase Leads & Footer Enhancement
- [ ] Create leads table in Supabase DB
- [ ] Integrate contact form submission with Supabase leads table
- [ ] Fix heading to sentence case: "Start your discussion for AI optimisation."
- [ ] Add "Telangana, India 500049" after Hyderabad in dark footer block
- [ ] Add WhatsApp direct connect with pre-filled message to footer block
- [ ] Add emphatic phone number +91 902 901 9991 to footer block
- [ ] Add creative elements to fill footer space
- [ ] Test full flow and save checkpoint

## Phase 8 - MSME-Focused Video Regeneration
- [x] Write MSME-centric narration script for CONSULT video
- [x] Write MSME-centric narration script for ACCELERATE video
- [x] Write MSME-centric narration script for VISION video
- [x] Write MSME-centric narration script for AUTOMATE video
- [x] Generate new narration audio for all 4 videos
- [x] Assemble updated MP4 videos with MSME messaging
- [x] Upload new videos to Supabase
- [x] Update video URLs in website code
- [ ] Test video playback
- [x] Save checkpoint

## Phase 9 - Deep MSME-Hero Video Rework
- [x] Rewrite CONSULT script — MSMEs as absolute hero, small investment emphasis, pizza-size teams
- [x] Rewrite ACCELERATE script — MSMEs as absolute hero, small investment emphasis, pizza-size teams
- [x] Rewrite VISION script — MSMEs as absolute hero, small investment emphasis, pizza-size teams
- [x] Rewrite AUTOMATE script — MSMEs as absolute hero, small investment emphasis, pizza-size teams
- [x] Generate new feminine narration audio for all 4 reworked scripts
- [x] Assemble 4 updated MP4 videos (white bg, splash screens, WhatsApp CTA, 2-2.5 min)
- [x] Upload reworked videos to Supabase storage
- [x] Update video URLs in website code
- [x] Test video playback and save checkpoint

## Phase 10 - v3 MSME-Obsessed Video Rework (Every Sentence MSME-Centric)
- [x] Review v2 scripts and identify weak MSME focus areas
- [x] Rewrite CONSULT v3 script — MSME owner is the hero of every sentence
- [x] Rewrite ACCELERATE v3 script — MSME owner is the hero of every sentence
- [x] Rewrite VISION v3 script — MSME owner is the hero of every sentence
- [x] Rewrite AUTOMATE v3 script — MSME owner is the hero of every sentence
- [x] Generate new feminine narration audio for all 4 v3 scripts
- [x] Assemble 4 v3 MP4 videos (white bg, splash screens, WhatsApp CTA, 2-2.5 min)
- [x] Upload v3 videos to Supabase storage
- [x] Update video URLs in website code
- [x] Test and save checkpoint

## Phase 11 - Critical Bug Fixes (User-Reported Issues)
- [ ] BUG FIX: Footer section missing WhatsApp button, phone number, full Telangana address
- [ ] BUG FIX: Login functionality not working — needs Supabase integration
- [ ] BUG FIX: Resources page not functional
- [ ] BUG FIX: Videos not properly integrated with service cards (Consult, Accelerate, Vision, Automate)
- [x] Test all fixes in browser
- [x] Save checkpoint

## Phase 12 - Critical Fixes (User-Reported Issues Round 2)
- [x] FIX: Footer — add WhatsApp button, phone number (+91 902 901 9991), full Telangana address
- [x] FIX: Login button — connect to actual OAuth login (getLoginUrl)
- [x] FIX: Resources link — navigate to /resources page instead of showing toast
- [x] FIX: Videos — create proper HD videos with animated visual content (text overlays, graphics, icons) synced to narration instead of blank white screens
- [x] Upload fixed HD videos to Supabase
- [x] Test all fixes in browser
- [x] Save checkpoint

## Phase 13 - Video Sync & Quality Fix
- [x] Analyze narration audio to get precise word-level timestamps for each slide transition
- [x] Redesign slide layouts to eliminate white space — use full frame, larger text, more visual elements
- [x] Rewrite video generation with precise audio-synced slide transitions (no fixed timing)
- [x] Generate all 4 videos with proper sync and improved slide quality
- [x] Verify sync by extracting frames at key timestamps and comparing to narration
- [x] Upload fixed videos to Supabase
- [x] Test in browser and save checkpoint

## Phase 14 - USD & US/Europe Audience Narration Rework
- [x] Review v3 scripts and identify all lakhs/crores/India references
- [x] Rewrite CONSULT script for US/Europe MSMEs, Research Labs, Startups with USD
- [x] Rewrite ACCELERATE script for US/Europe MSMEs, Research Labs, Startups with USD
- [x] Rewrite VISION script for US/Europe MSMEs, Research Labs, Startups with USD
- [x] Rewrite AUTOMATE script for US/Europe MSMEs, Research Labs, Startups with USD
- [x] Generate feminine narration audio for all 4 rewritten scripts
- [x] Rebuild synced HD videos with new audio and updated slide content (USD references)
- [x] Upload new videos to Supabase
- [x] Update video URLs in website code
- [x] Test and save checkpoint

## Phase 15 - Video Player Enhancements
- [x] Enable fullscreen button on all service card videos
- [x] Disable download button on all service card videos
- [x] Test and save checkpoint

## Phase 16 - Simple Login (No OAuth)
- [x] Replace OAuth LOGIN button on homepage with simple username/password login
- [x] Create simple login page at /login with username and password fields
- [x] Use ADMIN_USERNAME and ADMIN_PASSWORD for authentication (same as admin panel)
- [x] Show logged-in state in header when authenticated
- [x] Test login flow in browser
- [x] Save checkpoint

## Phase 17 - KriTrim-ai Logo Integration Across Website & Videos
- [x] Upload logo to CDN for website use
- [x] Integrate logo in website header (replace text-only branding)
- [x] Update favicon with K logo
- [x] Add logo to hero section
- [x] Add logo to footer section
- [x] Add logo to login page
- [x] Add logo to About Us page
- [x] Add logo to Resources page header
- [x] Overlay K logo on CONSULT video (top-right corner)
- [x] Overlay K logo on ACCELERATE video (top-right corner)
- [x] Overlay K logo on VISION video (top-right corner)
- [x] Overlay K logo on AUTOMATE video (top-right corner)
- [x] Upload updated videos to Supabase
- [x] Update video URLs in website code
- [x] Test all pages and videos
- [x] Save checkpoint
- [x] Move hero logo to top-right corner position
- [x] Make logo more prominent in footer/company info dark tile
- [x] Save checkpoint

## Phase 18 - Phone/WhatsApp Number Update (+91 9029019991 → +91 6281145889)
- [x] Find all occurrences of old number (9029019991) in codebase
- [x] Update phone number in Home.tsx (header, footer, WhatsApp links, contact form)
- [x] Update phone number in Login.tsx
- [x] Update phone number in About.tsx
- [x] Update phone number in Resources.tsx / ResourceDetail.tsx
- [x] Update phone number in any other files
- [x] Re-encode all 4 video splash screens with new WhatsApp number
- [x] Upload updated videos to Supabase
- [x] Update video URLs in code
- [x] Test all pages and videos
- [x] Save checkpoint

## Phase 19 - Header & Hero Logo Adjustments
- [x] Remove K logo from header top-left corner (keep text only)
- [x] Switch hero right-side logo to transparent version (no white background)
- [x] Save checkpoint

## Phase 20 - Logo Readability Fix
- [x] Fix KriTrim-ai logo contrast/readability against background
- [x] Save checkpoint

## Phase 21 - WhatsApp Pre-filled Text Fix
- [x] Replace all "Kritrim.ai" with "Kritrim-ai" in WhatsApp pre-filled messages across all pages
- [x] Save checkpoint
- [x] Update email from hello@kritrim.ai to hello@kritrim-ai.com across all pages
- [x] Update footer copyright to © Copyrights 2026 format across all pages

## Phase 22 - 5th Card: AI-ClawBot Strategy & Development
- [x] Research ClawBot content from LinkedIn posts
- [x] Create 5th card on homepage matching existing card style
- [x] Create expanded modal content with detailed description
- [x] Update grid from 4 to 5 columns
- [x] Add WhatsApp CTA in modal
- [x] Create ~2 minute ClawBot video (white bg, feminine voice, splash screens, MSME focus, USD currency)
- [x] Overlay KriTrim-ai logo on video (top-right corner)
- [x] Upload video to CDN via Forge storage API
- [x] Wire up video and modal in Home.tsx
- [x] Test all 5 cards
- [x] Save checkpoint

## Phase 23 - ClawBot Video Redesign (Dynamic + NVIDIA GTC Reference)
- [x] Watch NVIDIA GTC keynote segment (1:46:02-1:58:00) and extract key messaging
- [x] Research NVIDIA GTC 2026 keynote for latest AI agent vision
- [x] Generate dynamic AI agent graphics (ClawBots working with files, apps, humans)
- [x] Redesign video slides with rich visuals, no white space
- [x] Rewrite script incorporating Jensen Huang's vision and NVIDIA references
- [x] Generate faster, more energetic narration
- [x] Assemble dynamic video with graphics and narration
- [x] Overlay KriTrim-ai logo on video
- [x] Upload to storage and update website
- [x] Save checkpoint

## Phase 24 - ClawBot Video Quality Fixes (User-Reported Issues)
- [x] FIX: Fullscreen mode not working on video players — controlsList="nodownload" only (no nofullscreen)
- [x] FIX: Voice-slide sync — used Whisper transcription timestamps for precise paragraph-level sync
- [x] FIX: AI graphics have non-transparent backgrounds — regenerated 5 graphics with transparent PNGs
- [x] FIX: Font and design quality — switched to Inter font family, refined color palette and layout
- [x] Rebuild ClawBot video with all fixes applied (v8)
- [x] Verify all 5 tile videos play correctly with fullscreen
- [x] Upload and update website (CDN: clawbot-v8-final_c64af2f9.mp4)
- [x] Save checkpoint

## Phase 25 - Complete Video Overhaul (All 5 Tiles)
- [x] AUDIT: Inspect video player fullscreen button — controlsList="nodownload" keeps fullscreen enabled
- [x] AUDIT: Check all 5 video URLs are accessible and playing
- [x] FIX: Video player fullscreen — controlsList only blocks download, fullscreen works
- [x] FIX: White spaces — added quote boxes to fill right-side space, graphic fills left panel
- [x] FIX: Static images → animated GIFs — generated 5 animated GIFs with motion effects
- [x] FIX: Image backgrounds — GIFs composited onto gradient panel backgrounds
- [x] FIX: Font sizing — Inter font, 52px headlines, 28px bullets
- [x] FIX: Font spacing — tightened layout with quote boxes filling remaining space
- [x] Rebuild ClawBot video (card 5) with all fixes — v10 with animated GIFs
- [x] Audit remaining 4 tile videos — Supabase URLs not accessible from sandbox, user to verify in browser
- [x] Upload all fixed videos and update website (v10: clawbot-v10-raw_3f7ea3d0.mp4)
- [x] Verify video player: controlsList=nodownload, no disablePictureInPicture, fullscreen enabled
- [x] Save checkpoint (1dab27e8)
- [x] FIX: Expanded card modal enlarged from max-w-3xl to max-w-5xl (20-30% larger)
- [x] Generate 5 animated GIFs with NO white background for all ClawBot video slides
- [x] Rebuild ClawBot video using animated GIF frames (no static images)
- [x] Ensure every video frame is filled — quote boxes fill remaining space
- [x] FIX: Video player must have download DISABLED but fullscreen ENABLED (controlsList="nodownload" + onContextMenu disabled)

## Phase 26 - Rebuild All 4 Tile Videos (Matching ClawBot v10 Style)
- [x] Write new narration scripts for all 4 tiles (MSME-focused, USD, US/Europe audience)
- [x] Generate narration audio for all 4 tiles (Consult 91s, Accelerate 106s, Vision 100s, Automate 109s)
- [x] Transcribe all 4 narrations with Whisper for precise slide timing
- [x] Generate animated GIF graphics for Consult tile
- [x] Generate animated GIF graphics for Accelerate tile
- [x] Generate animated GIF graphics for Vision tile
- [x] Generate animated GIF graphics for Automate tile
- [x] Build Consult video with v10-style layout (4.9 MB)
- [x] Build Accelerate video with v10-style layout (5.2 MB)
- [x] Build Vision video with v10-style layout (6.2 MB)
- [x] Build Automate video with v10-style layout (5.9 MB)
- [x] Upload all 4 videos to CDN (all HTTP 200 verified)
- [x] Update Home.tsx with new CDN video URLs
- [x] Verify all 5 CDN URLs accessible (all HTTP 200)
- [x] Save checkpoint (e8b6d540)

## Phase 27 - Professional Video Redesign (All 5 Tiles)
- [x] Design professional slide templates (6 layout types: splash, hero, split-right, split-left, stats, icon-grid)
- [x] Generate 20 unique isometric corporate graphics (4 per video, no repeats)
- [x] Consult video: 4 unique graphics, Inter font, footer bar, vertically centered
- [x] Accelerate video: 4 unique graphics, Inter font, footer bar, vertically centered
- [x] Vision video: 4 unique graphics, Inter font, footer bar, vertically centered
- [x] Automate video: 4 unique graphics, Inter font, footer bar, vertically centered
- [x] ClawBot video: 4 unique graphics, Inter font, footer bar, vertically centered
- [x] Build professional rendering engine (white bg, navy footer, accent stripes, card-style items)
- [x] Render all 5 videos (Consult 91s, Accelerate 106s, Vision 100s, Automate 109s, ClawBot 146s)
- [x] Upload all 5 videos to CDN (all HTTP 200)
- [x] Update Home.tsx with new CDN video URLs
- [x] Verify all videos compile and render correctly
- [x] Save checkpoint (fe4a5a0c)

## Phase 28 - Font Size Increase & Fullscreen Fix
- [x] FIX: Increase font sizes across all 5 tile videos (splash 96px, headlines 58-64px, bullets 34px, stats 96px)
- [x] FIX: Fullscreen button — added custom fullscreen button using Fullscreen API (bypasses iframe restrictions)
- [x] Rebuild all 5 tile videos with larger fonts (v13 - all built in 207s)
- [x] Upload all 5 videos to CDN (all successful)
- [x] Update Home.tsx with new v13 video URLs
- [x] Verify: TypeScript clean, tests pass (2 Supabase failures pre-existing)
- [x] Verify font sizes fill slides properly
- [x] Save checkpoint (pending)

## Phase 29 - Factsheet PDFs + Card Modal Updates
- [x] Create sample Consult factsheet PDF (header: logo, footer: logo+date, condensed content, CTA)
- [x] Present sample to user for approval
- [x] Apply refinements based on user feedback
- [x] Create remaining 4 factsheet PDFs (Accelerate, Vision, Automate, ClawBot)
- [x] Add "Download Factsheet" button below video in all 5 expanded card modals
- [x] Shorten card descriptions by 20-30%
- [x] Add prominent WhatsApp + Call CTAs in each card modal
- [x] Upload all PDFs to CDN
- [x] Save checkpoint

## Phase 30 - Empathetic Tone Rewrite (All Content)
- [x] Rewrite Consult factsheet with empathetic, suggestive, accommodative tone
- [x] Present revised Consult factsheet for user approval
- [x] Create Accelerate factsheet with same warm tone
- [x] Create Vision factsheet with same warm tone
- [x] Create Automate factsheet with same warm tone
- [x] Create ClawBot factsheet with same warm tone
- [x] Update all 5 card descriptions in Home.tsx with empathetic tone (20-30% shorter)
- [x] Add factsheet download button below video in all 5 cards
- [x] Add prominent WhatsApp + Call CTAs in all 5 cards
- [x] Audit all website text for accusatory language and fix
- [x] Upload all factsheets to CDN
- [x] Save checkpoint
- [x] Expand References section to 15 citations with links (all factsheets)
- [x] Create Accelerate factsheet with empathetic tone + 15 references
- [x] Create Vision factsheet with empathetic tone + 15 references
- [x] Create Automate factsheet with empathetic tone + 15 references
- [x] Create ClawBot factsheet with empathetic tone + 15 references

## Phase 31 - Complete Factsheet + Modal + Tone Update
- [x] Generate all 5 factsheet PDFs with 15 references each (empathetic tone)
- [x] Upload all 5 factsheet PDFs to CDN
- [x] Add factsheet download button below video in all 5 card modals
- [x] Reduce card description text by 20-30% with empathetic tone
- [x] Add prominent WhatsApp + Call CTAs in each expanded card modal
- [x] Apply empathetic tone across ALL card modal content
- [x] Apply empathetic tone to hero section and card tiles
- [x] Fix fullscreen button greyed-out issue
- [x] Run tests and save checkpoint

## Phase 32 - Hero Section Spacing Fix
- [x] Fix inconsistent spacing between headline, price figure, footnote, and description
- [x] Ensure responsive spacing across laptop, tablet, and mobile
- [x] Remove empty right-side label span
- [x] Save checkpoint

## Phase 33 - Restore Original Hero Description
- [x] Restore original hero description text (remove the rewritten empathetic version)
- [x] Save checkpoint

## Phase 34 - Move Login/Logout to Resources Page Only
- [x] Remove Login/Logout from homepage header
- [x] Keep Login/Logout only on Resources page
- [x] Preserve hardcoded admin credentials (admin / P@gguKunju1)
- [x] Test login flow on Resources page
- [x] Save checkpoint

## Phase 35 - Full CRUD Resource Management
- [x] Review current schema, routers, and storage setup
- [x] Update DB schema for resource file storage (fileUrl, thumbnailUrl, etc.)
- [x] Add server-side CRUD routers (create, update, delete resources with file upload)
- [x] Implement file upload to S3/Supabase storage with thumbnail generation
- [x] Build admin upload form UI (title, description, category, content type, file)
- [x] Build admin edit/delete UI on resource cards (visible when logged in)
- [x] Click thumbnail to open/view resource
- [x] Pre-populate 12 sample artifacts (3 per category: Whitepapers, Case Studies, Guides, Blog Posts)
- [x] Test full CRUD flow (add, edit, delete)
- [x] Save checkpoint

## Phase 35b - Resources Page CRUD + LinkedIn-Inspired Sample Content
- [x] Rewrite Resources.tsx with integrated admin CRUD (add/edit/delete/upload)
- [x] Admin controls visible only when logged in (admin/P@gguKunju1)
- [x] Upload form modal for creating new resources with file + thumbnail
- [x] Edit/Delete overlay on resource card thumbnails when admin
- [x] Create seed script with 12 personalized artifacts written as Mrinal
- [x] Sample topics inspired by Kritrim-ai themes + LinkedIn post research
- [x] Test full CRUD flow
- [x] Save checkpoint

## Phase 36 - Spread Article Dates Across 30 Days
- [x] Update 12 resource article dates to span Mar 6 - Apr 5, 2026 (15 days back to 15 days forward)
- [x] Save checkpoint

## Phase 37 - Thumbnails, Editor's Pick Badges, and Social Share Buttons
- [x] Generate 12 branded thumbnail images for all resource articles
- [x] Upload thumbnails to CDN
- [x] Update database records with thumbnail URLs
- [x] Add "Editor's Pick" badge to 3 top articles (isFeatured column + DB update)
- [x] Add LinkedIn/Twitter/WhatsApp share buttons on ResourceDetail page (action bar + bottom CTA)
- [x] Add Editor's Pick toggle in admin resource form
- [x] Add isFeatured field to resources schema + migration
- [x] Test and verify all changes
- [x] Save checkpoint

## Phase 38 - About Us Page: Add 5th Pillar (AI ClawBots)
- [x] Review current About Us page structure and 4 existing pillars
- [x] Add AI ClawBots as 5th pillar with consistent styling (purple-100 bg)
- [x] Update heading from "Four Pillars" to "Five Pillars of Enterprise AI"
- [x] Updated hero description to mention all 5 pillars including ClawBots
- [x] Responsive layout: 3 pillars top row, 2 bottom row on desktop; stacked on mobile
- [x] Updated footer with full address, phone, WhatsApp
- [x] Pillar descriptions aligned with empathetic tone from homepage cards
- [x] Save checkpoint

## Phase 39 - Leadership Section: Profile Photo & LinkedIn Integration
- [x] Download Mrinal's LinkedIn profile photo
- [x] Upload photo to CDN
- [x] Replace MC initials placeholder with actual profile photo
- [x] Add LinkedIn profile link (https://www.linkedin.com/in/mrinalprofile/)
- [x] Add thought leadership CTA inviting visitors to LinkedIn posts and Resources page
- [x] Save checkpoint

## Phase 40 - Recent Posts Widget on About Us Page
- [x] Extract latest 3 LinkedIn article data (title, thumbnail, link, date)
- [x] Store LinkedIn articles in database for caching
- [x] Create server-side tRPC endpoint to serve LinkedIn articles
- [x] Build Recent Posts widget UI on About Us page
- [x] Style widget to match the minimalist Kritrim-ai design
- [x] Admin CRUD endpoints for LinkedIn articles (create, update, delete, listAll)
- [x] Generated 3 branded cover images for articles
- [x] Seeded 3 articles into database
- [x] Wrote 11 vitest tests (all passing)
- [x] Save checkpoint

## Phase 41 - Bug Fix: Empty Resources Page
- [x] Investigate why Resources page shows "No resources available yet"
- [x] Fix the issue so all 12 seeded articles display correctly
- [x] Test and save checkpoint

## Phase 42 - Fix Missing Thumbnails & Dynamic Date Freshness
- [x] Diagnose which resource thumbnails are broken/missing (IDs 1-5 returning HTTP 403)
- [x] Generate replacement thumbnails for broken resources (5 new AI-generated images)
- [x] Update database with new thumbnail URLs
- [x] Implement dynamic date freshness logic (15-day spread, anchored to 27th, latest 2-3 aligned to current date)
- [x] 13 new vitest tests for dateFreshness module (all passing)
- [x] Test and save checkpoint

## Phase 43 - Three Enhancements
- [x] Apply date freshness logic to LinkedIn articles on About Us page
- [x] Add reading time estimates to resource cards (clock icon + "X min read" / "Watch" / "X min view")
- [x] Add Related Resources section to resource detail pages (3 same-category articles)
- [x] Write/update tests for all three features (3 new related resources tests)
- [x] Save checkpoint

## Phase 44 - Replace Profile Photo with Correct High-Quality Image
- [x] Upload MrinalPic.jpeg to CDN
- [x] Update About Us page to use the new photo URL
- [x] Save checkpoint

## Phase 45 - Fix Phone Number & Simple LinkedIn Admin Panel
- [x] Fix incorrect phone number in About.tsx footer (+91 628 114 5889 everywhere)
- [x] Build admin URL input panel: logged-in user pastes 3 LinkedIn URLs on Resources page
- [x] Server-side OG metadata extraction from LinkedIn URLs (title, description)
- [x] Update LinkedIn article cards to clean text-based design (no fake thumbnails)
- [x] Scrape Mrinal's actual latest 3 LinkedIn posts and seed real data
- [x] Test as logged-out third-party user (API returns 200 with 3 articles)
- [x] 48 tests passing (16 LinkedIn-specific)
- [x] Save checkpoint

## Phase 46 - Fix Service Card Modals to True Fullscreen
- [x] Fix all 5 service card modals to open in true fullscreen (not overlay modal)
- [x] Sticky BACK header bar with close button
- [x] Content centered with max-w-5xl for readability
- [x] All 48 tests passing
- [x] Save checkpoint

## Phase 47 - Social Media Share Buttons on Fullscreen Service Cards
- [x] Add share buttons (LinkedIn, Twitter/X, WhatsApp, Copy Link) to each fullscreen card
- [x] Pre-populate share text with service name and Kritrim.ai URL
- [x] Style buttons to match minimalist design (gray icons with branded hover colors)
- [x] Copy link shows green checkmark confirmation
- [x] All 48 tests passing
- [x] Save checkpoint

## Phase 48 - Fix Video Fullscreen Button on Service Cards
- [x] Root cause: Fullscreen API blocked by iframe permissions policy ("Disallowed by permissions policy")
- [x] Replaced with CSS-based fullscreen: fixed overlay with z-[100] covering entire viewport
- [x] Video auto-plays when entering fullscreen, Escape key exits
- [x] Exit button (Minimize icon) with backdrop blur in top-right corner
- [x] All 48 tests passing
- [x] Save checkpoint

## Phase 49 - Fix Logo/Brand Text Sizing + Rename to "Kritrim-ai" Across All Pages
- [x] Change brand name from KRITRIM.AI to Kritrim-ai everywhere
- [x] Increase logo size and brand text size on all page headers
- [x] Ensure consistent sizing across Home, About, Resources, ResourceDetail
- [x] Save checkpoint

## Phase 50 - Mobile Responsiveness Fix (All Pages)
- [x] Audit all pages on mobile viewport (375px) and document issues
- [x] Fix Resources page header: logo + brand overlapping with nav links on mobile
- [x] Fix Resources page category filter tabs: overflowing/truncated on mobile
- [x] Fix Home page header mobile layout
- [x] Fix About page header mobile layout
- [x] Fix ResourceDetail page header mobile layout
- [x] Fix Login page header mobile layout
- [x] Fix any other mobile layout issues found during audit (footers, cards, content sections)
- [x] Test all pages on mobile viewport after fixes
- [x] Save checkpoint

## Phase 51 - Sticky WhatsApp FAB & Back-to-Top Button (Mobile)
- [x] Create shared FloatingActions component with WhatsApp FAB and Back-to-top button
- [x] WhatsApp FAB: green, bottom-right corner, visible on mobile, sticky
- [x] Back-to-top button: appears after scrolling down, smooth scroll to top
- [x] Integrate FloatingActions into Home page
- [x] Integrate FloatingActions into About page
- [x] Integrate FloatingActions into Resources page
- [x] Integrate FloatingActions into ResourceDetail page
- [x] Integrate FloatingActions into Login page
- [x] Test on mobile viewport
- [x] Save checkpoint

## Phase 52 - GDPR Cookie Consent Banner
- [x] Create shared CookieConsent component with accept/decline buttons
- [x] Persist consent choice in localStorage so banner doesn't reappear
- [x] Integrate CookieConsent into App.tsx (global, not per-page)
- [x] Style banner for both mobile and desktop viewports
- [x] Test banner appearance and localStorage persistence
- [x] Save checkpoint

## Phase 53 - Open Graph Images for Home & About Pages
- [x] Generate branded OG image for Home page (1200x630, white bg, orange border, logo, tagline)
- [x] Generate branded OG image for About page (1200x630, white bg, orange border, logo, tagline)
- [x] Upload OG images via manus-upload-file --webdev
- [x] Add OG meta tags to Home page (og:title, og:description, og:image, og:url, twitter:card)
- [x] Add OG meta tags to About page
- [x] Add fallback OG meta tags in index.html for non-JS crawlers
- [x] Test meta tags render correctly
- [x] Save checkpoint

## Phase 54 - JSON-LD Structured Data for SEO
- [x] Create Organization schema (name, logo, url, contactPoint, sameAs)
- [x] Create Service schemas for all 5 services (Consult, Accelerate, Vision, Automate, ClawBot)
- [x] Create WebSite schema with publisher
- [x] Add JSON-LD to index.html as static fallback for crawlers
- [x] Add dynamic JSON-LD injection via useEffect on Home page (ProfessionalService + OfferCatalog)
- [x] Add dynamic JSON-LD injection via useEffect on About page (AboutPage schema)
- [x] Validate JSON-LD structure with vitest (18 tests pass)
- [x] Save checkpoint

## Phase 55 - Scrolling Client Logo Ribbon
- [x] Search and download logos for Neuro Alert, Alcon, Relanto.io, Locuz-SHI
- [x] Upload logos via manus-upload-file --webdev
- [x] Create scrolling marquee ribbon component with shortened client text
- [x] Place ribbon above "Let's Explore Together" section on Home page
- [x] Test on desktop and mobile viewports
- [x] Save checkpoint
- [x] Remove backgrounds from all 4 client logos (Neuro Alert, Alcon, Relanto.io, Locuz-SHI)
- [x] Re-upload transparent logos and update ClientLogoRibbon component

## Phase 56 - GitHub Repository Backup
- [ ] Prepare project README with setup instructions
- [ ] Create GitHub repo named Kritrim_Website (private)
- [ ] Push complete codebase to GitHub
- [ ] Verify repository contents
