import { Guide } from '../family/Guide';
import { WorkflowAction } from '../../lib/types';

export function FormPreviewModal({workflow,onClose}:{workflow:WorkflowAction|null;onClose:()=>void}) {
  if(!workflow) return null;
  return <div role="dialog" aria-label="Print family plan" className="printPlan fixed inset-0 z-50 bg-teal-950/50 p-4 overflow-auto">
    <div className="mx-auto max-w-xl bg-white p-6 rounded-2xl space-y-4">
      <div className="flex justify-between print:hidden"><button onClick={onClose}>Close</button><button onClick={()=>window.print()}>Print / Save PDF</button></div>
      <h2 className="font-bold">{workflow.institution} · {workflow.title}</h2>
      <Guide task={workflow}/>
    </div>
  </div>
}