import { pluginRegistry } from '@core/plugins/core/PluginRegistry';
import { registerGenerationAdapters } from '@core/modelManagement/generationRegistry';
import { ACE_STEP_MODEL_CONTRIBUTIONS } from './modelContributions';

export default async function registerAceStepPlugin(): Promise<boolean> {
  const registered = await pluginRegistry.register({
    id: 'generation-ace-step',
    name: 'ACE-Step 1.5',
    version: '0.1.0',
    author: 'Medot Team',
    category: 'custom',
    contributes: { models: [...ACE_STEP_MODEL_CONTRIBUTIONS] }
  }, new Map(), new Map());
  if (registered) {
    registerGenerationAdapters('generation-ace-step', [
      {
        id: 'ace-step-local',
        provider: 'comfyui',
        model: 'ace-step-1.5',
        sizes: ["10s","20s","30s","45s","60s"],
        referenceCount: 0
      }
    ]);
  }
  return registered;
}
