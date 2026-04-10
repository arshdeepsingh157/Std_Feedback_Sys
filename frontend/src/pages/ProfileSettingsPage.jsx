import { useState } from 'react'

const ProfileSettingsPage = ({ user, setUser }) => {
  const [formData, setFormData] = useState(() => ({
    name: user?.name || '',
    email: user?.email || '',
    department: user?.department || '',
    rollNumber: user?.rollNumber || '',
    semester: user?.semester || '',
    batch: user?.batch || '',
    profilePic: user?.profilePic || '',
  }))
  const [message, setMessage] = useState('')

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setMessage('')
  }

  const handleProfilePicUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleChange('profilePic', reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!user) return

    setUser((prev) => {
      if (!prev) return prev
      return {
        ...prev,
        ...formData,
      }
    })

    setMessage('Profile settings saved successfully.')
  }

  if (!user) {
    return (
      <section className="glass-panel p-8 text-center">
        <h2 className="text-2xl font-semibold text-[var(--text-primary)]">Login required</h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">Please login to update profile settings.</p>
      </section>
    )
  }

  return (
    <section className="glass-panel p-6 sm:p-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Student Profile</p>
        <h1 className="mt-2 text-3xl font-semibold text-[var(--text-primary)]">Profile Settings</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Keep your information updated for accurate feedback records.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="space-y-1 text-sm text-[var(--text-secondary)] sm:col-span-2">
          <span className="font-semibold text-[var(--text-primary)]">Profile Picture</span>
          <div className="flex flex-wrap items-center gap-4">
            <div className="h-20 w-20 overflow-hidden rounded-full border border-white/50 bg-white/70">
              {formData.profilePic ? (
                <img src={formData.profilePic} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center text-2xl font-semibold text-[var(--text-secondary)]">
                  {formData.name?.slice(0, 1) || 'S'}
                </div>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleProfilePicUpload}
              className="rounded-xl border border-white/40 bg-white/60 px-3 py-2 text-sm text-[var(--text-primary)]"
            />
          </div>
        </label>

        <label className="space-y-1 text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">Full Name</span>
          <input
            type="text"
            value={formData.name}
            onChange={(event) => handleChange('name', event.target.value)}
            className="w-full rounded-xl border border-white/40 bg-white/70 px-3 py-2 text-sm text-[var(--text-primary)]"
            required
          />
        </label>

        <label className="space-y-1 text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">Email</span>
          <input
            type="email"
            value={formData.email}
            onChange={(event) => handleChange('email', event.target.value)}
            className="w-full rounded-xl border border-white/40 bg-white/70 px-3 py-2 text-sm text-[var(--text-primary)]"
            required
          />
        </label>

        <label className="space-y-1 text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">Department</span>
          <input
            type="text"
            value={formData.department}
            onChange={(event) => handleChange('department', event.target.value)}
            className="w-full rounded-xl border border-white/40 bg-white/70 px-3 py-2 text-sm text-[var(--text-primary)]"
            required
          />
        </label>

        <label className="space-y-1 text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">Roll Number</span>
          <input
            type="text"
            value={formData.rollNumber}
            onChange={(event) => handleChange('rollNumber', event.target.value)}
            className="w-full rounded-xl border border-white/40 bg-white/70 px-3 py-2 text-sm text-[var(--text-primary)]"
            required
          />
        </label>

        <label className="space-y-1 text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">Semester</span>
          <input
            type="text"
            value={formData.semester}
            onChange={(event) => handleChange('semester', event.target.value)}
            className="w-full rounded-xl border border-white/40 bg-white/70 px-3 py-2 text-sm text-[var(--text-primary)]"
            required
          />
        </label>

        <label className="space-y-1 text-sm text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">Batch</span>
          <input
            type="text"
            value={formData.batch}
            onChange={(event) => handleChange('batch', event.target.value)}
            className="w-full rounded-xl border border-white/40 bg-white/70 px-3 py-2 text-sm text-[var(--text-primary)]"
            required
          />
        </label>

        <div className="sm:col-span-2 flex items-center gap-3">
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-[var(--brand)] to-[var(--brand-2)] px-5 py-2 text-sm font-semibold text-white shadow-[var(--soft-shadow)] transition hover:opacity-90"
          >
            Save Profile
          </button>
          {message ? <p className="text-sm text-[var(--text-secondary)]">{message}</p> : null}
        </div>
      </form>
    </section>
  )
}

export default ProfileSettingsPage
