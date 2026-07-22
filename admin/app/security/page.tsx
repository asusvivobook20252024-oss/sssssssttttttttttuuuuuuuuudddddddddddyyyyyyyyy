'use client';

export default function SecurityAdmin() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Security & Authentication</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-bold text-white mb-4">Active Security Features</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400" /> JWT Authentication</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400" /> Password Hashing (bcrypt)</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400" /> Role Based Access Control</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400" /> Protected Routes</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400" /> Input Validation</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400" /> Rate Limiting</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400" /> Activity Logs</li>
            <li className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-400" /> Helmet Security Headers</li>
          </ul>
        </div>
        <div className="card">
          <h2 className="font-bold text-white mb-4">Authentication Settings</h2>
          <p className="text-gray-400 text-sm mb-4">Configure authentication from Website Settings page.</p>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Email Verification — OTP Ready</li>
            <li>Google Login — Ready (configure in .env)</li>
            <li>Forgot Password — OTP based reset</li>
          </ul>
        </div>
      </div>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {['Backup', 'Restore', 'Push Notifications'].map((f) => (
          <div key={f} className="card text-center py-8 border-dashed">
            <span className="text-gray-400 text-sm">{f}</span>
            <span className="block mt-2 px-3 py-1 rounded-full bg-zenith-600/10 text-zenith-400 text-xs font-semibold inline-block">Coming Soon</span>
          </div>
        ))}
      </div>
    </div>
  );
}
