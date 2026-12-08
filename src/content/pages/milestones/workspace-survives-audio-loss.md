---
id: "milestone-workspace-survives-audio-loss"
route: "/milestones/workspace-survives-audio-loss/"
title: "Photo work continues after audio disappears"
visitor_question: "What does this record show?"
short_answer: "A temporary workspace let the user browse, rate and select photos. When its audio process was deliberately stopped, the system observed the loss and continued the permitted work with retained results. One settings file was saved after separate approval, and the session released its resources."
genre: "milestone"
sources: ["milestone-source-e7acab9df3a11429", "milestone-source-304b3bd944d6337c", "milestone-source-158634459ce12ad9", "milestone-source-cd0fe96451f70fff", "milestone-source-6a9ca2ddb6181e10"]
related_pages: ["/milestones/", "/milestones/sentinel-local-continuation/", "/milestones/testflix-current-consent/"]
updated_at: "2026-12-04"
---

Published / closed: 2026-09-14 · Core

**Synthetic media fixtures · local file operations**

## What happened

The temporary workspace was built around a small photo-and-media task: browse, rate and select images, adjust previews, and review a short sequence with optional sound. Its principal recorded run used controlled semantic inputs and performed actual local work on synthetic media.

During playback, the owned AudioSink process was deliberately stopped. The runtime observed that loss, retained unaffected photo work and passed through a fresh continuation decision. Silent playback then progressed from four to sixteen video frames while the delivered audio count remained at 16,000 PCM samples. The preserved photo result did not need to be produced again.

Saving remained a separate step. One approved 250-byte sidecar recorded the selected image and preview parameters; the original media stayed unchanged. The session then reported successful closure of its owned resources.

The desktop and mobile images illustrate a recorded scripted browser test. They do not establish that the owner personally clicked every control. Generated photos, video frames and tones define the demonstration’s scope; it is not camera RAW processing, physical-speaker testing or a general operating-system sandbox.

## Conditions and scope

- Six synthetic photos, generated video frames and tones; not camera RAW development, live speech or physical-speaker validation.
- Model-free controlled principal run is distinct from earlier live/captured attempts.
- No general OS sandbox or arbitrary hostile-code isolation claim.

<!-- milestone-evidence -->
