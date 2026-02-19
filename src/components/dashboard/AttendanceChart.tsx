import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer,
} from 'recharts'

interface MonthlyData {
  month: string
  count: number
}

interface SessionData {
  name:       string
  fullName:   string
  attendance: number
  day:        number
}

interface AttendanceAreaChartProps {
  data:   MonthlyData[]
  title?: string
}

interface AttendanceBarChartProps {
  data:   SessionData[]
  title?: string
  color?: string
}

const TOOLTIP_STYLE = {
  fontFamily: 'Cairo, sans-serif',
  fontSize:   13,
  direction:  'rtl' as const,
  borderRadius: 8,
  border: '1px solid #E9ECEF',
}

export function AttendanceAreaChart({ data, title }: AttendanceAreaChartProps) {
  return (
    <div className="bg-surface rounded-card-lg border border-border p-5">
      {title && <h4 className="font-bold text-textPrimary mb-4 text-sm">{title}</h4>}
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="attendanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#1B4F72" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#1B4F72" stopOpacity={0}    />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E9ECEF" vertical={false} />
          <XAxis dataKey="month" tick={{ fontFamily: 'Cairo', fontSize: 11, fill: '#6C757D' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontFamily: 'Cairo', fontSize: 11, fill: '#6C757D' }} axisLine={false} tickLine={false} width={35} />
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            formatter={(v: number) => [v.toLocaleString('ar-SA'), 'حضور']}
          />
          <Area
            type="monotone"
            dataKey="count"
            stroke="#1B4F72"
            strokeWidth={2.5}
            fill="url(#attendanceGrad)"
            dot={{ r: 3, fill: '#1B4F72', strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function AttendanceBarChart({ data, title, color = '#1B4F72' }: AttendanceBarChartProps) {
  return (
    <div className="bg-surface rounded-card-lg border border-border p-5">
      {title && <h4 className="font-bold text-textPrimary mb-4 text-sm">{title}</h4>}
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barSize={24}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E9ECEF" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontFamily: 'Cairo', fontSize: 10, fill: '#6C757D' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontFamily: 'Cairo', fontSize: 11, fill: '#6C757D' }}
            axisLine={false}
            tickLine={false}
            width={35}
          />
          <Tooltip
            contentStyle={TOOLTIP_STYLE}
            formatter={(v: number, _n, p) => [
              v.toLocaleString('ar-SA'),
              p.payload.fullName ?? 'حضور',
            ]}
          />
          <Bar
            dataKey="attendance"
            fill={color}
            radius={[4, 4, 0, 0]}
            name="الحضور"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
