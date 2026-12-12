# Higgsfield assets

Everything in `public/assets/higgsfield/` was generated with Higgsfield for Nairobi Cabros. These images are illustrative, not photos of completed Nairobi Cabros jobs, so don't caption them as our projects.

## Hero

| File | Use |
|---|---|
| `hero-cabro-driveway-golden-hour-{1280,1920,2560,3840}.{avif,webp}` | Hero still, wide screens (`srcset`) and video poster |
| `hero-cabro-driveway-golden-hour-portrait-{750,1080}.{avif,webp}` | Hero still, phones (art-directed `<picture>` source) |
| `hero-cabro-driveway-golden-hour-slide-720.{webm,mp4}` | Hero background loop, tablet and desktop only. 1280 × 720, 11.7 s, no audio. Plays forward then reverse for a seamless loop |
| `src/app/opengraph-image.jpg` (derived) | Social share card: the 1920 still cropped to 1200 × 630, darkened on the left, with the name, headline and phone number. Regenerate it if the number changes |

**Alt text (still):** Low view of a freshly laid grey and charcoal interlocking cabro driveway at sunset, with a house on the left and acacia trees behind the gate.

**Video:** decorative, so `aria-hidden="true"`, `muted`, `loop`, `playsinline`. Don't load it on phones or when `prefers-reduced-motion: reduce` is set; show the still instead.

### Source

- Still: Higgsfield `gpt_image_2_6`, job `f9ad23ba-1c94-42fb-81b4-f9ad2ee507c3`, upscaled to 4096 × 2294 (job `27d34dd9-1d0a-48b8-80b2-578f149f1b8b`).
- Video: Higgsfield `minimax_hailuo` (minimax-2.3, 1080p, 6 s) from the upscaled still, job `20dd398b-4f58-4485-8998-8e7104a52745`. Re-encoded locally: cropped to 16:9, scaled to 720p, forward + reverse loop, H.264 CRF 28 and VP9 CRF 42.

## Credits spent

| Item | Credits |
|---|---|
| 3 hero photo options | 2.25 |
| 4K upscale | 2 |
| 2 subtle loop options (not used) | 20 |
| 2 moving-camera options (Slide chosen) | 20 |
| **Total** | **44.25** |
