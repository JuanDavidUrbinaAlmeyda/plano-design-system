import { ArrowRight, LayoutGrid, Plus, Ruler, SwatchBook, TriangleAlert } from 'lucide-react';
import { StrictMode, useEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AppShell, Avatar, Button, DataTable, Dialog, Facts, Figure, Meter, Notice, PageBand, PageBody, Panel, PrefsProvider, RankBars, Ring, Segmented, SelectField, ShareBar, Sparkline, StageTrack, Stamp, Stepper, Switch, Tag, TextField, THEMES,
  usePrefs, type Theme,
} from '../src/index.ts';
import './gallery.css';

const SWATCHES = ['deep', 'accent', 'accent-wash', 'spark', 'ink', 'ink-soft', 'line-strong', 'line', 'canvas', 'good', 'bad', 'mark'];

function Block({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <Panel className={`p-5 sm:p-6 ${className}`}>
      <h2 className="wide mb-5 text-lg">{title}</h2>
      {children}
    </Panel>
  );
}

function Gallery() {
  const [theme, setTheme] = useState<Theme>('expenses');
  const [signal, setSignal] = useState(true);
  const [minutes, setMinutes] = useState(300);
  const [tab, setTab] = useState('week');
  const [done, setDone] = useState(34);
  const [picked, setPicked] = useState<string>();
  const { words } = usePrefs();
  const [open, setOpen] = useState<'center' | 'right' | null>(null);
  useEffect(() => void (document.documentElement.dataset.theme = theme), [theme]);
  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <AppShell
      theme={theme}
      revision="1"
      user={{ name: 'Maya Torres', job: 'Field engineer' }}
      onSignOut={() => {}}
      onNavigate={go}
      nav={[
        { label: 'Foundations', href: '#foundations', icon: SwatchBook, active: true },
        { label: 'Controls', href: '#controls', icon: LayoutGrid, active: false },
        { label: 'Data', href: '#data', icon: Ruler, active: false, count: 7 },
      ]}
    >
      <PageBand
        title="One drawing set, five sheets"
        meta="Plano gives five demo apps the same type, spacing and parts. Each one only picks its colors."
        aside={
          <Ring value={THEMES.indexOf(theme) + 1} total={THEMES.length} label={`Sheet ${THEMES.indexOf(theme) + 1} of ${THEMES.length}`} on="deep" size={84}>
            {THEMES.indexOf(theme) + 1}/{THEMES.length}
          </Ring>
        }
      />
      <PageBody className="space-y-6">
        <Segmented label="Theme" value={theme} onChange={setTheme} options={THEMES.map((t) => ({ value: t, label: words.sheets[t] }))} />

        <div id="foundations" className="grid scroll-mt-6 gap-6 lg:grid-cols-[3fr_2fr]">
          <Block title="Color">
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {SWATCHES.map((c) => (
                <li key={c} className="text-sm">
                  <span className="block h-14 rounded-control border border-line" style={{ background: `var(--color-${c})` }} />
                  <span className="mt-1 block font-mono text-xs">{c}</span>
                </li>
              ))}
            </ul>
          </Block>
          <Block title="Type">
            <p className="wide text-4xl leading-none">Wide 700</p>
            <p className="mt-2 text-sm text-ink-soft">Mona Sans at 125% width, for titles and key figures</p>
            <p className="mt-5 text-base">Regular text explains one thing at a time and stays under seventy characters a line.</p>
            <p className="mt-5 font-mono">TE-01 A-1043 64.00</p>
            <p className="mt-1 text-sm text-ink-soft">Sometype Mono, for codes and printed matter</p>
          </Block>
        </div>

        <div id="controls" className="grid scroll-mt-6 gap-6 lg:grid-cols-2">
          <Block title="Actions">
            <div className="flex flex-wrap gap-3">
              <Button look="primary" onClick={() => setDone((n) => (n + 9) % 45)}>
                <Plus size={18} aria-hidden /> Add nine
              </Button>
              <Button onClick={() => setOpen('center')}>Open dialog</Button>
              <Button onClick={() => setOpen('right')}>Open drawer</Button>
              <Button look="quiet">
                Details <ArrowRight size={16} aria-hidden />
              </Button>
              <Button look="danger">Remove</Button>
              <Button look="primary" disabled>
                Not yet
              </Button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Tag>Draft</Tag>
              <Tag tone="accent">In review</Tag>
              <Tag tone="good">Approved</Tag>
              <Tag tone="bad">Returned</Tag>
              <Tag tone="mark">Check</Tag>
            </div>
            <Notice tone="mark" className="mt-6" icon={<TriangleAlert size={18} aria-hidden />}>
              Two items are waiting for you.
            </Notice>
          </Block>
          <Block title="Fields">
            <div className="space-y-4">
              <TextField id="g-name" label="Merchant" defaultValue="Harbor Lantern Grill" />
              <TextField id="g-total" label="Total" defaultValue="fifty" error="Enter an amount like 64.00." />
              <TextField id="g-number" label="Receipt number" defaultValue="F-220917" marked hint="The highlighter asks a person to look." />
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Switch checked={signal} onChange={setSignal}>
                  Signal
                </Switch>
                <Stepper label="Concrete" value={minutes} step={30} max={960} shown={`${minutes / 60} h`} less="Half an hour less of concrete" more="Half an hour more of concrete" onChange={setMinutes} />
              </div>
              <SelectField id="g-cat" label="Category">
                <option>Meal</option>
                <option>Lodging</option>
              </SelectField>
            </div>
          </Block>
        </div>

        <div id="data" className="grid scroll-mt-6 gap-6 lg:grid-cols-6">
          <Block title="Stages" className="lg:col-span-4">
            <StageTrack
              label="Stages"
              stages={[
                { label: 'Draft', value: 4, state: 'done' },
                { label: 'In review', value: 2, state: 'now', note: '1 due today' },
                { label: 'Approved', value: 9, state: 'next' },
              ]}
            />
          </Block>
          <Block title="Progress" className="lg:col-span-2">
            <div className="flex items-center gap-5">
              <Ring value={done} total={44} label={`${done} of 44`} size={88}>
                <Figure value={Math.round((done / 44) * 100)} />%
              </Ring>
              <p className="text-sm text-ink-soft">
                <Figure value={done} /> of 44 answered
              </p>
            </div>
          </Block>
          <Block title="Parts of a whole" className="lg:col-span-3">
            <ShareBar format={(n) => `${n}%`} parts={[{ label: 'Lodging', value: 58 }, { label: 'Meals', value: 24 }, { label: 'Transport', value: 18 }]} />
          </Block>
          <Block title="Against a limit" className="lg:col-span-3">
            <div className="space-y-5 text-sm">
              <div>
                <p className="mb-2">$42 of $60</p>
                <Meter value={42} limit={60} label="$42 of $60" />
              </div>
              <div>
                <p className="mb-2">$74 of $60</p>
                <Meter value={74} limit={60} label="$74 of $60" />
              </div>
            </div>
          </Block>
          <Block title="Ranked, and a filter" className="lg:col-span-3">
            <RankBars
              label="Hours by site"
              picked={picked}
              onPick={(id) => setPicked(id === picked ? undefined : id)}
              items={[{ id: 'a', label: 'Northgate', value: 412, shown: '412' }, { id: 'b', label: 'Harbor Yard', value: 305, shown: '305' }, { id: 'c', label: 'Easton', value: 118, shown: '118' }]}
            />
          </Block>
          <Block title="A series and its table" className="lg:col-span-3">
            <Sparkline values={[4, 6, 5, 8, 7, 11, 12]} target={9} className="mb-5 h-16" />
            <DataTable
              caption="Hours by week"
              rowKey={(r) => r.week}
              rows={[{ week: 'Week 8', hours: 11 }, { week: 'Week 9', hours: 12 }]}
              columns={[{ id: 'week', label: 'Week', cell: (r) => r.week }, { id: 'hours', label: 'Hours', number: true, cell: (r) => r.hours }]}
            />
          </Block>
          <Block title="Facts and people" className="lg:col-span-4">
            <div className="mb-4 flex items-center gap-3">
              <Avatar name="Priya Nair" />
              <p className="font-semibold">Priya Nair</p>
            </div>
            <Facts items={[{ label: 'Responsible', value: 'Priya Nair' }, { label: 'Dates', value: 'Feb 10 to 12' }, { label: 'Receipts', value: 4 }]} />
            <div className="mt-6">
              <Segmented label="Range" value={tab} onChange={setTab} options={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]} />
            </div>
          </Block>
          <Block title="The end" className="lg:col-span-2">
            <div className="grid place-items-center py-4">
              <Stamp note="Mar 9, 2026">Approved</Stamp>
            </div>
          </Block>
        </div>
      </PageBody>
      <Dialog open={open !== null} side={open ?? 'center'} title={open === 'right' ? 'A drawer' : 'A dialog'} onClose={() => setOpen(null)}>
        <p className="text-ink-soft">Escape, the backdrop and the close button all work, and focus returns to where it was.</p>
        <Button look="primary" className="mt-5" onClick={() => setOpen(null)}>
          Done
        </Button>
      </Dialog>
    </AppShell>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PrefsProvider>
      <Gallery />
    </PrefsProvider>
  </StrictMode>,
);
