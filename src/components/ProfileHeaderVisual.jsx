import { useState } from 'react';
import { Check, Cpu, Play, Terminal } from 'lucide-react';

const PIPELINE_NODES = [
  {
    id: 'client',
    label: 'React + Vite',
    sub: 'Client UI',
    detail: 'Responsive components, state & Recharts dashboards',
  },
  {
    id: 'api',
    label: 'Node / Express',
    sub: 'REST Layer',
    detail: 'Modular API routes, validation & MySQL/MongoDB',
  },
  {
    id: 'ml',
    label: 'Python / Flask',
    sub: 'ML Service',
    detail: 'Isolated Scikit-learn inference & evaluation',
  },
];

export default function ProfileHeaderVisual() {
  const [mode, setMode] = useState('code');
  const [ranCheck, setRanCheck] = useState(false);
  const [activeNode, setActiveNode] = useState('api');

  const handleRunCheck = () => {
    setRanCheck(true);
    setTimeout(() => setRanCheck(false), 2600);
  };

  const selectedNode =
    PIPELINE_NODES.find((n) => n.id === activeNode) || PIPELINE_NODES[1];

  return (
    <div className="relative flex h-52 w-full flex-col justify-between overflow-hidden rounded-t-2xl border-b border-slate-200/80 bg-slate-900 text-slate-100 dark:border-slate-800/80 dark:bg-obsidian-950">
      {/* Subtle architectural gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-500/15 blur-2xl"
      />

      {/* Window Header Bar */}
      <div className="relative flex items-center justify-between border-b border-slate-800/90 bg-slate-950/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500/80" />
          </div>
          <span className="ml-1.5 font-mono text-[11px] text-slate-400">
            {mode === 'code' ? 'engineer.config.ts' : 'service-architecture'}
          </span>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/90 p-0.5">
          <button
            type="button"
            onClick={() => setMode('code')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
              mode === 'code'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="h-2.5 w-2.5" />
            Code
          </button>
          <button
            type="button"
            onClick={() => setMode('flow')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
              mode === 'flow'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Cpu className="h-2.5 w-2.5" />
            ML Flow
          </button>
        </div>
      </div>

      {/* Body */}
      {mode === 'code' ? (
        <div className="relative flex flex-1 flex-col justify-between px-4 py-3 font-mono text-[11.5px] leading-relaxed">
          <div className="space-y-0.5 overflow-hidden">
            <div>
              <span className="text-blue-400">const</span>{' '}
              <span className="text-slate-100">developer</span>{' '}
              <span className="text-slate-400">=</span>{' '}
              <span className="text-slate-400">{'{'}</span>
            </div>
            <div className="pl-3">
              <span className="text-slate-400">focus:</span>{' '}
              <span className="text-sky-300">[&quot;Full-Stack&quot;, &quot;REST APIs&quot;, &quot;AI/ML&quot;]</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-3">
              <span className="text-slate-400">stack:</span>{' '}
              <span className="text-sky-300">[&quot;React&quot;, &quot;Node&quot;, &quot;Express&quot;, &quot;Flask&quot;]</span>
              <span className="text-slate-500">,</span>
            </div>
            <div className="pl-3">
              <span className="text-slate-400">data:</span>{' '}
              <span className="text-sky-300">[&quot;MySQL&quot;, &quot;MongoDB&quot;, &quot;Scikit-learn&quot;]</span>
              <span className="text-slate-500">,</span>
            </div>
            <div>
              <span className="text-slate-400">{'};'}</span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800/80 pt-2">
            <span className="text-[10.5px] text-slate-400">
              {ranCheck ? (
                <span className="inline-flex items-center gap-1 text-emerald-400">
                  <Check className="h-3 w-3" />
                  200 OK · Full-Stack &amp; ML services ready
                </span>
              ) : (
                <span>
                  <span className="text-blue-400">$</span> ready for software &amp; ML roles
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={handleRunCheck}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[10px] font-medium text-slate-200 transition-colors hover:border-blue-500/50 hover:text-white"
            >
              <Play className="h-2.5 w-2.5 text-blue-400" />
              Run
            </button>
          </div>
        </div>
      ) : (
        <div className="relative flex flex-1 flex-col justify-between px-4 py-3.5">
          {/* Interactive 3-Node Service Pipeline */}
          <div className="grid grid-cols-3 items-center gap-2">
            {PIPELINE_NODES.map((node, idx) => {
              const isSelected = activeNode === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveNode(node.id)}
                  onMouseEnter={() => setActiveNode(node.id)}
                  className={`relative rounded-xl border p-2.5 text-left transition-all ${
                    isSelected
                      ? 'border-blue-500/70 bg-blue-500/15 shadow-sm'
                      : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-blue-400">
                      0{idx + 1}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? 'bg-blue-400' : 'bg-slate-600'
                      }`}
                    />
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-white">
                    {node.label}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400">
                    {node.sub}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/70 px-3 py-2 text-[11px]">
            <span className="font-mono text-blue-400">{selectedNode.sub}:</span>
            <span className="truncate pl-2 text-slate-300">{selectedNode.detail}</span>
          </div>
        </div>
      )}
    </div>
  );
}
