import { useState } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Modal from '../components/ui/Modal';
import PageHeader from '../components/ui/PageHeader';
import Toast from '../components/ui/Toast';

function SettingsPage() {
  const [open, setOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Tune your experience with a modern, distraction-free setup."
        badge="Preferences"
        actions={<Button onClick={() => setOpen(true)}>Open preferences</Button>}
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card title="Profile" subtitle="Keep the essentials polished and current.">
          <div className="space-y-4 text-sm text-[var(--muted)]">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4">
              <p className="font-semibold text-[var(--text)]">Primary focus</p>
              <p className="mt-2">Product design, frontend engineering, and growth-stage teams.</p>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4">
              <p className="font-semibold text-[var(--text)]">Search radius</p>
              <p className="mt-2">Remote + hybrid roles within your preferred locations.</p>
            </div>
          </div>
        </Card>

        <Card title="Workspace controls" subtitle="Fine-tune how your dashboard behaves.">
          <div className="space-y-4">
            <label className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4 text-sm text-[var(--muted)]">
              <span>Enable smart reminders</span>
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-[var(--border)] bg-transparent" />
            </label>
            <label className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-4 text-sm text-[var(--muted)]">
              <span>Show compact cards</span>
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-[var(--border)] bg-transparent" />
            </label>
            <Button onClick={() => setToastVisible(true)} className="w-full">
              Save preferences
            </Button>
          </div>
        </Card>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Advanced preferences"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              setOpen(false);
              setToastVisible(true);
            }}>
              Apply
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-sm text-[var(--muted)]">
          <label className="block rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-3">
            <span className="mb-2 block text-[var(--text)]">Daily digest</span>
            <input className="w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2" placeholder="Send at 8:30 AM" />
          </label>
          <label className="block rounded-2xl border border-[var(--border)] bg-[var(--surface-strong)] p-3">
            <span className="mb-2 block text-[var(--text)]">Preferred channels</span>
            <input className="w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-2" placeholder="Email + Slack" />
          </label>
        </div>
      </Modal>

      <Toast message="Preferences updated." visible={toastVisible} onClose={() => setToastVisible(false)} />
    </div>
  );
}

export default SettingsPage;
