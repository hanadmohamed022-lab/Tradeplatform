import { requireSupplier } from "@/lib/supplier";
import { SettingsForm } from "./SettingsForm";
import { Key, Bell, User } from "lucide-react";

export default async function SettingsPage() {
  const { session } = await requireSupplier();

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
        Settings
      </h1>
      <p className="text-slate-600 mb-8">
        Manage your account and preferences.
      </p>

      <div className="space-y-8">
        <section className="card p-6">
          <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <User className="size-5" strokeWidth={1.5} />
            Account information
          </h2>
          <dl className="space-y-2 text-sm">
            <div>
              <dt className="text-slate-500">Email</dt>
              <dd className="font-medium text-slate-900">{session.email}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Name</dt>
              <dd className="font-medium text-slate-900">
                {session.name || "—"}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Role</dt>
              <dd className="font-medium text-slate-900 capitalize">
                {session.role.toLowerCase()}
              </dd>
            </div>
          </dl>
        </section>

        <section className="card p-6">
          <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Key className="size-5" strokeWidth={1.5} />
            Change password
          </h2>
          <SettingsForm />
        </section>

        <section className="card p-6">
          <h2 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Bell className="size-5" strokeWidth={1.5} />
            Notification preferences
          </h2>
          <p className="text-slate-500 text-sm">
            Configure email notifications for new inquiries and messages. Coming soon.
          </p>
        </section>
      </div>
    </div>
  );
}
