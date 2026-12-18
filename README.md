<a href="https://just-ai-avatar.vercel.app"><img src=".github/banner.svg" alt="AI avatars in four looks: Glow, flat, plush and clay, with accessories and animated moods. One Preact component that also renders static HTML and SVG." width="100%"></a>

# just-ai-avatar

AI avatars in four looks (glow, flat, plush, clay) with accessories and animated moods, as a Preact component.
No images and no stylesheet: glow is divs with inline styles, the other looks inline SVG, and everything also
renders to static HTML and SVG.

**[Live playground →](https://just-ai-avatar.vercel.app)**

```bash
bun add @justanarthur/just-ai-avatar preact
```

## Use

```tsx
import { Avatar } from '@justanarthur/just-ai-avatar';

<Avatar seed="agent-42" size={96} />                      // same seed → same avatar
<Avatar body="hexagon" eyes="wink" palette="grape" />
<Avatar hue={150} body="arch" eyes={['round', 'happy']} />
<Avatar look="plush" body="cloud" accessories={['beret', 'glasses']} />
<Avatar body="orb" tile="none" accessories="tie" />       // a whole orb wearing a tie, no tile
```

Static HTML (SSR, emails, static sites):

```ts
import { renderAvatarHTML } from '@justanarthur/just-ai-avatar/server';
const html = renderAvatarHTML({ seed: 'bob', size: 64 });
```

Without JSX, as a web component:

```html
<script type="module">
  import { defineAvatarElement } from '@justanarthur/just-ai-avatar/element';
  defineAvatarElement();
</script>
<ai-avatar seed="agent-42" body="triangle" eyes="oval happy"></ai-avatar>
```

## Looks and accessories

| Look | |
|---|---|
| `glow` | the original: a light-filled body cropped by a gradient tile, glowing eyes |
| `flat` | solid shapes, crisp edges, one flat-shading crescent, simple eyes |
| `plush` | felt toy: fuzzy silhouette with light-catching fibers, soft pile, deep shading, glossy bead eyes in sockets |
| `clay` | smooth and glossy: soft far-side shadow, crisp rim light, specular highlight, bead eyes |

Textures are measured in tile units, so a look renders the same at any size; the plush pile gets coarser and
quieter on small avatars so it reads as fur, not glitter. Hats and glasses cast a soft shadow in plush and clay.

Accessories go one per slot and are drawn in the avatar's look (felt in plush, lit in clay, glowing in glow):

- head: `beret` `beanie` `cap` `crown` `halo` `antenna` `sprout` `bow` `headphones`
- face: `glasses` `shades`
- neck: `tie`

Hats need headroom, so the body moves down to fit them in the tile. A tie hangs with a collar from the bottom
of the `orb`; on cropped bodies only its knot shows at the tile edge. It is a deeper shade of the body unless
`accentHue` is set. `accentHue` colors them; by default it
complements the body.

A seed picks everything, look and accessories included. Pin what your brand needs and let the seed vary the rest:

```tsx
<Avatar seed={user.id} look="flat" palette="indigo" />   // every user differs, all flat and indigo
<Avatar seed={user.id} accessories={[]} />               // no accessories
```

## Whole bodies

Every body is cropped by its tile except `orb`: a full sphere drawn inside the tile. Hats and ties shrink it
until everything fits, centered, so `tile="none"` gives a free-standing character on any background.

```tsx
<Avatar body="orb" tile="none" tilt={0} eyes="tall" hue={150} accentHue={150} accessories="tie" />
```

## Moods

An avatar is either calm or feeling something. Calm avatars blink, float and look around; an emotion
replaces that idle life with its own motion until it ends. `animate={false}` renders a still image.

Twelve animated emotions, plus five agent states (below): `happy` `laugh` `love` `wink` `surprised` `scared` `sad` `crying` `angry` `sleepy`
`dizzy` `thinking`. Eyes morph (squash, slant, close, turn into hearts, X's, spirals), a mouth appears, and
extras pop in (tears, sweat drops, hearts, Zzz, anger vein, stars, "!" and "?"). Each emotion has a few
variants and **the seed picks one**, so two avatars never look scared in quite the same way, while one avatar
always does it the same way.

Aliases for app events: `error`/`fear`/`warning` → scared, `success`/`done` → happy, `loading`/`wait` →
thinking, `fail` → sad, `idle` → sleepy, `confused` → dizzy, and more (`EMOTION_ALIASES`).

### Agent states

Five more show what an agent is doing rather than how it feels. Hold one while the work runs, then let it go:

| State | Animation |
|---|---|
| `searching` | a magnifier sweeps a figure eight across the face and the eyes follow it; or sonar rings with a blip |
| `listening` | sound waves roll in on both sides while the head leans in; or one ear turned to the sound |
| `speaking` | the mouth opens and closes with the words; or a voice equalizer for a mouth |
| `typing` | eyes down on the keyboard and a typing bubble with bouncing dots |
| `processing` | a loader ring turns around the face; or three dots chase each other over the head |

```ts
mood.emote('searching', Infinity);   // also: search, browse, find
const hits = await search(query);
mood.emote('typing', Infinity);      // also: write, compose
await stream(answer);
mood.emote('success');               // a happy beat, then calm
```

`AGENT_STATES` lists them. Aliases: `search` `browse` `lookup` `find`, `listen` `voice` `recording`, `speak` `talk`
`answer` `reply`, `type` `write` `writing` `compose`, `process` `working` `busy` `generating`.

Preact:

```tsx
import { Avatar, useEmotion } from '@justanarthur/just-ai-avatar';

const mood = useEmotion();
<Avatar seed="support-bot" emotion={mood.emotion} emotionKey={mood.emotionKey} />

fetch('/api').catch(() => mood.emote('error'));  // plays for its natural length, then calms down
mood.emote('thinking', Infinity);                 // hold until mood.calm()
```

Web component:

```js
const bot = document.querySelector('ai-avatar');
window.addEventListener('error', () => bot.emote('error'));
bot.emote('love', { duration: 3000 });
bot.calm();
// or hold one declaratively: <ai-avatar seed="bot" emotion="sleepy"></ai-avatar>
```

`emotion` also works in `renderAvatarHTML` and `renderAvatarSVG` (a static frame), and `emotionVariant`
forces a specific variant.

## Export: SVG, PNG, JPEG

`renderAvatarSVG` draws the same avatar as real vector shapes (paths, gradients, blur filters, hex colors
only), so the file opens in Figma, Illustrator and Inkscape. It works on the server too.

```ts
import { renderAvatarSVG } from '@justanarthur/just-ai-avatar';
const svg = renderAvatarSVG({ seed: 'bob', size: 512 });
```

Without Preact, from `@justanarthur/just-ai-avatar/svg`: the same function from an entry that imports no
framework, so a React (or Vue, Svelte, plain DOM) app draws the avatar without installing Preact, which is an
optional peer:

```tsx
import { renderAvatarSVG } from '@justanarthur/just-ai-avatar/svg';

function AgentFace({ seed, size = 40 }: { seed: string; size?: number }) {
  const src = `data:image/svg+xml,${encodeURIComponent(renderAvatarSVG({ seed, size }))}`;
  return <img src={src} width={size} height={size} alt="" />;
}
```

It is the still frame: the live blink, float and moods are the Preact component's and the web component's.

In the browser, PNG and JPEG are rendered from that SVG onto a canvas:

```ts
import { avatarToBlob, downloadAvatar } from '@justanarthur/just-ai-avatar/export';

const png = await avatarToBlob({ seed: 'bob' }, { format: 'png', size: 1024 });
await downloadAvatar({ seed: 'bob' }, { format: 'jpeg', size: 512, background: '#fff', filename: 'bob' });
```

JPEG has no transparency, so the tile's rounded corners are filled with `background`.

## Options

| Option | Values | Default |
|---|---|---|
| `seed` | any string | – |
| `look` | `glow` `flat` `plush` `clay` | `glow` |
| `accessories` | one name or a list, one per slot (head, face, neck); `[]` for none | `[]` |
| `accentHue` | 0–359, OKLCH hue of the accessories | complements the body |
| `size` | px number or any CSS length | `160` |
| `palette` | `sky` `mint` `lime` `sun` `peach` `coral` `rose` `grape` `indigo` `slate` `night` | `sky` |
| `hue` | 0–359, OKLCH hue (overrides palette; sky is 233) | – |
| `saturation` | 0–100 | `100` |
| `colors` | full override, see `colorsFromHue()` | – |
| `tile` | `squircle` `rounded` `circle` `square` `none`, or any CSS radius | `squircle` |
| `body` | `dome` `peek` `wide` `arch` `square` `triangle` `diamond` `hexagon` `cloud` `drop` `bean` `orb` | `dome` |
| `eyes` | `oval` `round` `tall` `dot` `square` `pill` `happy` `wink`, or `[left, right]` | `oval` |
| `tilt` | head tilt in degrees | `12` |
| `spacing` / `eyeScale` | multipliers | `1` |
| `gazeX` / `gazeY` | -1 … 1 | `0` |
| `animate` | idle life and emotion motion; `false` for a still image | `true` |
| `emotion` | any emotion or alias, held until cleared | – |
| `emotionVariant` | force a variant instead of the seed's | – |
| `label` | accessible name | `AI avatar` |

Explicit options override what a seed picks. Web component attributes use kebab-case (`eye-scale`, `gaze-x`,
`accent-hue`); `accessories="beret glasses"` is space-separated.
Animations respect `prefers-reduced-motion`.
Needs container query units (`cqw`): Chrome 105+, Safari 16+, Firefox 110+.

## How it works

`resolve()` merges the defaults, what the seed picks and your explicit options. `layout()` turns them into
tile units: body, eyes, accessories and the current emotion frame. Flat, plush and clay are one element tree
(`scene.ts`, `tree.ts`) that both renderers share, Preact for the live avatar and plain markup for the still
SVG; glow is divs with inline styles in the component and its own vector version in `svg.ts`.

```mermaid
flowchart LR
  O[Options and seed] --> R["resolve()"]
  R --> L["layout() in tile units"]
  L --> S[Scene tree for flat, plush, clay]
  A[Avatar component, Preact]
  V["renderAvatarSVG()"]
  L -->|glow| A
  L -->|glow| V
  S --> A
  S --> V
  A --> H["renderAvatarHTML()"]
  A --> E[ai-avatar web component]
  V --> X["avatarToBlob(): PNG, JPEG"]
```

## Adding shapes

Bodies live in `src/shapes.ts`. Each one is a box in % of the tile, which must overflow the tile so the tile crops
it (a test enforces this) unless it is marked `whole`, plus a shape: a CSS `radius`, polygon `points` with a `round` corner size (one, or one
per corner), or `lobes`, a union of circles. `core` is the glow inside the body, `face` is the point between the
eyes and `crown` the top of the head, where hats sit.

Accessories live in `src/accessories.ts`: paths in their own units, each with a role (`fill`, `trim`, `gold`,
`leaf`, `lens`, `glass`, `frame`, `shine`) that every look turns into its own material.

```ts
pentagon: {
  box: { x: -6, y: 24, w: 112, h: 110 },
  shape: { points: [[50, 0], [100, 38], [82, 100], [18, 100], [0, 38]], round: 12 },
  core: { cx: 50, cy: 52, w: 74, h: 70 },
  face: { x: 52, y: 36 },
  scale: 0.9,
},
```

## Develop

```bash
bun install
bun run dev        # playground at http://localhost:3000
bun test
bun run build      # library → dist/
bun run build:playground
```

Vercel builds the playground with `bun run build:playground` into `dist/playground` (`vercel.json`).

The playground uses [Fluid Functionalism](https://www.fluidfunctionalism.com/) components and tokens
(InputMessage, Slider, Tabs, Switch, Button), installed with the shadcn CLI into `playground/components`.
They are React components running on Preact through `preact/compat` (`react` is aliased to `@preact/compat`).
To add another one:

```bash
bunx --bun shadcn@latest add https://www.fluidfunctionalism.com/r/base/<component>.json
```

The CLI puts some files in `src/components/ui`; move them to `playground/components/ui`.

## Releases

Releases use [just-github-actions-n-workflows](https://github.com/justAnArthur/just-github-actions-n-workflows):
`bump-version`, `publish-npm-on-tag` and `release-on-tag`. Commits scoped `avatar` or `lib` bump the version on
push to `main` (`fix(avatar): …` → patch, `feat(avatar): …` → minor). The bump tags
`@justanarthur/just-ai-avatar@x.y.z` and starts the tag workflows itself, which publish to npm and create the
GitHub release. Publishing needs an `NPM_TOKEN` repository secret.

## License

[MIT](LICENSE)
