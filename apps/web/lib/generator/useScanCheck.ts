import { useEffect, useState } from 'react';

import { track } from '@/lib/analytics.ts';

import { decodeSvg } from './decode.ts';
import type { Design } from './design.ts';
import type { GenerateResult } from './result.ts';
import { checkScan, type ScanReport } from './scan.ts';
import { captionOf } from './subject.ts';

export type ScanState =
  { status: 'idle' } | { status: 'checking' } | { status: 'done'; report: ScanReport };

/**
 * Reads the code back on the device each time the preview changes: decodes it, checks its colors
 * and, when it fails, looks for a fix that works. Stale checks are dropped.
 */
export function useScanCheck(result: GenerateResult, design: Design): ScanState {
  const [state, setState] = useState<{ for: unknown; scan: ScanState }>({
    for: null,
    scan: { status: 'idle' },
  });
  const key = result.status === 'ready' ? result : null;

  useEffect(() => {
    if (result.status !== 'ready') return;
    let current = true;
    void checkScan(result.matrix, result.payload, design, decodeSvg, captionOf(result)).then(
      (report) => {
        if (!current) return;
        setState({ for: result, scan: { status: 'done', report } });
        if (report.issue) {
          track({
            name: 'scan_check_failed',
            props: { reason: report.issue, fixable: report.fix !== null },
          });
        }
      },
    );
    return () => {
      current = false;
    };
  }, [result, design]);

  if (!key) return { status: 'idle' };
  if (state.for === key) return state.scan;
  // While the new check runs (a few ms), keep showing the last answer rather than flickering;
  // before the first answer, report that it is checking.
  return state.scan.status === 'done' ? state.scan : { status: 'checking' };
}
