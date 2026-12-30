# ACE-Step 1.5 (medot-plugin-ace-step)

Generates fast BGM loops and short music effects (ME / fanfares) locally via ComfyUI native ACE-Step 1.5 nodes with BPM, key/scale, and language control.

## Required Native ComfyUI Nodes
- `UNETLoader`
- `CLIPLoader`
- `VAELoader`
- `EmptyAceStep1.5LatentAudio`
- `TextEncodeAceStepAudio1.5`
- `ConditioningZeroOut`
- `KSampler`
- `VAEDecodeAudio`
- `SaveAudio`

## Release
Push a version tag (e.g. `v0.1.0`) or dispatch the `Release Plugin` workflow to publish into `Little-Princess-Studio/medot-official-plugin-registry`.
