import ProgressBar from '../components/ProgressBar'
import { BellRing, FileSignature, Target } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
	Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ChartCard from '../components/ChartCard'
import { feedbackCategories } from '../data/questions'

const DashboardPage = ({ user, completion, submissionCount, feedbackEntries, alumniEntries }) => {
	const studentEntries = feedbackEntries.filter((entry) => entry.userId === user?.id)
	const studentAlumniEntries = alumniEntries.filter((entry) => entry.userId === user?.id)
	const isAdmin = user?.role === 'admin'

	const categoryAverageData = feedbackCategories
		.map((category) => {
			const current = studentEntries.find((entry) => entry.categoryId === category.id)
			if (!current) return null
			const ratings = Object.values(current.responses || {})
			const avg = ratings.length
				? Number((ratings.reduce((sum, value) => sum + value, 0) / ratings.length).toFixed(2))
				: 0
			return {
				category: category.title,
				average: avg,
			}
		})
		.filter(Boolean)

	const privateSubmissionData = [
		{ name: 'Category Feedback', value: studentEntries.length },
		{ name: 'Alumni Feedback', value: studentAlumniEntries.length },
	].filter((item) => item.value > 0)

	const recent = (
		isAdmin
			? [
					...feedbackEntries.map((entry) => ({
						id: `feedback-${entry.userId}-${entry.categoryId}`,
						text: `${entry.userName || 'Student'} has submitted ${entry.categoryTitle}`,
						timestamp: entry.submittedAt,
					})),
					...alumniEntries.map((entry) => ({
						id: `alumni-${entry.userId}`,
						text: `${entry.userName || 'Student'} has submitted Alumni Feedback`,
						timestamp: entry.submittedAt,
					})),
				]
			: [
					...studentEntries.map((entry) => ({
						id: `feedback-${entry.userId}-${entry.categoryId}`,
						text: `You have submitted ${entry.categoryTitle}`,
						timestamp: entry.submittedAt,
					})),
					...studentAlumniEntries.map((entry) => ({
						id: `alumni-${entry.userId}`,
						text: 'You have submitted Alumni Feedback',
						timestamp: entry.submittedAt,
					})),
				]
	)
		.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
		.slice(0, 7)
	const privatePalette = ['#2563eb', '#4f46e5', '#0ea5e9', '#3b82f6', '#6366f1']

	return (
		<section className="space-y-6">
			<div className="glass-panel animate-rise p-6 sm:p-8">
				<p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">Overview</p>
				<h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
					Welcome back, {user?.name ?? 'Guest'}
				</h1>
				<p className="mt-2 text-sm text-[var(--text-secondary)]">
					Track submissions, keep responses consistent, and monitor feedback quality.
				</p>
			</div>

			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<article className="glass-panel group relative overflow-hidden p-5">
					<div className="absolute -right-4 -top-4 rounded-full bg-gradient-to-br from-[var(--brand)] to-[var(--brand-2)] p-6 opacity-10 transition-transform group-hover:scale-110">
						<FileSignature size={48} />
					</div>
					<div className="relative">
						<p className="text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">Total Feedback Submitted</p>
						<div className="mt-2 flex items-end gap-3">
							<p className="text-4xl font-bold tracking-tight text-[var(--text-primary)]">{submissionCount}</p>
							<span className="mb-1 text-sm font-semibold text-[color:color-mix(in_oklab,var(--text-primary)_60%,transparent)]">responses</span>
						</div>
					</div>
				</article>

				<article className="glass-panel group relative overflow-hidden p-5 sm:col-span-2">
					<div className="absolute -right-4 -top-4 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 p-6 opacity-10 transition-transform group-hover:scale-110">
						<Target size={64} />
					</div>
					<div className="relative">
						<ProgressBar value={completion} label="Completion Status" />
						<p className="mt-3 text-sm text-[var(--text-secondary)] flex items-center gap-2">
							<Target size={16} /> Complete all categories for a full cycle.
						</p>
					</div>
				</article>
			</div>

			<article className="glass-panel p-6">
				<div className="mb-4 flex items-center justify-between">
					<div className="flex items-center gap-2">
						<div className="grid h-8 w-8 place-items-center rounded-lg bg-orange-100 text-orange-600">
							<BellRing size={16} />
						</div>
						<h2 className="text-xl font-semibold text-[var(--text-primary)]">
							{isAdmin ? 'Recent Activity' : 'Recent Private Activity'}
						</h2>
					</div>
					<p className="text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
						{isAdmin ? 'Latest 7 student events' : 'Your latest 7 events'}
					</p>
				</div>
				<ul className="space-y-3">
					{recent.length ? (
						recent.map((item) => (
							<li key={item.id} className="rounded-2xl bg-white/60 px-4 py-3 text-sm text-[var(--text-primary)]">
								<div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
									<span>{item.text}</span>
									<span className="text-xs text-[var(--text-secondary)]">
										{new Date(item.timestamp).toLocaleString()}
									</span>
								</div>
							</li>
						))
					) : (
						<li className="rounded-2xl bg-white/60 px-4 py-3 text-sm text-[var(--text-secondary)]">
							No activity yet. Submit your first feedback to get started.
						</li>
					)}
				</ul>
			</article>

			<div className="grid gap-4 xl:grid-cols-2">
				<ChartCard
					title="Your Category Ratings"
					subtitle="Private chart based only on your submitted category feedback"
				>
					{categoryAverageData.length ? (
						<ResponsiveContainer width="100%" height="100%">
							<BarChart data={categoryAverageData} margin={{ top: 8, right: 8, left: 0, bottom: 36 }}>
								<CartesianGrid strokeDasharray="3 3" stroke="rgba(69, 118, 186, 0.25)" />
								<XAxis
									dataKey="category"
									angle={-18}
									textAnchor="end"
									height={70}
									tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
								/>
								<YAxis domain={[0, 5]} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
								<Tooltip />
								<Bar dataKey="average" fill="#2563eb" radius={[8, 8, 0, 0]} />
							</BarChart>
						</ResponsiveContainer>
					) : (
						<div className="grid h-full place-items-center rounded-2xl border border-[color:color-mix(in_oklab,var(--brand)_24%,white_76%)] bg-white/40 px-4 text-center text-sm text-[var(--text-secondary)]">
							No private category data yet. Submit feedback to generate your chart.
						</div>
					)}
				</ChartCard>

				<ChartCard
					title="Your Submission Mix"
					subtitle="Private distribution of only your own submissions"
				>
					{privateSubmissionData.length ? (
						<ResponsiveContainer width="100%" height="100%">
							<PieChart>
								<Pie
									data={privateSubmissionData}
									dataKey="value"
									nameKey="name"
									outerRadius={98}
									label
								>
									{privateSubmissionData.map((item, index) => (
										<Cell
											key={`${item.name}-${index}`}
											fill={privatePalette[index % privatePalette.length]}
										/>
									))}
								</Pie>
								<Tooltip />
							</PieChart>
						</ResponsiveContainer>
					) : (
						<div className="grid h-full place-items-center rounded-2xl border border-[color:color-mix(in_oklab,var(--brand)_24%,white_76%)] bg-white/40 px-4 text-center text-sm text-[var(--text-secondary)]">
							No private submission data yet. Complete at least one form to view this chart.
						</div>
					)}
				</ChartCard>
			</div>
		</section>
	)
}

export default DashboardPage
