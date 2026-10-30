import { benchmarkObservationCount } from './runtime-state';
export function conditionState() {
  return { observationCount: benchmarkObservationCount(), provider: 'original-cloudkit', enabledSupported: false, accountReady: false, endpoint: null };
}

export async function attestSyntheticAccount(..._args: unknown[]): Promise<void> { throw new Error('original sync remains disabled'); }
export async function verifySyntheticAccount(..._args: unknown[]): Promise<void> { throw new Error('original sync remains disabled'); }
