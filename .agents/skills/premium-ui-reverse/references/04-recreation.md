# 04 — Divergence, Product & Tokens

Read this after the dissection. In **Quick mode**, the product definition and tokens go into the report and code. In **Workspace mode**, they live in `runs/<run-id>/product/`.

## Divergence Boundary (Preserve / Adapt / Replace)

The new product must be different, but "different" does not mean "losing what made the reference good."

| Layer | Action | What belongs here |
|-------|--------|-------------------|
| Experience DNA | **Preserve** | Decision principles, signature interaction mechanics, motion feel, spatial rhythm, hierarchy logic, emotional tone, decorative system logic (collage, paper, sticker layering, etc.) |
| Product form | **Adapt** | Section order, layout composition, component forms, content density, conversion flow, responsive behavior |
| Content & brand | **Replace** | Industry/vertical, product name, copy, imagery, brand colors/fonts, specific artwork and brand assets |

Rules:

- Preserve the **interaction grammar**, not the exact visual artifact.
- Adapt the structure to the new product's content; do not copy the reference's section skeleton one-to-one.
- Replace the content and brand completely; never reuse the reference's identity.
- If a distinctive experience is dropped, record the reason. Silent loss is not allowed.

---

## Phase 3 — Define the New Product

1. Choose a clearly different vertical / content domain from the reference.
2. Define:
   - Product name
   - One-sentence positioning
   - Core value loop (must map to the reference's core loop)
   - Primary use cases
   - Target user
3. Map the reference's major sections onto the new product's content structure while preserving the extracted decision principles.

### Content Role Mapping

Map the reference's content roles to the new product's content roles, not just section names. For example, "author credibility" may become "founder expertise"; "book catalog" may become "product collection"; "newsletter" may become "community waitlist." Preserve the rhetorical job of each section while changing its subject matter.

### Mechanism Translation Map

For every signature moment marked Preserve or Adapt, define:

- Where it lives in the new page.
- What the user manipulates or experiences.
- Which visual language expresses it.
- How it degrades on mobile and with reduced motion.

If the new product has no natural place for a preserved moment, redesign a section to host it rather than dropping it silently.

**Quick mode output:** product definition + content role map + translation map in the report.

**Workspace mode output:** `runs/<run-id>/product/product.md`, `work/06-new-product.md`, `work/07-translation-map.md`, and `product/design/translation-map.md`.

---

## Phase 4 — Design Token Foundation (Required)

Before writing significant UI code, establish a minimal but coherent token set.

Minimum tokens:

- **Color**: background, foreground, muted text, accent, accent-soft, border, elevated surface
- **Typography**: font family, size scale (at least 5–6 steps), weights, line heights, letter-spacing for key levels
- **Spacing**: base unit (usually 4 or 8) and a small consistent scale
- **Radius**: maximum 2–3 levels
- **Shadow**: 1–2 very soft levels
- **Motion**: duration tokens + easing
- **Interaction**: hover lift, drag inertia, marquee speed, spring/stiffness where relevant

Tokens may be expressed via Tailwind config extension or CSS custom properties.

They **must be derived from the principles and signature moments** extracted in Phase 2, never by blindly copying the reference's exact values. Motion and interaction tokens must be tied to the signature moments they support; do not define a generic 150–300 ms scale that contradicts the reference's actual feel.

**Quick mode output:** `tokens.css` (optional) and a token section in the report.

**Workspace mode output:** `runs/<run-id>/product/design/tokens.json` and `tokens.css`.
