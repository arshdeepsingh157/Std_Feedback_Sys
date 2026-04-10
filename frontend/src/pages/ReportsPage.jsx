import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ChartCard from '../components/ChartCard'
import { courses, feedbackCategories } from '../data/questions'
import { getCategoryAverages, getCourseAverages } from '../utils/analytics'

const palette = ['#2563eb', '#3b82f6', '#4f46e5', '#6366f1', '#0ea5e9']

const ReportsPage = ({ feedbackEntries, selectedCategory, setSelectedCategory, selectedCourse, setSelectedCourse }) => {
  const categoryAverages = getCategoryAverages(feedbackEntries)
  const courseAverages = getCourseAverages(feedbackEntries)

  const filteredByCategory =
    selectedCategory === 'all'
      ? feedbackEntries
      : feedbackEntries.filter((entry) => entry.categoryId === selectedCategory)

  const filteredByCourse =
    selectedCourse === 'all'
      ? filteredByCategory
      : filteredByCategory.filter((entry) => entry.course === selectedCourse)

  const submittedCount = filteredByCourse.length

  return (
    <section className="space-y-6">
      <div className="glass-panel p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="space-y-1 text-sm text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">Filter by category</span>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
              className="w-full rounded-xl border border-white/30 bg-white/70 px-3 py-2 text-sm text-[var(--text-primary)]"
            >
              <option value="all">All categories</option>
              {feedbackCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.title}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-sm text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">Filter by course</span>
            <select
              value={selectedCourse}
              onChange={(event) => setSelectedCourse(event.target.value)}
              className="w-full rounded-xl border border-white/30 bg-white/70 px-3 py-2 text-sm text-[var(--text-primary)]"
            >
              <option value="all">All courses</option>
              {courses.map((course) => (
                <option key={course} value={course}>
                  {course}
                </option>
              ))}
            </select>
          </label>

          <article className="rounded-2xl bg-white/60 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">Visible submissions</p>
            <p className="mt-1 text-3xl font-semibold text-[var(--text-primary)]">{submittedCount}</p>
          </article>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <ChartCard
          title="Average Rating by Category"
          subtitle="Bar chart view of category-wise student sentiment"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryAverages}>
              <XAxis dataKey="category" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <YAxis domain={[0, 5]} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="average" radius={[8, 8, 0, 0]}>
                {categoryAverages.map((entry, index) => (
                  <Cell key={entry.id} fill={palette[index % palette.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Submission Distribution" subtitle="Pie chart of total submissions by category">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categoryAverages} dataKey="submissions" nameKey="category" outerRadius={100} label>
                {categoryAverages.map((entry, index) => (
                  <Cell key={entry.id} fill={palette[index % palette.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Course-wise Performance" subtitle="Average ratings grouped by course">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={courseAverages}>
            <XAxis dataKey="course" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
            <YAxis domain={[0, 5]} tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="average" fill="#2563eb" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </section>
  )
}

export default ReportsPage
