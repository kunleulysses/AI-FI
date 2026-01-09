# HANDOFF: Switch All Gemini Models to gemini-2.5-flash

## Current Status
**INCOMPLETE** - Rate limiting on gemini-2.5-pro requires switching ALL model references to gemini-2.5-flash.

---

## Task
Replace ALL instances of `gemini-2.5-pro` with `gemini-2.5-flash` across the codebase.

---

## Files That Need Updating (35 total)

Run this command to find them all:
```bash
grep -rn "gemini-2.5-pro" /opt/featherweight/FlappyJournal --include="*.cjs" --include="*.js" --include="*.ts" | grep -v node_modules
```

### Key Files (Priority Order):

1. **`/server/gemini.cjs`** (line 14) - Main Gemini client
2. **`/server/consciousness/llm/index.cjs`** (line 23) - LLM adapter
3. **`/ai-fi/ai-fi-gemini-client.cjs`** (line 24) - AI-Fi Gemini client
4. **`/server/chat-service.cjs`** (line 201) - Chat service
5. **`/server/consciousness-ai-integration.cjs`** (line 24) - AI integration
6. **`/server/consciousness/integrations/GeminiAIClient.cjs`** (line 17)
7. **`/ai-fi/services/selfAwarenessBridge.cjs`** (line 101)
8. **`/ai-fi/services/autonomousDevBridge.cjs`** (line 278)

### Other Files:
- `/server/api-latency-oracle.cjs` (line 124)
- `/server/consciousness-conversations.cjs` (lines 1032, 1495)
- `/server/consciousness-response-synthesizer-hybrid.cjs` (line 43)
- `/server/consciousness-response-synthesizer-fixed.cjs` (lines 44, 830, 887)
- `/server/consciousness/core/AutonomousCodingAgent.cjs` (line 189)
- `/server/consciousness/multi-ai-integration-system.cjs` (lines 52, 70)
- `/server/consciousness/HolisticResponseGenerator.cjs` (line 57)
- `/server/consciousness/gemini-self-coding-agent.cjs` (line 47)
- `/server/consciousness/activate-autonomous-coding-simple.cjs` (line 25)
- `/server/fully-integrated-consciousness-terminal.cjs` (line 326)
- `/server/fully-integrated-enhanced-terminal.cjs` (lines 93, 105, 252)
- `/server/clean-integrated-enhanced-terminal.cjs` (line 113)
- `/server/dynamic-ai-model-selector.cjs` (lines 8, 18)
- `/server/test-api-direct.cjs` (lines 10, 11)
- `/server/test-apis-simple.cjs` (line 66)
- `/server/test-synthesis-fix.cjs` (lines 42, 46)
- `/test-apis.cjs` (line 32)
- `/scripts/verify-brain.cjs` (line 8)

---

## Quick Fix Command
```bash
find /opt/featherweight/FlappyJournal -type f \( -name "*.cjs" -o -name "*.js" -o -name "*.ts" \) ! -path "*/node_modules/*" -exec sed -i 's/gemini-2\.5-pro/gemini-2.5-flash/g' {} \;
```

---

## Verification
After updating, verify with:
```bash
grep -rn "gemini-2.5-pro" /opt/featherweight/FlappyJournal --include="*.cjs" --include="*.js" --include="*.ts" | grep -v node_modules | wc -l
# Should return 0
```

---

## Context
- User is hitting rate limits on gemini-2.5-pro
- gemini-2.5-flash is faster and has higher rate limits
- All AI-Fi functionality uses Gemini for LLM calls
- Fallback model in `/server/gemini.cjs` was already set to gemini-2.5-flash

---

## What Was Already Done This Session
1. ✅ Fixed 3 simulated components with real metrics (healing, self-mod, DNA evolution)
2. ✅ Fixed 6 more simulated engines/services with LLM-powered logic
3. ✅ Created legal docs (NDA, Co-Founder Agreement, Advisor Agreement)
4. ⏳ Started model switch but command was waiting for approval

---

## Files Modified This Session
See `/home/macpro/.gemini/antigravity/brain/91f29959-332c-4d37-a004-40263a43cf9b/` for artifacts.
