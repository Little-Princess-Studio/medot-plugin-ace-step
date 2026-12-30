import type { ModelContribution } from '@core/modelManagement/contracts';

export const ACE_STEP_MODEL_CONTRIBUTIONS: readonly ModelContribution[] = [
  {
    id: 'audio.ace-step-1.5.local',
    groupId: 'audio.ace-step',
    groupLabel: 'ACE-Step 1.5',
    label: 'ACE-Step 1.5',
    description: 'Local ComfyUI ACE-Step 1.5 fast BGM & ME music generation.',
    capability: 'audio',
    connection: 'comfyui',
    provider: 'comfyui',
    model: 'ace-step-1.5',
    requiredNodes: ["UNETLoader","CLIPLoader","VAELoader","EmptyAceStep1.5LatentAudio","TextEncodeAceStepAudio1.5","ConditioningZeroOut","KSampler","VAEDecodeAudio","SaveAudio"],
    execution: 'available'
  }
];
