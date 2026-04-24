# RPSC AI MCQ Master – Integration Review & Implementation Plan

## 1) Current Codebase Review (Actual Findings)

Repository inspection shows there is currently no React/TypeScript application source tree in this repository.

- Present files: `README.md` only.
- Missing expected app files: `src/App.tsx`, `src/main.tsx`, `tailwind.config.js`, routing files, auth context/store, and UI components.

### Practical impact
Because there is no existing app shell to patch, the fastest safe path is:
1. bootstrap/attach the React+TypeScript+Tailwind app, then
2. add Intro + Signup/Login + Theme + Auth integration on top.

---

## 2) Integration Points to Add Once App Shell Exists

## Routing & screen insertion points
- Add public routes:
  - `/welcome` → Intro screen
  - `/signup` → Sign-up screen
  - `/login` → Login screen
- Add protected routes:
  - `/` or `/home`
  - `/quiz`
- Gate with auth state:
  - unauthenticated users → `/welcome` (or `/login`)
  - authenticated users → `/home`

## Auth/global state
- Add `AuthContext` (`src/context/AuthContext.tsx`) with:
  - `user`, `token`, `isAuthenticated`
  - `login()`, `signup()`, `logout()`
  - persistence in storage/cookies
- Add `ProtectedRoute` wrapper to block `/quiz` when not signed in.

## Theme/global state
- Add `ThemeContext` (`src/context/ThemeContext.tsx`) with theme presets:
  - `rajasthan` (default)
  - `material`
  - `high-contrast`
  - optional `dark`
- Persist user choice in localStorage and apply on `<html>` via `data-theme` or class.

---

## 3) Intro + Auth Screen Copy (EN + HI)

## Intro/Splash (English)
- **Heading:** “Welcome to RPSC AI MCQ Master – Your Smart Study Partner”
- **Body:** “Practice, test, and improve your score with AI-generated quizzes tailored for RPSC exams. Study anytime, anywhere with personalized feedback.”
- **Footer:** “Powered by ClickCraft”

## Intro/Splash (Hindi)
- **Heading:** “RPSC AI MCQ मास्टर में आपका स्वागत है – आपकी तैयारी का स्मार्ट साथी”
- **Body:** “AI-संचालित क्विज़ के साथ अभ्यास करें, आत्मविश्वास बढ़ाएं और कभी भी, कहीं भी तैयारी करें।”
- **Footer:** “ClickCraft के सहयोग से”

## Signup (English)
- **Title:** “Create your account”
- **Fields:** “Name”, “Email”, “Password”
- **Helper:** “Use at least 8 characters including a number.”
- **Primary button:** “Sign Up”
- **Secondary link:** “Already have an account? Sign In.”
- **Extras:** show/hide password toggle; optional Google/Facebook buttons.

## Signup (Hindi)
- **Title:** “अपना खाता बनाएं”
- **Fields:** “नाम”, “ईमेल”, “पासवर्ड”
- **Helper:** “कम से कम 8 अक्षर सहित एक अंक शामिल करें।”
- **Primary button:** “साइन अप”
- **Secondary link:** “पहले से खाता है? साइन इन करें.”
- **Extras:** पासवर्ड दिखाने का टॉगल; वैकल्पिक सोशल लॉगिन।

---

## 4) Theme Specification (Tailwind-ready)

## Rajasthan Theme (default)
- `rajaPink`: `#EC407A`
- `rajaYellow`: `#FDD835`
- `rajaOrange`: `#F57C00`
- `rajaGreen`: `#43A047`
- `rajaBlue`: `#1976D2`
- `rajaBg`: `#FAFAFA`
- `rajaText`: `#212121`

## Material Theme (alternative)
- `primary`: `#1976D2`
- `accent`: `#F57C00`
- neutral grays as existing default

## High Contrast (accessibility preset)
- background `#FFFFFF`
- text `#000000`
- action `#005FCC`
- warning `#B54708`

### Tailwind extension model
- add semantic tokens, not component-specific names:
  - `primary`, `secondary`, `accent`, `bg`, `text`, `muted`, `success`, `danger`
- map these tokens per theme class/data-attribute.

---

## 5) Backend Authentication Contract

## Endpoints
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/social-login`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`
- (optional) `GET /auth/me` for session restore

## Security baseline
- HTTPS only
- hash passwords with bcrypt/scrypt/argon2
- short-lived access token + refresh strategy
- prefer HttpOnly secure cookies for token transport where possible
- clear token/session on logout and rotate refresh tokens

---

## 6) Implementation Task Breakdown

1. **Bootstrap app shell (if missing)**
   - Vite React TS + Tailwind + React Router.
2. **Create screens**
   - `IntroScreen.tsx`, `SignupScreen.tsx`, `LoginScreen.tsx`.
3. **Wire routing & guards**
   - public vs protected routes + redirects.
4. **Add AuthContext + auth service**
   - API calls, loading, error handling, persistence.
5. **Add ThemeContext + switcher**
   - presets, root class/data-theme, persistence.
6. **Branding pass**
   - “Powered by ClickCraft” on intro/footer.
7. **Validation & UX polish**
   - inline validation, password toggle, हिंदी copy fit.
8. **QA**
   - route coverage, EN/HI copy, theme switching, auth edge-cases.

---

## 7) Recommended File Map (Target)

```text
src/
  app/
    App.tsx
    router.tsx
  context/
    AuthContext.tsx
    ThemeContext.tsx
  screens/
    IntroScreen.tsx
    SignupScreen.tsx
    LoginScreen.tsx
    HomeScreen.tsx
    QuizScreen.tsx
  components/
    ProtectedRoute.tsx
    ThemeSwitcher.tsx
    LanguageToggle.tsx
  services/
    authService.ts
  styles/
    theme.css
tailwind.config.js
```

---

## 8) Acceptance Criteria

- Unauthenticated user lands on Intro/Auth flow.
- Authenticated user lands on Home/Quiz.
- Signup and login forms work with validation and helpful errors.
- Intro and signup support English + Hindi copy.
- Rajasthan palette is default and theme switching works/persists.
- ClickCraft credit visible on intro/footer.
- Protected quiz routes cannot be opened by guests.
