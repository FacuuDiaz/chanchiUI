import { useState, useRef } from 'react'
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Switch, Dimensions, Pressable } from 'react-native'
import { PieChart, BarChart, LineChart } from 'react-native-chart-kit'

const { width: screenWidth } = Dimensions.get('window')

// ─── Helpers ────────────────────────────────────────────────────────────────

const ars = (n: number) =>
  '$' + n.toLocaleString('es-AR', { maximumFractionDigits: 0 })

type Screen =
  | 'lock' | 'home' | 'movimientos' | 'reportes' | 'ahorro' | 'config'
  | 'addExpense' | 'addIncome' | 'transactionDetail' | 'savingsGoal'
  | 'presupuestos' | 'cuentas' | 'categorias' | 'seguridad' | 'anuario'

// ─── Color tokens ────────────────────────────────────────────────────────────

const C = {
  primary: '#7C5CFC',
  primaryLight: '#ede8ff',
  income: '#10b981',
  incomeLight: '#d1fae5',
  expense: '#f43f5e',
  expenseLight: '#ffe4e6',
  warning: '#f59e0b',
  warningLight: '#fef3c7',
}

const light = {
  bg: '#f2f2f7',
  card: '#ffffff',
  cardBorder: 'rgba(0,0,0,0.06)',
  text: '#111111',
  textSecondary: '#6b7280',
  textTertiary: '#9ca3af',
  navBg: '#ffffff',
  navBorder: 'rgba(0,0,0,0.08)',
  inputBg: '#f9f9f9',
  separator: 'rgba(0,0,0,0.07)',
  shimmer: '#e5e7eb',
}

const dark = {
  bg: '#0f0f0f',
  card: '#1c1c1e',
  cardBorder: 'rgba(255,255,255,0.06)',
  text: '#f5f5f5',
  textSecondary: '#a1a1aa',
  textTertiary: '#52525b',
  navBg: '#1c1c1e',
  navBorder: 'rgba(255,255,255,0.08)',
  inputBg: '#2c2c2e',
  separator: 'rgba(255,255,255,0.07)',
  shimmer: '#27272a',
}

// ─── Category data ────────────────────────────────────────────────────────────

const categories = [
  { icon: '🏠', label: 'Alquiler', color: '#7C5CFC', pct: 30, amount: 495000 },
  { icon: '🛒', label: 'Supermercado', color: '#10b981', pct: 18, amount: 297000 },
  { icon: '🍺', label: 'Salidas', color: '#f59e0b', pct: 15, amount: 247500 },
  { icon: '💡', label: 'Servicios', color: '#3b82f6', pct: 12, amount: 198000 },
  { icon: '🚗', label: 'Transporte', color: '#ec4899', pct: 10, amount: 165000 },
  { icon: '📦', label: 'Otros', color: '#6b7280', pct: 15, amount: 247500 },
]

const monthlyData = [
  { m: 'Ene', gastos: 1200000, ingresos: 2200000 },
  { m: 'Feb', gastos: 1450000, ingresos: 2200000 },
  { m: 'Mar', gastos: 1100000, ingresos: 2500000 },
  { m: 'Abr', gastos: 1600000, ingresos: 2500000 },
  { m: 'May', gastos: 1380000, ingresos: 2500000 },
  { m: 'Jun', gastos: 1520000, ingresos: 2500000 },
  { m: 'Jul', gastos: 1520000, ingresos: 2500000 },
  { m: 'Ago', gastos: 1650000, ingresos: 2500000 },
]

const transactions = [
  { id: 1, icon: '🛒', name: 'Coto', cat: 'Supermercado', date: 'Hoy', amount: -45300 },
  { id: 2, icon: '⛽', name: 'YPF', cat: 'Combustible', date: 'Hoy', amount: -30000 },
  { id: 3, icon: '🏋️', name: 'SportClub', cat: 'Gimnasio', date: 'Ayer', amount: -40000 },
  { id: 4, icon: '📺', name: 'Netflix', cat: 'Servicios', date: 'Ayer', amount: -12500 },
  { id: 5, icon: '💰', name: 'Sueldo', cat: 'Ingresos', date: '01 Ago', amount: 2500000 },
  { id: 6, icon: '🍔', name: 'Rappi', cat: 'Delivery', date: '01 Ago', amount: -28000 },
  { id: 7, icon: '🏠', name: 'Alquiler', cat: 'Vivienda', date: '01 Ago', amount: -450000 },
  { id: 8, icon: '🚗', name: 'SUBE', cat: 'Transporte', date: '31 Jul', amount: -10000 },
]

const goals = [
  { icon: '✈️', name: 'Viaje', saved: 900000, total: 3000000, date: 'Dic 2027', color: C.primary },
  { icon: '💻', name: 'Nueva computadora', saved: 700000, total: 1500000, date: 'Mar 2027', color: C.income },
  { icon: '🏠', name: 'Fondo de emergencia', saved: 1200000, total: 2000000, date: 'Jun 2026', color: C.warning },
]

// ─── Shared components ────────────────────────────────────────────────────────

function Card({ children, T, style }: { children: React.ReactNode; T: typeof light; style?: any }) {
  return (
    <View style={[styles.card, { backgroundColor: T.card, borderColor: T.cardBorder }, style]}>
      {children}
    </View>
  )
}

function SectionLabel({ children, T }: { children: React.ReactNode; T: typeof light }) {
  return (
    <Text style={[styles.sectionLabel, { color: T.textTertiary }]}>
      {typeof children === 'string' ? children.toUpperCase() : children}
    </Text>
  )
}

function ProgressBar({ value, max, color = C.primary }: { value: number; max: number; color?: string }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <View style={[styles.progressBar, { backgroundColor: 'rgba(0,0,0,0.08)' }]}>
      <View style={[{ width: `${pct}%`, backgroundColor: color }, styles.progressFill]} />
    </View>
  )
}

// ─── Screen: Lock ─────────────────────────────────────────────────────────────

function LockScreen({ onUnlock, T }: { onUnlock: () => void; T: typeof light }) {
  return (
    <View style={[styles.screen, { backgroundColor: T.bg }]}>
      <View style={styles.lockContainer}>
        <Text style={styles.emoji}>🐷</Text>
        <Text style={[styles.title, { color: T.text }]}>Chanchi</Text>
        <Text style={[styles.subtitle, { color: T.textTertiary }]}>Tu plata, bien cuidada 🐷</Text>
        <Text style={[styles.lockMessage, { color: T.textSecondary }]}>
          Bienvenido — desbloqueá para continuar
        </Text>
        <TouchableOpacity
          onPress={onUnlock}
          style={[styles.button, { backgroundColor: C.primary }]}
        >
          <Text style={styles.buttonText}>👆 Ingresar</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={[styles.linkText, { color: T.textTertiary }]}>Usar PIN</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

// ─── Screen: Home ─────────────────────────────────────────────────────────────

function HomeScreen({ T, onNav }: { T: typeof light; onNav: (s: Screen) => void }) {
  return (
    <ScrollView style={[styles.screen, { backgroundColor: T.bg }]} contentContainerStyle={styles.screenContent}>
      <View style={styles.homeHeader}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerEmoji}>🐷</Text>
          <View>
            <Text style={[styles.appTitle, { color: T.text }]}>Chanchi</Text>
            <Text style={[styles.headerDate, { color: T.textTertiary }]}>Agosto 2026</Text>
          </View>
        </View>
        <TouchableOpacity onPress={() => onNav('anuario')} style={[styles.iconButton, { backgroundColor: T.card, borderColor: T.cardBorder }]}>
          <Text>📊</Text>
        </TouchableOpacity>
      </View>

      {/* Balance card */}
      <View style={[styles.balanceCard, { backgroundColor: C.primary }]}>
        <Text style={styles.balanceLabel}>Balance disponible</Text>
        <Text style={styles.balanceAmount}>{ars(850000)}</Text>
        <View style={styles.balanceBreakdown}>
          <View>
            <Text style={styles.breakdownLabel}>↑ Ingresos</Text>
            <Text style={styles.breakdownValue}>{ars(2500000)}</Text>
          </View>
          <View>
            <Text style={styles.breakdownLabel}>↓ Gastos</Text>
            <Text style={styles.breakdownValue}>{ars(1650000)}</Text>
          </View>
        </View>
      </View>

      {/* Ahorro */}
      <Card T={T}>
        <View style={styles.cardHeader}>
          <View style={{ flex: 1 }}>
            <SectionLabel T={T}>Ahorro del mes</SectionLabel>
            <Text style={[styles.cardTitle, { color: T.text }]}>{ars(420000)}</Text>
            <Text style={[styles.cardSubtitle, { color: T.textSecondary }]}>de {ars(500000)}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[styles.percentage, { color: C.income }]}>84%</Text>
            <Text style={[styles.percentageLabel, { color: T.textTertiary }]}>completado</Text>
          </View>
        </View>
        <ProgressBar value={420000} max={500000} color={C.income} />
        <Text style={[styles.cardHint, { color: T.textSecondary }]}>
          Te faltan {ars(80000)} para tu objetivo 🎯
        </Text>
      </Card>

      {/* Presupuesto */}
      <Card T={T}>
        <View style={styles.cardHeaderSpaceBetween}>
          <SectionLabel T={T}>Presupuesto mensual</SectionLabel>
          <TouchableOpacity onPress={() => onNav('presupuestos')}>
            <Text style={[styles.linkText, { color: C.primary }]}>Ver →</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.budgetGrid}>
          {[
            { label: 'Gastado', value: ars(1650000), color: T.text },
            { label: 'Presupuesto', value: ars(2000000), color: T.textSecondary },
            { label: 'Disponible', value: ars(350000), color: C.income },
          ].map(({ label, value, color }) => (
            <View key={label} style={[styles.budgetItem, { backgroundColor: T.inputBg }]}>
              <Text style={[styles.budgetValue, { color }]}>{value}</Text>
              <Text style={[styles.budgetLabel, { color: T.textTertiary }]}>{label}</Text>
            </View>
          ))}
        </View>
        <ProgressBar value={1650000} max={2000000} color={C.warning} />
        <Text style={[styles.budgetUsed, { color: T.textTertiary }]}>82% utilizado</Text>
      </Card>

      {/* Gastos por categoría */}
      <Card T={T}>
        <SectionLabel T={T}>Gastos por categoría</SectionLabel>
        <View style={styles.categoryGrid}>
          {categories.slice(0, 4).map((c) => (
            <View key={c.label} style={styles.categoryItem}>
              <View style={[styles.categoryDot, { backgroundColor: c.color }]} />
              <Text style={[styles.categoryLabel, { color: T.textSecondary, flex: 1 }]}>{c.label}</Text>
              <Text style={[styles.categoryPct, { color: T.text }]}>{c.pct}%</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity onPress={() => onNav('reportes')}>
          <Text style={[styles.linkText, { color: C.primary, marginTop: 8 }]}>+ Ver todo</Text>
        </TouchableOpacity>
      </Card>

      {/* Últimos movimientos */}
      <Card T={T} style={{ paddingHorizontal: 0, paddingVertical: 0, overflow: 'hidden' }}>
        <View style={styles.cardHeaderWithButton}>
          <SectionLabel T={T}>Últimos movimientos</SectionLabel>
          <TouchableOpacity onPress={() => onNav('movimientos')}>
            <Text style={[styles.linkText, { color: C.primary }]}>Ver todos →</Text>
          </TouchableOpacity>
        </View>
        {transactions.slice(0, 4).map((t, i) => (
          <TouchableOpacity key={t.id} onPress={() => onNav('transactionDetail')} style={[styles.transactionItem, { borderTopWidth: i > 0 ? 1 : 0, borderTopColor: i > 0 ? T.separator : 'transparent' }]}>
            <Text style={styles.transactionIcon}>{t.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.transactionName, { color: T.text }]}>{t.name}</Text>
              <Text style={[styles.transactionCat, { color: T.textTertiary }]}>{t.cat} · {t.date}</Text>
            </View>
            <Text style={[styles.transactionAmount, { color: t.amount > 0 ? C.income : T.text }]}>
              {t.amount > 0 ? '+' : ''}{ars(t.amount)}
            </Text>
          </TouchableOpacity>
        ))}
      </Card>
    </ScrollView>
  )
}

// ─── Screen: Movimientos ──────────────────────────────────────────────────────

function MovimientosScreen({ T, onNav }: { T: typeof light; onNav: (s: Screen) => void }) {
  const [search, setSearch] = useState('')

  return (
    <ScrollView style={[styles.screen, { backgroundColor: T.bg }]} contentContainerStyle={styles.screenContent}>
      <View style={styles.screenHeader}>
        <Text style={[styles.screenTitle, { color: T.text }]}>Movimientos</Text>
        <Text style={[styles.screenDate, { color: T.textSecondary }]}>Agosto 2026</Text>
      </View>

      <View style={styles.summaryGrid}>
        {[
          { label: 'Ingresos', value: 2500000, color: C.income, icon: '↑' },
          { label: 'Gastos', value: 1650000, color: C.expense, icon: '↓' },
        ].map(({ label, value, color, icon }) => (
          <Card key={label} T={T}>
            <Text style={[styles.summaryLabel, { color: T.textTertiary }]}>{icon} {label}</Text>
            <Text style={[styles.summaryValue, { color }]}>{ars(value)}</Text>
          </Card>
        ))}
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="🔍 Buscar movimientos"
          value={search}
          onChangeText={setSearch}
          style={[styles.searchInput, { backgroundColor: T.inputBg, color: T.text, borderColor: T.cardBorder }]}
          placeholderTextColor={T.textTertiary}
        />
        <TouchableOpacity style={[styles.filterButton, { backgroundColor: T.card, borderColor: T.cardBorder }]}>
          <Text style={{ color: T.text }}>Filtrar</Text>
        </TouchableOpacity>
      </View>

      {transactions.map((t) => (
        <TouchableOpacity key={t.id} onPress={() => onNav('transactionDetail')} style={[styles.transactionRow, { backgroundColor: T.card, borderColor: T.cardBorder }]}>
          <Text style={styles.transactionIcon}>{t.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.transactionName, { color: T.text }]}>{t.name}</Text>
            <Text style={[styles.transactionCat, { color: T.textTertiary }]}>{t.cat}</Text>
          </View>
          <Text style={[styles.transactionAmount, { color: t.amount > 0 ? C.income : T.text }]}>
            {t.amount > 0 ? '+' : ''}{ars(t.amount)}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  )
}

// ─── Screen: Reportes ─────────────────────────────────────────────────────────

function ReportesScreen({ T }: { T: typeof light }) {
  const [period, setPeriod] = useState<'mes' | 'anio'>('mes')

  const chartConfig = {
    backgroundGradientFrom: T.card,
    backgroundGradientTo: T.card,
    color: () => C.primary,
    strokeWidth: 2,
    barPercentage: 0.7,
  }

  return (
    <ScrollView style={[styles.screen, { backgroundColor: T.bg }]} contentContainerStyle={styles.screenContent}>
      <View style={styles.screenHeader}>
        <Text style={[styles.screenTitle, { color: T.text }]}>Reportes</Text>
      </View>

      <View style={styles.periodToggle}>
        {(['mes', 'anio'] as const).map(p => (
          <TouchableOpacity
            key={p}
            onPress={() => setPeriod(p)}
            style={[
              styles.periodButton,
              { backgroundColor: period === p ? C.primary : T.inputBg }
            ]}
          >
            <Text style={{ color: period === p ? '#fff' : T.textSecondary, fontWeight: period === p ? '600' : '400' }}>
              {p === 'mes' ? 'Este mes' : 'Este año'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.summaryGrid}>
        {[
          { label: 'Ingresos', value: ars(2500000), color: C.income },
          { label: 'Gastos', value: ars(1650000), color: C.expense },
          { label: 'Ahorro', value: ars(420000), color: C.primary },
          { label: 'Balance', value: ars(850000), color: T.text },
        ].map(({ label, value, color }) => (
          <Card key={label} T={T}>
            <Text style={[styles.summaryLabel, { color: T.textTertiary }]}>{label}</Text>
            <Text style={[styles.summaryValue, { color }]}>{value}</Text>
          </Card>
        ))}
      </View>

      {/* Pie Chart */}
      <Card T={T}>
        <SectionLabel T={T}>¿En qué gastaste?</SectionLabel>
        <View style={{ alignItems: 'center', marginVertical: 10 }}>
          <PieChart
            data={categories.map(c => ({ name: c.label, population: c.pct, color: c.color, legendFontColor: T.text, legendFontSize: 11 }))}
            width={screenWidth - 60}
            height={200}
            chartConfig={chartConfig}
            accessor="population"
            backgroundColor="transparent"
            paddingLeft="15"
            center={[0, 0]}
          />
        </View>
      </Card>

      {/* Bar Chart */}
      <Card T={T}>
        <SectionLabel T={T}>Ingresos vs Gastos</SectionLabel>
        <BarChart
          data={{
            labels: monthlyData.map(m => m.m),
            datasets: [
              { data: monthlyData.map(m => m.ingresos / 100000), color: () => C.income },
              { data: monthlyData.map(m => m.gastos / 100000), color: () => C.expense },
            ]
          }}
          width={screenWidth - 60}
          height={220}
          chartConfig={chartConfig}
          yAxisLabel=""
          yAxisSuffix=""
        />
      </Card>

      {/* Line Chart */}
      <Card T={T}>
        <SectionLabel T={T}>Evolución de gastos</SectionLabel>
        <LineChart
          data={{
            labels: monthlyData.map(m => m.m),
            datasets: [{ data: monthlyData.map(m => m.gastos / 100000), color: () => C.primary }]
          }}
          width={screenWidth - 60}
          height={220}
          chartConfig={chartConfig}
          yAxisLabel=""
          yAxisSuffix=""
        />
      </Card>
    </ScrollView>
  )
}

// ─── Screen: Ahorro ───────────────────────────────────────────────────────────

function AhorroScreen({ T, onNav }: { T: typeof light; onNav: (s: Screen) => void }) {
  return (
    <ScrollView style={[styles.screen, { backgroundColor: T.bg }]} contentContainerStyle={styles.screenContent}>
      <View style={styles.screenHeader}>
        <Text style={[styles.screenTitle, { color: T.text }]}>Ahorro</Text>
      </View>

      <View style={[styles.balanceCard, { backgroundColor: C.income }]}>
        <Text style={styles.balanceLabel}>Ahorro este mes</Text>
        <Text style={styles.balanceAmount}>{ars(420000)}</Text>
        <Text style={{ color: '#fff', opacity: 0.7, marginBottom: 12 }}>Objetivo {ars(500000)}</Text>
        <View style={{ height: 8, borderRadius: 99, backgroundColor: 'rgba(255,255,255,0.2)', overflow: 'hidden' }}>
          <View style={{ width: '84%', height: '100%', backgroundColor: '#fff', borderRadius: 99 }} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 }}>
          <Text style={{ fontSize: 12, opacity: 0.8, color: '#fff' }}>Te faltan {ars(80000)} 🎯</Text>
          <Text style={{ fontSize: 14, fontWeight: '700', color: '#fff' }}>84%</Text>
        </View>
      </View>

      <SectionLabel T={T}>Mis objetivos</SectionLabel>
      {goals.map((g) => {
        const pct = Math.round((g.saved / g.total) * 100)
        return (
          <TouchableOpacity key={g.name} onPress={() => onNav('savingsGoal')} style={[styles.card, { backgroundColor: T.card, borderColor: T.cardBorder }]}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <View style={[styles.goalIcon, { backgroundColor: g.color + '22' }]}>
                <Text style={{ fontSize: 20 }}>{g.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.cardTitle, { color: T.text, fontSize: 15 }]}>{g.name}</Text>
                <Text style={[styles.cardSubtitle, { color: T.textTertiary }]}>Hasta {g.date}</Text>
              </View>
              <Text style={[styles.percentage, { color: g.color, fontSize: 15 }]}>{pct}%</Text>
            </View>
            <ProgressBar value={g.saved} max={g.total} color={g.color} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: T.textTertiary }}>
              <Text style={[styles.cardSubtitle, { color: T.textTertiary }]}>{ars(g.saved)} ahorrado</Text>
              <Text style={[styles.cardSubtitle, { color: T.textTertiary }]}>de {ars(g.total)}</Text>
            </View>
          </TouchableOpacity>
        )
      })}

      <TouchableOpacity style={[styles.addButton, { borderColor: T.cardBorder }]}>
        <Text style={[styles.addButtonText, { color: C.primary }]}>+ Nuevo objetivo</Text>
      </TouchableOpacity>
    </ScrollView>
  )
}

// ─── Screen: Savings Goal ─────────────────────────────────────────────────────

function SavingsGoalScreen({ T, onBack }: { T: typeof light; onBack: () => void }) {
  const g = goals[0]
  const pct = 30
  return (
    <ScrollView style={[styles.screen, { backgroundColor: T.bg }]} contentContainerStyle={styles.screenContent}>
      <View style={styles.screenHeader}>
        <TouchableOpacity onPress={onBack}>
          <Text style={{ fontSize: 20, color: C.primary }}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.screenTitle, { color: T.text }]}>{g.name}</Text>
      </View>

      <View style={[styles.balanceCard, { backgroundColor: C.primary }]}>
        <Text style={styles.balanceLabel}>META</Text>
        <Text style={styles.balanceAmount}>{ars(g.total)}</Text>
        <View style={styles.balanceBreakdown}>
          <View>
            <Text style={styles.breakdownLabel}>Ahorrado</Text>
            <Text style={styles.breakdownValue}>{ars(g.saved)}</Text>
          </View>
          <View>
            <Text style={styles.breakdownLabel}>Restante</Text>
            <Text style={styles.breakdownValue}>{ars(g.total - g.saved)}</Text>
          </View>
        </View>
      </View>

      <Card T={T}>
        <SectionLabel T={T}>Progreso mensual</SectionLabel>
        <BarChart
          data={{
            labels: ['May', 'Jun', 'Jul', 'Ago'],
            datasets: [{ data: [150000, 200000, 250000, 300000].map(v => v / 100000), color: () => C.primary }]
          }}
          width={screenWidth - 60}
          height={220}
          chartConfig={{
            backgroundGradientFrom: T.card,
            backgroundGradientTo: T.card,
            color: () => C.primary,
            strokeWidth: 2,
          }}
          yAxisLabel=""
          yAxisSuffix=""
        />
      </Card>

      <View style={{ gap: 10 }}>
        <TouchableOpacity style={[styles.button, { backgroundColor: C.primary }]}>
          <Text style={styles.buttonText}>Agregar ahorro</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: T.card, borderWidth: 1, borderColor: T.cardBorder }]}>
          <Text style={[styles.buttonText, { color: T.text }]}>Editar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

// ─── Screen: Config ───────────────────────────────────────────────────────────

function ConfigScreen({ T, isDark, onToggleDark }: { T: typeof light; isDark: boolean; onToggleDark: () => void }) {
  return (
    <ScrollView style={[styles.screen, { backgroundColor: T.bg }]} contentContainerStyle={styles.screenContent}>
      <View style={styles.screenHeader}>
        <Text style={[styles.screenTitle, { color: T.text }]}>Configuración</Text>
      </View>

      <View>
        <SectionLabel T={T}>General</SectionLabel>
        <Card T={T} style={{ paddingHorizontal: 0, paddingVertical: 0 }}>
          {[
            { label: 'Moneda', value: 'Peso argentino (ARS)' },
            { label: 'Primer día del mes', value: '1° del mes' },
            { label: 'Tema', value: isDark ? 'Oscuro' : 'Claro' },
          ].map(({ label, value }, i) => (
            <View
              key={label}
              style={[
                styles.configItem,
                {
                  borderTopColor: T.separator,
                  borderTopWidth: i === 0 ? 0 : 1,
                },
              ]}
            >
              <Text style={[styles.configLabel, { color: T.text }]}>{label}</Text>
              {label === 'Tema' ? (
                <Switch value={isDark} onValueChange={onToggleDark} />
              ) : (
                <Text style={[styles.configValue, { color: T.textTertiary }]}>{value}</Text>
              )}
            </View>
          ))}
        </Card>
      </View>

      <View style={{ marginTop: 20 }}>
        <SectionLabel T={T}>Finanzas</SectionLabel>
        <Card T={T} style={{ paddingHorizontal: 0, paddingVertical: 0 }}>
          {['Categorías', 'Cuentas', 'Presupuestos'].map((item, i) => (
            <View
              key={item}
              style={[
                styles.configItem,
                {
                  borderTopColor: T.separator,
                  borderTopWidth: i === 0 ? 0 : 1,
                },
              ]}
            >
              <Text style={[styles.configLabel, { color: T.text }]}>{item}</Text>
              <Text style={[styles.configValue, { color: T.textTertiary }]}>›</Text>
            </View>
          ))}
        </Card>
      </View>
    </ScrollView>
  )
}

// ─── Screen: Presupuestos ─────────────────────────────────────────────────────

function PresupuestosScreen({ T, onBack }: { T: typeof light; onBack: () => void }) {
  const budgets = [
    { icon: '🛒', label: 'Supermercado', spent: 210000, total: 300000, color: C.income },
    { icon: '🍺', label: 'Salidas', spent: 130000, total: 150000, color: C.warning },
    { icon: '🚗', label: 'Transporte', spent: 70000, total: 120000, color: C.primary },
    { icon: '🍔', label: 'Delivery', spent: 48000, total: 60000, color: C.expense },
    { icon: '💡', label: 'Servicios', spent: 95000, total: 120000, color: '#3b82f6' },
  ]
  return (
    <ScrollView style={[styles.screen, { backgroundColor: T.bg }]} contentContainerStyle={styles.screenContent}>
      <View style={styles.screenHeader}>
        <TouchableOpacity onPress={onBack}>
          <Text style={{ fontSize: 20, color: C.primary }}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.screenTitle, { color: T.text }]}>Presupuestos</Text>
      </View>
      {budgets.map((b) => {
        const pct = Math.round((b.spent / b.total) * 100)
        const over = pct >= 85
        return (
          <Card key={b.label} T={T}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
              <Text style={{ fontSize: 22, marginRight: 10 }}>{b.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={[styles.cardTitle, { color: T.text, fontSize: 14 }]}>{b.label}</Text>
                <Text style={[styles.cardSubtitle, { color: T.textTertiary }]}>{ars(b.spent)} de {ars(b.total)}</Text>
              </View>
              <Text style={[styles.percentage, { color: over ? C.expense : b.color, fontSize: 14 }]}>{pct}%</Text>
            </View>
            <ProgressBar value={b.spent} max={b.total} color={over ? C.expense : b.color} />
            {over && <Text style={[styles.cardHint, { color: C.expense }]}>⚠️ Casi en el límite</Text>}
          </Card>
        )
      })}
    </ScrollView>
  )
}

// ─── Screen: Transaction Detail ───────────────────────────────────────────────

function TransactionDetailScreen({ T, onBack }: { T: typeof light; onBack: () => void }) {
  return (
    <ScrollView style={[styles.screen, { backgroundColor: T.bg }]} contentContainerStyle={styles.screenContent}>
      <View style={styles.screenHeader}>
        <TouchableOpacity onPress={onBack}>
          <Text style={{ fontSize: 20, color: C.primary }}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.screenTitle, { color: T.text }]}>Detalle</Text>
      </View>
      <View style={{ alignItems: 'center', paddingVertical: 28 }}>
        <View style={[styles.transactionIconLarge, { backgroundColor: C.expenseLight }]}>
          <Text style={{ fontSize: 28 }}>🛒</Text>
        </View>
        <Text style={[styles.balanceAmount, { color: T.text, fontSize: 26 }]}>{ars(-45300)}</Text>
        <Text style={[styles.cardTitle, { color: T.textSecondary, fontSize: 15 }]}>Coto</Text>
        <Text style={[styles.cardSubtitle, { color: T.textTertiary, marginTop: 2 }]}>10 agosto 2026</Text>
      </View>
      <Card T={T} style={{ paddingHorizontal: 0, paddingVertical: 0 }}>
        {[
          { label: 'Categoría', value: '🛒 Supermercado' },
          { label: 'Cuenta', value: 'Mercado Pago' },
          { label: 'Descripción', value: 'Compra semanal' },
        ].map(({ label, value }, i) => (
          <View
            key={label}
            style={[
              styles.configItem,
              {
                borderTopColor: T.separator,
                borderTopWidth: i === 0 ? 0 : 1,
              },
            ]}
          >
            <Text style={[styles.configLabel, { color: T.textSecondary }]}>{label}</Text>
            <Text style={[styles.configValue, { color: T.text }]}>{value}</Text>
          </View>
        ))}
      </Card>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
        {[
          { label: 'Editar', color: T.text },
          { label: 'Duplicar', color: T.text },
          { label: 'Eliminar', color: C.expense },
        ].map(({ label, color }) => (
          <TouchableOpacity
            key={label}
            onPress={onBack}
            style={[
              styles.button,
              {
                flex: 1,
                backgroundColor: T.card,
                borderWidth: 1,
                borderColor: label === 'Eliminar' ? C.expense + '55' : T.cardBorder,
              },
            ]}
          >
            <Text style={[styles.buttonText, { color }]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  )
}

// ─── Screen: Anuario ──────────────────────────────────────────────────────────

function AnuarioScreen({ T, onBack }: { T: typeof light; onBack: () => void }) {
  return (
    <ScrollView style={[styles.screen, { backgroundColor: T.bg }]} contentContainerStyle={styles.screenContent}>
      <View style={styles.screenHeader}>
        <TouchableOpacity onPress={onBack}>
          <Text style={{ fontSize: 20, color: C.primary }}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.screenTitle, { color: T.text }]}>Tu 2026</Text>
      </View>
      <View style={[styles.balanceCard, { backgroundColor: C.primary }]}>
        <Text style={{ fontSize: 13, opacity: 0.7, marginBottom: 16, color: '#fff' }}>Así se movió tu plata en 2026</Text>
        <View style={styles.budgetGrid}>
          {[
            { label: 'Total ingresos', value: ars(30000000), color: '#86efac' },
            { label: 'Total gastos', value: ars(21500000), color: '#fca5a5' },
            { label: 'Total ahorrado', value: ars(6000000), color: '#93c5fd' },
            { label: 'Balance', value: '+' + ars(2500000), color: '#fff' },
          ].map(({ label, value, color }) => (
            <View key={label}>
              <Text style={{ fontSize: 10, opacity: 0.6, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 2, color: '#fff' }}>{label}</Text>
              <Text style={{ fontSize: 17, fontWeight: '800', color }}>{value}</Text>
            </View>
          ))}
        </View>
      </View>
      <Card T={T}>
        <SectionLabel T={T}>Enero → Agosto</SectionLabel>
        <LineChart
          data={{
            labels: monthlyData.map(m => m.m),
            datasets: [
              { data: monthlyData.map(m => m.ingresos / 100000), color: () => C.income },
              { data: monthlyData.map(m => m.gastos / 100000), color: () => C.expense },
            ]
          }}
          width={screenWidth - 60}
          height={220}
          chartConfig={{
            backgroundGradientFrom: T.card,
            backgroundGradientTo: T.card,
            color: () => C.primary,
            strokeWidth: 2,
          }}
          yAxisLabel=""
          yAxisSuffix=""
        />
      </Card>
      <View style={styles.summaryGrid}>
        {[
          { label: 'Mes más caro', value: 'Abril', icon: '📈' },
          { label: 'Mejor mes', value: 'Marzo', icon: '🌟' },
          { label: 'Categoría principal', value: 'Alquiler', icon: '🏠' },
          { label: 'Ahorro promedio', value: ars(750000) + '/mes', icon: '💰' },
        ].map(({ label, value, icon }) => (
          <Card key={label} T={T}>
            <Text style={{ fontSize: 20, marginBottom: 6 }}>{icon}</Text>
            <Text style={[styles.summaryLabel, { color: T.textTertiary, marginBottom: 2 }]}>{label}</Text>
            <Text style={[styles.cardTitle, { color: T.text, fontSize: 14 }]}>{value}</Text>
          </Card>
        ))}
      </View>
    </ScrollView>
  )
}

// ─── Main App ──────────────────────────────────────────────────────────────

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [screen, setScreen] = useState<Screen>('home')
  const [isDark, setIsDark] = useState(false)
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const didLongPress = useRef(false)
  const [pressing, setPressing] = useState(false)

  const T = isDark ? dark : light

  if (!unlocked) {
    return <LockScreen onUnlock={() => setUnlocked(true)} T={T} />
  }

  const handleFabDown = () => {
    didLongPress.current = false
    setPressing(true)
    holdTimer.current = setTimeout(() => {
      didLongPress.current = true
      setPressing(false)
      setScreen('voice')
    }, 500)
  }

  const handleFabUp = () => {
    if (holdTimer.current) clearTimeout(holdTimer.current)
    setPressing(false)
    if (!didLongPress.current) setScreen('addIncome')
    didLongPress.current = false
  }

  const navTabs: { id: Screen; label: string; icon: string }[] = [
    { id: 'home', label: 'Inicio', icon: '⊙' },
    { id: 'movimientos', label: 'Movimientos', icon: '↕' },
    { id: 'ahorro', label: 'Ahorro', icon: '◎' },
    { id: 'config', label: 'Ajustes', icon: '⊛' },
  ]

  const screenProps = { T, onNav: setScreen, onBack: () => setScreen('home') }

  return (
    <View style={[styles.container, { backgroundColor: T.bg }]}>
      {/* Content */}
      {screen === 'home' && <HomeScreen {...screenProps} />}
      {screen === 'movimientos' && <MovimientosScreen {...screenProps} />}
      {screen === 'reportes' && <ReportesScreen T={T} />}
      {screen === 'ahorro' && <AhorroScreen {...screenProps} />}
      {screen === 'savingsGoal' && <SavingsGoalScreen T={T} onBack={() => setScreen('ahorro')} />}
      {screen === 'config' && <ConfigScreen T={T} isDark={isDark} onToggleDark={() => setIsDark(!isDark)} />}
      {screen === 'presupuestos' && <PresupuestosScreen T={T} onBack={() => setScreen('home')} />}
      {screen === 'anuario' && <AnuarioScreen T={T} onBack={() => setScreen('home')} />}
      {screen === 'transactionDetail' && <TransactionDetailScreen T={T} onBack={() => setScreen('movimientos')} />}

      {/* Bottom Navigation */}
      {unlocked && (
        <View style={[styles.navbar, { backgroundColor: T.navBg, borderTopColor: T.navBorder }]}>
          {navTabs.map((tab, i) => {
            if (i === 2) {
              return (
                <View key="fab" style={{ flex: 1, alignItems: 'center', gap: 3 }}>
                  <Pressable
                    onPressIn={handleFabDown}
                    onPressOut={handleFabUp}
                    style={[
                      styles.fab,
                      {
                        backgroundColor: pressing ? '#f59e0b' : C.primary,
                        transform: [{ scale: pressing ? 0.93 : 1 }],
                      },
                    ]}
                  >
                    <Text style={{ fontSize: pressing ? 20 : 24, color: '#fff' }}>
                      {pressing ? '🎤' : '+'}
                    </Text>
                  </Pressable>
                  <Text style={[styles.fabLabel, { color: T.textTertiary }]}>Mantené para voz</Text>
                </View>
              )
            }
            const isActive = screen === tab.id
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => setScreen(tab.id)}
                style={styles.navTab}
              >
                <Text style={[styles.navIcon, { color: isActive ? C.primary : T.textSecondary }]}>
                  {tab.icon}
                </Text>
                <Text style={[styles.navLabel, { color: isActive ? C.primary : T.textTertiary, fontWeight: isActive ? '700' : '400' }]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            )
          })}
        </View>
      )}
    </View>
  )
}

// ─── Styles ────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1 },
  screen: { flex: 1 },
  screenContent: { paddingBottom: 100, paddingHorizontal: 16, paddingVertical: 16, gap: 12 },
  screenHeader: { marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  screenTitle: { fontSize: 22, fontWeight: '700' },
  screenDate: { fontSize: 13 },
  card: { borderRadius: 16, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  cardHeaderSpaceBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  cardHeaderWithButton: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16 },
  cardTitle: { fontSize: 24, fontWeight: '800', marginTop: 8 },
  cardSubtitle: { fontSize: 12, marginTop: 2 },
  cardHint: { fontSize: 12, marginTop: 8 },
  sectionLabel: { fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 },
  progressBar: { height: 6, borderRadius: 99, overflow: 'hidden', marginTop: 8 },
  progressFill: { height: '100%', borderRadius: 99 },
  lockContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 36 },
  emoji: { fontSize: 72 },
  title: { fontSize: 30, fontWeight: '800', marginTop: 4 },
  subtitle: { fontSize: 13, marginTop: 8, fontStyle: 'italic' },
  lockMessage: { fontSize: 14, marginTop: 8, marginBottom: 28, textAlign: 'center' },
  button: { paddingVertical: 18, borderRadius: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  linkText: { fontSize: 13, fontWeight: '500' },
  homeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerEmoji: { fontSize: 36 },
  appTitle: { fontSize: 20, fontWeight: '800' },
  headerDate: { fontSize: 12 },
  iconButton: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', fontSize: 16, borderWidth: 1 },
  balanceCard: { borderRadius: 20, paddingHorizontal: 20, paddingVertical: 20, marginBottom: 8 },
  balanceLabel: { fontSize: 11, fontWeight: '600', opacity: 0.7, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4, color: '#fff' },
  balanceAmount: { fontSize: 36, fontWeight: '800', letterSpacing: -0.5, marginBottom: 16, color: '#fff' },
  balanceBreakdown: { flexDirection: 'row', gap: 24 },
  breakdownLabel: { fontSize: 10, opacity: 0.6, marginBottom: 2, color: '#fff' },
  breakdownValue: { fontSize: 16, fontWeight: '700', color: '#6ee7b7' },
  percentage: { fontSize: 26, fontWeight: '800' },
  percentageLabel: { fontSize: 11 },
  budgetGrid: { flexDirection: 'row', gap: 8, marginBottom: 12, flexWrap: 'wrap' },
  budgetItem: { flex: 1, minWidth: '30%', borderRadius: 10, paddingHorizontal: 6, paddingVertical: 10, alignItems: 'center' },
  budgetValue: { fontSize: 13, fontWeight: '700' },
  budgetLabel: { fontSize: 9, marginTop: 3, textTransform: 'uppercase', letterSpacing: 0.6 },
  budgetUsed: { fontSize: 11, marginTop: 6, textAlign: 'right' },
  categoryGrid: { gap: 6 },
  categoryItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  categoryDot: { width: 8, height: 8, borderRadius: 4 },
  categoryLabel: { fontSize: 11 },
  categoryPct: { fontSize: 11, fontWeight: '600' },
  transactionItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 16 },
  transactionRow: { borderRadius: 16, borderWidth: 1, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 16, marginBottom: 8 },
  transactionIcon: { fontSize: 18, width: 38, height: 38, textAlignVertical: 'center' },
  transactionIconLarge: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 12 },
  transactionName: { fontSize: 14, fontWeight: '600' },
  transactionCat: { fontSize: 11, marginTop: 2 },
  transactionAmount: { fontSize: 14, fontWeight: '700' },
  summaryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  summaryLabel: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 },
  summaryValue: { fontSize: 18, fontWeight: '800' },
  searchContainer: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  searchInput: { flex: 1, paddingVertical: 10, paddingHorizontal: 12, borderRadius: 12, fontSize: 14, borderWidth: 1 },
  filterButton: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, justifyContent: 'center' },
  periodToggle: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  periodButton: { flex: 1, paddingVertical: 8, paddingHorizontal: 18, borderRadius: 20, alignItems: 'center' },
  goalIcon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  addButton: { borderRadius: 14, borderWidth: 2, borderStyle: 'dashed', paddingVertical: 14, alignItems: 'center', marginTop: 8 },
  addButtonText: { fontSize: 14, fontWeight: '600' },
  configItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16 },
  configLabel: { fontSize: 14 },
  configValue: { fontSize: 13 },
  navbar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', borderTopWidth: 1, paddingBottom: 8, paddingTop: 8 },
  navTab: { flex: 1, alignItems: 'center', gap: 3 },
  navIcon: { fontSize: 18, lineHeight: 24 },
  navLabel: { fontSize: 9 },
  fab: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginTop: -12 },
  fabLabel: { fontSize: 9, marginTop: 2 },
})
