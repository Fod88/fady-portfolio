export default function ProjectPreview({ type, name }) {
  if (type === 'medibook') {
    return (
      <div
        aria-label={`${name} interface preview`}
        className="relative flex h-full w-full flex-col justify-between bg-[#0c1320] p-4 select-none"
      >
        <div className="flex items-center justify-between border-b border-slate-800/90 pb-2.5">
          <span className="font-mono text-[11px] font-medium text-blue-400">
            MediBook API · Clinic Booking
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            JWT Protected
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-lg border border-slate-800 bg-[#121c2d] p-2.5">
            <p className="text-[11px] font-semibold text-slate-100">
              Appointment Slots
            </p>
            <div className="mt-2 space-y-1.5 font-mono text-[10px] text-slate-300">
              <div className="flex items-center justify-between border-b border-slate-800/70 pb-1">
                <span>Cardiology · 10:00</span>
                <span className="text-blue-400">Available</span>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800/70 pb-1">
                <span>Orthopedics · 11:30</span>
                <span className="text-slate-400">Booked</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Pediatrics · 14:00</span>
                <span className="text-blue-400">Available</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[#121c2d] p-2.5 flex flex-col justify-between">
            <p className="text-[11px] font-semibold text-slate-100">Modules</p>
            <div className="space-y-1 font-mono text-[10px] text-slate-400">
              <div>Doctors</div>
              <div>Payments</div>
              <div>Alerts</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 font-mono text-[10px] text-slate-400">
          <span>POST /api/appointments</span>
          <span className="text-blue-400">201 Created</span>
        </div>
      </div>
    );
  }

  if (type === 'techstore') {
    return (
      <div
        aria-label={`${name} interface preview`}
        className="relative flex h-full w-full flex-col justify-between bg-[#0c1320] p-4 select-none"
      >
        <div className="flex items-center justify-between border-b border-slate-800/90 pb-2.5">
          <span className="font-mono text-[11px] font-medium text-blue-400">
            TechStore · E-Commerce
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            Store &amp; Admin
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-slate-800 bg-[#121c2d] p-2.5">
            <div className="h-7 w-full rounded bg-blue-500/15 border border-blue-500/20" />
            <p className="mt-2 text-[10px] font-medium text-slate-200">Catalog</p>
            <p className="font-mono text-[9px] text-slate-400">Categories</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#121c2d] p-2.5">
            <div className="h-7 w-full rounded bg-slate-700/35 border border-slate-700/60" />
            <p className="mt-2 text-[10px] font-medium text-slate-200">Cart</p>
            <p className="font-mono text-[9px] text-slate-400">Checkout</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#121c2d] p-2.5">
            <div className="h-7 w-full rounded bg-slate-700/35 border border-slate-700/60" />
            <p className="mt-2 text-[10px] font-medium text-slate-200">Orders</p>
            <p className="font-mono text-[9px] text-slate-400">Tracking</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 font-mono text-[10px] text-slate-400">
          <span>PATCH /api/orders/:id/status</span>
          <span className="text-blue-400">MongoDB</span>
        </div>
      </div>
    );
  }

  if (type === 'edumanage') {
    return (
      <div
        aria-label={`${name} interface preview`}
        className="relative flex h-full w-full flex-col justify-between bg-[#0c1320] p-4 select-none"
      >
        <div className="flex items-center justify-between border-b border-slate-800/90 pb-2.5">
          <span className="font-mono text-[11px] font-medium text-blue-400">
            EduManage · Role-Based Portal
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            3 Access Roles
          </span>
        </div>

        <div className="my-3 grid grid-cols-3 gap-2">
          {['Admin', 'Teacher', 'Student'].map((role, idx) => (
            <div
              key={role}
              className={`rounded-lg border p-2.5 ${
                idx === 0
                  ? 'border-blue-500/35 bg-blue-500/10'
                  : 'border-slate-800 bg-[#121c2d]'
              }`}
            >
              <p className="text-[11px] font-semibold text-slate-100">{role}</p>
              <p className="mt-1 font-mono text-[9px] text-slate-400">
                {idx === 0
                  ? 'Classes · Users'
                  : idx === 1
                    ? 'Attendance'
                    : 'Subjects'}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 font-mono text-[10px] text-slate-400">
          <span>Classes · Subjects · Attendance</span>
          <span className="text-blue-400">Express.js</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`${name} interface preview`}
      className="relative flex h-full w-full flex-col justify-between bg-[#0c1320] p-4 select-none"
    >
      <div className="flex items-center justify-between border-b border-slate-800/90 pb-2.5">
        <span className="font-mono text-[11px] font-medium text-blue-400">
          PhysioCare · Responsive Web UI
        </span>
        <span className="font-mono text-[10px] text-slate-400">
          Desktop &amp; Mobile
        </span>
      </div>

      <div className="my-3 grid grid-cols-12 gap-2.5 items-stretch">
        <div className="col-span-8 rounded-lg border border-slate-800 bg-[#121c2d] p-3 flex flex-col justify-between">
          <div>
            <div className="h-2 w-16 rounded bg-blue-500/60" />
            <div className="mt-2 h-3 w-3/4 rounded bg-slate-200/80" />
            <div className="mt-1.5 h-2 w-full rounded bg-slate-600/60" />
          </div>
          <div className="mt-3 flex gap-2">
            <div className="h-4 w-14 rounded bg-blue-600/80" />
            <div className="h-4 w-14 rounded border border-slate-700" />
          </div>
        </div>
        <div className="col-span-4 rounded-lg border border-slate-800 bg-[#121c2d] p-2.5 flex flex-col justify-between">
          <div className="h-2 w-8 rounded bg-slate-600" />
          <div className="space-y-1.5">
            <div className="h-2.5 w-full rounded bg-slate-700/80" />
            <div className="h-2.5 w-5/6 rounded bg-slate-700/80" />
            <div className="h-2.5 w-4/6 rounded bg-blue-500/40" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-800/80 pt-2 font-mono text-[10px] text-slate-400">
        <span>Responsive Layout &amp; UI Architecture</span>
        <span className="text-blue-400">Frontend</span>
      </div>
    </div>
  );
}
