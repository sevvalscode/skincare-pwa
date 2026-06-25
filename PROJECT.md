# Skincare Ingredient PWA

## 1. Project Overview

This project is a Progressive Web App (PWA) that helps users understand skincare ingredients, organize their skincare products, build personal routines, and receive personalized AI-supported explanations.

Each user will have:

- A personal account
- A private skincare profile
- A personal product collection
- Morning and evening skincare routines
- AI-supported ingredient and routine analysis
- Public or private profile settings
- The ability to comment on products
- The ability to see products they have in common with another user

The application is intended to provide educational and informational guidance. It is not a medical diagnosis or treatment system.

---

## 2. Project Goal

The goal is to build a secure, mobile-friendly skincare application where users can:

1. Create an account
2. Complete a skincare questionnaire
3. Add skincare products
4. View product ingredients
5. Build morning and evening routines
6. Receive explanations about potential benefits and concerns
7. Comment on products
8. Visit public profiles
9. See products shared with another user
10. Install the application as a PWA

---

## 3. Target Users

The main target users are people who:

- Use multiple skincare products
- Have difficulty understanding ingredient lists
- Want to organize their skincare routines
- Want personalized but non-medical skincare information
- Want to read other users' product experiences
- Want to discover products used by people with similar routines

---

## 4. Main User Flow

```text
Register
→ Log in
→ Complete skincare profile
→ Search or add products
→ Add products to personal collection
→ Build morning or evening routine
→ Run routine analysis
→ Read AI-supported explanation
→ Comment on products
→ Visit public user profiles
```

---

## 5. Minimum Viable Product

The first complete version will include:

- User registration
- User login and logout
- Protected dashboard
- Public profile
- Private skincare profile
- Product database
- Ingredient database
- Personal product collection
- Morning and evening routine builder
- Rule-based routine analysis
- AI-generated explanations
- Product comments
- Public/private profile controls
- Shared-product comparison
- Admin moderation tools
- Installable PWA
- Account deletion

---

## 6. Features Not Included in the First Version

The following features are outside the first version:

- Face-photo skin diagnosis
- Medical diagnosis
- Prescription recommendations
- Training a custom machine-learning model
- A separate AI model for each user
- Real-time messaging
- Social media feed
- Online shopping
- Payment system
- Barcode scanning
- Automatic product scraping
- Native Android and iOS applications
- Dermatologist consultation system

These features may be considered later.

---

## 7. Technology Stack

### Frontend

- Next.js App Router
- TypeScript
- React
- Tailwind CSS
- shadcn/ui or reusable custom components

### Backend

- Next.js Server Actions
- Next.js Route Handlers

### Database and Authentication

- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage
- Supabase Row Level Security

### Artificial Intelligence

- OpenAI API
- Structured JSON outputs
- Server-side API calls only

### Deployment

- GitHub
- Vercel
- Supabase Cloud

### Testing

- Vitest
- React Testing Library
- Playwright

---

## 8. System Architecture

```text
User Browser or Installed PWA
            │
            ▼
      Next.js Application
            │
            ├── Supabase Auth
            │     └── Registration, login, sessions
            │
            ├── Supabase PostgreSQL
            │     └── Profiles, products, ingredients,
            │         routines, comments, analyses
            │
            ├── Supabase Storage
            │     └── Profile and product images
            │
            └── Secure Server Endpoint
                  └── OpenAI API
```

The browser must never communicate directly with the OpenAI API.

Correct flow:

```text
Browser
→ Next.js Server
→ Database and Rule Engine
→ OpenAI API
→ Output Validation
→ Browser
```

---

## 9. Core Database Tables

The initial database will contain the following tables:

### profiles

Public user information.

Important fields:

- id
- username
- display_name
- bio
- avatar_url
- profile_visibility
- created_at
- updated_at

### skin_profiles

Private, user-reported skincare information.

Important fields:

- id
- user_id
- skin_type
- sensitivity_level
- main_concerns
- known_avoidances
- fragrance_preference
- created_at
- updated_at

### brands

Product brand information.

Important fields:

- id
- name
- slug
- website

### products

Shared product records.

Important fields:

- id
- brand_id
- name
- slug
- category
- description
- image_url
- ingredient_text_original
- verification_status
- created_by
- created_at
- updated_at

### ingredients

Verified ingredient information.

Important fields:

- id
- inci_name
- common_name
- description
- functions
- potential_benefits
- potential_concerns
- usage_notes
- evidence_level
- source_url
- source_name
- last_reviewed_at

### ingredient_aliases

Alternative names for ingredients.

Important fields:

- id
- ingredient_id
- alias
- normalized_alias

### product_ingredients

Many-to-many relationship between products and ingredients.

Important fields:

- id
- product_id
- ingredient_id
- ingredient_order
- raw_ingredient_name
- is_exact_match

### user_products

Products connected to a user's account.

Important fields:

- id
- user_id
- product_id
- status
- personal_rating
- personal_note
- is_public
- started_at
- stopped_at
- created_at

### routines

User skincare routines.

Important fields:

- id
- user_id
- name
- routine_type
- is_active
- created_at
- updated_at

### routine_steps

Ordered products inside a routine.

Important fields:

- id
- routine_id
- product_id
- step_order
- frequency
- days_of_week
- usage_note

### product_comments

User comments and ratings.

Important fields:

- id
- product_id
- user_id
- parent_comment_id
- body
- rating
- status
- created_at
- updated_at

### content_reports

Reports created by users.

Important fields:

- id
- reporter_user_id
- comment_id
- reason
- description
- status
- created_at

### analysis_runs

Saved routine or ingredient analyses.

Important fields:

- id
- user_id
- routine_id
- analysis_type
- input_snapshot
- model_name
- prompt_version
- status
- created_at

### analysis_findings

Structured analysis results.

Important fields:

- id
- analysis_run_id
- product_id
- ingredient_id
- finding_type
- severity
- confidence
- title
- explanation
- evidence_source_id

---

## 10. AI Architecture

The application will not train a separate AI model for every user.

Instead, the system will use:

```text
Shared LLM
+ Private user profile
+ Selected routine
+ Verified ingredient data
+ Rule-engine findings
= Personalized explanation
```

The AI will receive only the context required for the current request.

### AI Responsibilities

The AI may:

- Explain ingredient functions
- Summarize routine findings
- Normalize ingredient names
- Ask for missing information
- Explain why a concern was detected
- Answer questions using verified application data

### AI Restrictions

The AI must not:

- Diagnose a medical condition
- Guarantee product safety
- Recommend stopping medication
- Invent ingredient facts
- Access another user's private information
- Change or delete user data without confirmation

---

## 11. Rule Engine

The application will use a deterministic rule engine before calling the LLM.

Example:

```text
IF user sensitivity is high
AND a product contains an ingredient tagged as a possible irritant
THEN create a caution finding
```

Another example:

```text
IF two products in the same routine contain overlapping intensive active categories
THEN create a possible overuse finding
```

The LLM will explain these findings in simple language.

The application should still provide useful results when the AI API is unavailable.

---

## 12. AI Output Format

AI responses should use structured JSON.

Example:

```json
{
  "overall_status": "caution",
  "confidence": 0.82,
  "summary": "The routine contains useful moisturizing ingredients, but two treatment products may be too intensive when used together.",
  "potential_benefits": [],
  "cautions": [],
  "missing_information": [],
  "professional_help_recommended": false
}
```

All AI responses must be validated on the server before being displayed.

---

## 13. Privacy Requirements

The application must:

- Keep skincare profiles private by default
- Separate public profile data from private skincare data
- Allow users to control product visibility
- Allow users to delete their accounts
- Allow users to delete or update skincare information
- Avoid collecting unnecessary medical information
- Avoid collecting face images in the first version
- Explain how data is stored and processed
- Never expose secret API keys
- Never show another user's private routine or analysis

---

## 14. Security Requirements

- Enable Supabase Row Level Security
- Protect every user-owned table
- Verify authentication on server routes
- Keep OpenAI API keys on the server
- Keep Supabase secret keys on the server
- Validate all form data
- Validate all AI output
- Rate-limit AI requests
- Rate-limit comments
- Sanitize user-generated content
- Add comment reporting and moderation
- Test access with multiple user accounts

Example permission rule:

```text
A user may read and edit their own skin profile.
Another user may not read it.
```

---

## 15. Public Profile Rules

A public profile may show:

- Avatar
- Display name
- Bio
- Public products
- Public comments
- Products shared with the visiting user

A public profile must not show:

- Private skincare questionnaire
- Known avoidances
- Personal routine notes
- Private products
- AI analysis history
- Private concerns
- Account information

---

## 16. Shared Product Feature

When User A visits User B's profile:

1. Retrieve User A's product IDs
2. Retrieve User B's public product IDs
3. Compare matching product IDs
4. Display the shared products

This feature uses normal database queries and does not require AI.

---

## 17. Comment and Moderation Rules

Users may:

- Comment on products
- Rate products
- Edit their own comments
- Delete their own comments
- Report comments

The system should include:

- Comment length limits
- Rate limiting
- Content moderation
- Report review
- Admin comment hiding
- Community-content labels

User comments must be presented as personal experiences, not verified medical advice.

---

## 18. PWA Requirements

The application should include:

- Web app manifest
- Application icons
- Theme color
- Standalone display mode
- HTTPS
- Service worker
- Mobile-responsive design
- Installable experience
- Basic offline fallback

Private AI analyses and sensitive profile information should not be cached without a clear reason.

---

## 19. Project Folder Structure

```text
src/
├── app/
│   ├── auth/
│   ├── dashboard/
│   ├── products/
│   ├── routines/
│   ├── analysis/
│   ├── profiles/
│   ├── settings/
│   ├── admin/
│   └── api/
│       ├── analyze/
│       ├── normalize-ingredients/
│       └── moderate-comment/
│
├── components/
│   ├── ui/
│   ├── products/
│   ├── routines/
│   ├── analysis/
│   └── profiles/
│
├── lib/
│   ├── supabase/
│   ├── openai/
│   ├── rules/
│   ├── validation/
│   └── permissions/
│
├── hooks/
├── types/
└── tests/

supabase/
├── migrations/
├── policies/
└── seed.sql
```

---

## 20. Development Rules for AI Coding Assistants

When generating code for this project:

- Work on one feature at a time
- Do not build the whole application in one task
- Use strict TypeScript
- Do not expose secret keys
- Do not bypass Row Level Security
- Do not modify unrelated files
- Include validation and error handling
- Explain all changed files
- Provide manual testing instructions
- Stop after completing the requested feature
- Do not add new libraries unless necessary
- Do not add AI before the core application works

Recommended workflow:

```text
Describe
→ Generate
→ Read
→ Run
→ Test
→ Fix
→ Commit
```

---

## 21. Development Phases

### Phase 1 — Foundation

- Create Next.js project
- Configure TypeScript and Tailwind
- Create GitHub repository
- Create Supabase project
- Connect Vercel
- Create basic pages

### Phase 2 — Authentication

- Registration
- Login
- Logout
- Email verification
- Protected dashboard
- Session handling

### Phase 3 — Profiles

- Public profile
- Private skincare profile
- Profile visibility settings
- Avatar upload
- Row Level Security

### Phase 4 — Products and Ingredients

- Brand table
- Product table
- Ingredient table
- Product-ingredient relationships
- Product search
- Product details
- Admin product management

### Phase 5 — Personal Collection

- Add product
- Remove product
- Product status
- Personal notes
- Public/private product visibility
- Shared-product query

### Phase 6 — Routine Builder

- Morning routine
- Evening routine
- Add products to routine
- Reorder steps
- Frequency and schedule
- Save and edit routine

### Phase 7 — Rule Engine

- Ingredient rules
- User-profile matching
- Routine-overlap detection
- Severity levels
- Evidence records
- Saved analysis runs

### Phase 8 — OpenAI Integration

- Secure server endpoint
- Structured outputs
- Output validation
- Prompt versioning
- Usage limits
- Analysis caching
- Error handling

### Phase 9 — Community

- Comments
- Ratings
- Comment moderation
- Reports
- Admin review

### Phase 10 — PWA and Launch

- Manifest
- Icons
- Service worker
- Mobile testing
- Accessibility
- Production deployment
- Privacy notice
- Account deletion
- Final testing

---

## 22. First Milestone

The first milestone is intentionally small.

A user must be able to:

1. Register
2. Log in
3. Log out
4. Open a protected dashboard

The first milestone must not include:

- AI
- Products
- Ingredients
- Routines
- Comments
- Face analysis

---

## 23. Second Milestone

A user must be able to:

1. Create a public profile
2. Complete a private skincare questionnaire
3. Edit profile information
4. Control profile visibility
5. Access only their own private information

---

## 24. Third Milestone

A user must be able to:

1. Search products
2. View product ingredients
3. Add products to their collection
4. Build a morning routine
5. Build an evening routine
6. Save and edit routines

AI should be added only after this milestone works correctly.

---

## 25. Testing Requirements

### Unit Tests

- Ingredient normalization
- Routine ordering
- Shared-product matching
- Rule evaluation
- Visibility logic
- Severity calculation

### Integration Tests

- Registration to dashboard
- Profile creation
- Product addition
- Routine creation
- Analysis creation
- Comment moderation
- Account deletion

### Security Tests

- User A cannot read User B's private profile
- User A cannot edit User B's routine
- Private products do not appear publicly
- Secret keys do not appear in browser code
- Anonymous users cannot create comments
- Deleted users cannot access protected content

### AI Evaluation Tests

- Valid JSON response rate
- Ingredient match accuracy
- Unsupported claim rate
- Medical-diagnosis claim rate
- Missing-information detection
- Consistency
- Evidence reference rate

---

## 26. Definition of Done

A feature is complete only when:

- It works on desktop and mobile
- It has loading states
- It has error states
- It has empty states
- Input is validated
- Permissions are tested
- TypeScript has no errors
- Linting passes
- Manual test steps are completed
- The feature is committed to Git

---

## 27. Immediate Next Task

The next task is:

```text
Set up a Next.js App Router project with TypeScript and Tailwind CSS.

Create:
- Home page
- Login page
- Placeholder dashboard page

Do not:
- Add Supabase yet
- Add AI
- Add products
- Add routines
- Install unnecessary libraries
```

After this task works:

```bash
git add .
git commit -m "Add initial application pages"
```

---

## 28. Project Success Criteria

The project will be considered successful when:

- Users can securely manage their accounts
- Private skincare information is protected
- Users can manage products and routines
- Ingredient information comes from curated sources
- The rule engine generates explainable findings
- The LLM explains findings without acting as a medical professional
- Users can interact through product comments
- Public profiles respect visibility settings
- Shared products are displayed correctly
- The app is installable as a PWA
- The project is deployed and documented
